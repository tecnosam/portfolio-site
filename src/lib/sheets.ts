// Saves form submissions to a Google Sheet through an Apps Script web app (see apps-script/Code.gs).
// Server-only (import it from route handlers only): the shared secret never reaches the browser.

import { randomUUID } from "crypto";

export type SheetName = "contact_messages" | "jd_submissions" | "help_inquiries";

type ScriptResponse = { ok: boolean; error?: string; record?: Record<string, unknown> };

async function call(body: Record<string, unknown>): Promise<ScriptResponse> {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!url || !secret) throw new Error("APPS_SCRIPT_URL and APPS_SCRIPT_SECRET must be set");

  // Apps Script answers a POST with a redirect to the result; fetch follows it.
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...body, secret }),
    redirect: "follow",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Apps Script responded ${res.status}`);
  const data = (await res.json()) as ScriptResponse;
  if (!data.ok) throw new Error(`Apps Script error: ${data.error ?? "unknown"}`);
  return data;
}

// Appends one row and returns its id. Values that are objects are stored as JSON text.
export async function appendRow(sheet: SheetName, record: Record<string, unknown>): Promise<string> {
  const id = randomUUID();
  const row: Record<string, string | number | boolean> = { id, created_at: new Date().toISOString() };
  for (const [k, v] of Object.entries(record)) {
    row[k] = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : (v as string | number | boolean);
  }
  await call({ action: "append", sheet, record: row });
  return id;
}

// Looks up a row by id. Returns null when it does not exist.
export async function getRow(sheet: SheetName, id: string): Promise<Record<string, unknown> | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const data = await call({ action: "get", sheet, id });
    return data.record ?? null;
  } catch (err) {
    console.error("Sheets lookup error:", err);
    return null;
  }
}
