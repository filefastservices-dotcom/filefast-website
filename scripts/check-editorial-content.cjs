const fs = require("node:fs");

function readEditorial(path, exportName) {
  const file = fs.readFileSync(path, "utf8");
  const start = file.indexOf("=");
  if (start < 0) throw new Error(exportName + " export is missing an assignment");
  return JSON.parse(file.slice(start + 1).trim().replace(/;\s*$/, ""));
}

const expansion = readEditorial("src/lib/seoEditorialExpansion.js", "seoEditorialExpansion");
const phaseTwo = readEditorial("src/lib/phaseTwoEditorialPosts.js", "phaseTwoEditorialPosts");
const phaseThree = readEditorial("src/lib/phaseThreeEditorialPosts.js", "phaseThreeEditorialPosts");
const phaseFour = readEditorial("src/lib/phaseFourEditorialPosts.js", "phaseFourEditorialPosts");
const phaseFive = readEditorial("src/lib/phaseFiveEditorialPosts.js", "phaseFiveEditorialPosts");
const phaseSix = readEditorial("src/lib/phaseSixEditorialPosts.js", "phaseSixEditorialPosts");
const starterFile = fs.readFileSync("src/lib/starterContent.js", "utf8");
const starterStart = starterFile.indexOf("const starterBlogPostsBase = [");
const starterEnd = starterFile.indexOf("\n];", starterStart);
if (starterStart < 0 || starterEnd < 0) throw new Error("Starter blog catalogue could not be read");
const starterSource = starterFile.slice(starterStart, starterEnd);
const starterSlugs = [...starterSource.matchAll(/"slug":\s*"([^"]+)"/g)].map((match) => match[1]);
const servicesStart = starterFile.indexOf("const starterServicesData = [");
const servicesEnd = starterFile.indexOf("\n];", servicesStart);
if (servicesStart < 0 || servicesEnd < 0) throw new Error("Starter service catalogue could not be read");
const servicesSource = starterFile.slice(servicesStart, servicesEnd);
const serviceSlugs = new Set([...servicesSource.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]));
const blogPageFile = fs.readFileSync("src/app/blog/[slug]/page.js", "utf8");
const blogLinks = [...blogPageFile.matchAll(/href:\\s*"\\/blog\\/([^"]+)"/g)].map((match) => match[1]);
const missingBlogLinks = [...new Set(blogLinks.filter((slug) => !allSlugs.includes(slug)))];
const serviceLinks = [...blogPageFile.matchAll(/href:\\s*"\\/services\\/([^"]+)"/g)].map((match) => match[1]);
const missingServiceLinks = [...new Set(serviceLinks.filter((slug) => !serviceSlugs.has(slug)))];
if (missingBlogLinks.length) failures.push("Broken internal blog links: " + missingBlogLinks.join(", "));
if (missingServiceLinks.length) failures.push("Broken internal service links: " + missingServiceLinks.join(", "));
const legacyPosts = [...expansion, ...phaseTwo];
const expandedPosts = [...phaseThree, ...phaseFour, ...phaseFive, ...phaseSix];
const editorialPosts = [...legacyPosts, ...expandedPosts];
const allSlugs = [...starterSlugs, ...editorialPosts.map((post) => post.slug)];
const failures = [];
const slugs = new Set();
const missingBlogLinks = [...new Set(blogLinks.filter((slug) => !allSlugs.includes(slug)))];
const serviceLinks = [...blogPageFile.matchAll(/href:\s*"\\/services\\/([^"]+)"/g)].map((match) => match[1]);
const missingServiceLinks = [...new Set(serviceLinks.filter((slug) => !serviceSlugs.has(slug)))];
if (missingBlogLinks.length) failures.push("Broken internal blog links: " + missingBlogLinks.join(", "));
if (missingServiceLinks.length) failures.push("Broken internal service links: " + missingServiceLinks.join(", "));

if (allSlugs.length < 100) failures.push("The public starter catalogue must contain at least 100 articles.");
for (const slug of allSlugs) {
  if (!slug || slugs.has(slug)) failures.push("Missing or duplicate slug: " + slug);
  slugs.add(slug);
}
for (const post of editorialPosts) {
  if (!post.title || post.title.length > 90) failures.push("Missing or excessively long title: " + post.slug);
  if (!post.metaTitle || post.metaTitle.length < 30 || post.metaTitle.length > 70) failures.push("Meta title should be 30–70 characters: " + post.slug);
  if (!post.metaDescription || post.metaDescription.length < 70 || post.metaDescription.length > 170) failures.push("Meta description should be 70–170 characters: " + post.slug);
  if (!post.excerpt || post.excerpt.length < 80) failures.push("Excerpt is too short: " + post.slug);
  const articleWords = String(post.content || "").trim().split(/\s+/).filter(Boolean).length;
  const minimumWords = expandedPosts.includes(post) ? 1000 : 300;
  if (articleWords < minimumWords) failures.push("Article must contain at least " + minimumWords + " words (found " + articleWords + "): " + post.slug);
  if (!/Official reference|Official verification|Reference:/i.test(post.content)) failures.push("Add an official verification reference: " + post.slug);
  if (!/## How FileFast(?: Global)? can help/.test(post.content)) failures.push("Missing relevant service next step: " + post.slug);
}

if (failures.length) {
  console.error("Editorial quality checks failed:");
  failures.forEach((failure) => console.error("- " + failure));
  process.exit(1);
}
console.log("Editorial checks passed for " + allSlugs.length + " unique articles (" + legacyPosts.length + " legacy guides at 300+ words; " + expandedPosts.length + " expanded guides at 1,000+ words).");
