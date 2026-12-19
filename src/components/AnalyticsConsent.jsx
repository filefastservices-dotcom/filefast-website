"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

const CONSENT_KEY = "filefast_analytics_consent_v2";
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

function filterAnalyticsEvent(event) {
  try {
    const url = new URL(event.url, window.location.origin);
    const path = url.pathname;
    if (path === "/admin" || path.startsWith("/admin/") || path === "/api" || path.startsWith("/api/") || path === "/client-portal" || path.startsWith("/client-portal/")) return null;
    return { ...event, url: url.origin + url.pathname };
  } catch {
    return null;
  }
}

function updateGoogleConsent(granted) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
}

export function trackLeadGenerated(service) {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(CONSENT_KEY) !== "accepted") return;
    const serviceCategory = String(service || "unspecified").slice(0, 100);
    track("generate_lead", { service_category: serviceCategory, lead_source: "website_form" });
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        currency: "INR",
        ¶»§q«^