import { NextResponse } from "next/server";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/lib/requireAdmin";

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
          editorialStatus: item.editorialStatus || (item.isPublished ? "published" : "draft"),
          isPublished: item.isPublished === true || item.published === true,
          currentWordCount,
          targetWordCount: Number(item.targetWordCount) || 1100,
          needsOfficialSourceReview: item.needsOfficialSourceReview !== false && item.sourceReviewRequired !== false,
          sourceAuthority: item.sourceAuthority || null,
          sourceAuthorities: Array.isArray(item.sourceAuthorities) ? item.sourceAuthorities : (item.sourceAuthority ? [item.sourceAuthority] : []),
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
    const categories = [...new Set(items.map((item) => item.category))].sort();

    const filtered = items.filter((item) => {
      const matchesStatus = status === "all" ||
        (status === "briefs" && item.editorialStatus === "brief") ||
        (status === "drafts" && item.editorialStatus !== "brief" && !item.isPublished) ||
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
        publishedItems: published.length,
        targetWordsForBriefs: briefs.reduce((sum, item) => sum + item.targetWordCount, 0),
        completedWordsInBacklog: items.reduce((sum, item) => sum + item.currentWordCount, 0),
        keywordTargets: keywordCount,
        phases: phases.length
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
