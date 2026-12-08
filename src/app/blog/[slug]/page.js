import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  const rawTitle = post.metaTitle || post.title;
  const pageTitle = rawTitle.replace(/\s*\|\s*FileFast(?: Global)?$/i, "");

  return {
    title: pageTitle,
    description: post.metaDescription || post.excerpt,
    keywords: [...new Set([post.primaryKeyword, post.category, "FileFast Global", ...(Array.isArray(post.seoKeywords) ? post.seoKeywords : [])].filter(Boolean))],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: "https://www.filefastglobal.com/blog/" + post.slug,
      title: pageTitle,
      description: post.metaDescription || post.excerpt,
    }
  };
}

const INTERNAL_LINKS = [
  { phrase: "UK VAT marketplace and direct sales", href: "/blog/uk-vat-marketplace-vs-direct-sales-indian-sellers" },
  { phrase: "UAE VAT non-resident registration", href: "/blog/uae-vat-registration-indian-nonresident-business-checklist" },
  { phrase: "EU OSS and IOSS seller records", href: "/blog/eu-oss-ioss-indian-ecommerce-seller-records" },
  { phrase: "US sales tax marketplace and direct sales", href: "/blog/us-sales-tax-marketplace-direct-sales-indian-sellers" },

  { phrase: "GST notice response checklist", href: "/blog/gst-notice-response-document-checklist" },
  { phrase: "GSTR-9 annual return checklist", href: "/blog/gstr9-annual-return-reconciliation-checklist" },
  { phrase: "GST IMS invoice review workflow", href: "/blog/gst-ims-invoice-review-monthly-itc-workflow" },
  { phrase: "NRI India tax residency records", href: "/blog/nri-india-tax-residency-travel-records-checklist" },
  { phrase: "small business month-end close checklist", href: "/blog/small-business-month-end-books-bank-reconciliation-checklist" },
  { phrase: "GST for freelancers", href: "/blog/gst-for-freelancers-consultants-india" },
  { phrase: "GST tax invoice checklist", href: "/blog/b2b-tax-invoice-checklist-india" },
  { phrase: "bank reconciliation for small businesses", href: "/blog/bank-reconciliation-small-business-month-end" },
  { phrase: "marketplace settlement reconciliation", href: "/blog/gst-marketplace-settlement-reconciliation-guide" },
  { phrase: "export of services under LUT", href: "/blog/export-services-lut-documentation-checklist" },
  { phrase: "small business accounting records", href: "/blog/small-business-accounting-records-checklist-india" },
  { phrase: "monthly ITC review checklist", href: "/blog/gst-itc-monthly-review-checklist-business" },
  { phrase: "GST Registration service", href: "/services/gst-registration" },
  { phrase: "GSTR-1 filing", href: "/services/gstr-1-filing" },
  { phrase: "GSTR-3B filing", href: "/services/gstr-3b-filing" },
  { phrase: "ITR filing", href: "/services/itr-filing" },
  { phrase: "marketplace GST and TCS reconciliation", href: "/blog/ecommerce-marketplace-gst-compliance-seller-invoicing-tcs-reconciliation" },
  { phrase: "e-commerce TCS reconciliation", href: "/blog/ecommerce-marketplace-gst-compliance-seller-invoicing-tcs-reconciliation" },
  { phrase: "TDS return filing", href: "/services/tds-return-filing" },
  { phrase: "accounting and bookkeeping", href: "/services/accounting-bookkeeping" },
  { phrase: "GST return filing in India", href: "/blog/gst-return-filing-guide-india-businesses" },
  { phrase: "GST registration in India", href: "/blog/gst-registration-india-eligibility-documents-process" },
  { phrase: "GST registration online", href: "/blog/gst-registration-india-eligibility-documents-process" },
  { phrase: "TDS return filing", href: "/blog/tds-tcs-return-filing-india-compliance-guide" },
  { phrase: "TCS return filing", href: "/blog/tds-tcs-return-filing-india-compliance-guide" },
  { phrase: "income tax return filing", href: "/blog/income-tax-return-filing-india-complete-checklist" },
  { phrase: "ITR filing online", href: "/blog/income-tax-return-filing-india-complete-checklist" },
  { phrase: "GSTR-2B reconciliation", href: "/blog/gst-return-filing-guide-india-businesses" },
  { phrase: "GST registration documents", href: "/blog/gst-registration-india-eligibility-documents-process" },
  { phrase: "quarterly TDS statements", href: "/blog/tds-tcs-return-filing-india-compliance-guide" },
  { phrase: "GST IMS and ITC reconciliation", href: "/blog/gst-ims-invoice-management-system-itc-reconciliation" },
  { phrase: "Invoice Management System", href: "/services/gst-ims-itc-reconciliation" },
  { phrase: "GST refund documentation", href: "/services/gst-refund-documentation-support" },
  { phrase: "GST refund for exporters", href: "/blog/gst-refund-exporters-documentation-checklist" },
  { phrase: "marketplace settlement and TCS reconciliation", href: "/services/marketplace-settlement-tcs-reconciliation" },
  { phrase: "marketplace settlement reconciliation guide", href: "/blog/marketplace-settlement-gst-tcs-reconciliation-online-sellers" },
  { phrase: "GSTR-10 final return format", href: "/blog/gstr-10-final-return-format-filing-due-date-checklist" },
  { phrase: "GSTR-10 due date", href: "/blog/gstr-10-final-return-format-filing-due-date-checklist" },
  { phrase: "change GST returns from monthly to quarterly", href: "/blog/gst-qrmp-scheme-change-monthly-quarterly-returns-guide" },
  { phrase: "QRMP scheme support", href: "/blog/gst-qrmp-scheme-change-monthly-quarterly-returns-guide" },
  { phrase: "UK company registration from India", href: "/services/uk-company-registration-from-india" },
  { phrase: "register a UK company from India", href: "/blog/uk-company-registration-from-india-guide-indian-founders" },
  { phrase: "TikTok Shop settlement report reconciliation", href: "/blog/tiktok-shop-settlement-report-reconciliation-guide" },
  { phrase: "TikTok Shop payout reconciliation", href: "/services/tiktok-shop-settlement-reconciliation" },
  { phrase: "month-end reporting for small businesses", href: "/services/accounting-bookkeeping" },
  { phrase: "tax preparation software quote", href: "/blog/tax-preparation-software-quote-vs-outsourced-tax-compliance-india" },
  { phrase: "outsourced tax preparation", href: "/services/compliance-services" },
  { phrase: "business tax compliance health check", href: "/services/business-compliance-health-check" },
  { phrase: "e-commerce marketplace GST compliance", href: "/blog/ecommerce-marketplace-gst-compliance-seller-invoicing-tcs-reconciliation" },
  { phrase: "marketplace seller invoicing and TCS", href: "/blog/ecommerce-marketplace-gst-compliance-seller-invoicing-tcs-reconciliation" },
  { phrase: "EU OSS and IOSS VAT", href: "/blog/eu-oss-ioss-vat-registration-returns-indian-sellers-guide" },
  { phrase: "IOSS registration", href: "/services/eu-vat-oss-ioss" },
  { phrase: "FSSAI registration in Tamil Nadu", href: "/blog/fssai-registration-tamil-nadu-food-business-documents-process" },
  { phrase: "FSSAI application in Tamil Nadu", href: "/services/fssai-registration" },
  { phrase: "professional tax compliance", href: "/services/compliance-services" },
  { phrase: "GST registration documents for proprietorship", href: "/blog/gst-registration-documents-proprietorship-partnership-llp-company" },
  { phrase: "GST registration document checklist by business type", href: "/blog/gst-registration-documents-checklist-by-business-type" },
  { phrase: "GST address proof for rented premises", href: "/blog/gst-registration-address-proof-owned-rented-consent-premises" },
  { phrase: "GST documents for partnership and LLP", href: "/blog/gst-registration-documents-proprietorship-partnership-llp-company" },
  { phrase: "GST registration documents for private limited company", href: "/blog/gst-registration-documents-proprietorship-partnership-llp-company" },
  { phrase: "NRI income tax return filing", href: "/blog/nri-income-tax-return-india-checklist" },
  { phrase: "NRI ITR filing checklist", href: "/blog/nri-income-tax-return-india-checklist" },
  { phrase: "non-resident income tax return", href: "/blog/nri-income-tax-return-india-checklist" },
  { phrase: "GST on imported services", href: "/blog/gst-on-imported-services-reverse-charge-checklist" },
  { phrase: "reverse charge on imported services", href: "/blog/gst-on-imported-services-reverse-charge-checklist" },
  { phrase: "overseas SaaS subscriptions", href: "/blog/gst-on-imported-services-reverse-charge-checklist" },
  { phrase: "GST for SaaS exporters", href: "/blog/gst-for-saas-exporters-india-lut-invoice-records" },
  { phrase: "export of SaaS services from India", href: "/blog/gst-for-saas-exporters-india-lut-invoice-records" },
  { phrase: "cloud kitchen GST compliance", href: "/blog/restaurant-cloud-kitchen-gst-fssai-compliance-tamil-nadu" },
  { phrase: "restaurant FSSAI registration", href: "/blog/restaurant-cloud-kitchen-gst-fssai-compliance-tamil-nadu" },
  { phrase: "FSSAI registration for cloud kitchens", href: "/services/fssai-registration" },
  { phrase: "restaurant GST and accounting records", href: "/services/accounting-bookkeeping" },
  { phrase: "food business compliance in Tamil Nadu", href: "/blog/restaurant-cloud-kitchen-gst-fssai-compliance-tamil-nadu" },
];

function toValidIsoDate(value) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function renderInline(text = "", keyPrefix = "inline") {
  const safeText = String(text ?? "");
  const urlPattern = /(https:\/\/(?:www\.)?(?:gst\.gov\.in|cbic-gst\.gov\.in|incometax\.gov\.in|mca\.gov\.in|dgft\.gov\.in|fssai\.gov\.in|udyamregistration\.gov\.in|services\.gst\.gov\.in|www\.gov\.uk|www\.gov\.au|europa\.eu|taxation-customs\.ec\.europa\.eu|irs\.gov|tax\.gov\.ae)(?:[^\s)]+)?)/gi;
  const urlParts = safeText.split(urlPattern);
  return urlParts.map((part, urlIndex) => {
    if (/^https:\/\//i.test(part)) {
      return <a key={`${keyPrefix}-official-${urlIndex}`} href={part} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline underline-offset-2">Official source</a>;
    }
    const phrasePattern = /(GSTR-9 annual return checklist|GST IMS invoice review workflow|NRI India tax residency records|small business month-end close checklist|GST notice response checklist|GST for freelancers|GST tax invoice checklist|bank reconciliation for small businesses|marketplace settlement reconciliation|export of services under LUT|small business accounting records|monthly ITC review checklist|GST Registration service|GST registration documents checklist|GST registration address proof|documents required for GST return filing|GST for e-commerce sellers|GSTR-1 vs GSTR-3B|GST input tax credit checklist|GSTR-1 filing|GSTR-3B filing|ITR filing|GST ITC reconciliation|LUT export compliance checklist|exporting under LUT|marketplace GST and TCS reconciliation|e-commerce TCS reconciliation|TDS on freelancer payments|freelancer and contractor payments|monthly accounting checklist|month-end accounting close|TDS return filing|accounting and bookkeeping|GST return filing in India|GST registration in India|GST registration online|TCS return filing|income tax return filing|ITR filing online|GSTR-2B reconciliation|GST registration documents|quarterly TDS statements|GST IMS and ITC reconciliation|Invoice Management System|GST refund documentation|GST refund for exporters|marketplace settlement and TCS reconciliation|marketplace settlement reconciliation guide|GSTR-10 final return format|GSTR-10 due date|change GST returns from monthly to quarterly|QRMP scheme support|UK company registration from India|register a UK company from India|TikTok Shop settlement report reconciliation|TikTok Shop payout reconciliation|month-end reporting for small businesses|tax preparation software quote|outsourced tax preparation|e-commerce marketplace GST compliance|marketplace seller invoicing and TCS|EU OSS and IOSS VAT|IOSS registration|FSSAI registration in Tamil Nadu|FSSAI application in Tamil Nadu|professional tax compliance|GST ITC on hotel and travel expenses|GST input tax credit on hotel bills|monthly to quarterly GST filing|quarterly to monthly GST filing|GST registration documents for proprietorship|business tax compliance health check|GST registration document checklist by business type|GST address proof for rented premises|GST documents for partnership and LLP|GST registration documents for private limited company|NRI income tax return filing|NRI ITR filing checklist|non-resident income tax return|GST on imported services|reverse charge on imported services|overseas SaaS subscriptions|GST for SaaS exporters|export of SaaS services from India|cloud kitchen GST compliance|restaurant FSSAI registration|FSSAI registration for cloud kitchens|restaurant GST and accounting records|food business compliance in Tamil Nadu|UK VAT marketplace and direct sales|UAE VAT non-resident registration|EU OSS and IOSS seller records|US sales tax marketplace and direct sales)/gi;
  return safeText.split(phrasePattern).map((part, index) => {
    const link = INTERNAL_LINKS.find((item) => item.phrase.toLowerCase() === part.toLowerCase());
    if (!link) return <span key={`${keyPrefix}-${index}`}>{part}</span>;
    return (
      <a key={`${keyPrefix}-${index}`} href={link.href} className="font-medium text-blue-700 underline underline-offset-2">
        {part}
      </a>
    );
  });
  });
}

function articleHeadingId(title, index) {
  const slug = String(title || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return "article-section-" + index + "-" + slug;
}

function renderContent(content = "") {
  const lines = String(content || "").split(/\r?\n/);
  const articleHeadingIndex = lines.findIndex((line) => line.trim().startsWith("# "));
  return lines.map((line, index) => {
    const value = line.trim();
    if (index === articleHeadingIndex || !value) return null;
    if (value.startsWith("### ")) {
      const title = value.slice(4);
      return <h3 id={articleHeadingId(title, index)} key={index} className="mb-2 mt-6 font-display text-lg font-semibold text-navy">{renderInline(title, `h3-${index}`)}</h3>;
    }
    if (value.startsWith("## ")) {
      const title = value.slice(3);
      return <h2 id={articleHeadingId(title, index)} key={index} className="mb-3 mt-9 font-display text-2xl font-semibold text-navy">{renderInline(title, `h2-${index}`)}</h2>;
    }
    if (value.startsWith("- ")) {
      return <div key={index} className="ml-5 flex gap-2 text-sm leading-7 text-navy/80"><span aria-hidden="true">•</span><span>{renderInline(value.slice(2), `li-${index}`)}</span></div>;
    }
    const numbered = value.match(/^\d+\.\s+(.*)$/);
    if (numbered) {
      return <div key={index} className="ml-5 flex gap-2 text-sm leading-7 text-navy/80"><span className="font-semibold">{value.match(/^\d+/)[0]}.</span><span>{renderInline(numbered[1], `ol-${index}`)}</span></div>;
    }
    return <p key={index} className="mb-4 text-sm leading-7 text-navy/80">{renderInline(value, `p-${index}`)}</p>;
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();
  const articleLines = String(post.content || "").split(/\r?\n/);
  const tableOfContents = articleLines.map((line, index) => {
    const value = line.trim();
    if (value.startsWith("## ") && !value.startsWith("### ")) return { title: value.slice(3), id: articleHeadingId(value.slice(3), index), level: 2 };
    if (value.startsWith("### ")) return { title: value.slice(4), id: articleHeadingId(value.slice(4), index), level: 3 };
    return null;
  }).filter(Boolean);
  const articleWordCount = String(post.content || "").trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(articleWordCount / 220));
  const allPosts = await getBlogPosts();
  const relatedPosts = allPosts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 3);
  const topicSlug = String(post.category || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const officialReferences = String(post.sourceReferences || "")
    .split(/\r?\n/)
    .map((value) => value.trim())
    .filter(Boolean)
    .flatMap((value) => {
      try {
        const url = new URL(value);
        return url.protocol === "https:" ? [{ href: url.toString(), label: url.hostname.replace(/^www\./, "") }] : [];
      } catch {
        return [];
      }
    });

  const postUrl = "https://www.filefastglobal.com/blog/" + post.slug;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": postUrl + "#article",
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        articleSection: post.category,
        keywords: [...new Set([post.primaryKeyword, post.title, post.category, "FileFast Global", "tax compliance", ...(Array.isArray(post.seoKeywords) ? post.seoKeywords : [])].filter(Boolean))],
        wordCount: (post.content || "").trim().split(/\s+/).filter(Boolean).length,
        isAccessibleForFree: true,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        image: "https://www.filefastglobal.com/og-image.png",
        author: {
          "@type": "Organization",
          name: "FileFast Global Editorial Team",
          url: "https://www.filefastglobal.com/about"
        },
        publisher: {
          "@type": "Organization",
          name: "FileFast Global",
          url: "https://www.filefastglobal.com",
          logo: {
            "@type": "ImageObject",
            url: "https://www.filefastglobal.com/logo.png"
          }
        },
        ...(toValidIsoDate(post.createdAt) ? { datePublished: toValidIsoDate(post.createdAt) } : {}),
        ...(toValidIsoDate(post.updatedAt) ? { dateModified: toValidIsoDate(post.updatedAt) } : {}),
        inLanguage: "en-IN"
      },
      {
        "@type": "BreadcrumbList",
        "@id": postUrl + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.filefastglobal.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.filefastglobal.com/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl }
        ]
      }
    ]
  };
  const serializedArticleSchema = JSON.stringify(articleSchema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializedArticleSchema }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy/60">
        <Link href="/" className="hover:text-gold-dark">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/blog" className="hover:text-gold-dark">Blog</Link>
        <span aria-hidden="true"> / </span>
        <Link href={"/blog/topic/" + topicSlug} className="hover:text-gold-dark">{post.category}</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-navy/80">{post.title}</span>
      </nav>
      <p className="eyebrow">{post.category}</p>

      <h1 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">
        {post.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-silver/60 pb-5 text-xs text-navy/55">
        <span className="font-semibold text-navy/75">FileFast Global Editorial Team</span>
        <span aria-hidden="true">·</span>
        <span>General educational information</span>
        <span aria-hidden="true">·</span>
        <span>{readingMinutes} min read</span>
        {toValidIsoDate(post.createdAt) ? <><span aria-hidden="true">·</span><time dateTime={toValidIsoDate(post.createdAt)}>Published {new Date(toValidIsoDate(post.createdAt)).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })}</time></> : null}
        {toValidIsoDate(post.updatedAt) ? <><span aria-hidden="true">·</span><time dateTime={toValidIsoDate(post.updatedAt)}>Updated {new Date(toValidIsoDate(post.updatedAt)).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })}</time></> : null}
      </div>
      {tableOfContents.length > 1 ? (
        <nav className="article-toc mt-7" aria-label="Table of contents">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-gold-dark">In this guide</p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {tableOfContents.map((item) => <li key={item.id} className={item.level === 3 ? "pl-4" : ""}><a href={"#" + item.id} className="text-sm text-navy/75 underline decoration-silver underline-offset-4 hover:text-gold-dark">{item.title}</a></li>)}
          </ol>
        </nav>
      ) : null}
      <div className="article-body mt-8">
        {renderContent(post.content)}
      </div>

      {officialReferences.length > 0 ? (
        <section className="mt-10 rounded-xl border border-silver/70 bg-silver-light/45 p-5 sm:p-6" aria-labelledby="official-references">
          <p className="eyebrow">Source transparency</p>
          <h2 id="official-references" className="mt-2 font-display text-xl font-semibold text-navy">Official references and further reading</h2>
          <p className="mt-2 text-xs leading-5 text-navy/55">Source links supplied with this article. Check the authority page and the rules applicable to your jurisdiction and period.</p>
          <ul className="mt-4 space-y-2">
            {officialReferences.map((reference) => (
              <li key={reference.href}>
                <a href={reference.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 underline underline-offset-2">
                  {reference.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-8 text-sm text-navy/65">Explore more in <Link href={"/blog/topic/" + topicSlug} className="font-semibold text-blue-700 underline underline-offset-4">{post.category} guides</Link>.</div>\n\n      {relatedPosts.length > 0 ? (
        <section className="mt-12 border-t border-silver/70 pt-8" aria-labelledby="related-guides">
          <p className="eyebrow">Continue learning</p>
          <h2 id="related-guides" className="mt-2 font-display text-2xl font-semibold text-navy">Related guides</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-sm border border-silver/70 p-4 transition hover:border-gold hover:shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-dark">{item.category}</p>
                <h3 className="mt-2 font-display text-base font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-xs leading-5 text-navy/65">{item.excerpt}</p>
                <span className="mt-3 inline-block text-xs font-semibold text-gold-dark">Read guide →</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-12 rounded-lg bg-navy p-6 text-white sm:p-8">
        <p className="eyebrow text-gold">Need help with this?</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">Get help from FileFast Global</h2>
        <p className="mt-2 text-sm leading-6 text-white/70">Share your requirement and we will help identify the relevant service, documents and next steps.</p>
        <div className="mt-5 flex flex-wrap gap-3"><Link href="/business-compliance-review" className="inline-flex rounded-sm bg-[#e8c77c] px-5 py-3 text-sm font-semibold text-navy">Request a compliance review</Link><a href="https://wa.me/919444614182?text=I%20read%20a%20FileFast%20Global%20guide%20and%20need%20help%20with%20my%20tax%20or%20compliance%20requirement" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-sm border border-white/40 px-5 py-3 text-sm font-semibold text-white">WhatsApp FileFast</a></div>
      </section>
    </article>
  );
}
