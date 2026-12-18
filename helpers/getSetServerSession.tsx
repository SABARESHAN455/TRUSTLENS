import { jwtVerify, SignJWT } from "jose";

const encoder = new TextEncoder();
const secret = process.env.JWT_SECRET;

export const SessionExpirationSeconds = 60 * 60 * 24 * 7; // 1 week
// Probability to run cleanup (10%)
export const CleanupProbability = 0.1;

export interface Session {
  id: string;
  createdAt: number;
  lastAccessed: number;
  passwordChangeRequired?: boolean;
}

const CookieName = "floot_built_app_session";

export class NotAuthenticatedError extends Error {
  constructor(message?: string) {
    super(message ?? "Not authenticated");
    this.name = "NotAuthenticatedError";
  }
}

export async function getServerSessionOrThrow(request: Request): Promise<Session> {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = cookieHeader.split(";").reduce((parsed: Record<string, string>, cookie) => {
    const separator = cookie.indexOf("=");
    if (separator <= 0) return parsed;
    const name = cookie.slice(0, separator).trim();
    const value = cookie.slice(separator + 1).trim();
    if (!name || !value) return parsed;
    try { parsed[name] = decodeURIComponent(value); } catch { /* malformed cookie fails closed */ }
    return parsed;
  }, {});
  const sessionCookie = cookies[CookieName];
  if (!sessionCookie) throw new NotAuthenticatedError();
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  try {
    const { payload } = await jwtVerify(sessionCookie, encoder.encode(secret), { algorithms: ["HS256"] });
    if (typeof payload.id !== "string" || !payload.id ||
        typeof payload.createdAt !== "number" || !Number.isFinite(payload.createdAt) ||
        typeof payload.lastAccessed !== "number" || !Number.isFinite(payload.lastAccessed)) {
      throw new Error("Invalid session claims");
    }
    return { id: payload.id, createdAt: payload.createdAt, lastAccessed: payload.lastAccessed,
      passwordChangeRequired: payload.passwordChangeRequired as boolean };
  } catch { throw new NotAuthenticatedError(); }
}

export async function setServerSession(response: Response, session: Session): Promise<void> {
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  const token = await new SignJWT({ id: session.id, createdAt: session.createdAt,
    lastAccessed: session.lastAccessed, passwordChangeRequired: session.passwordChangeRequired })
    .setProtectedHeader({ alg: "HS256" }).setIssuedAt()
    .setExpirationTime(`${SessionExpirationSeconds}s`).sign(encoder.encode(secret));
  response.headers.set("Set-Cookie", [
    `${CookieName}=${token}`, "HttpOnly", "Secure", "SameSite=Lax", "Path=/",
    `Max-Age=${SessionExpirationSeconds}`,
  ].join("; "));
}

export function clearServerSession(response: Response) {
  response.headers.set("Set-Cookie", [
    `${CookieName}=`, "HttpOnly", "Secure", "SameSite=Lax", "Path=/", "Max-Age=0",
  ].join("; "));
}

