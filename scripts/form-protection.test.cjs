const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function read(relativePath) {
  return fs.readFileSync(path.join(__dirname, "..", relativePath), "utf8");
}

test("global tax enquiry preserves campaign attribution and has a honeypot", () => {
  const form = read("src/components/GlobalTaxEnquiryForm.jsx");
  const api = read("src/app/api/leads/route.js");
  assert.match(form, /name="website"/);
  assert.match(form, /new FormData\(event\.currentTarget\)\.get\("website"\)/);
  assert.match(form, /utmSource:\s*params\.get\("utm_source"\)/);
  assert.match(form, /website:\s*honeypot/);
  assert.match(api, /cleanText\(body\?\.website,\s*200\)/);
});

test("appointment form and API silently filter honeypot submissions", () => {
  const form = read("src/app/appointments/page.js");
  const api = read("src/app/api/appointments/route.js");
  assert.match(form, /name="website"/);
  assert.match(form, /new FormData\(e\.currentTarget\)\.get\("website"\)/);
  assert.match(form, /website:\s*honeypot/);
  assert.match(api, /cleanText\(body\.website,\s*200\)/);
});
