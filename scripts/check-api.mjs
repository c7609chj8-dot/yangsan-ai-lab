import assert from "node:assert/strict";

const base = new URL(process.env.API_TEST_URL ?? "http://127.0.0.1:3100");
if (!["127.0.0.1", "localhost", "[::1]"].includes(base.hostname)) {
  throw new Error("This check is limited to a local server connected to an isolated practice DB.");
}
const endpoint = new URL("/api/applications", base);
const valid = { course: "ai-planning", lab_code: "LAB-100" };
async function send(label, body, expected, type = "application/json") {
  const response = await fetch(endpoint, {
    method: "POST", headers: type ? { "Content-Type": type } : {},
    body: typeof body === "string" ? body : JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const text = await response.text();
  assert.equal(response.status, expected, `${label}: expected ${expected}, received ${response.status}`);
  const payload = JSON.parse(text);
  assert.deepEqual(Object.keys(payload), ["message"]);
  assert.equal(typeof payload.message, "string");
  assert.equal(response.headers.get("cache-control"), "no-store");
  console.log(`PASS ${label}: HTTP ${response.status}`);
  return response.status;
}

const cases = [
  ["missing course", { lab_code: valid.lab_code }],
  ["empty code", { ...valid, lab_code: "" }],
  ...["LAB-12", "LAB-1234", "LAB-ABC", "ABC-123", "lab-100", " LAB-100", "LAB-100 ", "LAB-100\n"].map(lab_code => ["invalid code", { ...valid, lab_code }]),
  ["invalid course", { ...valid, course: "other" }],
  ["extra field", { ...valid, contact: "000-0000-0000" }],
  ["non-string", { ...valid, lab_code: 100 }],
  ["null object", "null"], ["array", "[]"], ["bad JSON", "{"],
];
for (const [label, body] of cases) await send(label, body, 400);
await send("oversized request", " ".repeat(1025), 413);
await send("non-JSON request", "course=ai-planning", 415, "text/plain");
const getResponse = await fetch(endpoint, { signal: AbortSignal.timeout(5000) });
assert.equal(getResponse.status, 405);
console.log("PASS no read API: HTTP 405");

if (process.argv.includes("--expect-storage-failure")) {
  await send("storage unavailable", valid, 500);
} else if (process.argv.includes("--write")) {
  // Run only on the approved isolated practice DB with these unused code pairs.
  // No cleanup/delete is performed. Use another unused group for a later rerun.
  await send("AI creation", valid, 201);
  await send("web creation", { course: "web-making", lab_code: "LAB-101" }, 201);
  await send("duplicate", valid, 409);
  await send("same code other course", { course: "web-making", lab_code: "LAB-100" }, 201);
  const statuses = await Promise.all(Array.from({ length: 4 }, async () => {
    const response = await fetch(endpoint, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course: "ai-planning", lab_code: "LAB-102" }),
      signal: AbortSignal.timeout(15000),
    });
    return response.status;
  }));
  assert.deepEqual(statuses.toSorted(), [201, 409, 409, 409]);
  console.log("PASS concurrent requests: exactly one HTTP 201 and three HTTP 409");
} else {
  console.log("NOT RUN writes: use --write only with unused codes in the approved practice DB.");
}
