// In-memory cache for AI results. Function instances are reused across requests, so repeat
// questions are served without another model call. Entries are keyed by the knowledge version,
// so editing Samuel's documents invalidates every cached answer automatically.

import { createHash } from "crypto";
import { KNOWLEDGE_VERSION } from "@/lib/knowledge";

const TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 500;

const store = new Map<string, { value: unknown; at: number }>();

export function checksum(...inputs: string[]): string {
  return createHash("sha256").update(inputs.join("\0")).digest("hex").slice(0, 24);
}

export async function getCached<T>(key: string): Promise<T | null> {
  const k = `${KNOWLEDGE_VERSION}:${key}`;
  const hit = store.get(k);
  if (!hit) return null;
  if (Date.now() - hit.at > TTL_MS) {
    store.delete(k);
    return null;
  }
  return hit.value as T;
}

export async function setCached<T>(key: string, value: T): Promise<void> {
  if (store.size >= MAX_ENTRIES) store.delete(store.keys().next().value!);
  store.set(`${KNOWLEDGE_VERSION}:${key}`, { value, at: Date.now() });
}
