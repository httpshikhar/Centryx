// Self-check for POST /api/contact. Run against a started server:
//   npm run dev            (or)  npm run build && npm start
//   npm run check:contact  (BASE_URL defaults to http://127.0.0.1:3000)
// Read-only by default: no MongoDB rows are written unless CHECK_DB_WRITE=1.
import assert from "node:assert/strict";

const base = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");

// Fresh IP range per run so repeated self-checks do not trip the server's rate limiter.
const runPrefix = `10.${Math.floor(Math.random() * 250) + 1}.${Math.floor(Math.random() * 250) + 1}`;

const ip = (slot) => `${runPrefix}.${slot}`;

const headers = (ip) => ({ "Content-Type": "application/json", "x-forwarded-for": ip });

const postJson = (body, ip) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: headers(ip), body: JSON.stringify(body) });

const postRaw = (body, ip) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: headers(ip), body });

const invalidPayload = { name: "A", email: "bad", service: "nope", message: "short" };

const validPayload = {
  name: "API Self Check",
  email: "self-check@centryx.invalid",
  company: "Centryx",
  service: "not-sure",
  message: "Self-check submission for the contact form endpoint.",
  website: "",
};

async function main() {
  let res = await postRaw("not json", ip(1));

  assert.equal(res.status, 400, "malformed JSON should be rejected");
  console.log("ok  malformed body -> 400");

  res = await postJson(invalidPayload, ip(2));

  assert.equal(res.status, 400, "invalid fields should be rejected");

  const invalidBody = await res.json();

  assert.equal(invalidBody.ok, false);
  assert.ok(invalidBody.fields.length >= 3, "field errors should be listed");
  console.log("ok  invalid fields -> 400");

  res = await postJson({ ...validPayload, website: "http://spam.example" }, ip(3));

  assert.equal(res.status, 200, "honeypot should pretend success");
  console.log("ok  honeypot -> 200");

  // Rate limiting runs before validation, so an invalid payload exercises it without writing rows.
  const statuses = [];

  for (let i = 0; i < 6; i += 1) {
    const response = await postJson(invalidPayload, ip(5));

    statuses.push(response.status);
  }

  assert.deepEqual(statuses, [400, 400, 400, 400, 400, 429], "sixth request from one IP should be rate limited");
  console.log(`ok  rate limit -> ${statuses.join(", ")}`);

  if (process.env.CHECK_DB_WRITE === "1") {
    res = await postJson(validPayload, ip(4));

    assert.ok([201, 503].includes(res.status), `expected 201 (DB configured) or 503 (DB not configured), got ${res.status}`);
    console.log(`ok  valid submission -> ${res.status}${res.status === 201 ? " (delete the self-check@centryx.invalid row afterwards)" : ""}`);
  } else {
    console.log("skip valid submission write check (set CHECK_DB_WRITE=1 to insert a test row)");
  }

  console.log("contact API self-check passed");
}

await main();
