const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const checks = [
  {
    file: "src/app/layout.js",
    description: "Production metadata base is the canonical domain",
    test: (content) => content.includes('metadataBase: new URL("https://www.filefastglobal.com")')
  },
  {
    file: "src/app/sitemap.js",
    description: "Sitemap uses the canonical production domain",
    test: (content) => content.includes('const SITE_URL = "https://www.filefastglobal.com";')
  },
  {
    file: "src/app/robots.js",
    description: "Robots sitemap points to the canonical production domain",
    test: (content) => content.includes('const SITE_URL = "https://www.filefastglobal.com";') &&
      content.includes('${SITE_URL}/sitemap.xml')
  },
  {
    file: "src/app/services/[slug]/page.js",
    description: "Service JSON-LD includes canonical Service and Breadcrumb IDs",
    test: (content) => content.includes('"@id": serviceUrl + "#service"') &&
      content.includes('"@id": serviceUrl + "#breadcrumb"') &&
      content.includes('"@id": serviceUrl + "#faq"')
  },
  {
    file: "src/app/services/[slug]/page.js",
    description: "Service FAQ schema is generated from visible service FAQ data",
    test: (content) => content.includes('service.faqs.map((faq) => ({') &&
      content.includes('name: faq.question') &&
      content.includes('text: faq.answer')
  },
  {
    file: "src/app/blog/[slug]/page.js",
    description: "Blog posts identify the editorial publisher and link recognised official tax references",
    test: (content) => content.includes("FileFast Global Editorial Team") &&
      content.includes("urlPattern") &&
      content.includes('target="_blank"') &&
      content.includes('rel="noopener noreferrer"') &&
      content.includes("General educational information")
  },
  { file: "src/lib/searchConsole.js", description: "Search Console OAuth uses server-only refresh token credentials", test: (c) => c.includes("GOOGLE_SEARCH_CONSOLE_REFRESH_TOKEN") && c.includes("oauth2.googleapis.com/token") && !/NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_(?:CLIENT_SECRET|REFRESH_TOKEN)/.test(c) },
  { file: "src/app/api/admin/search-console/sync/route.js", description: "Search Console sync is admin protected and queries pages and queries", test: (c) => c.includes("await requireAdmin(req)") && c.includes('"page"') && c.includes('"query"') },
  { file: "src/app/admin/seo/page.js", description: "SEO dashboard exposes Search Console metrics and sync control", test: (c) => c.includes("SEO & Google Visibility") && c.includes("Top search queries") && c.includes("Top landing pages") },
  {
    file: "src/app/testimonials/page.js",
    description: "Testimonials page does not promise fabricated review verification",
    test: (content) => !/verified Google reviews|100% genuine reviews|guaranteed reviews/i.test(content)
  },
  {
    file: "src/lib/starterContent.js",
    description: "Every related-service reference points to an existing service slug",
    test: (content) => {
      const serviceContent = content.split("export const starterBlogPosts")[0];
      const serviceSlugs = new Set(
        [...serviceContent.matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)].map((match) => match[1])
      );
      const references = [...serviceContent.matchAll(/relatedServiceSlugs:\s*\[([\s\S]*?)\]/g)];
      return serviceSlugs.size > 0 && references.every((reference) =>
        [...reference[1].matchAll(/["']([^"']+)["']/g)].every((match) => serviceSlugs.has(match[1]))
      );
    }
  },
  {
    file: "src/app/blog/[slug]/page.js",
    description: "Every hard-coded blog internal link points to a known service or article",
    test: (content) => {
      const starter = fs.readFileSync(path.join(root, "src/lib/starterContent.js"), "utf8");
      const serviceSection = starter.split("export const starterBlogPosts")[0];
      const blogSection = starter.split("export const starterBlogPosts")[1] || "";
      const serviceSlugs = new Set([...serviceSection.matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)].map((m) => m[1]));
      const blogSlugs = new Set([...blogSection.matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)].map((m) => m[1]));
      const expansion = fs.readFileSync(path.join(root, "src/lib/seoEditorialExpansion.js"), "utf8");
      for (const match of expansion.matchAll(/"slug":\s*"([^"]+)"/g)) blogSlugs.add(match[1]);
      const phaseThree = fs.readFileSync(path.join(root, "src/lib/phaseThreeEditorialPosts.js"), "utf8");
      for (const match of phaseThree.matchAll(/"slug":\s*"([^"]+)"/g)) blogSlugs.add(match[1]);
      const phaseFour = fs.readFileSync(path.join(root, "src/lib/phaseFourEditorialPosts.js"), "utf8");
      for (const match of phaseFour.matchAll(/"slug":\s*"([^"]+)"/g)) blogSlugs.add(match[1]);
      const phaseFive = fs.readFileSync(path.join(root, "src/lib/phaseFiveEditorialPosts.js"), "utf8");
      for (const match of phaseFive.matchAll(/"slug":\s*"([^"]+)"/g)) blogSlugs.add(match[1]);
      const phaseSix = fs.readFileSync(path.join(root, "src/lib/phaseSixEditorialPosts.js"), "utf8");
      for (const match of phaseSix.matchAll(/"slug":\s*"([^"]+)"/g)) blogSlugs.add(match[1]);
      const linksBlock = content.match(/const INTERNAL_LINKS = \[([\s\S]*?)\];/);
      if (!linksBlock || serviceSlugs.size === 0 || blogSlugs.size === 0) return false;
      const hrefs = [...linksBlock[1].matchAll(/href:\s*["']([^"']+)["']/g)].map((m) => m[1]);
      return hrefs.length > 0 && hrefs.every((href) => {
        const serviceMatch = href.match(/^\/services\/([^/?#]+)$/);
        const blogMatch = href.match(/^\/blog\/([^/?#]+)$/);
        if (serviceMatch) return serviceSlugs.has(serviceMatch[1]);
        if (blogMatch) return blogSlugs.has(blogMatch[1]);
        return false;
      });
    }
  }
];

let failed = false;
for (const check of checks) {
  const filePath = path.join(root, check.file);
  if (!fs.existsSync(filePath)) {
    console.error(`FAIL: ${check.description} — missing file ${check.file}`);
    failed = true;
    continue;
  }
  const content = fs.readFileSync(filePath, "utf8");
  if (!check.test(content)) {
    console.error(`FAIL: ${check.description} (${check.file})`);
    failed = true;
  } else {
    console.log(`PASS: ${check.description}`);
  }
}

if (failed) {
  console.error("\nSEO safeguard checks failed.");
  process.exit(1);
}
console.log("\nAll SEO safeguard checks passed.");
