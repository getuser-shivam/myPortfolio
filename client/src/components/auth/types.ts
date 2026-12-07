/**
 * @file types.ts
 * @description Type definitions for the Enterprise Authentication & Security Portal.
 */

export type AuthViewMode = "login" | "register" | "2fa" | "reset" | "recover";
export type DevicePreviewMode = "responsive" | "desktop" | "tablet" | "mobile";

export interface PasswordAnalysis {
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
    special: boolean;
  };
  count: number;
  score: number;
  label: string;
  barColor: string;
  textColor: string;
}

export interface SecurityStatusInfo {
  twoFactorEnabled: boolean;
  securityRating: string;
  activeSessionsCount: number;
  lastLoginIp: string;
  lastLoginTime: string;
  masterRecoveryKeyAvailable: boolean;
}

export interface SystemHealthInfo {
  status: string;
  uptimeFormatted: string;
  nodeVersion: string;
  environment: string;
  memory?: {
    heapUsedMB: string;
    heapTotalMB: string;
    rssMB: string;
  };
  services?: {
    express: string;
    database: string;
    firebaseAnalytics: string;
    geminiAi: string;
  };
}

export const BACKUP_CODES = [
  "BACKUP-9827-611505",
  "BACKUP-2026-X89",
  "BACKUP-7721-00912",
  "BACKUP-4412-88091",
  "BACKUP-1092-33784",
  "BACKUP-5561-99231",
  "BACKUP-6672-11456",
  "BACKUP-8833-22190"
] as const;

export const TOTP_SECRET = "JBSWY3DPEHPK3PXP";
export const DEMO_MASTER_RECOVERY_KEY = "REC-SHIVAM-2026-X89";
