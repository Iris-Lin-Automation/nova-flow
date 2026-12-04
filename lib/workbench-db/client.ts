import { neon } from "@neondatabase/serverless";

export function getSql() {
  const raw = process.env.DATABASE_URL || process.env.DATABASE_URL_DIRECT;
  const url = raw?.replace(/^\uFEFF/, "").trim();
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(url);
}

export type Sql = ReturnType<typeof getSql>;
