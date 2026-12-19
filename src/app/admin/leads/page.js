"use client";

import { useEffect, useState } from "react";
import { trackLeadStage } from "@/components/AnalyticsConsent";

const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "converted", label: "Converted" },
  { value: "lost", label: "Lost" }
];

function LeadPipelineEditor({ lead, onSaved }) {
  const [status, setStatus] = useState(lead.status || "new");
  const [followUpAt, setFollowUpAt] = useState(lead.followUpAt ? new Date(lead.followUpAt).toISOString().slice(0, 10) : "");
  const [internalNote, setInternalNote] = useState(lead.internalNote || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function save() {
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: lead._id, status, followUpAt: followUpAt || null, internalNote })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save changes.");
      if (result.lead.status !== (lead.status || "new")) trackLeadStage(result.lead.status, result.lead.serviceInterested);
      onSaved(result.lead);
      setMessage("Saved");
    } catch (error) {
      setMessage(error.message || "Unable to save");
    } finally {
      setSaving(fal¶»§q«^