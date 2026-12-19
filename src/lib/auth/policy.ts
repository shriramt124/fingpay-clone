export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 200;

/** Returns a message when the password isn't acceptable, or null when it is. */
export function checkNewPassword(password: string, context: { current?: string; email?: string } = {}): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  if (password.length > MAX_PASSWORD_LENGTH) return `Use ${MAX_PASSWORD_LENGTH} characters or fewer.`;
  if (context.current !== undefined && password === context.current) return "Choose a password that is different from the current one.";
  if (context.email && password.toLowerCase() === context.email.toLowerCase()) return "The password can’t be the email address.";
  return null;
}
