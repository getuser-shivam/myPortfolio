/**
 * @file index.ts
 * @description Master barrel export for the modular authentication and security portal suite.
 */

export * from "./types";
export { PasswordMeter, evaluatePassword } from "./PasswordMeter";
export { LoginForm } from "./LoginForm";
export { RegisterForm } from "./RegisterForm";
export { TwoFactorChallenge } from "./TwoFactorChallenge";
export { PasswordResetWizard } from "./PasswordResetWizard";
export { AccountRecoveryView } from "./AccountRecoveryView";
export { TwoFactorSetupModal } from "./TwoFactorSetupModal";
export { SecurityAuditModal } from "./SecurityAuditModal";
export { PasskeyModal } from "./PasskeyModal";
export { AuthSuite, AuthSuite as default } from "./AuthSuite";
