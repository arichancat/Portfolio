import type { NextRequest } from "next/server";

interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
}

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, MemoryBucket>();

function getRateLimitConfig() {
  const max = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 30);
  const windowSeconds = Number(process.env.RATE_LIMIT_WINDOW_SECONDS || 60);
  return {
    limit: Number.isFinite(max) && max > 0 ? max : 30,
    windowMs: (Number.isFinite(windowSeconds) && windowSeconds > 0 ? windowSeconds : 60) * 1000,
  };
}

/**
 * Extracts a client IP address from standard proxy headers.
 */
export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

/**
 * IP-based sliding/fixed-window rate limiter.
 * Uses Upstash Redis REST API when configured via server-side environment variables,
 * and falls back to an in-memory store for local development.
 */
export async function checkRateLimit(identifier: string): Promise<RateLimitResult> {
  const { limit, windowMs } = getRateLimitConfig();
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const now = Date.now();

  if (upstashUrl && upstashToken && !upstashUrl.includes("your-upstash-instance")) {
    try {
      const windowBucket = Math.floor(now / windowMs);
      const key = `rl:${identifier}:${windowBucket}`;
      const ttlSeconds = Math.ceil(windowMs / 1000);

      const response = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, ttlSeconds, "NX"],
        ]),
        cache: "no-store",
      });

      if (response.ok) {
        const data = (await response.json()) as Array<{ result?: number }>;
        const count = Number(data?.[0]?.result ?? 1);
        const remaining = Math.max(0, limit - count);
        return {
          allowed: count <= limit,
          limit,
          remaining,
          resetAt: (windowBucket + 1) * windowMs,
        };
      }
    } catch {
      // Fall back to in-memory limiter if Upstash is temporarily unreachable
    }
  }

  const existing = memoryStore.get(identifier);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    memoryStore.set(identifier, { count: 1, resetAt });
    return { allowed: true, limit, remaining: limit - 1, resetAt };
  }

  existing.count += 1;
  memoryStore.set(identifier, existing);

  return {
    allowed: existing.count <= limit,
    limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}
