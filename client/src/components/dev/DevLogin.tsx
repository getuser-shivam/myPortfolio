/**
 * @file DevLogin.tsx
 * @description Enterprise Authentication & Security Portal for Developer Console.
 * Re-exports the state-of-the-art modular AuthSuite with 2FA, biometric passkeys,
 * password reset wizard, master recovery key, and multi-device simulation.
 */

import { AuthSuite } from "@/components/auth";

export default AuthSuite;
export { AuthSuite as DevLogin };
