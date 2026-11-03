// In-memory token bucket / sliding window rate limiter for API routes

interface RateLimitRecord {
  timestamps: number[];
}

const storage = new Map<string, RateLimitRecord>();

export class RateLimitService {
  /**
   * Check if a visitor has exceeded rate limit
   * @param key Visitor identifier or IP
   * @param limit Max requests allowed in the window
   * @param windowMs Time window in milliseconds (default: 60,000ms = 1 min)
   */
  static check(key: string, limit = 15, windowMs = 60000): { success: boolean; remaining: number; resetInMs: number } {
    const now = Date.now();
    const windowStart = now - windowMs;

    const record = storage.get(key) || { timestamps: [] };

    // Clean timestamps older than window
    const recent = record.timestamps.filter((ts) => ts > windowStart);

    if (recent.length >= limit) {
      const oldest = recent[0];
      const resetInMs = Math.max(0, oldest + windowMs - now);
      return {
        success: false,
        remaining: 0,
        resetInMs,
      };
    }

    recent.push(now);
    storage.set(key, { timestamps: recent });

    return {
      success: true,
      remaining: limit - recent.length,
      resetInMs: windowMs,
    };
  }
}
