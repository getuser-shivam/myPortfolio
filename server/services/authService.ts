import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import { storage } from '../storage';
import { User } from '../entities/User';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

interface TwoFactorSetup {
  secret: string;
  qrCode: string;
  backupCodes: string[];
}

class AuthService {
  private jwtSecret: string = process.env.JWT_SECRET || 'fallback-secret-key';

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async generateTokens(user: User): Promise<AuthTokens> {
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = jwt.sign(payload, this.jwtSecret, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, this.jwtSecret, { expiresIn: '7d' });

    // Store refresh token in database
    await storage.createUserSession({
      userId: user.id,
      sessionId: accessToken,
      refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      isValid: true,
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: 15 * 60, // 15 minutes in seconds
    };
  }

  async verifyToken(token: string): Promise<any> {
    try {
      return jwt.verify(token, this.jwtSecret);
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    const session = await storage.getUserSessionByToken(refreshToken);
    if (!session || !session.isValid || new Date() > session.expiresAt!) {
      throw new Error('Invalid or expired refresh token');
    }

    const user = await storage.getUserByEmail(session.userId.toString());
    if (!user) {
      throw new Error('User not found');
    }

    // Invalidate old session
    await storage.updateUserSession(session.id, { isValid: false });

    // Generate new tokens
    return this.generateTokens(user);
  }

  async setupTwoFactor(userId: number): Promise<TwoFactorSetup> {
    const user = await storage.getUserByEmail(userId.toString());
    if (!user) {
      throw new Error('User not found');
    }

    const secret = speakeasy.generateSecret({
      name: `Shivam Singh Portfolio (${user.email})`,
      issuer: 'Shivam Singh Portfolio',
      length: 32,
    });

    // Generate QR code
    const qrCode = await QRCode.toDataURL(secret.otpauth_url!);

    // Generate backup codes
    const backupCodes = Array.from({ length: 8 }, () => 
      Math.random().toString(36).substring(2, 8).toUpperCase()
    );

    // Store secret temporarily (not enabled until verified)
    await storage.updateUser(userId, {
      twoFactorSecret: secret.base32,
      twoFactorEnabled: false,
    });

    return {
      secret: secret.base32!,
      qrCode,
      backupCodes,
    };
  }

  async verifyTwoFactor(userId: number, token: string): Promise<boolean> {
    const user = await storage.getUserByEmail(userId.toString());
    if (!user || !user.twoFactorSecret) {
      return false;
    }

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token,
      window: 2, // Allow 2 time steps of variance
    });

    return verified;
  }

  async enableTwoFactor(userId: number, token: string): Promise<boolean> {
    const verified = await this.verifyTwoFactor(userId, token);
    if (!verified) {
      return false;
    }

    await storage.updateUser(userId, {
      twoFactorEnabled: true,
    });

    return true;
  }

  async disableTwoFactor(userId: number, token: string): Promise<boolean> {
    const verified = await this.verifyTwoFactor(userId, token);
    if (!verified) {
      return false;
    }

    await storage.updateUser(userId, {
      twoFactorEnabled: false,
      twoFactorSecret: null,
    });

    return true;
  }

  async createUser(userData: Partial<User> & { password?: string }): Promise<User> {
    const { password, ...userDetails } = userData;
    
    const insertData: Partial<User> = {
      ...userDetails,
      passwordHash: password ? await this.hashPassword(password) : undefined,
    };

    const user = await storage.createUser(insertData);
    if (!user) {
      throw new Error('Failed to create user');
    }

    return user;
  }

  async authenticateUser(email: string, password: string): Promise<User | null> {
    const user = await storage.getUserByEmail(email);
    if (!user || !user.passwordHash) {
      return null;
    }

    const isValid = await this.verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return null;
    }

    // Update last login
    await storage.updateUser(user.id, {
      lastLogin: new Date(),
    });

    return user;
  }

  async handleSocialAuth(provider: string, profile: any): Promise<User> {
    const email = profile.emails?.[0]?.value;
    if (!email) {
      throw new Error('Email not provided by social provider');
    }

    // Check if user exists
    let user = await storage.getUserByEmail(email);
    
    if (user) {
      // Update provider info if needed
      if (user.provider !== provider || user.providerId !== profile.id) {
        const updatedUser = await storage.updateUser(user.id, {
          provider,
          providerId: profile.id,
          lastLogin: new Date(),
        });
        if (!updatedUser) {
          throw new Error('Failed to update user');
        }
        user = updatedUser;
      }
    } else {
      // Create new user
      user = await this.createUser({
        email,
        username: profile.username || email.split('@')[0],
        firstName: profile.name?.givenName || profile.displayName?.split(' ')[0],
        lastName: profile.name?.familyName || profile.displayName?.split(' ').slice(1).join(' '),
        profileImageUrl: profile.photos?.[0]?.value,
        provider,
        providerId: profile.id,
        isActive: true,
        role: 'user',
      });
    }

    return user;
  }

  async logoutUser(userId: number, token: string): Promise<void> {
    const session = await storage.getUserSessionByToken(token);
    if (session && session.userId === userId) {
      await storage.updateUserSession(session.id, { isValid: false });
    }
  }

  async logoutAllDevices(userId: number): Promise<void> {
    await storage.invalidateUserSessions(userId);
  }

  async resetPassword(email: string): Promise<boolean> {
    const user = await storage.getUserByEmail(email);
    if (!user) {
      return false;
    }

    // Generate a random temporary password
    const tempPassword = Math.random().toString(36).slice(-8);
    const hashedPassword = await this.hashPassword(tempPassword);

    // Update user with temporary password
    await storage.updateUser(user.id, {
      passwordHash: hashedPassword,
      passwordResetRequired: true, // Mark as requiring password reset
    });

    // In a real application, you would send this temporary password to the user's email
    // For this demo, we'll just log it.
    console.log(`Temporary password for ${email}: ${tempPassword}`);
    return true;
  }

  async changePassword(userId: number, currentPassword: string, newPassword: string): Promise<boolean> {
    const user = await storage.getUserById(userId);
    if (!user || !user.passwordHash) {
      return false;
    }

    const isValid = await this.verifyPassword(currentPassword, user.passwordHash);
    if (!isValid) {
      return false; // Current password does not match
    }

    const hashedPassword = await this.hashPassword(newPassword);
    await storage.updateUser(userId, {
      passwordHash: hashedPassword,
      passwordResetRequired: false,
    });
    return true;
  }
}

export const authService = new AuthService();