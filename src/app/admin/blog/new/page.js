import BlogForm from "@/components/admin/BlogForm";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const EDITORIAL_ROOT = path.join(process.cwd(), "content", "editorial-backlog");

async function loadEditorialRecord(slug) {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const files = (await readdir(EDITORIAL_ROOT))
      .filter((name) => /^phase-\d+\.json$/.test(name))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    for (const file of files) {
      const records = JSON.parse(await readFile(path.join(EDITORIAL_ROOT, file), "utf8"));
      if (!Array.isArray(records)) continue;
      const record = records.find((item) => item.slug === slug);
      if (record) return record;
    }
  } catch (error) {
    console.error("Could not load editorial source record:", error?.message);
  }
  return null;
}

function makeSlug(value = "") {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 150);
}

export default async function NewBlogPage({ searchParams }) {
  const params = await searchParams;
  const requestedSlug = typeof params?.slug === "string" ? makeSlug(params.slug) : "";
  const editorialRecord = await loadEditorialRecord(requestedSlug);
  const title = typeof params?.title === "string" ? params.title.slice(0, 120) : "";
  const slug = requestedSlug || makeSlug(title);
  const category = typeof params?.category === "string" ? params.category.slice(0, 80) : "GST";
  const primaryKeyword = typeof params?.keyword === "string" ? params.keyword.slice(0, 160) : String(editorialRecord?.primaryKeyword || editorialRecord?.keyword || "").slice(0, 160);
  const sourceList = typeof params?.sources === "string" ? params.sources.split(/\r?\n/).filter((value) => value.startsWith("https://")) : [];
  const source = typeof params?.source === "string" && params.source.startsWith("https://") ? params.source : "";
  const fallbackSources = [editorialRecord?.sourceAuthority, ...(Array.isArray(editorialRecord?.sourceAuthorities) ? editorialRecord.sourceAuthorities : [])]
    .filter((value) => {
      try { return new URL(value).protocol === "https:"; } catch { return false; }
    });
  const sourceReferences = sourceList.length ? sourceList.join("\n") : (source || fallbackSources.join("\n"));
  const relatedKeywords = typeof params?.relatedKeywords === "string"
    ? [...new Set(params.relatedKeywords.split(",").map((value) => value.trim()).filter(Boolean))].slice(0, 20)
    : (Array.isArray(editorialRecord?.relatedKeywords) ? editorialRecord.relatedKeywords : (Array.isArray(editorialRecord?.keywords) ? editorialRecord.keywords : [])).slice(0, 20);
  const outlineItems = typeof params?.outline === "string"
    ? params.outline.split(/\r?\n/).map((value) => value.trim()).filter(Boolean).slice(0, 12)
    : [];
  const readerQuestion = typeof params?.readerQuestion === "string" ? params.readerQuestion.slice(0, 300) : "";
  const targetAudience = typeof params?.audience === "string" ? params.audience.slice(0, 160) : "";
  const editorialAngle = typeof params?.angle === "string" ? params.angle.slice(0, 160) : "";
  const topicFocus = typeof params?.topicFocus === "string" ? params.topicFocus.slice(0, 300) : "";
  const excerpt = typeof params?.excerpt === "string" ? params.excerpt.slice(0, 150) : String(editorialRecord?.excerpt || "").slice(0, 150);
  const assignedOutline = outlineItems.length
    ? [
        "# " + title,
        "",
        "## Introduction and reader outcome",
        readerQuestion ? "Reader question: " + readerQuestion : "Explain the specific problem this article solves and what the reader should be able to do after reading.",
        targetAudience ? "Intended audience: " + targetAudience : "",
        editorialAngle ? "Editorial angle: " + editorialAngle : "",
        topicFocus ? "Topic focus: " + topicFocus : "",
        "",
        ...outlineItems.flatMap((item, index) => [
          "## Section " + (index + 1),
          item,
          "",
          "Write an original, topic-specific explanation. Identify the applicable jurisdiction and period, distinguish verified rules from assumptions, include a practical example where useful, and cite the official source supporting any legal or tax statement.",
          ""
        ]),
        "## How FileFast Global can help",
        "Describe only services relevant to this topic, define the agreed scope and explain client approval responsibilities.",
        "",
        "## Official references and publication review",
        "Add exact official laws, notifications, portal manuals or authority pages. Explain which claims each source supports and record the date checked.",
        "",
        "Disclaimer: General educational information only. Confirm current law and the facts applicable to the reader before acting."
      ].filter(Boolean).join("\n")
    : null;

  const outline = [
    "# Introduction and reader outcome",
    "",
    "Explain the reader's problem, the business context and what this guide will help the reader prepare.",
    "",
    "## 1. Define the facts, jurisdiction and period",
    "Describe the business model, taxpayer category, transaction, relevant dates and facts that affect the analysis.",
    "",
    "## 2. Explain the applicable framework",
    "Use current official guidance. Distinguish law, portal procedure, assumptions and areas requiring professional judgement.",
    "",
    "## 3. Documents and evidence checklist",
    "List the source records, invoices, agreements, portal downloads, reconciliations and proof the reader should organise.",
    "",
    "## 4. Step-by-step practical workflow",
    "Explain the preparation, review, correction, submission and record-retention workflow.",
    "",
    "## 5. Common errors and how to prevent them",
    "Give specific examples and practical controls. Avoid generic filler or unsupported tax conclusions.",
    "",
    "## 6. Practical example",
    "Add a clearly labelled hypothetical example and explain the assumptions and limitations.",
    "",
    "## 7. Final checklist and questions to verify",
    "Summarise decisions, evidence, owner responsibilities and questions to check against current official instructions.",
    "",
    "## How FileFast Global can help",
    "Describe only the relevant services and scope. Explain that fees, exclusions and client approvals are agreed before work begins.",
    "",
    "## Official references",
    "List the exact official laws, portal manuals, notifications or authority pages used and explain which claim each source supports.",
    "",
    "Disclaimer: General educational information only. Confirm the law, form, threshold, rate and due date applicable to the jurisdiction and period before acting."
  ].join("\n");

  const initialBlog = title ? {
    title,
    slug,
    category,
    primaryKeyword,
    excerpt: excerpt || `Practical ${category.toLowerCase()} guidance covering key facts, records, review steps and official requirements.`.slice(0, 150),
    content: (typeof editorialRecord?.content === "string" && editorialRecord.content.trim()) ? editorialRecord.content : (assignedOutline || outline),
    seoKeywords: relatedKeywords,
    featuredImageUrl: "",
    metaTitle: title.slice(0, 60),
    metaDescription: `A practical guide to ${primaryKeyword || title.toLowerCase()}. Prepare records, review current official instructions and understand the next steps.`.slice(0, 160),
    sourceReferences,
    isPublished: false
  } : undefined;

  return (
    <div>
      <p className="eyebrow">Website content · Editorial workflow</p>
      <h1 className="mt-1 font-display text-2xl font-semibold text-navy">{title ? "Create editorial draft" : "Write New Blog Post"}</h1>
      <p className="mt-1 max-w-3xl text-sm leading-6 text-navy/60">
        {title
          ? "This article is prefilled from an unpublished editorial assignment. The brief outline and related keywords are loaded below; replace the scaffold with original, researched content and verify official sources before publishing."
          : "Write a useful, source-backed guide. New posts are saved as unpublished drafts by default."}
      </p>
      {title ? <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
        Editorial brief loaded: <strong>{title}</strong>. This is an outline, not a completed article. The public website will not show it until you complete the article and meet the publication checks.
      </div> : null}
      <div className="mt-6">
        <BlogForm initialBlog={initialBlog} />
      </div>
    </div>
  );
}
