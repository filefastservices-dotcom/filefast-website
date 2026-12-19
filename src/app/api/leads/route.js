import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { requireAdmin } from "@/lib/requireAdmin";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SERVICE_LENGTH = 120;
const MAX_BUSINESS_NAME_LENGTH = 120;
const MAX_BUSINESS_TYPE_LENGTH = 80;
const MAX_COUNTRY_LENGTH = 100;
const MAX_CONTACT_METHOD_LENGTH = 30;
const MAX_SALES_CHANNEL_LENGTH = 80;
const MAX_SALES_VOLUME_LENGTH = 80;
const MAX_MESSAGE_LENGTH = 2000;

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

// Public: accept consultation requests without exposing stored lead records.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  // Hidden honeypot helps filter simple automated spam submissions.
  if (cleanText(body?.website, 200)) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const name = cleanText(body?.name, MAX_NAME_LENGTH);
  const mobile = cleanText(body?.mobile, 30);
  const email = cleanText(body?.email, MAX_EMAIL_LENGTH);
  const serviceInterested = cleanText(body?.serviceInterested, MAX_SERVICE_LENGTH);
  const businessName = cleanText(body?.businessName, MAX_BUSINESS_NAME_LENGTH);
  const businessType = cleanText(body?.businessType, MAX_BUSINESS_TYPE_LENGTH);
  const businessCountry = cleanText(body?.businessCountry, MAX_COUNTRY_LENGTH);
  const preferredContact = ["WhatsApp", "Phone call", "Email"].includes(body?.preferredContact) ? body.preferredContact : "WhatsApp";
  const targetCountry = cleanText(body?.targetCountry, MAX_COUNTRY_LENGTH);
  const salesChannel = cleanText(body?.salesChannel, MAX_SALES_CHANNEL_LENGTH);
  const salesVolume = cleanText(body?.salesVolume, MAX_SALES_VOLUME_LENGTH);
  const allowedTimelines = ["Urgent — notice or statutory deadline", "Within 7 days", "This month", "Planning ahead", "Not sure yet"];
  const timeline = allowedTimelines.includes(body?.timeline) ? body.timeline : "";
  const allowedFrequencies = ["One-time requirement", "Monthly ongoing support", "Quarterly recurring support", "Annual filing / annual compliance", "Project-based work", "Not sure yet"];
  const engagementFrequency = allowedFrequencies.includes(body?.engagementFrequency) ? body.engagementFrequency : "";
  const allowedMonthlyVolumes = ["Up to 25", "26–100", "101–500", "More than 500", "Not sure"];
  const monthlyVolume = allowedMonthlyVolumes.includes(body?.monthlyVolume) ? body.monthlyVolume : "";
  const message = cleanText(body?.message, MAX_MESSAGE_LENGTH);
  const source = cleanText(body?.source, 300) || "website";
  const utmSource = cleanText(body?.utmSource, 120);
  const utmMedium = cleanText(body?.utmMedium, 120);
  const utmCampaign = cleanText(body?.utmCampaign, 160);
  const utmContent = cleanText(body?.utmContent, 160);
  const utmTerm = cleanText(body?.utmTerm, 160);
  const gclid = cleanText(body?.gclid, 200);
  const gbraid = cleanText(body?.gbraid, 200);
  const wbraid = cleanText(body?.wbraid, 200);
  const msclkid = cleanText(body?.msclkid, 200);
  const adsMeasurementConsent = body?.adsMeasurementConsent === true;
  const landingPageRaw = cleanText(body?.landingPage, 300);
  const landingPage = landingPageRaw.startsWith("/") && !landingPageRaw.startsWith("//") ? landingPageRaw.split(/[?#]/)[0] : "";
  const referrerHost = cleanText(body?.referrerHost, 120).replace(/[^a-zA-Z0-9.-]/g, "");
  const mobileDigits = mobile.replace(/\D/g, "");

  if (name.length < 2) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  if (mobileDigits.length < 7 || mobileDigits.length > 15) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (body?.consent !== true) return NextResponse.json({ error: "Please confirm that FileFast may use your details to respond to this enquiry." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email address or leave it blank." }, { status: 400 });

  const intentText = (serviceInterested + " " + message + " " + businessName + " " + businessType + " " + targetCountry).toLowerCase();
  const highIntent = /urgent|notice|suspended|cancelled|registration|monthly|regular filing|consultation|quotation|quote|deadline|penalty|appeal|refund/.test(intentText);
  const timelineScore = timeline === "Urgent — notice or statutory deadline" ? 20 : timeline === "Within 7 days" ? 15 : timeline === "This month" ? 8 : 0;
  const frequencyScore = engagementFrequency === "Monthly ongoing support" ? 15 : engagementFrequency === "Quarterly recurring support" ? 10 : engagementFrequency === "Annual filing / annual compliance" ? 5 : engagementFrequency === "Project-based work" ? 5 : 0;
  const volumeScore = monthlyVolume && monthlyVolume !== "Not sure" ? 10 : 0;
  const leadScore = Math.min(100, (serviceInterested ? 15 : 0) + (businessName || businessType ? 10 : 0) + (message.length >= 120 ? 20 : message.length >= 40 ? 10 : 0) + (email ? 5 : 0) + (targetCountry ? 5 : 0) + (salesVolume && salesVolume !== "Prefer not to say" ? 5 : 0) + frequencyScore + volumeScore + timelineScore + (highIntent ? 15 : 0));
  const leadPriority = leadScore >= 65 ? "high" : "standard";

  try {
    await connectDB();
    const lead = await Lead.create({ name, mobile, email, businessName, businessType, businessCountry, preferredContact, targetCountry, salesChannel, salesVolume, timeline, engagementFrequency, monthlyVolume, serviceInterested, message, utmSource, utmMedium, utmCampaign, utmContent, utmTerm, gclid, gbraid, wbraid, msclkid, adsMeasurementConsent, adsMeasurementConsentAt: adsMeasurementConsent ? new Date() : null, landingPage, referrerHost, leadScore, leadPriority, consent: true, consentAt: new Date(), consentVersion: "2026-11-23-v1" });
    const reference = `FF-${String(lead._id).slice(-8).toUpperCase()}`;
    return NextResponse.json({ success: true, reference }, { status: 201 });
  } catch (error) {
    console.error("Lead submission failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "We could not save your request right now. Please contact us by WhatsApp or phone." }, { status: 503 });
  }
}

// Admin only: search and page through the lead database without loading every record.
export async function GET(req) {
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const search = (searchParams.get("search") || "").slice(0, 100);
    const service = (searchParams.get("service") || "").slice(0, MAX_SERVICE_LENGTH);
    const status = (searchParams.get("status") || "").slice(0, 20);
    const priority = (searchParams.get("priority") || "").slice(0, 20);
    const campaign = (searchParams.get("campaign") || "").slice(0, 160);
    const page = Math.max(1, Math.min(100000, Number.parseInt(searchParams.get("page") || "1", 10) || 1));
    const limit = Math.max(10, Math.min(100, Number.parseInt(searchParams.get("limit") || "50", 10) || 50));
    const query = {};
    if (service) query.serviceInterested = service;
    if (["new", "contacted", "qualified", "converted", "lost"].includes(status)) query.status = status;
    if (["high", "standard"].includes(priority)) query.leadPriority = priority;
    if (campaign) query.$or = [
      { utmCampaign: { $regex: campaign.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      { utmSource: { $regex: campaign.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }
    ];
    if (search) {
      const safeSearch = search.replace(/[^a-zA-Z0-9 @+._-]/g, "").replace(/[.+]/g, "\\$&");
      const searchClause = { $or: [
        { name: { $regex: safeSearch, $options: "i" } },
        { mobile: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } }
      ] };
      if (query.$or) query.$and = [searchClause, { $or: query.$or }];
      else query.$or = searchClause.$or;
      if (query.$and) delete query.$or;
    }
    const total = await Lead.countDocuments(query);
    const pages = Math.max(1, Math.ceil(total / limit));
    const currentPage = Math.min(page, pages);
    const leads = await Lead.find(query).sort({ createdAt: -1 }).skip((currentPage - 1) * limit).limit(limit).lean();
    return NextResponse.json({ leads, pagination: { page: currentPage, limit, total, pages } });
  } catch (error) {
    console.error("Lead list failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "Unable to load leads." }, { status: 503 });
  }
}

// Admin only: update a lead's pipeline status and internal follow-up details.
export async function PATCH(req) {
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid update." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Please submit a valid update." }, { status: 400 });
  }

  const id = cleanText(body.id, 40);
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid lead reference." }, { status: 400 });
  }

  const allowedStatuses = ["new", "contacted", "qualified", "converted", "lost"];
  const update = {};
  if (Object.prototype.hasOwnProperty.call(body, "status")) {
    if (!allowedStatuses.includes(body.status)) {
      return NextResponse.json({ error: "Choose a valid lead status." }, { status: 400 });
    }
    update.status = body.status;
    update.statusUpdatedAt = new Date();
  }
  if (Object.prototype.hasOwnProperty.call(body, "internalNote")) {
    update.internalNote = cleanText(body.internalNote, 1200);
  }
  if (Object.prototype.hasOwnProperty.call(body, "followUpAt")) {
    if (body.followUpAt === null || body.followUpAt === "") {
      update.followUpAt = null;
    } else if (typeof body.followUpAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.followUpAt)) {
      const parsed = new Date(body.followUpAt + "T00:00:00.000Z");
      if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== body.followUpAt) {
        return NextResponse.json({ error: "Enter a valid follow-up date." }, { status: 400 });
      }
      update.followUpAt = parsed;
    } else {
      return NextResponse.json({ error: "Enter a valid follow-up date." }, { status: 400 });
    }
  }
  if (!Object.keys(update).length) {
    return NextResponse.json({ error: "No changes were provided." }, { status: 400 });
  }

  try {
    await connectDB();
    const currentLead = await Lead.findById(id).select("firstResponseAt").lean();
    if (!currentLead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    if (body.status === "contacted" && !currentLead.firstResponseAt) update.firstResponseAt = new Date();
    const lead = await Lead.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true }).lean();
    if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error("Lead update failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "Unable to update this lead." }, { status: 503 });
  }
}
