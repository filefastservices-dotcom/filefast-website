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
  const headers = ["Name", "Mobile", "Email", "Business Name", "Business Type", "Business Country", "Preferred Contact", "Target Country", "Sales Channel", "Annual Sales Band", "Response Timeline", "Service Interested", "Message", "Source", "UTM Source", "UTM Medium", "UTM Campaign", "UTM Content", "UTM Term", "Landing Page", "Referrer Host", "Date", "Enquiry Consent", "Consent Recorded At", "Consent Notice Version", "Lead Status", "Follow-up Date", "Internal Note", "Lead Score", "Lead Priority", "First Response At", "Google Click ID", "Google Braid ID", "Google Web Braid ID", "Microsoft Click ID", "Ad Measurement Consent", "Ad Measurement Consent At"];
  const rows = leads.map((l) => [
    l.name, l.mobile, l.email, l.businessName, l.businessType, l.businessCountry, l.preferredContact, l.targetCountry, l.salesChannel, l.salesVolume, l.timeline, l.serviceInterested, l.message, l.source,
    l.utmSource, l.utmMedium, l.utmCampaign, l.utmContent, l.utmTerm,
    l.landingPage, l.referrerHost, new Date(l.createdAt).toLocaleString("en-IN"), l.consent === true ? "Recorded" : "Not captured", l.consentAt ? new Da¶»§q«^