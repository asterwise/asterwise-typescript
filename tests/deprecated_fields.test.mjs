/**
 * Answers still work once the API stops sending deprecated fields.
 *
 * tests/fixtures/deprecated_field_responses.json holds real API answers
 * (written by asterwise-api tests/test_deprecated_fields.py) and, for each,
 * the deprecated fields the API will stop sending. Each answer is served by a
 * local HTTP server and fetched through the real SDK function, as sent today
 * and without those fields. The types must call every deprecated field
 * optional, so code written against them handles its absence.
 */
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import * as sdk from "../dist/index.js";

const fixture = JSON.parse(readFileSync(new URL("./fixtures/deprecated_field_responses.json", import.meta.url), "utf8"));
const types = readFileSync(new URL("../src/types.gen.ts", import.meta.url), "utf8");

const camel = (s) => s.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());

function walk(node, parts, found) {
  if (!parts.length) return;
  const [head, ...rest] = parts;
  if (head === "*") {
    for (const value of Object.values(node)) walk(value, rest, found);
    return;
  }
  const isList = head.endsWith("[]");
  const key = isList ? head.slice(0, -2) : head;
  if (node === null || typeof node !== "object" || !(key in node)) return;
  if (!rest.length) found.push([node, key]);
  else if (isList) for (const item of node[key]) walk(item, rest, found);
  else walk(node[key], rest, found);
}

/** The answer without the fields at `paths` (a.b, a[].b, a.*.b), and how many were taken out. */
function strip(body, paths) {
  const out = structuredClone(body);
  let removed = 0;
  for (const path of paths) {
    const found = [];
    walk(out, path.split("."), found);
    for (const [parent, key] of found) {
      delete parent[key];
      removed += 1;
    }
  }
  return [out, removed];
}

let server;
let baseUrl;
const state = {};

before(async () => {
  server = createServer((req, res) => {
    req.on("data", () => {});
    req.on("end", () => {
      state.method = req.method;
      state.path = new URL(req.url, "http://x").pathname;
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(state.body));
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const client = () => sdk.createClient(sdk.createConfig({ baseUrl, auth: "test" }));

describe("answers without deprecated fields", () => {
  it("the fixture covers every field the API will remove", () => {
    const paths = new Set(fixture.cases.flatMap((c) => c.strip));
    for (const p of ["data.breakdown", "data.max_per_koota", "data.origins", "data.crystals[].origins"]) {
      assert.ok(paths.has(p), p);
    }
  });

  it("every @deprecated property in the generated types is optional", () => {
    const props = [...types.matchAll(/@deprecated\s*\*\/\s*([A-Za-z0-9_]+)(\??):/g)];
    assert.ok(props.length >= 6, `found ${props.length} deprecated properties`);
    const required = props.filter((m) => m[2] !== "?").map((m) => m[1]);
    assert.deepEqual(required, []);
  });

  for (const c of fixture.cases) {
    for (const withoutDeprecated of [false, true]) {
      it(`${c.id} (${withoutDeprecated ? "deprecated fields removed" : "as sent today"})`, async () => {
        const [stripped, removed] = strip(c.response, c.strip);
        if (withoutDeprecated) assert.ok(removed, `${c.id}: the fixture answer holds none of ${c.strip}`);
        state.body = withoutDeprecated ? stripped : c.response;

        const fn = sdk[camel(c.operation_id)];
        assert.equal(typeof fn, "function", `no SDK function for ${c.operation_id}`);
        const options = { client: client(), throwOnError: true };
        if (c.body) options.body = c.body;
        if (Object.keys(c.path_params).length) options.path = c.path_params;
        const res = await fn(options);

        assert.equal(state.method, c.method);
        assert.equal(state.path, c.path);
        assert.equal(res.response.status, 200);
        assert.deepEqual(res.data, state.body);
      });
    }
  }
});
