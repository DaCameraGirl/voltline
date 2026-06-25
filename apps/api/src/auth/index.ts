/**
 * Authentication / sessions.
 *
 * Not implemented yet. Plan: cookie-based sessions (same-origin with the static
 * web app per render.yaml), signed with SESSION_SECRET. API keys for
 * programmatic access come later.
 */

import type { User } from "@voltline/shared";

export interface SessionContext {
  user: User | null;
}

export function getSession(_cookieHeader: string | undefined): SessionContext {
  // TODO: verify the signed session cookie and load the user.
  return { user: null };
}
