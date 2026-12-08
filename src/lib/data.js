import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import Testimonial from "@/models/Testimonial";
import Blog from "@/models/Blog";
import { starterBlogPosts, starterServices } from "@/lib/starterContent";
import { googleReviewFallbacks } from "@/lib/googleReviews";

function filterServices(services, { category, featured } = {}) {
  return services.filter((service) =>
    (!category || service.category === category) && (!featured || service.isFeatured)
  );
}

function applyStarterContent(service) {
  if (!service) return service;
  const fallback = starterServices.find((item) => item.slug === service.slug);
  if (!fallback) return service;
  const merged = { ...service };
  // Preserve richer admin copy; enrich only legacy fields that are shorter than reviewed starter content.
  if ((merged.fullDescription || "").length < (fallback.fullDescription || "").length) merged.fullDescription = fallback.fullDescription;
  for (const field of ["benefits", "eligibility", "requiredDocuments", "processFlow", "faqs"]) {
    if ((merged[field] || []).length < (fallback[field] || []).length) merged[field] = fallback[field];
  }
  if (!merged.shortDescription || merged.shortDescription.length < 65) merged.shortDescription = fallback.shortDescription;
  for (const field of ["metaTitle", "metaDescription", "seoKeywords"]) if (!merged[field]) merged[field] = fallback[field];
  if (!merged.regularPrice && !merged.offerPrice && !merged.pricingNote && (fallback.offerPrice || fallback.pricingNote)) Object.assign(merged, {regularPrice:fallback.regularPrice,offerPrice:fallback.offerPrice,pricingUnit:fallback.pricingUnit,offerLabel:fallback.offerLabel,pricingNote:fallback.pricingNote,pricingInfo:fallback.pricingInfo});
  return merged;
}

// These helpers are used directly inside Server Components. They fall back to
// bundled starter content so public pages remain available before MongoDB is ready.

export async function getServices({ category, featured } = {}) {
  try {
    await connectDB();
    const query = { isPublished: true };
    if (category) query.category = category;
    if (featured) query.isFeatured = true;
    const [services, knownServices] = await Promise.all([
      Service.find(query).sort({ sortOrder: 1, createdAt: -1 }).lean(),
      Service.find({}, { slug: 1 }).lean()
    ]);
    const result = JSON.parse(JSON.stringify(services));
    // A starter fallback is only for a service that has never been created in
    // MongoDB. Do not re-publish an admin-hidden service through fallback data.
    const knownSlugs = new Set(knownServices.map((service) => service.slug));
    const missingStarterServices = starterServices.filter((service) => !knownSlugs.has(service.slug));
    return filterServices([...result.map(applyStarterContent), ...missingStarterServices], { category, featured });
  } catch (err) {
    console.error("getServices failed:", err.message);
    return filterServices(starterServices, { category, featured });
  }
}

export async function getServiceBySlug(slug) {
  try {
    await connectDB();
    const storedService = await Service.findOne({ slug }).lean();
    if (storedService) {
      if (!storedService.isPublished) return null;
      return applyStarterContent(JSON.parse(JSON.stringify(storedService)));
    }
    return starterServices.find((item) => item.slug === slug) || null;
  } catch (err) {
    console.error("getServiceBySlug failed:", err.message);
    return starterServices.find((item) => item.slug === slug) || null;
  }
}

export async function getTestimonials() {
  try {
    await connectDB();
    const testimonials = await Testimonial.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .lean();
    const result = JSON.parse(JSON.stringify(testimonials));
    const verified = result.filter((item) =>
      item.clientName?.toLowerCase() !== "sample client" && !item.quote?.startsWith("Example feedback:")
    );
    return [...verified, ...googleReviewFallbacks];
  } catch (err) {
    console.error("getTestimonials failed:", err.message);
    return googleReviewFallbacks;
  }
}

function mergeEditorialBlogContent(databasePosts) {
  const editorialBySlug = new Map(starterBlogPosts.map((post) => [post.slug, post]));
  const merged = databasePosts.map((post) => {
    const editorial = editorialBySlug.get(post.slug);
    if (!editorial) return post;
    // MongoDB is the admin-managed source of truth. Editorial starter content
    // may fill genuinely missing fields, but must never overwrite an editor's work.
    return {
      ...editorial,
      ...post,
      title: post.title || editorial.title,
      category: post.category || editorial.category,
      excerpt: post.excerpt || editorial.excerpt,
      content: post.content || editorial.content,
      metaTitle: post.metaTitle || editorial.metaTitle,
      metaDescription: post.metaDescription || editorial.metaDescription
    };
  });
  const existingSlugs = new Set(merged.map((post) => post.slug));
  return [...merged, ...starterBlogPosts.filter((post) => !existingSlugs.has(post.slug))];
}


function hasPublishedArticleContent(post) {
  return Boolean(post?.title?.trim() && typeof post.content === "string" && post.content.trim());
}

function uniqueBlogPosts(posts) {
  const seenSlugs = new Set();
  return posts.filter((post) => {
    const slug = String(post?.slug || "").trim();
    if (!slug || seenSlugs.has(slug)) return false;
    seenSlugs.add(slug);
    return true;
  });
}

export async function getBlogPosts({ limit } = {}) {
  try {
    await connectDB();
    const [posts, knownPosts] = await Promise.all([
      Blog.find({ isPublished: true }).sort({ createdAt: -1 }).lean(),
      Blog.find({}, { slug: 1 }).lean()
    ]);
    const result = JSON.parse(JSON.stringify(posts));
    const merged = mergeEditorialBlogContent(result);
    // Do not reintroduce a starter article that an admin has deliberately unpublished.
    const knownSlugs = new Set(knownPosts.map((post) => post.slug));
    const visiblePosts = merged.filter((post) => !knownSlugs.has(post.slug) || result.some((stored) => stored.slug === post.slug));
    // Keep published indexes and sitemaps limited to articles with a title and actual body content.
    const contentReadyPosts = visiblePosts.filter(hasPublishedArticleContent);
    const uniquePosts = uniqueBlogPosts(contentReadyPosts);
    return limit ? uniquePosts.slice(0, limit) : uniquePosts;
  } catch (err) {
    console.error("getBlogPosts failed:", err.message);
    const fallbackPosts = uniqueBlogPosts(starterBlogPosts.filter(hasPublishedArticleContent));
    return limit ? fallbackPosts.slice(0, limit) : fallbackPosts;
  }
}

export async function getBlogPostBySlug(slug) {
  try {
    await connectDB();
    const storedPost = await Blog.findOne({ slug }).lean();
    if (storedPost) {
      if (!storedPost.isPublished) return null;
      const result = JSON.parse(JSON.stringify(storedPost));
      const mergedPost = mergeEditorialBlogContent([result])[0] || result;
      return hasPublishedArticleContent(mergedPost) ? mergedPost : null;
    }
    const fallbackPost = starterBlogPosts.find((item) => item.slug === slug) || null;
    return hasPublishedArticleContent(fallbackPost) ? fallbackPost : null;
  } catch (err) {
    console.error("getBlogPostBySlug failed:", err.message);
    const fallbackPost = starterBlogPosts.find((item) => item.slug === slug) || null;
    return hasPublishedArticleContent(fallbackPost) ? fallbackPost : null;
  }
}
