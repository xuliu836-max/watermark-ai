import { createHmac, timingSafeEqual } from "crypto";

export const SESSION_COOKIE = "wm_session";
export const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7;

function authSecret(): string {
  const s = process.env.AUTH_SECRET;
  if (process.env.NODE_ENV === "production" && !s?.trim()) {
    throw new Error("AUTH_SECRET must be set in production");
  }
  return s?.trim() || "dev-insecure-auth-secret-change-in-env";
}

export function demoCredentials(): { email: string; password: string } {
  return {
    email: (process.env.DEMO_EMAIL || "demo@shieldmark.app").trim(),
    password: (process.env.DEMO_PASSWORD || "demo123456").trim(),
  };
}

export function signSession(email: string): string {
  const exp = Date.now() + SESSION_MAX_AGE_SEC * 1000;
  const payload = JSON.stringify({ email, exp });
  const body = Buffer.from(payload, "utf8").toString("base64url");
  const sig = createHmac("sha256", authSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
): { email: string } | null {
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = createHmac("sha256", authSecret()).update(body).digest("base64url");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return null;
  try {
    if (!timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as {
      email: string;
      exp: number;
    };
    if (!data.email || typeof data.exp !== "number" || Date.now() > data.exp) {
      return null;
    }
    return { email: data.email };
  } catch {
    return null;
  }
}
