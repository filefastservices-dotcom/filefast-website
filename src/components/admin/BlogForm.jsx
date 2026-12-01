"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  "GST", "GST Compliance", "GST Returns", "GST Reconciliation", "GST Refunds",
  "GST Annual Return", "GST Notices", "Income Tax", "NRI Taxation", "TDS/TCS",
  "Capital Gains", "Accounting", "Business Setup", "Business Registration",
  "MSME", "FSSAI", "Licences", "Compliance", "Digital Business",
  "E-commerce Tax", "Export of Services", "International Tax", "Global Tax",
  "UK VAT", "EU VAT", "UAE VAT", "US Sales Tax", "Tax & Compliance"
];

function toSlug(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function countWords(text = "") {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const OFFICIAL_HOST_SUFFIXES = [
  "gov.in", "gov.uk", "gov", "gov.ae", "gov.au", "govt.nz", "gc.ca",
  "gouv.fr", "europa.eu", "oecd.org", "ifrs.org", "fatf-gafi.org",
  "fca.org.uk", "bis.org", "un.org"
];

function hasOfficialReference(text = "") {
  return text.split(/\r?\n/).map((value) => value.trim()).filter(Boolean).some((value) => {
    try {
      const url = new URL(value);
      const hostname = url.hostname.toLowerCase().replace(/^www\./, "");
      const trustedHost = OFFICIAL_HOST_SUFFIXES.some((suffix) =>
        hostname === suffix || hostname.endsWith("." + suffix)
      );
      return url.protocol === "https:" && !url.username && !url.password && trustedHost;
    } catch {
      return false;
    }
  });
}

export default function BlogForm({ initialBlog, blogId }) {
  const router = useRouter();
  const isEdit = Boolean(blogId);
  const [form, setForm] = useState({
    title: initialBlog?.title || "",
    slug: initialBlog?.slug || "",
    category: initialBlog?.category || CATEGORIES[0],
    excerpt: initialBlog?.excerpt || "",
    content: initialBlog?.content || "",
    featuredImageUrl: initialBlog?.featuredImageUrl || "",
    metaTitle: initialBlog?.metaTitle || "",
    metaDescription: initialBlog?.metaDescription || "",
    primaryKeyword: initialBlog?.primaryKeyword || "",
    seoKeywords: Array.isArray(initialBlog?.seoKeywords) ? initialBlog.seoKeywords.join(", ") : "",
    sourceReferences: initialBlog?.sourceReferences || "",
    isPublished: initialBlog?.isPublished ?? false
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const wordCount = useMemo(() => countWords(form.content), [form.content]);
  const referenceReady = hasOfficialReference(form.sourceReferences);
  const legacyPublishedUnchanged = Boolean(
    initialBlog?.isPublished &&
    form.content === (initialBlog.content || "") &&
    form.sourceReferences === (initialBlog.sourceReferences || "")
  );
  const publicationReady = (wordCount >= 1000 && referenceReady) || legacyPublishedUnchanged;
  const primaryKeyword = form.primaryKeyword.trim().toLowerCase();
  const metaTitleLength = form.metaTitle.trim().length;
  const metaDescriptionLength = form.metaDescription.trim().length;
  const seoChecks = [
    { label: "Primary keyword added", ok: Boolean(primaryKeyword) },
    { label: "Primary keyword appears in title", ok: Boolean(primaryKeyword && form.title.toLowerCase().includes(primaryKeyword)) },
    { label: "Primary keyword appears in meta title", ok: Boolean(primaryKeyword && form.metaTitle.toLowerCase().includes(primaryKeyword)) },
    { label: "Meta title is 30–60 characters", ok: metaTitleLength >= 30 && metaTitleLength <= 60 },
    { label: "Meta description is 120–160 characters", ok: metaDescriptionLength >= 120 && metaDescriptionLength <= 160 },
    { label: "Primary keyword appears near the start of content", ok: Boolean(primaryKeyword && form.content.slice(0, 1200).toLowerCase().includes(primaryKeyword)) },
    { label: "At least one secondary keyword", ok: Boolean(form.seoKeywords.split(",").map((value) => value.trim()).filter(Boolean).length) },
    { label: "Article has at least 1,000 words", ok: wordCount >= 1000 },
    { label: "Official HTTPS source reference supplied", ok: referenceReady }
  ];
  const seoScore = seoChecks.filter((check) => check.ok).length;

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const payload = { ...form, seoKeywords: form.seoKeywords.split(",").map((value) => value.trim()).filter(Boolean), slug: form.slug || toSlug(form.title) };
    if (payload.isPublished && !publicationReady) {
      setError(
        wordCount < 1000
          ? `This article has ${wordCount} words. Add at least ${1000 - wordCount} more words before publishing.`
          : "Add at least one HTTPS government, tax authority or regulator reference URL before publishing."
      );
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(isEdit ? `/api/blog/${blogId}` : "/api/blog", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to save blog post.");
      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  const field = "w-full rounded-lg border border-silver-dark/40 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/15";
  const label = "mb-1.5 block text-[11px] font-bold uppercase tracking-[.12em] text-navy/55";

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl space-y-6">
      <div className="grid gap-4 rounded-xl border border-silver/70 bg-white p-5 sm:grid-cols-2 sm:p-6">
        <div>
          <label className={label}>Article title</label>
          <input required value={form.title} onChange={(e) => update("title", e.target.value)} className={field} placeholder="Write a clear, specific article title" />
        </div>
        <div>
          <label className={label}>URL slug</label>
          <input value={form.slug} onChange={(e) => update("slug", e.target.value)} className={field} placeholder="Auto-generated from title when blank" />
        </div>
        <div>
          <label className={label}>Content category</label>
          <select value={form.category} onChange={(e) => update("category", e.target.value)} className={field}>
            {!CATEGORIES.includes(form.category) && form.category ? <option value={form.category}>{form.category}</option> : null}
            {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Primary SEO keyword</label>
          <input value={form.primaryKeyword} onChange={(e) => update("primaryKeyword", e.target.value)} className={field} placeholder="One primary search phrase" />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>Search excerpt</label>
          <textarea rows={2} maxLength={150} value={form.excerpt} onChange={(e) => update("excerpt", e.target.value)} className={field} placeholder="Summarise the reader benefit in 150 characters or fewer." />
          <p className="mt-1 text-right text-[10px] text-navy/45">{form.excerpt.length}/150</p>
        </div>
      </div>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.12em] text-gold-dark">Editorial workspace</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-navy">Article body</h2>
            <p className="mt-1 text-xs text-navy/55">Use descriptive headings, unique explanations, practical examples and a useful next step.</p>
          </div>
          <div className="rounded-lg bg-silver-light px-4 py-2 text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-navy/45">Word count</p>
            <p className={`font-display text-2xl font-semibold ${wordCount >= 1000 ? "text-emerald-700" : "text-navy"}`}>{wordCount.toLocaleString("en-IN")} <span className="text-xs font-medium text-navy/45">/ 1,000 minimum</span></p>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-silver-light">
          <div className={`h-full rounded-full transition-all duration-300 ${wordCount >= 1000 ? "bg-emerald-600" : "bg-gold-dark"}`} style={{ width: `${Math.min(100, wordCount / 1000 * 100)}%` }} />
        </div>
        <div className="mt-5">
          <label className={label}>Full article content</label>
          <textarea required rows={24} value={form.content} onChange={(e) => update("content", e.target.value)} className={`${field} min-h-[480px] font-mono text-[13px] leading-6`} placeholder={"# Article title\n\n## Introduction\nExplain the reader's problem and what this guide covers.\n\n## Main sections\nWrite original, specific guidance...\n\n## Practical checklist\n...\n\n## How FileFast Global can help\n...\n\n## Official references\n..."} />
        </div>
        <div className="mt-4 rounded-lg border border-silver/70 bg-silver-light/50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-navy">Draft preview</p>
              <p className="mt-1 text-[11px] text-navy/50">Preview is plain text and Markdown source; public rendering is handled by the article page.</p>
            </div>
            <button type="button" onClick={() => setShowPreview((value) => !value)} className="btn-navy-outline text-xs">{showPreview ? "Hide preview" : "Show preview"}</button>
          </div>
          {showPreview ? <pre className="mt-4 max-h-[360px] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-4 text-xs leading-6 text-navy/75">{form.content || "Your article preview will appear here."}</pre> : null}
        </div>
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[.12em] text-gold-dark">Evidence and media</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-navy">Official source references</h2>
        <p className="mt-1 text-xs leading-5 text-navy/55">Add one HTTPS URL per line. Prefer the relevant government tax authority, legislation, official form or portal manual. Verify that each page supports the article's claims.</p>
        <textarea rows={4} value={form.sourceReferences} onChange={(e) => update("sourceReferences", e.target.value)} className={`${field} mt-4 font-mono text-xs leading-5`} placeholder={"https://www.gst.gov.in/\nhttps://cbic-gst.gov.in/"} />
        <div className="mt-4">
          <label className={label}>Featured image URL (optional)</label>
          <input value={form.featuredImageUrl} onChange={(e) => update("featuredImageUrl", e.target.value)} className={field} placeholder="https://... or /images/article-cover.webp" />
        </div>
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[.12em] text-gold-dark">Search appearance</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-navy">SEO metadata</h2>
        <div className="mt-4 grid gap-4">
          <div>
            <label className={label}>Secondary SEO keywords (comma-separated)</label>
            <textarea rows={2} value={form.seoKeywords} onChange={(e) => update("seoKeywords", e.target.value)} className={field} placeholder="GST filing online, GST return checklist, input tax credit" />
            <p className="mt-1 text-[10px] text-navy/45">Add relevant variations only; avoid repetitive keyword stuffing.</p>
          </div>
          <div>
            <label className={label}>Meta title</label>
            <input maxLength={60} value={form.metaTitle} onChange={(e) => update("metaTitle", e.target.value)} className={field} placeholder="Clear title, ideally around 50–60 characters" />
            <p className="mt-1 text-right text-[10px] text-navy/45">{form.metaTitle.length}/60</p>
          </div>
          <div>
            <label className={label}>Meta description</label>
            <textarea rows={3} maxLength={160} value={form.metaDescription} onChange={(e) => update("metaDescription", e.target.value)} className={field} placeholder="Accurately describe the article and its reader benefit." />
            <p className="mt-1 text-right text-[10px] text-navy/45">{form.metaDescription.length}/160</p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.12em] text-gold-dark">Live content audit</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-navy">SEO readiness</h2>
            <p className="mt-1 text-xs text-navy/55">A practical editorial checklist, not a ranking guarantee. Review each item before publishing.</p>
          </div>
          <div className="rounded-lg bg-silver-light px-4 py-2 text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-navy/45">Checks passed</p>
            <p className="font-display text-2xl font-semibold text-navy">{seoScore}<span className="text-sm text-navy/45"> / {seoChecks.length}</span></p>
          </div>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {seoChecks.map((check) => (
            <div key={check.label} className="flex items-start gap-2 rounded-lg border border-silver/60 px-3 py-2.5 text-xs">
              <span aria-hidden="true" className={check.ok ? "font-bold text-emerald-700" : "font-bold text-amber-700"}>{check.ok ? "✓" : "○"}</span>
              <span className={check.ok ? "text-navy/75" : "text-navy/60"}>{check.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[.12em] text-gold-dark">Publication controls</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <label className="flex items-center gap-3 text-sm font-semibold text-navy">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => update("isPublished", e.target.checked)} className="h-4 w-4 accent-emerald-700" />
              Publish this article
            </label>
            <p className="mt-1 text-xs text-navy/55">Unpublished drafts are saved privately and do not appear in the public blog catalogue.</p>
          </div>
          <div className="text-right text-xs">
            <p className={wordCount >= 1000 ? "font-semibold text-emerald-700" : "text-amber-700"}>{wordCount >= 1000 ? "Word count passed" : "More original content required"}</p>
            <p className={referenceReady ? "mt-1 text-emerald-700" : "mt-1 text-amber-700"}>{referenceReady ? "HTTPS reference supplied" : "Add an official HTTPS reference"}</p>
          </div>
        </div>
        {error ? <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="submit" disabled={saving} className="btn-gold disabled:cursor-not-allowed disabled:opacity-60">{saving ? "Saving..." : form.isPublished ? "Save and publish" : isEdit ? "Save draft changes" : "Save as unpublished draft"}</button>
          <button type="button" onClick={() => router.push("/admin/blog")} className="btn-navy-outline text-xs">Cancel</button>
        </div>
        <p className="mt-3 text-[10px] leading-5 text-navy/45">Publishing requires at least 1,000 words and one HTTPS source reference. Government-specific tax facts, dates, rates and eligibility must be verified before publication.</p>
      </section>
    </form>
  );
}
