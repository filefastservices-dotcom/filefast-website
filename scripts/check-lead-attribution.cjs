const fs = require("node:fs");
const path = require("node:path");
const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const checks = [
  ["src/components/LeadForm.jsx", ["utm_source", "utm_medium", "utm_campaign", "landingPage: window.location.pathname", "referrerHost", "required checked={form.consent}", "adsMeasurementConsent: form.adsMeasurementConsent", "consent: form.consent", "Response timeline", "value={form.timeline}"]],
  ["src/app/api/leads/route.js", ["utmSource", "utmMedium", "utmCampaign", "startsWith(\"//\")", "referrerHost", "body?.consent !== true", "adsMeasurementConsent", "adsMeasurementConsentAt", "consentAt: new Date()", "consentVersion", "allowedTimelines", "timelineScore", "timeline"]],
  ["src/models/Lead.js", ["utmSource", "utmMedium", "utmCampaign", "utmContent", "utmTerm", "gclid", "gbraid", "wbraid", "msclkid", "adsMeasurementConsent", "adsMeasurementConsentAt", "landingPage", "referrerHost", "consent", "consentAt", "consentVersion", "timeline"]],
  ["src/app/admin/leads/page.js", ["Campaign", "Landing page", "lead.utmCampaign", "lead.landingPage", "lead.timeline"]],
  ["src/app/api/admin/analytics/route.js", ["await requireAdmin(req)", "byCampaign", "byLandingPage", "utmCampaign", "landingPage"]],
  ["src/app/admin/analytics/page.js", ["fetch(\"/api/admin/analytics\")", "Enquiries by campaign", "Top landing pages"]],
  ["src/app/api/leads/export/route.js", ["UTM Source", "UTM Campaign", "Landing Page", ¶»§q«^