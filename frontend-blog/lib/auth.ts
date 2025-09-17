export type AuthUser = { _id: string; name: string; email: string };
export type AuthPayload = { user: AuthUser; token?: string };

const USER_KEY = 'app:user';
const TOKEN_KEY = 'app:token';

export function saveAuth(p: AuthPayload) {
  if (p.user) localStorage.setItem(USER_KEY, JSON.stringify(p.user));
  if (p.token) localStorage.setItem(TOKEN_KEY, p.token);
}
export function getUser(): AuthUser | null {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
}
export function getToken(): string | null { return localStorage.getItem(TOKEN_KEY); }
export function clearAuth() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
}