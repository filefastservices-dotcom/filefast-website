"use client";

import { useState } from "react";

export default function AppointmentBookingPage() {
  const [form, setForm] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    serviceRequired: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
    consent: false
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const appointmentMessage = encodeURIComponent(
    `Hello FileFast, I would like to book a consultation.\n\nName: ${form.clientName}\nPhone: ${form.clientPhone}\nEmail: ${form.clientEmail}\nService: ${form.serviceRequired || "Not specified"}\nPreferred date: ${form.preferredDate || "Not specified"}\nPreferred time: ${form.preferredTime || "Not specified"}\nNotes: ${form.notes || "Not specified"}`
  );

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const honeypot = new FormData(e.currentTarget).get("website") || "";
    setStatus("sending");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot })
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="appointment-page container-page py-14 sm:py-20">
        <div className="appointment-success mx-auto max-w-2xl rounded-xl border border-gold/40 bg-[#FFFCF4] p-8 text-center shadow-sm">
          <p className="font-display text-lg font-semibold text-navy">Appointment request received</p>
          <p className="mt-2 text-sm text-navy/70">
            Thank you! Your preferred date and time have been received. We will confirm availability before the appointment is booked.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <a className="btn-gold" href={`https://wa.me/919444614182?text=${appointmentMessage}`}>Confirm on WhatsApp</a>
            <a className="btn-outline" href={`mailto:filefast.services@gmail.com?subject=${encodeURIComponent("FileFast appointment request")}&body=${appointmentMessage}`}>Send by email</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container-page py-14 sm:py-20">
      <div className="appointment-page__panel mx-auto max-w-2xl rounded-xl border border-silver/70 bg-white p-6 shadow-sm sm:p-9">
        <p className="eyebrow text-center">Schedule a Meeting</p>
        <h1 className="mt-2 text-center font-display text-3xl font-semibold text-navy">
          Book a Focused Consultation
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-6 text-navy/70">
          Tell us what you need and a preferred time. We will confirm scope, availability and the next steps before the meeting.
        </p>

        <form onSubmit={handleSubmit} className="appointment-page__form mt-8 space-y-4">
          <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden"><label htmlFor="appointment-website">Leave this field empty</label><input id="appointment-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              aria-label="Your name" placeholder="Your Name"
              value={form.clientName}
              onChange={(e) => update("clientName", e.target.value)}
              className="rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none"
            />
            <input
              type="email"
              required
              aria-label="Email address" placeholder="Email Address"
              value={form.clientEmail}
              onChange={(e) => update("clientEmail", e.target.value)}
              className="rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          <input
            required
            aria-label="Phone number" placeholder="Phone Number"
            value={form.clientPhone}
            onChange={(e) => update("clientPhone", e.target.value)}
            className="w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none"
          />

          <select
            required
            value={form.serviceRequired}
            onChange={(e) => update("serviceRequired", e.target.value)}
            className="w-full rounded-sm border border-silver-dark/40 bg-white px-4 py-3 text-sm focus:border-gold focus:outline-none"
          >
            <option value="">Select the service you need</option>
            <option>GST registration or return filing</option>
            <option>Income tax / ITR filing</option>
            <option>Business registration or licence</option>
            <option>Accounting & compliance</option>
            <option>Global tax coordination</option>
            <option>Other / not sure</option>
          </select>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              type="date"
              min={new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10)}
              value={form.preferredDate}
              onChange={(e) => update("preferredDate", e.target.value)}
              className="rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none"
            />
            <input
              type="time"
              value={form.preferredTime}
              onChange={(e) => update("preferredTime", e.target.value)}
              className="rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          <p className="-mt-1 text-xs text-navy/60">Preferred times are in India Standard Time (IST). We will confirm the meeting before it is booked.</p>

          <textarea
            aria-label="Additional notes" placeholder="Additional Notes (optional)"
            rows={4}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            className="w-full rounded-sm border border-silver-dark/40 px-4 py-3 text-sm focus:border-gold focus:outline-none"
          />

          <label className="flex items-start gap-3 text-xs leading-5 text-navy/65"><input type="checkbox" required checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#b68a36]" /><span>I agree that FileFast Global may use the details I submit to review and respond to this appointment request. This is not consent to unrelated marketing. See the <a className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</a>. Do not include passwords, OTPs or sensitive account credentials.</span></label>

          <button type="submit" disabled={status === "sending"} className="btn-gold w-full">
            {status === "sending" ? "Sending..." : "Request appointment"}
          </button>

          {status === "error" && (
            <div className="text-sm text-red-600">
              Something went wrong. <a className="font-semibold underline" href={`https://wa.me/919444614182?text=${appointmentMessage}`}>Book on WhatsApp instead.</a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
