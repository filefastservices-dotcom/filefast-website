import { getServices, getBlogPosts } from "@/lib/data";

const SITE_URL = "https://www.filefastglobal.com";

function lastModified(value) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap() {
  const [services, posts] = await Promise.all([getServices({}), getBlogPosts({})]);

  // Do not assign today's date to unchanged pages. lastModified is a hint to
  // search engines and should only be present when a real update date exists.
  const staticRoutes = [
    "",
    "/services",
    "/chennai-tax-compliance",
    "/about",
    "/testimonials",
    "/blog",
    "/contact",
    "/appointments",
    "/global",
    "/global-tax-quote",
    "/global/uk-vat-for-indian-businesses",
    "/global/eu-vat-for-indian-sellers",
    "/global/uae-vat-for-indian-businesses",
    "/global/us-sales-tax-for-indian-sellers",
    "/business-compliance-review",
    "/privacy-policy",
    "/editorial-policy",
    "/faq"
  ].map((path) => ({ url: `${SITE_URL}${path}` }));

  const serviceRoutes = services.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    ...(lastModified(service.updatedAt) ? { lastModified: lastModified(service.updatedAt) } : {})
  }));

  const topicSlug = (category) => String(category || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");\n  const topicRoutes = [...new Set(posts.map((post) => post.category).filter(Boolean))].map((category) => ({ url: `${SITE_URL}/blog/topic/${topicSlug(category)}` }));\n\n  const blogRoutes = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    ...(lastModified(post.updatedAt) ? { lastModified: lastModified(post.updatedAt) } : {})
  }));

  return [...staticRoutes, ...serviceRoutes, ...topicRoutes, ...blogRoutes];
}
