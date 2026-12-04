import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";

export const OWNER_COOKIE = "nf_owner";
export const DEMO_OWNER_KEY = "demo:payathon";

export async function resolveOwnerKey(opts?: { demo?: boolean }) {
  if (opts?.demo) return DEMO_OWNER_KEY;
  const jar = await cookies();
  const existing = jar.get(OWNER_COOKIE)?.value?.trim();
  if (existing && existing !== DEMO_OWNER_KEY) return existing;
  const next = randomUUID();
  jar.set(OWNER_COOKIE, next, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    secure: process.env.NODE_ENV === "production",
  });
  return next;
}

export function ownerFromRequest(request: Request): string | null {
  const header = request.headers.get("cookie") || "";
  const match = header.match(/(?:^|;\s*)nf_owner=([^;]+)/);
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

export function setOwnerCookieHeader(ownerKey: string) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${OWNER_COOKIE}=${encodeURIComponent(ownerKey)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 365}${secure}`;
}
