const fs = require("node:fs");
const path = require("node:path");
const root = path.join(process.cwd(), "content");
const backlogDir = path.join(root, "editorial-backlog");
const postFiles = fs.readdirSync(backlogDir).filter((name) => /^phase-\\d+\\.json$/.test(name)).sort();
const posts = postFiles.flatMap((name) => JSON.parse(fs.readFileSync(path.join(backlogDir, name), "utf8")));
const keywords = JSON.parse(fs.readFileSync(path.join(root, "seo", "keyword-research-targets.json"), "utf8"));
const failures = [];
const slugs = new Set();
let fullDrafts = 0;
let longFormBriefs = 0;

for (const post of posts) {
  if (!post.slug || slugs.has(post.slug)) failures.push("Missing or duplicate slug: " + post.slug);
  slugs.add(post.slug);

  if (post.editorialStatus === "brief") {
    longFormBriefs += 1;
    if (post.isPublished !== false || post.published !== false) failures.push("Editorial brief must remain unpublished: " + post.slug);
    if (!post.title || !post.primaryKeyword) failures.push("Brief title or primary keyword missing: " + post.slug);
    if (Number(post.targetWordCount) < 1000) failures.push("Long-form target must be at least 1,000 words: " + post.slug);
    if (Number(post.currentWordCount) !== 0) failures.push("New brief should not claim drafted words: " + post.slug);
    if (!Array.isArray(post.outline) || post.outline.length < 5) failures.push("Brief outline is incomplete: " + post.slug);
    if (!post.sourceReviewRequired || !post.factCheckRequired || !post.jurisdictionReviewRequired || !post.originalityReviewRequired) failures.push("Editorial review gates missing: " + post.slug);
    if (!post.publicationGate) failures.push("Publication gate missing: " + post.slug);
    continue;
  }

  fullDrafts += 1;
  if (post.isPublished !== false || post.editorialStatus !== "draft") failures.push("Working draft must remain unpublished: " + post.slug);
  if (!post.title || !post.excerpt || !post.content || post.content.length < 1200) failures.push("Incomplete working draft: " + post.slug);
  if (!post.needsOfficialSourceReview) failures.push("Official-source review flag missing: " + post.slug);
}

const uniqueKeywords = new Set(keywords.map((item) => String(item.keyword || "").trim().toLowerCase()));
if (fullDrafts < 1001) failures.push("Expected at least 1,001 working drafts; found " + fullDrafts);
if (longFormBriefs < 1000) failures.push("Expected at least 1,000 long-form editorial briefs; found " + longFormBriefs);
if (uniqueKeywords.size < 2000) failures.push("Expected at least 2,000 unique keyword targets; found " + uniqueKeywords.size);
if (keywords.some((item) => item.needsVolumeValidation !== true)) failures.push("Every keyword must be marked for search-volume validation.");

if (failures.length) {
  console.error("Editorial backlog validation failed:");
  failures.forEach((failure) => console.error("- " + failure));
  process.exit(1);
}
console.log("Editorial backlog checks passed: " + fullDrafts + " unpublished working drafts, " + longFormBriefs + " unpublished long-form briefs, " + uniqueKeywords.size + " unique keyword targets.");
