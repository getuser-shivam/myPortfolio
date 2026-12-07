import { AppDataSource } from "./db";
import { Developer } from "./entities/Developer";
import { PortfolioSection } from "./entities/PortfolioSection";
import { Theme } from "./entities/Theme";
import { SiteSettings } from "./entities/SiteSettings";
import { User } from "./entities/User";
import { Role } from "./entities/Role";
import { Secret } from "./entities/Secret";
import { ContactSubmission } from "./entities/ContactSubmission";
import { GitCommit } from "./entities/GitCommit";
import { ContentPost } from "./entities/ContentPost";
import { UserSession } from "./entities/UserSession";
import { MoreThan } from "typeorm";

// TODO: Define TypeORM entities for all models (Developer, PortfolioSection, Theme, SiteSettings, etc.)
// TODO: Implement storage methods using TypeORM repositories

export class DatabaseStorage {
  // Example method
  async testConnection() {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    return AppDataSource.isInitialized;
  }

  async testDeveloperCRUD() {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Developer);
    // Create a test developer
    const dev = repo.create({
      username: "testuser",
      password: "testpass",
      email: "testuser@example.com",
      isActive: true,
    });
    await repo.save(dev);
    // Fetch the developer
    const found = await repo.findOneBy({ username: "testuser" });
    // Clean up
    if (found) {
      await repo.remove(found);
    }
    return found;
  }

  async createPortfolioSection(data: Partial<PortfolioSection>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(PortfolioSection);
    const section = repo.create(data);
    return repo.save(section);
  }

  async getPortfolioSectionByKey(sectionKey: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(PortfolioSection);
    return repo.findOneBy({ sectionKey });
  }

  async updatePortfolioSection(id: number, data: Partial<PortfolioSection>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(PortfolioSection);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deletePortfolioSection(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(PortfolioSection);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async getAllPortfolioSections() {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(PortfolioSection);
    return repo.find();
  }

  async createTheme(data: Partial<Theme>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Theme);
    const theme = repo.create(data);
    return repo.save(theme);
  }

  async getThemeByName(name: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Theme);
    return repo.findOneBy({ name });
  }

  async getAllThemes() {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Theme);
    return repo.find();
  }

  async updateTheme(id: number, data: Partial<Theme>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Theme);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteTheme(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Theme);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createSiteSetting(data: Partial<SiteSettings>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(SiteSettings);
    const setting = repo.create(data);
    return repo.save(setting);
  }

  async getSiteSettingByKey(key: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(SiteSettings);
    return repo.findOneBy({ key });
  }

  async updateSiteSetting(id: number, data: Partial<SiteSettings>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(SiteSettings);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteSiteSetting(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(SiteSettings);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async getAllSiteSettings() {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(SiteSettings);
    return repo.find();
  }

  async createDeveloper(data: Partial<Developer>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Developer);
    const developer = repo.create(data);
    return repo.save(developer);
  }

  async getDeveloperById(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Developer);
    return repo.findOneBy({ id });
  }

  async validateDeveloper(username: string, passwordHash: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Developer);
    // In a real application, you'd hash the provided password and compare it with the stored hash.
    // For now, a direct comparison is used for simplicity after migration.
    const developer = await repo.findOneBy({ username, password: passwordHash });
    return developer;
  }

  async setActiveTheme(themeName: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    
    try {
      // Find the theme first to ensure it exists
      const themeRepo = AppDataSource.getRepository(Theme);
      const theme = await themeRepo.findOneBy({ name: themeName });
      
      if (!theme) {
        throw new Error(`Theme ${themeName} not found`);
      }
      
      // First, set all themes to inactive using TypeORM repository
      await themeRepo.update({ isActive: true }, { isActive: false });
      
      // Then set the target theme to active using TypeORM repository
      await themeRepo.update({ id: theme.id }, { isActive: true });
      
      // Return the updated theme
      return await themeRepo.findOneBy({ id: theme.id });
    } catch (error) {
      console.error("Error in setActiveTheme:", error);
      throw error;
    }
  }

  async createUser(data: Partial<User>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(User);
    const user = repo.create(data);
    return repo.save(user);
  }

  async getUserById(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(User);
    return repo.findOneBy({ id });
  }

  async getUserByEmail(email: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(User);
    return repo.findOneBy({ email });
  }

  async updateUser(id: number, data: Partial<User>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(User);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteUser(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(User);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createRole(data: Partial<Role>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Role);
    const role = repo.create(data);
    return repo.save(role);
  }

  async getRoleByName(name: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Role);
    return repo.findOneBy({ name });
  }

  async updateRole(id: number, data: Partial<Role>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Role);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteRole(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Role);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createSecret(data: Partial<Secret>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Secret);
    const secret = repo.create(data);
    return repo.save(secret);
  }

  async getSecretByKey(key: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Secret);
    return repo.findOneBy({ key });
  }

  async updateSecret(id: number, data: Partial<Secret>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Secret);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteSecret(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Secret);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createContactSubmission(data: Partial<ContactSubmission>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContactSubmission);
    const submission = repo.create(data);
    return repo.save(submission);
  }

  async getContactSubmissionById(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContactSubmission);
    return repo.findOneBy({ id });
  }

  async updateContactSubmission(id: number, data: Partial<ContactSubmission>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContactSubmission);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteContactSubmission(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContactSubmission);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createGitCommit(data: Partial<GitCommit>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(GitCommit);
    const commit = repo.create(data);
    return repo.save(commit);
  }

  async getGitCommitBySha(sha: string) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(GitCommit);
    return repo.findOneBy({ hash: sha });
  }

  async updateGitCommit(id: number, data: Partial<GitCommit>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(GitCommit);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteGitCommit(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(GitCommit);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createContentPost(data: Partial<ContentPost>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    const post = repo.create(data);
    return repo.save(post);
  }

  async getContentPostById(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    return repo.findOneBy({ id });
  }

  async updateContentPost(id: number, data: Partial<ContentPost>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteContentPost(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async createUserSession(data: Partial<UserSession>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(UserSession);
    const session = repo.create(data);
    return repo.save(session);
  }

  async getUserSessionByToken(token: string): Promise<UserSession | null> {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(UserSession);
    return repo.findOne({
      where: [
        { sessionId: token },
        { refreshToken: token }
      ],
      relations: ['user']
    });
  }

  async getUserSessionsByUserId(userId: number): Promise<UserSession[]> {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(UserSession);
    return repo.find({
      where: { userId },
      relations: ['user']
    });
  }

  async invalidateUserSessions(userId: number): Promise<void> {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(UserSession);
    await repo.update(
      { userId },
      { isValid: false }
    );
  }

  async updateUserSession(id: number, data: Partial<UserSession>) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(UserSession);
    await repo.update(id, data);
    return repo.findOneBy({ id });
  }

  async deleteUserSession(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(UserSession);
    const result = await repo.delete(id);
    return result.affected && result.affected > 0;
  }

  async getRecentContentPosts(hours: number = 1) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    const date = new Date();
    date.setHours(date.getHours() - hours);
    return repo.find({
      where: {
        createdAt: MoreThan(date)
      },
      order: {
        createdAt: "DESC"
      }
    });
  }

  async getAllContentPosts(limit: number = 10) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    return repo.find({
      take: limit,
      order: {
        createdAt: "DESC"
      }
    });
  }

  async incrementContentPostViewCount(postId: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(ContentPost);
    await repo.increment({ id: postId }, "viewCount", 1);
  }

  async getThemeById(id: number) {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    const repo = AppDataSource.getRepository(Theme);
    return repo.findOneBy({ id });
  }
}

export const storage = new DatabaseStorage();
