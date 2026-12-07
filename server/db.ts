import "reflect-metadata"; // Required for TypeORM decorators
import { DataSource } from "typeorm";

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
import { JobApplication } from "./entities/JobApplication";

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "database.sqlite",
  synchronize: true, // For dev only; use migrations in prod
  entities: [
    Developer,
    PortfolioSection,
    Theme,
    SiteSettings,
    User,
    Role,
    Secret,
    ContactSubmission,
    GitCommit,
    ContentPost,
    UserSession,
    JobApplication
  ],
  logging: ["error"] // Log errors only for fast startup
});

// Test the database connection
export async function testConnection() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    console.log("Database connection successful!");
    return true;
  } catch (err) {
    console.error("Database connection failed:", err);
    return false;
  }
}

// Initialize the database connection
export async function initializeDatabase() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log("Database connection initialized successfully.");
    }
    return true;
  } catch (err) {
    console.error("Failed to initialize database connection:", err);
    return false;
  }
}