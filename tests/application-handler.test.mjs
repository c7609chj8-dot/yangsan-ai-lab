import assert from "node:assert/strict";
import test from "node:test";
import { handleApplication, MAX_REQUEST_BYTES } from "../src/lib/application-handler.ts";

const valid = { course: "ai-planning", lab_code: "LAB-001" };
function request(body = JSON.stringify(valid), headers = { "Content-Type": "application/json" }) {
  return new Request("http://localhost/api/applications", { method: "POST", body, headers });
}
const unexpectedInsert = async () => { assert.fail("Invalid requests must never reach storage"); };

test("accepts the exact two fields and reports success only after storage acknowledgment", async () => {
  const started = Promise.withResolvers();
  const stored = Promise.withResolvers();
  const pending = handleApplication(request(), async (input) => {
    assert.deepEqual(input, valid); started.resolve(); return stored.promise;
  });
  await started.promise;
  let finished = false;
  pending.then(() => { finished = true; });
  await Promise.resolve();
  assert.equal(finished, false);
  stored.resolve("created");
  const response = await pending;
  assert.equal(response.status, 201);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { message: "가상 신청이 완료되었습니다." });
});

test("rejects malformed JSON and non-object JSON", async () => {
  for (const body of ["", "{", "null", "[]", "42", '"LAB-001"']) {
    assert.equal((await handleApplication(request(body), unexpectedInsert)).status, 400);
  }
});

test("rejects missing, extra, non-string, and unnormalized fields", async () => {
  for (const body of [
    {}, { course: valid.course }, { lab_code: valid.lab_code },
    { ...valid, contact: "000-0000-0000" }, { ...valid, id: "test" },
    { ...valid, course: "other" }, { ...valid, course: [valid.course] },
    { ...valid, lab_code: 123 }, { ...valid, lab_code: null },
    ...["", "LAB-12", "LAB-1234", "LAB-ABC", "ABC-123", "lab-001", " LAB-001", "LAB-001 ", "LAB-001\n", "LAB-１２３"].map(lab_code => ({ ...valid, lab_code })),
  ]) assert.equal((await handleApplication(request(JSON.stringify(body)), unexpectedInsert)).status, 400);
});

test("rejects missing or non-JSON Content-Type", async () => {
  for (const type of [null, "text/plain", "application/x-www-form-urlencoded", "application/problem+json"]) {
    const headers = type ? { "Content-Type": type } : {};
    assert.equal((await handleApplication(request(JSON.stringify(valid), headers), unexpectedInsert)).status, 415);
  }
});

test("checks declared size before reading and independently counts actual UTF-8 bytes", async () => {
  assert.equal((await handleApplication(request("", { "Content-Type": "application/json", "Content-Length": "1025" }), unexpectedInsert)).status, 413);
  for (const headers of [{ "Content-Type": "application/json" }, { "Content-Type": "application/json", "Content-Length": "1" }]) {
    assert.equal((await handleApplication(request(" ".repeat(1025), headers), unexpectedInsert)).status, 413);
    const multibyte = JSON.stringify({ ...valid, extra: "가".repeat(350) });
    assert.equal((await handleApplication(request(multibyte, headers), unexpectedInsert)).status, 413);
  }
});

test("accepts exactly 1024 bytes with valid JSON and counts streamed chunks", async () => {
  const body = JSON.stringify(valid).padEnd(MAX_REQUEST_BYTES, " ");
  assert.equal((await handleApplication(request(body), async () => "created")).status, 201);
  let cancelled = false;
  const stream = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(700)); controller.enqueue(new Uint8Array(400)); },
    cancel() { cancelled = true; },
  });
  const streamed = new Request("http://localhost/api/applications", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: stream, duplex: "half",
  });
  assert.equal((await handleApplication(streamed, unexpectedInsert)).status, 413);
  assert.equal(cancelled, true);
});

test("rejects invalid UTF-8 without replacement decoding", async () => {
  assert.equal((await handleApplication(request(new Uint8Array([0xff])), unexpectedInsert)).status, 400);
});

test("returns duplicate and generic failure without exposing storage errors", async () => {
  assert.equal((await handleApplication(request(), async () => "duplicate")).status, 409);
  for (const insert of [async () => "failed", async () => { throw new Error("private upstream details"); }]) {
    const response = await handleApplication(request(), insert);
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { message: "신청에 실패했습니다. 다시 시도해 주세요." });
  }
});
