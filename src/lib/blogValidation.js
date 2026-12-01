const MAX_CONTENT_LENGTH = 100_000;

const OFFICIAL_HOST_SUFFIXES = [
  "gov.in",
  "gov.uk",
  "gov",
  "gov.ae",
  "gov.au",
  "govt.nz",
  "gc.ca",
  "gouv.fr",
  "europa.eu",
  "oecd.org",
  "ifrs.org",
  "fatf-gafi.org",
  "fca.org.uk",
  "bis.org",
  "un.org"
];

function isOfficialReference(value) {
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
}

export function hasOfficialSourceReferences(sourceReferences = "") {
  return String(sourceReferences || "")
    .split(/\r?\n/)
    .map((value) => value.trim())
    .filter(Boolean)
    .some(isOfficialReference);
}

const FIELD_LIMITS = {
  title: 120,
  slug: 160,
  category: 80,
  excerpt: 150,
  content: MAX_CONTENT_LENGTH,
  featuredImageUrl: 2048,
  metaTitle: 60,
  metaDescription: 160,
  primaryKeyword: 160,
  seoKeywords: 2000,
  sourceReferences: 5000
};

const ALLOWED_FIELDS = new Set([...Object.keys(FIELD_LIMITS), "isPublished"]);

export function validateBlogPayload(input, { partial = false } = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "A valid blog object is required" };
  }

  if (Object.keys(input).some((key) => !ALLOWED_FIELDS.has(key))) {
    return { error: "The request contains unsupported fields" };
  }

  const payload = {};
  for (const [field, maxLength] of Object.entries(FIELD_LIMITS)) {
    if (!(field in input)) {
      if (!partial && ["title", "slug", "content"].includes(field)) {
        return { error: `${field} is required` };
      }
      continue;
    }
    if (field === "seoKeywords") {
      if (!Array.isArray(input[field]) || input[field].some((item) => typeof item !== "string")) return { error: "seoKeywords must be an array of text values" };
      const keywords = [...new Set(input[field].map((item) => item.trim()).filter(Boolean))];
      if (keywords.join(", ").length > maxLength) return { error: "seoKeywords exceeds the 2,000-character limit" };
      payload[field] = keywords;
      continue;
    }
    if (typeof input[field] !== "string") return { error: `${field} must be text` };

    const value = input[field].trim();
    if (value.length > maxLength) {
      return { error: `${field} exceeds the ${maxLength}-character limit` };
    }
    if (!partial && ["title", "slug", "content"].includes(field) && value.length === 0) {
      return { error: `${field} cannot be empty` };
    }
    payload[field] = value;
  }

  if (partial && Object.keys(payload).length === 0 && !("isPublished" in input)) {
    return { error: "At least one supported field is required" };
  }

  if (payload.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(payload.slug)) {
    return { error: "Slug must contain lowercase letters, numbers and single hyphens only" };
  }

  if (payload.featuredImageUrl) {
    try {
      const parsed = new URL(payload.featuredImageUrl);
      if (parsed.protocol !== "https:") return { error: "Featured image URL must use HTTPS" };
    } catch {
      if (!payload.featuredImageUrl.startsWith("/") || payload.featuredImageUrl.startsWith("//")) {
        return { error: "Featured image must be an HTTPS URL or a site-relative path" };
      }
    }
  }

  if ("isPublished" in input) {
    if (typeof input.isPublished !== "boolean") return { error: "isPublished must be true or false" };
    payload.isPublished = input.isPublished;
  }

  if (!partial && !("isPublished" in payload)) payload.isPublished = false;
  return { payload };
}


export function validateBlogPublication(post = {}) {
  const content = typeof post.content === "string" ? post.content : "";
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount < 1000) {
    return `A blog needs at least 1,000 words before publication. Current draft: ${wordCount} words.`;
  }

  if (!hasOfficialSourceReferences(post.sourceReferences)) {
    return "Add at least one HTTPS official government, tax authority or regulator reference URL before publishing.";
  }

  return null;
}
