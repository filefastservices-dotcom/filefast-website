import { NextResponse } from "next/server";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/requireAdmin";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ROOT = path.join(process.cwd(), "content", "editorial-backlog");
const KEYWORD_FILE = path.join(process.cwd(), "content", "seo", "keyword-research-targets.json");

function countWords(value = "") {
  return String(value).trim().split(/\s+/).filter(Boolean).length;
}

export async function GET(req) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  try {
    await connectDB();
    const blogRecords = await Blog.find({}, "title slug category content metaTitle metaDescription primaryKeyword seoKeywords sourceReferences isPublished").lean();
    const keywordOwners = new Map();
    const recordsById = new Map(blogRecords.map((post) => [String(post._id), post]));
    const articleAudit = blogRecords.map((post) => {
      const words = countWords(post.content || "");
      const primaryKeyword = String(post.primaryKeyword || "").trim();
      const normalizedKeyword = primaryKeyword.toLocaleLowerCase().replace(/\s+/g, " ");
      if (normalizedKeyword) {
        const owners = keywordOwners.get(normalizedKeyword) || [];
        owners.push({ id: String(post._id), title: post.title, slug: post.slug, isPublished: post.isPublished === true });
        keywordOwners.set(normalizedKeyword, owners);
      }
      const issues = [];
      if (!String(post.metaTitle || "").trim()) issues.push("Add a meta title");
      if (!String(post.metaDescription || "").trim()) issues.push("Write a meta description");
      if (!primaryKeyword) issues.push("Assign a primary keyword");
      if (!String(post.sourceReferences || "").split(/\r?\n/).some((value) => { try { return new URL(value.trim()).protocol === "https:"; } catch { return false; } })) issues.push("Add an HTTPS source");
      if (words < 1000) issues.push(`Expand article by ${1000 - words} words`);
      return { id: String(post._id), title: post.title, slug: post.slug, isPublished: post.isPublished === true, wordCount: words, issues };
    });
    const titleOwners = new Map();
    const descriptionOwners = new Map();
    for (const post of blogRecords) {
      const title = String(post.metaTitle || "").trim().toLocaleLowerCase();
      const description = String(post.metaDescription || "").trim().toLocaleLowerCase();
      if (title) titleOwners.set(title, [...(titleOwners.get(title) || []), { id: String(post._id), title: post.title, slug: post.slug }]);
      if (description) descriptionOwners.set(description, [...(descriptionOwners.get(description) || []), { id: String(post._id), title: post.title, slug: post.slug }]);
    }
    const duplicateMetaTitles = [...titleOwners.entries()].filter(([, owners]) => owners.length > 1).map(([value, articles]) => ({ value, articles }));
    const duplicateMetaDescriptions = [...descriptionOwners.entries()].filter(([, owners]) => owners.length > 1).map(([value, articles]) => ({ value, articles }));
    for (const audit of articleAudit) {
      const post = recordsById.get(audit.id);
      const metaTitle = String(post?.metaTitle || "").trim();
      const metaDescription = String(post?.metaDescription || "").trim();
      const keyword = String(post?.primaryKeyword || "").trim().toLocaleLowerCase();
      if (metaTitle && (metaTitle.length < 30 || metaTitle.length > 60)) audit.issues.push("Review meta title length (aim for 30–60 characters)");
      if (metaDescription && (metaDescription.length < 120 || metaDescription.length > 160)) audit.issues.push("Review meta description length (aim for 120–160 characters)");
      if (keyword && metaTitle && !metaTitle.toLocaleLowerCase().includes(keyword)) audit.issues.push("Include the primary keyword naturally in the meta title");
      const openingText = String(post?.content || "").replace(/[#*_`>\[\]()]/g, " ").slice(0, 1200).toLocaleLowerCase();
      if (keyword && !openingText.includes(keyword)) audit.issues.push("Mention the primary keyword naturally near the article opening");
    }
    const duplicateKeywords = [...keywordOwners.entries()]
      .filter(([, owners]) => owners.length > 1)
      .map(([keyword, owners]) => ({ keyword, count: owners.length, articles: owners }))
      .sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword))
      .slice(0, 20);
    const articlesNeedingAttention = articleAudit
      .filter((article) => article.issues.length > 0)
      .sort((a, b) => b.issues.length - a.issues.length || a.title.localeCompare(b.title))
      .slice(0, 15);
    const blogQuality = blogRecords.reduce((stats, post) => {
      const words = countWords(post.content || "");
      const hasMetaTitle = Boolean(String(post.metaTitle || "").trim());
      const hasMetaDescription = Boolean(String(post.metaDescription || "").trim());
      const hasPrimaryKeyword = Boolean(String(post.primaryKeyword || "").trim());
      const hasSecondaryKeywords = Array.isArray(post.seoKeywords) && post.seoKeywords.length > 0;
      const hasSource = String(post.sourceReferences || "").split(/\r?\n/).some((value) => { try { return new URL(value.trim()).protocol === "https:"; } catch { return false; } });
      if (!hasMetaTitle) stats.missingMetaTitle += 1;
      if (!hasMetaDescription) stats.missingMetaDescription += 1;
      if (!hasPrimaryKeyword) stats.missingPrimaryKeyword += 1;
      if (!hasSecondaryKeywords) stats.missingSecondaryKeywords += 1;
      if (!hasSource) stats.missingSource += 1;
      if (words < 1000) stats.underLength += 1;
      if (hasMetaTitle && hasMetaDescription && hasPrimaryKeyword && hasSource && words >= 1000) stats.ready += 1;
      stats.totalWords += words;
      return stats;
    }, { missingMetaTitle: 0, missingMetaDescription: 0, missingPrimaryKeyword: 0, missingSecondaryKeywords: 0, missingSource: 0, underLength: 0, ready: 0, totalWords: 0 });
    const files = (await readdir(ROOT))
      .filter((name) => /^phase-\d+\.json$/.test(name))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    const phases = [];
    const items = [];
    for (const file of files) {
      const parsed = JSON.parse(await readFile(path.join(ROOT, file), "utf8"));
      if (!Array.isArray(parsed)) continue;
      phases.push({ phase: file.replace(/\D/g, ""), count: parsed.length });
      for (const item of parsed) {
        const currentWordCount = countWords(item.content || "");
        items.push({
          slug: item.slug,
          title: item.title,
          category: item.category || "Uncategorised",
          primaryKeyword: item.primaryKeyword || item.keyword || "",
          excerpt: item.excerpt || "",
          relatedKeywords: Array.isArray(item.relatedKeywords) ? item.relatedKeywords : (Array.isArray(item.keywords) ? item.keywords : []),
          targetAudience: item.targetAudience || "",
          readerQuestion: item.readerQuestion || "",
          editorialAngle: item.editorialAngle || "",
          searchIntent: item.searchIntent || "",
          topicFocus: item.topicFocus || "",
          editorialStatus: item.editorialStatus || (item.isPublished ? "published" : "draft"),
          isPublished: item.isPublished === true || item.published === true,
          currentWordCount,
          targetWordCount: Number(item.targetWordCount) || 1100,
          needsOfficialSourceReview: item.needsOfficialSourceReview !== false && item.sourceReviewRequired !== false,
          sourceAuthority: item.sourceAuthority || null,
          sourceAuthorities: (Array.isArray(item.sourceAuthorities) ? item.sourceAuthorities : (item.sourceAuthority ? [item.sourceAuthority] : [])).filter((source) => {
            try { return new URL(source).protocol === "https:"; } catch { return false; }
          }),
          phase: file.replace(/\D/g, ""),
          outline: Array.isArray(item.outline) ? item.outline : []
        });
      }
    }

    let keywordCount = 0;
    try {
      const keywords = JSON.parse(await readFile(KEYWORD_FILE, "utf8"));
      keywordCount = Array.isArray(keywords) ? keywords.length : 0;
    } catch {
      keywordCount = 0;
    }

    const url = new URL(req.url);
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const status = url.searchParams.get("status") || "all";
    const category = url.searchParams.get("category") || "all";
    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    const pageSize = Math.min(100, Math.max(10, Number(url.searchParams.get("pageSize")) || 25));

    const briefs = items.filter((item) => item.editorialStatus === "brief");
    const fullDrafts = items.filter((item) => item.editorialStatus !== "brief" && !item.isPublished);
    const published = items.filter((item) => item.isPublished);
    const draftsMeetingMinimum = fullDrafts.filter((item) => item.currentWordCount >= 1000).length;
    const draftsNeedingExpansion = fullDrafts.filter((item) => item.currentWordCount < 1000).length;
    const draftsWithOfficialLinks = fullDrafts.filter((item) => item.sourceAuthorities.length > 0).length;
    const categories = [...new Set(items.map((item) => item.category))].sort();

    const filtered = items.filter((item) => {
      const matchesStatus = status === "all" ||
        (status === "briefs" && item.editorialStatus === "brief") ||
        (status === "drafts" && item.editorialStatus !== "brief" && !item.isPublished) ||
        (status === "needs-expansion" && item.editorialStatus !== "brief" && !item.isPublished && item.currentWordCount < 1000) ||
        (status === "review-queue" && item.editorialStatus !== "brief" && !item.isPublished && item.currentWordCount >= 1000 && item.sourceAuthorities.length > 0) ||
        (status === "published" && item.isPublished);
      const matchesCategory = category === "all" || item.category === category;
      const haystack = [item.title, item.slug, item.primaryKeyword, item.category].join(" ").toLowerCase();
      return matchesStatus && matchesCategory && (!q || haystack.includes(q));
    });

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    return NextResponse.json({
      summary: {
        totalAssignments: items.length,
        longFormBriefs: briefs.length,
        existingDrafts: fullDrafts.length,
        draftsMeetingMinimum,
        draftsNeedingExpansion,
        draftsWithOfficialLinks,
        publishedItems: published.length,
        targetWordsForBriefs: briefs.reduce((sum, item) => sum + item.targetWordCount, 0),
        completedWordsInBacklog: items.reduce((sum, item) => sum + item.currentWordCount, 0),
        keywordTargets: keywordCount,
        phases: phases.length,
        blogLibrary: { total: blogRecords.length, published: blogRecords.filter((post) => post.isPublished).length, drafts: blogRecords.filter((post) => !post.isPublished).length, ...blogQuality },
        duplicatePrimaryKeywordGroups: duplicateKeywords.length,
        duplicateMetaTitleGroups: duplicateMetaTitles.length,
        duplicateMetaDescriptionGroups: duplicateMetaDescriptions.length,
        duplicateMetaTitles: duplicateMetaTitles.slice(0, 10),
        duplicateMetaDescriptions: duplicateMetaDescriptions.slice(0, 10),
        duplicateKeywords,
        articlesNeedingAttention
      },
      categories,
      phases,
      pagination: { page, pageSize, total, pages: Math.max(1, Math.ceil(total / pageSize)) },
      items: pageItems
    });
  } catch (error) {
    console.error("Editorial studio load failed:", error?.message);
    return NextResponse.json({ error: "Unable to load the editorial backlog." }, { status: 503 });
  }
}
