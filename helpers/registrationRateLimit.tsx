import { createHash } from "node:crypto";

function normalizeBucketAddress(ip: string): string {
  // IPv6 mobile/household addresses commonly rotate within a /64. Group those
  // addresses together, while falling back to the raw trusted value if parsing fails.
  if (!ip.includes(":" ) || ip.includes(".")) return ip;
  const [head, tail = ""] = ip.split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const groups = ip.includes("::")
    ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill("0"), ...right]
    : left;
  if (groups.length !== 8 || groups.some((g) => !/^[0-9a-f]{1,4}$/i.test(g))) return ip;
  return groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(":") + "::/64";
}

/** A privacy-preserving signup bucket derived only from Floot's trusted edge IP. */
export function registrationRateLimitKey(request: Request): string {
  const ip = request.headers.get("x-floot-client-ip")?.trim() || "unknown";
  const digest = createHash("sha256").update(normalizeBucketAddress(ip)).digest("hex");
  return `signup:${digest}`;
}
