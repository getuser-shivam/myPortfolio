// DEPRECATED: This schema is for Drizzle ORM (Postgres). Will be replaced by TypeORM entities for SQL Server.
// Keep for reference during migration.
import { z } from "zod";

// Schema definitions
export const insertDeveloperSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  email: z.string().email("Invalid email address"),
});

export const insertPortfolioSectionSchema = z.object({
  sectionKey: z.string().min(1, "Section key is required"),
  title: z.string().min(1, "Title is required"),
  content: z.record(z.any()).nullable(), // Allowing null for initial data, will be coerced later
  sortOrder: z.number().int().optional().nullable(),
});

export const insertThemeSchema = z.object({
  name: z.string().min(1, "Theme name is required"),
  displayName: z.string().min(1, "Display name is required"),
  colors: z.record(z.string()).nullable(), // Allowing null for initial data, will be coerced later
  fonts: z.record(z.any()).nullable(),
  animations: z.record(z.any()).nullable(),
});

export const insertSiteSettingsSchema = z.object({
  key: z.string().min(1, "Setting key is required"),
  value: z.any().nullable(), // Allowing any type and null, will be stringified later
  description: z.string().optional().nullable(),
});

// Types
export type InsertDeveloper = z.infer<typeof insertDeveloperSchema>;
export type InsertPortfolioSection = z.infer<typeof insertPortfolioSectionSchema>;
export type InsertTheme = z.infer<typeof insertThemeSchema>;
export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
