// Self-check for POST /api/contact. Run against a started server:
//   npm run dev            (or)  npm run build && npm start
//   npm run check:contact  (BASE_URL defaults to http://127.0.0.1:3000)
import assert from "node:assert/strict";

const base = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");

const headers = (ip) => ({ "Content-Type": "application/json", "x-forwarded-for": ip });

const postJson = (body, ip) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: headers(ip), body: JSON.stringify(body) });

const postRaw = (body, ip) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: headers(ip), body });

const valid = {
  name: "API Self Check",
  email: "check@example.com",
  company: "Centryx",
  service: "not-sure",
  message: "This is a self-check submission for the contact form endpoint.",
  website: "",
};

let res = await postRaw("not json", "203.0.113.1");

assert.equal(res.status, 400, "malformed JSON should be rejected");

console.log("ok  malformed body -> 400");

res = await postJson({ name: "A", email: "bad", service: "nope", message: "short" }, "203.0.113.2");

assert.equal(res.status, 400, "invalid fields should be rejected");

const invalidBody = await res.json();

assert.equal(invalidBody.ok, false);

assert.ok(invalidBody.fields.length >= 3, "field errors should be listed");

console.log("ok  invalid fields -> 400");

res = await postJson({ ...valid, website: "http://spam.example" }, "203.0.113.3");

assert.equal(res.status, 200, "honeypot should pretend success");

console.log("ok  honeypot -> 200");

res = await postJson(valid, "203.0.113.4");

assert.ok([201, 503].includes(res.status), `expected 201 (DB configured) or 503 (DB not configured), got ${res.status}`);

console.log(`ok  valid submission -> ${res.status}${res.status === 503 ? " (MONGODB_URI not set; expected in local check)" : ""}`);

const statuses = [];

for (let i = 0; i < 6; i += 1) {
  const response = await postJson(valid, "203.0.113.5");

  statuses.push(response.status);
}

assert.equal(statuses.at(-1), 429, "sixth request from one IP should be rate limited");

console.log(`ok  rate limit -> ${statuses.join(", ")}`);

console.log("contact API self-check passed");
