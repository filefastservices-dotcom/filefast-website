import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { requireAdmin } from "@/lib/requireAdmin";

function csvCell(value) {
  let text = String(value ?? "").replace(/\r?\n/g, " ");
  if (/^[\t ]*[=+@-]/.test(text)) text = "'" + text;
  return `"${text.replace(/"/g, '""')}"`;
}

function toCSV(leads) {
  const headers = ["Name", "Mobile", "Email", "Business Name", "Business Type", "Business Country", "Preferred Contact", "Target Country", "Sales Channel", "Annual Sales Band", "Response Timeline", "Engagement Frequency", "Monthly Work Volume", "Service Interested", "Message", "Source", "UTM Source", "UTM Medium", "UTM Campaign", "UTM Content", "UTM Term", "Landing Page", "Referrer Host", "Date", "Enquiry Consent", "Consent Recorded At", "Consent Notice Version", "Lead Status", "Follow-up Date", "Internal Note", "Lead Score", "Lead Priority", "First Response At", "Google Click ID", "Google Braid ID", "Google Web Braid ID", "Microsoft Click ID", "Ad Measurement Consent", "Ad Measurement Consent At"];
  const rows = leads.map((l) => [
    l.name, l.mobile, l.email, l.businessName, l.businessType, l.businessCountry, l.preferredContact, l.targetCountry, l.salesChannel, l.salesVolume, l.timeline, l.engagementFrequency, l.monthlyVolume, l.serviceInterested, l.message, l.source,
    l.utmSource, l.utmMedium, l.utmCampaign, l.utmContent, l.utmTerm,
    l.landingPage, l.referrerHost, new Date(l.createdAt).toLocaleString("en-IN"), l.consent === true ? "Recorded" : "Not captured", l.consentAt ? new Date(l.consentAt).toLocaleString("en-IN") : "", l.consentVersion, l.status || "new", l.followUpAt ? new Date(l.followUpAt).toLocaleDateString("en-IN") : "", l.internalNote, l.leadScore || 0, l.leadPriority || "standard", l.firstResponseAt ? new Date(l.firstResponseAt).toLocaleString("en-IN") : "", l.gclid, l.gbraid, l.wbraid, l.msclkid, l.adsMeasurementConsent === true ? "Opted in" : "No opt-in", l.adsMeasurementConsentAt ? new Date(l.adsMeasurementConsentAt).toLocaleString("en-IN") : ""
  ]);
  return [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

function buildLeadQuery(params) {
  const query = {};
  const search = (params.get("search") || "").slice(0, 100);
  const service = (params.get("service") || "").slice(0, 120);
  const status = (params.get("status") || "").slice(0, 20);
  const priority = (params.get("priority") || "").slice(0, 20);
  const campaign = (params.get("campaign") || "").slice(0, 160);

  if (service) query.serviceInterested = service;
  if (["new", "contacted", "qualified", "converted", "lost"].includes(status)) query.status = status;
  if (["high", "standard"].includes(priority)) query.leadPriority = priority;

  const clauses = [];
  if (campaign) {
    const safeCampaign = campaign.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    clauses.push({ $or: [
      { utmCampaign: { $regex: safeCampaign, $options: "i" } },
      { utmSource: { $regex: safeCampaign, $options: "i" } }
    ] });
  }
  if (search) {
    const safeSearch = search.replace(/[^a-zA-Z0-9 @+._-]/g, "").replace(/[.+]/g, "\\$&");
    clauses.push({ $or: [
      { name: { $regex: safeSearch, $options: "i" } },
      { mobile: { $regex: safeSearch, $options: "i" } },
      { email: { $regex: safeSearch, $options: "i" } }
    ] });
  }
  if (clauses.length === 1) Object.assign(query, clauses[0]);
  if (clauses.length > 1) query.$and = clauses;
  return query;
}

export async function GET(req) {
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const query = buildLeadQuery(searchParams);
    const total = await Lead.countDocuments(query);
    const leads = await Lead.find(query).sort({ createdAt: -1 }).limit(5000).lean();
    const csv = toCSV(leads);
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="filefast-leads-${Date.now()}.csv"`,
        "X-Export-Count": String(leads.length),
        "X-Export-Total": String(total),
        "X-Export-Limit-Reached": total > leads.length ? "true" : "false"
      }
    });
  } catch (error) {
    console.error("Lead export failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "Unable to export leads." }, { status: 503 });
  }
}
