"use client";

import { useState } from "react";
import { trackLeadGenerated } from "@/components/AnalyticsConsent";

const SERVICE_OPTIONS = [
  "GST registration, returns, reconciliation or notice support",
  "Income tax / ITR filing or notice support",
  "TDS / TCS returns and reconciliation",
  "Company / LLP registration and MCA compliance",
  "Business licences: FSSAI, MSME, IEC, GeM or trademark",
  "Bookkeeping, bank reconciliation or monthly MIS",
  "E-commerce / marketplace GST, TCS and settlement reconciliation",
  "Payroll, EPF / ESI compliance",
  "International VAT / sales-tax coordination (UK, EU, UAE, US)",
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
    engagementFrequency: "",
    monthlyVolume: "",
    serviceInterested: defaultService || "Other / not sure",
    message: "",
    consent: false,
    adsMeasurementConsent: false
  });
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const [reference, setReference] = useState("");
  const contactMessage = encodeURIComponent(
    `Hello FileFast, I would like a consultation.\n\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email || "Not provided"}\nBusiness: ${form.businessName || "Not provided"}\nBusiness type: ${form.businessType || "Not provided"}\nBusiness country: ${form.businessCountry || "Not provided"}\nService: ${form.serviceInterested || "Not specified"}\nResponse timeline: ${form.timeline || "Not specified"}\nEngagement frequency: ${form.engagementFrequency || "Not specified"}\nMonthly work volume: ${form.monthlyVolume || "Not specified"}\nPreferred contact: ${form.preferredContact}\nTarget market: ${form.targetCountry || "Not specified"}\nSales channel: ${form.salesChannel || "Not specified"}\nAnnual sales: ${form.salesVolume || "Not specified"}\nMessage: ${form.message || "Not specified"}`
  );

  const isInternational = /global|international/i.test(form.serviceInterested || "");
  const isRecurringService = /GST|TDS|TCS|bookkeeping|bank reconciliation|monthly MIS|marketplace|e-commerce|payroll|EPF|ESI/i.test(form.serviceInterested || "");

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError("");
    setStatus("sending");

    try {
      const honeypot = new FormData(event.currentTarget).get("website") || "";
      const params = new URLSearchParams(window.location.search);
      const campaign = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
        .map((key) => [key, params.get(key)])
        .filter(([, value]) => value)
        .map(([key, value]) => `${key}=${value}`);
      let source = campaign.length ? campaign.join(" | ") : "direct / website";
      let referrerHost = "";

      if (document.referrer) {
        try {
          const referrerUrl = new URL(document.referrer);
          referrerHost = referrerUrl.hostname.slice(0, 120);
          if (!campaign.length) source = referrerHost || source;
        } catch {}
      }

      const attribution = {
        utmSource: params.get("utm_source") || "",
        utmMedium: params.get("utm_medium") || "",
        utmCampaign: params.get("utm_campaign") || "",
        utmContent: params.get("utm_content") || "",
        utmTerm: params.get("utm_term") || "",
        gclid: params.get("gclid") || "",
        gbraid: params.get("gbraid") || "",
        wbraid: params.get("wbraid") || "",
        msclkid: params.get("msclkid") || "",
        landingPage: window.location.pathname,
        referrerHost
      };

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...attribution, website: honeypot, source, consent: form.consent, adsMeasurementConsent: form.adsMeasurementConsent })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not send your request.");

      setReference(result.reference || "");
      trackLeadGenerated(form.serviceInterested);
      setStatus("success");
    } catch (error) {
      setSubmitError(error.message || "Please try again or contact us on WhatsApp.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-gold/40 bg-gold/10 p-6 text-center" role="status" aria-live="polite">
        <p className="font-display text-lg font-semibold text-navy">Thank you, {form.name || "there"}!</p>
        <p className="mt-1 text-sm text-navy/70">Your enquiry has been received{reference ? ` (reference ${reference})` : ""}. Our team will review the requirement and respond using the contact details you supplied.</p>
        <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="btn-gold" href={`https://wa.me/919444614182?text=${contactMessage}`} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a>
          <a className="btn-outline" href={`mailto:contact@filefastglobal.com?subject=${encodeURIComponent("FileFast consultation request")}&body=${contactMessage}`}>Send by email</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-navy/75">Your name
          <input required placeholder="Full name" aria-label="Your name" autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none" />
        </label>
        <label className="block text-xs font-semibold text-navy/75">Mobile number
          <input required placeholder="+91 98765 43210" aria-label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" value={form.mobile} onChange={(event) => update("mobile", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none" />
        </label>
      </div>
      <label className="block text-xs font-semibold text-navy/75">Email address <span className="font-normal text-navy/50">(optional)</span>
        <input type="email" placeholder="you@company.com" aria-label="Email address (optional)" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none" />
      </label>
      <label className="block text-xs font-semibold text-navy/75">What do you need help with?
        <select aria-label="Service you need" value={form.serviceInterested} onChange={(event) => update("serviceInterested", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none">
          <option value="">Select a service (optional)</option>
          {defaultService && !SERVICE_OPTIONS.includes(defaultService) ? <option value={defaultService}>{defaultService}</option> : null}
          {SERVICE_OPTIONS.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-navy/75">How often do you need this service? <span className="font-normal text-navy/50">(optional)</span>
          <select aria-label="Engagement frequency" value={form.engagementFrequency} onChange={(event) => update("engagementFrequency", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none">
            <option value="">Select frequency (optional)</option><option>One-time requirement</option><option>Monthly ongoing support</option><option>Quarterly recurring support</option><option>Annual filing / annual compliance</option><option>Project-based work</option><option>Not sure yet</option>
          </select>
        </label>
        {isRecurringService ? (
          <label className="block text-xs font-semibold text-navy/75">Approximate monthly invoice / transaction volume <span className="font-normal text-navy/50">(optional)</span>
            <select aria-label="Monthly work volume" value={form.monthlyVolume} onChange={(event) => update("monthlyVolume", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none">
              <option value="">Select volume (optional)</option><option>Up to 25</option><option>26–100</option><option>101–500</option><option>More than 500</option><option>Not sure</option>
            </select>
          </label>
        ) : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-navy/75">Business or organisation name <span className="font-normal text-navy/50">(optional)</span>
          <input maxLength={120} placeholder="Business name" value={form.businessName} onChange={(event) => update("businessName", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none" />
        </label>
        <label className="block text-xs font-semibold text-navy/75">Business type
          <select value={form.businessType} onChange={(event) => update("businessType", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none">
            <option value="">Select if applicable</option><option>Individual / salaried professional</option><option>Sole proprietor</option><option>Partnership / LLP</option><option>Private limited company</option><option>Startup</option><option>E-commerce seller</option><option>Overseas business</option><option>Other</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-navy/75">Business country or location
          <input maxLength={100} placeholder="e.g. India" value={form.businessCountry} onChange={(event) => update("businessCountry", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none" />
        </label>
        <label className="block text-xs font-semibold text-navy/75">Preferred contact method
          <select value={form.preferredContact} onChange={(event) => update("preferredContact", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none"><option>WhatsApp</option><option>Phone call</option><option>Email</option></select>
        </label>
      </div>
      {isInternational ? (
        <div className="rounded-lg border border-gold/30 bg-[#FFFCF4] p-4">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-gold-dark">International enquiry details</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-navy/75">Target country or market
              <select value={form.targetCountry} onChange={(event) => update("targetCountry", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm"><option value="">Select a market</option><option>United Kingdom</option><option>European Union</option><option>United Arab Emirates</option><option>United States</option><option>Multiple markets</option><option>Other</option></select>
            </label>
            <label className="block text-xs font-semibold text-navy/75">Sales channel
              <select value={form.salesChannel} onChange={(event) => update("salesChannel", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm"><option value="">Select a channel</option><option>Amazon / marketplace</option><option>Own website / Shopify</option><option>Wholesale / B2B</option><option>Physical store</option><option>Services / digital products</option><option>Multiple channels</option></select>
            </label>
          </div>
          <label className="mt-3 block text-xs font-semibold text-navy/75">Approximate annual cross-border sales
            <select value={form.salesVolume} onChange={(event) => update("salesVolume", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm"><option value="">Prefer not to say</option><option>Below ₹10 lakh equivalent</option><option>₹10–50 lakh equivalent</option><option>₹50 lakh–₹2 crore equivalent</option><option>Above ₹2 crore equivalent</option><option>Not sure</option></select>
          </label>
        </div>
      ) : null}
      <label className="block text-xs font-semibold text-navy/75">When do you need help? <span className="font-normal text-navy/50">(optional)</span>
        <select aria-label="Response timeline" value={form.timeline} onChange={(event) => update("timeline", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none">
          <option value="">Select a timeline (optional)</option><option>Urgent — notice or statutory deadline</option><option>Within 7 days</option><option>This month</option><option>Planning ahead</option><option>Not sure yet</option>
        </select>
      </label>
      <label className="block text-xs font-semibold text-navy/75">Your requirement <span className="font-normal text-navy/50">(optional)</span>
        <textarea placeholder="Briefly describe your business and requirement. Do not include passwords or OTPs." aria-label="Your requirement" rows={4} maxLength={2000} value={form.message} onChange={(event) => update("message", event.target.value)} className="mt-1 w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none" />
      </label>
      <label className="flex items-start gap-3 text-xs leading-5 text-navy/65"><input type="checkbox" required checked={form.consent} onChange={(event) => update("consent", event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#b68a36]" /><span>I agree that FileFast Global may use the details I submit to review and respond to this enquiry. This is not consent to unrelated marketing. See the <a className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</a>. Do not send passwords, OTPs or sensitive account credentials.</span></label>
      <label className="flex items-start gap-3 text-xs leading-5 text-navy/65"><input type="checkbox" checked={form.adsMeasurementConsent} onChange={(event) => update("adsMeasurementConsent", event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#b68a36]" /><span>Optional: I agree that FileFast may use my email address or phone number in a privacy-protective, hashed form and relevant ad-click identifiers to measure whether advertising leads become qualified customers. This is optional and does not affect my enquiry. See the <a className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</a>.</span></label>
      <button type="submit" disabled={status === "sending"} className="btn-gold w-full sm:w-auto" aria-live="polite">{status === "sending" ? "Sending enquiry..." : "Request my consultation"}</button>
      {status === "error" ? <div className="text-sm text-red-600" role="alert">{submitError || "Something went wrong."} <a className="font-semibold underline" href={`https://wa.me/919444614182?text=${contactMessage}`} target="_blank" rel="noopener noreferrer">Contact us on WhatsApp instead.</a></div> : null}
      <p className="text-[11px] leading-5 text-navy/45">No obligation to proceed. We will confirm scope and fees before starting any paid work.</p>
    </form>
  );
}
