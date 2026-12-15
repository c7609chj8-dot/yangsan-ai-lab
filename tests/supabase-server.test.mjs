import assert from "node:assert/strict";
import test from "node:test";
import { insertApplication } from "../src/lib/supabase-server.ts";

const input = { course: "web-making", lab_code: "LAB-002" };
const environment = { SUPABASE_URL: "https://unit-test.supabase.co", SUPABASE_SERVER_KEY: "unit-test-only" };

test("uses only an INSERT request with minimal return and no redirect forwarding", async () => {
  const result = await insertApplication(input, environment, async (url, options) => {
    assert.equal(url.toString(), "https://unit-test.supabase.co/rest/v1/applications");
    assert.equal(options.method, "POST");
    assert.equal(options.headers.Prefer, "return=minimal");
    assert.equal(options.headers.apikey, environment.SUPABASE_SERVER_KEY);
    assert.equal(options.headers.Authorization, undefined);
    assert.deepEqual(JSON.parse(options.body), input);
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    assert.ok(options.signal instanceof AbortSignal);
    return new Response(null, { status: 201 });
  });
  assert.equal(result, "created");
});

test("fails closed for missing config, public keys, and unexpected destination URLs", async () => {
  const neverFetch = async () => assert.fail("Invalid configuration must not send a request");
  for (const env of [{}, { SUPABASE_URL: environment.SUPABASE_URL },
    { ...environment, SUPABASE_SERVER_KEY: "sb_publishable_unit_test" },
    ...["http://unit-test.supabase.co", "https://example.com", "https://unit-test.supabase.co.attacker.example", "https://unit-test.supabase.co/other", "https://unit-test.supabase.co?query=1", "https://user:password@unit-test.supabase.co"].map(SUPABASE_URL => ({ ...environment, SUPABASE_URL })),
  ]) assert.equal(await insertApplication(input, env, neverFetch), "failed");
});

test("only acknowledged creation or the unique violation is mapped to success/duplicate", async () => {
  const makeResponse = (status, body) => async () => Response.json(body, { status });
  assert.equal(await insertApplication(input, environment, makeResponse(409, { code: "23505" })), "duplicate");
  for (const [status, body] of [[200, {}], [401, {}], [409, { code: "other" }], [500, {}]]) {
    assert.equal(await insertApplication(input, environment, makeResponse(status, body)), "failed");
  }
  assert.equal(await insertApplication(input, environment, async () => { throw new Error("connection failure"); }), "failed");
  assert.equal(await insertApplication(input, environment, async () => new Response("not JSON", { status: 409 })), "failed");
});
