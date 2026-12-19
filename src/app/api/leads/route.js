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
  cons¶»§q«^