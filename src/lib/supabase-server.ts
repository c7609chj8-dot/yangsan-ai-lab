import "server-only";
import type { ApplicationInput } from "./validation.ts";
import type { InsertResult } from "./application-handler.ts";

type StorageEnvironment = { SUPABASE_URL?: string; SUPABASE_SERVER_KEY?: string };

export async function insertApplication(
  input: ApplicationInput,
  environment: StorageEnvironment = {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVER_KEY: process.env.SUPABASE_SERVER_KEY,
  },
  fetcher: typeof fetch = fetch,
): Promise<InsertResult> {
  try {
    const { SUPABASE_URL: url, SUPABASE_SERVER_KEY: key } = environment;
    if (!url || !key || key.startsWith("sb_publishable_")) return "failed";
    const endpoint = new URL(url);
    if (endpoint.protocol !== "https:" || !endpoint.hostname.endsWith(".supabase.co")
        || endpoint.username || endpoint.password || endpoint.search || endpoint.hash
        || (endpoint.pathname !== "/" && endpoint.pathname !== "")) return "failed";
    const headers: Record<string, string> = {
      apikey: key, "Content-Type": "application/json", Prefer: "return=minimal",
    };
    // New secret keys authenticate using apikey; legacy service JWTs also use Bearer.
    if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
    const response = await fetcher(new URL("/rest/v1/applications", endpoint), {
      method: "POST", headers, body: JSON.stringify(input),
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
    });
    if (response.status === 201) return "created";
    if (response.status === 409) {
      const error = await response.json();
      if (error?.code === "23505") return "duplicate";
    }
    return "failed";
  } catch {
    // Do not log credentials, raw requests, upstream bodies, or connection errors.
    return "failed";
  }
}
