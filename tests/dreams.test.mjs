/**
 * dreamInterpret (POST /v1/dreams/interpret), tested against a real HTTP
 * server: the request the SDK sends and the answer it hands back.
 */
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createClient, createConfig, dreamInterpret } from "../dist/index.js";

const SNAKE = {
  label: "Snake", slug: "snake", name: "Snake", aliases: ["snakes", "serpent"], category: "animals",
  traditional_meaning: "A warning of hidden trouble.", jungian_meaning: "Transformation and renewal.",
  jungian_archetype: "Shadow", jungian_archetype_id: "shadow", jungian_archetype_label: "Shadow",
  vedic_meaning: "Being bitten by a snake brings wealth.", vedic_in_texts: true, vedic_auspicious: true,
  traditions_agree: "conflict", traditions_agree_label: "Conflict", emotional_tone: "warning",
  emotional_tone_label: "Warning", themes: ["danger", "renewal"],
  context_variants: [{ context: "Killing a snake", meaning: "You overcome a rival." }],
  related_symbols: ["serpent-bite", "lizard", "dragon", "worm"],
};

const ANSWER = {
  symbols_found: 1,
  matches: [{
    slug: "snake", name: "Snake", label: "Snake", matched_words: ["snake"], word_position: 3,
    matching_situations: [{ context: "Killing a snake", meaning: "You overcome a rival." }], symbol: SNAKE,
  }],
  tone_counts: { warning: 1 },
};

let server;
let baseUrl;
const seen = {};

before(async () => {
  server = createServer((req, res) => {
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; });
    req.on("end", () => {
      seen.method = req.method;
      seen.path = req.url;
      seen.auth = req.headers.authorization;
      seen.contentType = req.headers["content-type"];
      seen.body = raw ? JSON.parse(raw) : null;
      const ok = Boolean(seen.body?.text);
      res.writeHead(ok ? 200 : 422, { "Content-Type": "application/json" });
      res.end(JSON.stringify(ok
        ? { success: true, message: "success", data: ANSWER }
        : { success: false, error: "validation_error", message: "text is required" }));
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

const client = () => createClient(createConfig({ baseUrl, auth: "good" }));

describe("dreamInterpret", () => {
  it("POSTs the dream as JSON and returns the symbols found", async () => {
    const res = await dreamInterpret({
      client: client(),
      body: { text: "I was killing a snake in a garden", max_symbols: 5 },
    });
    assert.equal(seen.method, "POST");
    assert.equal(seen.path, "/v1/dreams/interpret");
    assert.equal(seen.auth, "Bearer good");
    assert.equal(seen.contentType, "application/json");
    assert.deepEqual(seen.body, { text: "I was killing a snake in a garden", max_symbols: 5 });

    assert.equal(res.response.status, 200);
    const data = res.data.data;
    assert.deepEqual(data, ANSWER);
    assert.equal(data.matches[0].symbol.traditional_meaning, "A warning of hidden trouble.");
    assert.deepEqual(data.matches[0].matching_situations.map((s) => s.context), ["Killing a snake"]);
  });

  it("returns the error body for a rejected request, or throws with throwOnError", async () => {
    const res = await dreamInterpret({ client: client(), body: { text: "" } });
    assert.equal(res.response.status, 422);
    assert.equal(res.error.error, "validation_error");
    await assert.rejects(dreamInterpret({ client: client(), body: { text: "" }, throwOnError: true }));
  });
});
