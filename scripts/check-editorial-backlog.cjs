const fs = require("node:fs");
const path = require("node:path");
const root = path.join(process.cwd(), "content");
const backlogDir = path.join(root, "editorial-backlog");
const postFiles = fs.readdirSync(backlogDir).filter((name) => /^phase-\\d+\\.json$/.test(name)).sort();
const posts = postFiles.flatMap((name) => JSON.parse(fs.readFileSync(path.join(backlogDir, name), "utf8")));
const keywords = JSON.parse(fs.readFileSync(path.join(root, "seo", "keyword-research-targets.json"), "utf8"));
const failures = [];
const slugs = new Set();
for (const post of posts) {
  if (!post.slug || slugs.has(post.slug)) failures.push("Missing or duplicate slug: " + post.slug);
  slugs.add(post.slug);
  if (post.isPublished !== false || post.editorialStatus !== "draft") failures.push("Backlog item must remain unpublished: " + post.slug);
  if (!post.title || !post.excerpt || !post.content || post.content.length < 1200) failures.push("Incomplete draft: " + post.slug);
  if (!post.needsOfficialSourceReview) failures.push("Official-source review flag missing: " + post.slug);
}
const uniqueKeywords = new Set(keywords.map((item) => item.keyword.toLowerCase()));
if (posts.length < 1001) failures.push("Expected at least 1,001 blog drafts; found " + posts.length);
if (uniqueKeywords.size < 1000) failures.push("Expected at least 1,000 unique keyword targets; found " + uniqueKeywords.size);
if (keywords.some((item) => item.needsVolumeValidation !== true)) failures.push("Every keyword must be marked for search-volume validation.");
if (failures.length) {
  console.error("Editorial backlog validation failed:");
  failures.forEach((failure) => console.error("- " + failure));
  process.exit(1);
}
console.log("Editorial backlog checks passed: " + posts.length + " unpublished blog drafts, " + uniqueKeywords.size + " unique keyword targets.");
