"use client";

import { useState } from "react";
import { trackLeadGenerated } from "@/components/AnalyticsConsent";

const countries = ["United Kingdom", "European Union", "United Arab Emirates", "United States", "Other country"];
const channels = ["Amazon / marketplace", "Own website / Shopify", "Wholesale / B2B", "Physical store", "Services / digital products", "Multiple channels"];
const helpOptions = ["VAT / sales-tax registration", "VAT / sales-tax return filing", "OSS / IOSS", "Nexus / taxability assessment", "Ongoing accounting and compliance", "Market-entry planning", "Not sure â€” assess my requirements"];
const inputClass = "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-gold focus:ring-2 focus:ring-gold/20";
const labelClass = "mb-2 block text-sm font-semibold text-navy";

export default function GlobalTaxEnquiryForm() {
  const [step, setStep] = useState(1);
  const [countriesSelected, setCountriesSelected] = useState([]);
  const [channelsSelected, setChannelsSelected] = useState([]);
  const [helpSelected, setHelpSelected] = useState([]);
  const [details, setDetails] = useState({ businessName: "", businessCountry: "", entityType: "Company / LLP", productType: "Physical goods", stockLocations: "", salesVolume: "Not sure", timeline: "", name: "", mobile: "", email: "", preferredContact: "WhatsApp", consent: false });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");¶»§q«^