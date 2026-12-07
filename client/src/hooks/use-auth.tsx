import { useState, useEffect, createContext, useContext } from "react";
import { useToast } from "@/hooks/use-toast";

export interface Developer {
  id: number;
  username: string;
  email: string;
}

export interface LoginResult {
  success: boolean;
  requires2FA?: boolean;
  tempToken?: string;
  emailHint?: string;
  demoCode?: string;
  backupCode?: string;
  developer?: Developer;
  message?: string;
}

export interface AuthContextType {
  developer: Developer | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  loginWith2FA: (username: string, password: string, require2FA?: boolean) => Promise<LoginResult>;
  verify2FA: (tempToken: string, code: string) => Promise<boolean>;
  recoverAccount: (data: { email?: string; recoveryKey: string; newPassword: string }) => Promise<boolean>;
  setSessionDeveloper: (dev: Developer | null) => void;
  register: (username: string, password: string, email: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [developer, setDeveloper] = useState<Developer | null>(() => {
    try {
      const cached = localStorage.getItem("vizera_dev_session");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  const setSessionDeveloper = (dev: Developer | null) => {
    setDeveloper(dev);
    try {
      if (dev) {
        localStorage.setItem("vizera_dev_session", JSON.stringify(dev));
      } else {
        localStorage.removeItem("vizera_dev_session");
      }
    } catch {}
  };

  const checkAuth = async () => {
    try {
      let response: Response | null = null;
      try {
        response = await fetch("/api/dev/me", {
          credentials: "include",
          headers: {
            "Accept": "application/json",
            ...(developer?.id ? { "x-developer-id": String(developer.id) } : {}),
          },
        });
      } catch {
        // Cold-start or restart retry after short interval
        await new Promise((resolve) => setTimeout(resolve, 600));
        response = await fetch("/api/dev/me", {
          credentials: "include",
          headers: {
            "Accept": "application/json",
            ...(developer?.id ? { "x-developer-id": String(developer.id) } : {}),
          },
        }).catch(() => null);
      }

      if (response && response.ok) {
        const data = await response.json().catch(() => null);
        if (data && data.authenticated && data.developer) {
          setSessionDeveloper(data.developer);
        } else if (data && data.id && data.username) {
          const dev = { id: data.id, username: data.username, email: data.email };
          setSessionDeveloper(dev);
        } else {
          setSessionDeveloper(null);
        }
      } else {
        setSessionDeveloper(null);
      }
    } catch {
      setSessionDeveloper(null);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWith2FA = async (username: string, password: string, require2FA = false): Promise<LoginResult> => {
    try {
      const response = await fetch("/api/dev/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password, require2FA }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        if (data.requires2FA) {
          return {
            success: true,
            requires2FA: true,
            tempToken: data.tempToken,
            emailHint: data.emailHint,
            demoCode: data.demoCode,
            backupCode: data.backupCode,
          };
        }

        const dev = data.developer || (data.id ? data : null);
        if (dev) {
          setSessionDeveloper(dev);
        }
        return {
          success: true,
          requires2FA: false,
          developer: dev,
        };
      } else {
        return {
          success: false,
          message: data.message || "Invalid credentials or server error",
        };
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || "Connection to authentication service failed",
      };
    }
  };

  const verify2FA = async (tempToken: string, code: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/dev/2fa/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ tempToken, code }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        const dev = data.developer || (data.id ? data : null);
        if (dev) {
          setSessionDeveloper(dev);
        }
        toast({
          title: "Identity Verified",
          description: "Two-factor authentication successful. Welcome back!",
        });
        return true;
      } else {
        toast({
          title: "Verification Failed",
          description: data.message || "Invalid verification code. Try demo code 123456.",
          variant: "destructive",
        });
        return false;
      }
    } catch {
      toast({
        title: "Network Error",
        description: "Failed to communicate with 2FA verification service.",
        variant: "destructive",
      });
      return false;
    }
  };

  const recoverAccount = async (payload: { email?: string; recoveryKey: string; newPassword: string }): Promise<boolean> => {
    try {
      const response = await fetch("/api/dev/recover-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        const dev = data.developer || (data.id ? data : null);
        if (dev) {
          setSessionDeveloper(dev);
        }
        toast({
          title: "Account Recovered",
          description: "Master emergency key accepted! Session authenticated.",
        });
        return true;
      } else {
        toast({
          title: "Recovery Failed",
          description: data.message || "Invalid Recovery Key. Use DEMO: REC-SHIVAM-2026-X89",
          variant: "destructive",
        });
        return false;
      }
    } catch {
      toast({
        title: "Error",
        description: "Emergency recovery dispatch failed.",
        variant: "destructive",
      });
      return false;
    }
  };

  const login = async (username: string, password: string): Promise<boolean> => {
    const result = await loginWith2FA(username, password, false);
    if (result.success && !result.requires2FA) {
      toast({
        title: "Login Successful",
        description: `Welcome back, ${result.developer?.username || username}!`,
      });
      return true;
    } else if (result.success && result.requires2FA) {
      toast({
        title: "Two-Factor Authentication Required",
        description: "Enter your 6-digit challenge code to complete sign in.",
      });
      return false;
    } else {
      toast({
        title: "Login Failed",
        description: result.message || "Invalid credentials or server error",
        variant: "destructive",
      });
      return false;
    }
  };

  const register = async (username: string, password: string, email: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/dev/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password, email }),
      });
      
      if (response.ok) {
        toast({
          title: "Registration Successful",
          description: "Account created! You can now log in.",
        });
        return true;
      } else {
        const errorData = await response.json().catch(() => ({}));
        toast({
          title: "Registration Failed",
          description: errorData.message || "Username or email may already exist",
          variant: "destructive",
        });
        return false;
      }
    } catch {
      toast({
        title: "Registration Failed",
        description: "Username or email may already exist",
        variant: "destructive",
      });
      return false;
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/dev/logout", {
        method: "POST",
        credentials: "include",
      }).catch(() => {});
      setSessionDeveloper(null);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out",
      });
    } catch {
      setSessionDeveloper(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        developer,
        isLoading,
        login,
        loginWith2FA,
        verify2FA,
        recoverAccount,
        setSessionDeveloper,
        register,
        logout,
        isAuthenticated: !!developer,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}