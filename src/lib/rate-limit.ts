// A daily cap on Ask About Sam calls, counted per server instance. It is a cost guard against
// runaway usage, not an exact global limit.

const GLOBAL_DAILY_LIMIT = 5_000;

let day = "";
let count = 0;

export type RateLimitResult = { allowed: true } | { allowed: false; reason: "global" };

export async function checkGlobalRateLimit(): Promise<RateLimitResult> {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    count = 0;
  }
  count += 1;
  return count > GLOBAL_DAILY_LIMIT ? { allowed: false, reason: "global" } : { allowed: true };
}
