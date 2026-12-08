const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("lead CSV rows preserve the Source column before UTM fields", () => {
  const routePath = path.join(__dirname, "../src/app/api/leads/export/route.js");
  const source = fs.readFileSync(routePath, "utf8");
  assert.match(source, /"Message",\s*"Source",\s*"UTM Source"/);
  assert.match(source, /l\.message,\s*l\.source,\s*\n\s*l\.utmSource/);
});
