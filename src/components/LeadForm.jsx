"use client";

import { useState } from "react";
import { trackLeadGenerated } from "@/components/AnalyticsConsent";

const SERVICE_OPTIONS = [
  "GST registration or return filing",
  "Income tax / ITR filing",
  "Business registration or licence",
  "Accounting & compliance",
  "Online seller / marketplace support",
  "Global VAT / international tax",
  "TDS / TCS compliance",
  "Other / not sure"
];

export default function LeadForm({ defaultService = "" }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    businessName: "",
    businessType: "",
    businessCountry: "",
    preferredContact: "WhatsApp",
    targetCountry: "",
    salesChannel: "",
    salesVolume: "",
    timeline: "",
    serviceInterested: defaultService,
    message: "",
    consent: false,
    adsMeasurementConsent: false
  });
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const [reference, setReference] = useState("");
  const contactMessage = encodeURIComponent(
    `Hello FileFast, I would like a consultation.\n\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email || "Not provided"}\nBusiness: ${form.businessName || "Not provided"}\nBusiness type: ${form.businessType || "Not provided"}\nBusiness country: ${form.businessCountry || "Not provided"}\nService: ${form.serviceInterested || "Not specified"}\nResponse timeline: ${form.timeline || "Not specified"}\nPreferred contact: ${form.preferredCon¶»§q«^