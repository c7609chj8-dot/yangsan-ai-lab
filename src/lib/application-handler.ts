import { isApplicationInput, type ApplicationInput } from "./validation.ts";
import { applicationMessages } from "./application-messages.ts";

export type InsertResult = "created" | "duplicate" | "failed";
export type InsertApplication = (input: ApplicationInput) => Promise<InsertResult>;
export const MAX_REQUEST_BYTES = 1024;

function reply(status: keyof typeof applicationMessages) {
  return Response.json({ message: applicationMessages[status] }, {
    status, headers: { "Cache-Control": "no-store" },
  });
}

export async function handleApplication(request: Request, insert: InsertApplication) {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null && /^\d+$/.test(contentLength)
      && Number(contentLength) > MAX_REQUEST_BYTES) return reply(413);
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") return reply(415);

  let input: unknown;
  try {
    if (!request.body) return reply(400);
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let length = 0;
    try {
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        length += chunk.value.byteLength;
        if (length > MAX_REQUEST_BYTES) {
          await reader.cancel().catch(() => undefined);
          return reply(413);
        }
        chunks.push(chunk.value);
      }
    } finally {
      reader.releaseLock();
    }
    const body = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.length; }
    input = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
  } catch {
    return reply(400);
  }
  if (!isApplicationInput(input)) return reply(400);
  try {
    const result = await insert({ course: input.course, lab_code: input.lab_code });
    return reply(result === "created" ? 201 : result === "duplicate" ? 409 : 500);
  } catch {
    return reply(500);
  }
}
