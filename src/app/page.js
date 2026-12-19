import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import LeadForm from "@/components/LeadForm";
import { getServices, getTestimonials, getBlogPosts } from "@/lib/data";
import { googleReviewUrl } from "@/lib/googleReviews";
import HomeReferenceMedia from "@/components/HomeReferenceMedia";
import HomeGrowthSections from "@/components/HomeGrowthSections";

export const metadata = {
  title: "Global Tax, GST & Business Compliance | FileFast Global",
  description: "GST, income tax, accounting, business registrations and international VAT coordination. Tell FileFast Global what your business needs and request a practical compliance review.",
  openGraph: {
    url: "https://www.filefastglobal.com/",
    title: "Global Tax, GST & Business Compliance | FileFast Global",
    description: "India tax compliance, GST, income tax, accounting and international VAT coordination for founders and businesses. Request a consultation with FileFast Global.",
  },
  keywords: ["GST filing Chennai", "GST return filing India", "GST IMS reconciliation", "ITC reconciliation", "income tax return filing", "TDS TCS return filing", "GST refund for exporters", "marketplace GST reconciliation", "GSTR-10 final return", "QRMP scheme monthly to quarterly", "UK company registration from India", "TikTok Shop settlement reconciliation", "month-end accounting reports", "UK VAT", "EU VAT OSS IOSS", "UAE VAT"],
  alternates: { canonical: "/" },
};

const WHY = [
  { title: "Professional Service", text: "Work handled by experienced tax and compliance professionals." },
  { title: "Reasonable Pricing", text: "Transparent, fair pricing with no hidden charges." },
  { title: "Clear Follow-through", text: "We explain next steps and help you track the work within the agreed scope." },
  { title: "Deadline-aware Workflow", text: "We organise documents and plan the work around applicable filing deadlines." },
  { title: "Secure Documentation", text: "Your documents are handled with strict confidentiality." },
  { title: "India + Global Coordination", text: "India tax compliance and cross-border support, with country-specific specialist review where required." }
];

const CATEGORIES = [
  "GST Services",
  "Income Tax Services",
  "Business Registration",
  "Licenses",
  "Compliance Services",
  "Accounting Services",
  "Digital Business Services",
  "Global Tax & VAT"
];

const PROOF_POINTS = ["India GST & income tax", "UK / EU / UAE VAT support", "US tax coordination", "Cross-border compliance"];

const FAQS = [
  {
    q: "How long does GST registration take?",
    a: "Processing time varies based on complete documents, portal checks and any clarification requested by the GST department."
  },
  {
    q: "Do you serve clients outside Tamil Nadu?",
    a: "Yes. We support India-side compliance online and help coordinate international tax and VAT workflows for businesses dealing with the UK, EU, UAE and US. Local professional review may be required depending on the service."
  },
  {
    q: "What documents do I need to get started?",
    a: "This varies by service. Reach out on WhatsApp and we can send you the exact checklist."
  },
  {
    q: "Can FileFast help with GST IMS and ITC reconciliation?",
    a: "FileFast can help organise purchase records, compare available GST portal data and prepare supplier-wise reconciliation exceptions. The taxpayer approves the final ITC treatment."
  },
  {
    q: "Can marketplace payouts be used as the sales figure?",
    a: "Not without reconciliation. Marketplace payouts may be net of refunds, platform fees, TCS and timing adjustments, so order and invoice records should be reviewed separately."
  }
];

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a }
  }))
};

export default async function HomePage() {
  const [allServices, testimonials, allBlogPosts] = await Promise.all([
    getServices(),
    getTestimonials(),
    getBlogPosts()
  ]);

  const featuredArticleSlugs = [
    "gstr9-annual-return-reconciliation-checklist",
    "gst-ims-invoice-review-monthly-itc-workflow",
    "nri-india-tax-residency-travel-records-checklist",
    "small-business-month-end-books-bank-reconciliation-checklist"
  ];
  const articleBySlug = new Map(allBlogPosts.map((post) => [post.slug, post]));
  const blogPosts = featuredArticleSlugs
    .map((slug) => articleBySlug.get(slug))
    .filter(Boolean);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }} />
      <section className="home-hero relative overflow-hidden">
        <div className="home-hero__ambient" aria-hidden="true" />
        <div className="home-hero__grid" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:min-h-[680px] lg:grid-cols-[1.04fr_.96fr] lg:gap-10 lg:py-24">
          <div className="relative z-10">
            <p className="home-hero__eyebrow"><span className="home-hero__eyebrow-dot" /> FileFast – Global Tax Compliance</p>
            <h1 className="mt-7 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4.15rem]">
              Your Business Moves <span className="home-hero__headline-accent">Globally.</span> Your Compliance Should Too.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              From GST and income tax in India to international VAT, accounting and business compliance, FileFast helps individuals, founders and businesses organise their compliance with clarity.
            </p>
            <div className="mt-7 flex flex-wrap gap-2" aria-label="Markets covered">
              {["India", "United Kingdom", "European Union", "UAE", "United States"].map((market) => (
                <span key={market} className="home-hero__market">{market}</span>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/business-compliance-review#request-review" className="home-hero__primary" data-track="cta-compliance-review">
                Request a Compliance Review <span aria-hidden="true">↗</span>
              </Link>
              <a href="#service-categories" className="home-hero__secondary" data-track="cta-explore-services">
                Explore Our Services <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="mt-6 max-w-xl text-xs leading-6 text-white/50">
              Chennai-based service coordination · India-wide compliance support · Country-specific specialist review where required
            </p>
          </div>

          <div className="home-hero__visual" role="img" aria-label="Illustrative global compliance workflow with country markers and organised review stages">
            <div className="home-hero__visual-orbit home-hero__visual-orbit--one" />
            <div className="home-hero__visual-orbit home-hero__visual-orbit--two" />
            <div className="home-hero__world">
              <svg viewBox="0 0 520 360" className="home-hero__world-svg" aria-hidden="true">
                <defs>
                  <pattern id="ff-world-dots" width="13" height="13" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.3" fill="currentColor" opacity=".48" />
                  </pattern>
                  <linearGradient id="ff-world-glow" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#E8C77C" stopOpacity=".5" />
                    <stop offset="100%" stopColor="#6B9FC8" stopOpacity=".12" />
                  </linearGradient>
                </defs>
                <ellipse cx="260" cy="180" rx="210" ry="142" fill="url(#ff-world-dots)" stroke="rgba(232,199,124,.28)" strokeWidth="1.2" />
                <ellipse cx="260" cy="180" rx="142" ry="142" fill="none" stroke="rgba(255,255,255,.12)" />
                <ellipse cx="260" cy="180" rx="72" ry="142" fill="none" stroke="rgba(255,255,255,.12)" />
                <path d="M58 180H462 M82 112H438 M82 248H438 M260 38V322" stroke="rgba(255,255,255,.13)" strokeWidth="1" fill="none" />
                <path d="M108 118 C168 64 216 112 260 180 S354 252 422 114" stroke="url(#ff-world-glow)" strokeWidth="2" strokeDasharray="5 8" fill="none" />
                <path d="M150 244 C210 194 300 198 366 118" stroke="#E8C77C" strokeWidth="1.6" strokeDasharray="4 7" fill="none" opacity=".8" />
                <circle cx="150" cy="244" r="5" fill="#E8C77C" /><circle cx="260" cy="180" r="5" fill="#E8C77C" /><circle cx="366" cy="118" r="5" fill="#E8C77C" /><circle cx="422" cy="114" r="4" fill="#E8C77C" />
              </svg>
              <span className="home-hero__map-label home-hero__map-label--india">INDIA</span>
              <span className="home-hero__map-label home-hero__map-label--uk">UK / EU</span>
              <span className="home-hero__map-label home-hero__map-label--us">US</span>
            </div>
            <div className="home-hero__workspace">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold-dark">FileFast approach</p>
                  <h2 className="mt-1 text-base font-semibold text-navy">A clearer compliance workflow</h2>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f6edd9] text-lg font-bold text-navy">F</span>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  ["01", "Understand", "Business and jurisdiction"],
                  ["02", "Assess", "Scope, records and requirements"],
                  ["03", "Prepare", "Organise and coordinate"],
                  ["04", "Complete", "Review agreed deliverables"]
                ].map(([number, title, description]) => (
                  <div key={number} className="home-hero__workflow-row">
                    <span className="home-hero__workflow-number">{number}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-navy">{title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{description}</p>
                    </div>
                    <span className="home-hero__workflow-mark" aria-hidden="true">↗</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-[10px] leading-5 text-slate-500">Illustrative service workflow. Actual scope depends on the selected service and jurisdiction.</p>
            </div>
            <div className="home-hero__floating-note home-hero__floating-note--top"><span className="home-hero__floating-icon">◎</span><span><strong>India + global</strong><small>Cross-border coordination</small></span></div>
            <div className="home-hero__floating-note home-hero__floating-note--bottom"><span className="home-hero__floating-icon home-hero__floating-icon--gold">✓</span><span><strong>Clear next steps</strong><small>Scope before engagement</small></span></div>
          </div>
        </div>
      </section>

      <section className="border-b border-silver/70 bg-white">
        <div className="container-page grid gap-5 py-6 text-center sm:grid-cols-3 sm:text-left">
          <div><p className="text-sm font-semibold text-navy">Transparent next steps</p><p className="mt-1 text-xs leading-5 text-navy/65">Know your documents, scope and timeline before we begin.</p></div>
          <div className="border-silver/70 sm:border-x sm:px-8"><p className="text-sm font-semibold text-navy">One practical point of contact</p><p className="mt-1 text-xs leading-5 text-navy/65">Message, call or email—choose the channel that works for you.</p></div>
          <div className="sm:pl-8"><p className="text-sm font-semibold text-navy">Built for founders everywhere</p><p className="mt-1 text-xs leading-5 text-navy/65">India compliance expertise with global expansion coordination.</p></div>
        </div>
      </section>

      <section className="home-audience-section py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
            <div>
              <p className="eyebrow">Support built around your business</p>
              <h2 className="mt-3 max-w-lg font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">Different businesses. Different compliance priorities.</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-navy/65 sm:text-base">Start with the stage you are at. Explore the services and coordination that may fit your requirements, then discuss the exact scope with our team.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[
              { number: "01", title: "Individuals & professionals", text: "Income tax returns, tax records, TDS matters and notice-response support.", detail: "Personal tax support", href: "/services?category=Income%20Tax%20Services", tone: "light" },
              { number: "02", title: "Startups & founders", text: "Business registrations, GST setup, recurring compliance and accounting foundations.", detail: "Business setup", href: "/services?category=Business%20Registration", tone: "dark" },
              { number: "03", title: "SMEs & established businesses", text: "GST returns, reconciliations, bookkeeping, TDS and monthly compliance coordination.", detail: "Ongoing compliance", href: "/services?category=GST%20Services", tone: "light" },
              { number: "04", title: "E-commerce & marketplace sellers", text: "Marketplace GST, TCS, settlement records and seller compliance workflows.", detail: "Seller operations", href: "/services?category=Digital%20Business%20Services", tone: "gold" },
              { number: "05", title: "International sellers & exporters", text: "Cross-border VAT assessment, marketplace activity and country-specific coordination.", detail: "International trade", href: "/global", tone: "dark" },
              { number: "06", title: "Overseas businesses in India", text: "India-side GST, tax, registrations and accounting support, with scope assessed case by case.", detail: "India market entry", href: "/global", tone: "light" }
            ].map((item) => (
              <article key={item.number} className={`home-audience-card home-audience-card--${item.tone}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="home-audience-card__number">{item.number}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[.16em] opacity-65">{item.detail}</span>
                </div>
                <h3 className="mt-7 font-display text-xl font-semibold leading-snug">{item.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 opacity-75">{item.text}</p>
                <Link href={item.href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold underline decoration-[#C9A24B] underline-offset-4">Explore support <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SIMPLE SERVICE DIRECTORY — all available services grouped by customer need */}
      <section id="service-categories" className="bg-slate-50 py-14 sm:py-20">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow">FileFast Services</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">What do you need help with?</h2>
            <p className="mt-4 text-sm leading-7 text-navy/70 sm:text-base">
              Browse the services below in simple categories. Select a service to understand what it includes, who it is for and how to get started. Not sure what you need? Contact us and explain your situation.
            </p>
            <p className="mt-3 text-sm text-navy/70">Looking for local support? <Link href="/chennai-tax-compliance" className="font-semibold text-gold-dark underline underline-offset-4">Explore GST, ITR and business compliance services in Chennai</Link>.</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              { name: "GST Services", intro: "For businesses registered or planning to register under GST.", examples: "GST registration, return filing, e-invoicing, e-way bills, ITC reconciliation and eligible refund documentation.", slugs: ["gst-registration", "gstr-1-filing", "gstr-3b-filing", "gst-registration-cancellation", "gst-notice-reply", "qrmp-scheme-support", "cmp-08-composition-return", "gstr-4-annual-return", "gstr-10-final-return", "gstr-9-annual-return", "gst-ims-itc-reconciliation", "gst-refund-documentation-support", "gst-einvoice-ewaybill-assistance", "gst-lut-filing"], filter: "GST Services" },
              { name: "Income Tax & TDS", intro: "For individuals, freelancers, professionals and businesses.", examples: "Income Tax Return filing, TDS/TCS returns and income-tax notice response support.", slugs: ["itr-filing", "tds-return-filing", "tcs-return-filing", "income-tax-notice-response"], filter: "Income Tax Services" },
              { name: "Start or Register a Business", intro: "For founders, new businesses and entrepreneurs.", examples: "Company registration and MSME/Udyam registration.", slugs: ["company-registration", "msme-registration"], filter: "Business Registration" },
              { name: "Business Licences", intro: "For businesses that need licences or import-export permissions.", examples: "FSSAI registration and Import Export Code (IEC).", slugs: ["fssai-registration", "iec-registration", "trade-licence-assistance"], filter: "Licenses" },
              { name: "Online Seller & Marketplace Support", intro: "For sellers joining online marketplaces or managing e-commerce compliance.", examples: "GeM registration and e-commerce tax compliance.", slugs: ["gem-registration", "ecommerce-tax-compliance", "quick-commerce-seller-onboarding", "marketplace-settlement-tcs-reconciliation", "tiktok-shop-settlement-reconciliation"], filter: "Digital Business Services" },
              { name: "International Tax & VAT", intro: "For businesses operating or selling across borders.", examples: "UK VAT, EU VAT/OSS/IOSS, UAE VAT, US tax coordination and global expansion advisory.", slugs: ["uk-vat-compliance", "eu-vat-oss-ioss", "uae-vat-compliance", "us-tax-sales-tax", "global-expansion-advisory", "uk-company-registration-from-india"], filter: "Global Tax & VAT" },
              { name: "Other Tax & Compliance Support", intro: "For businesses that need help understanding ongoing compliance requirements.", examples: "General compliance, ROC/MCA annual filings and employer statutory compliance coordination.", slugs: ["compliance-services", "roc-annual-compliance", "epf-esi-payroll-compliance"], filter: "Compliance Services" },
              { name: "Accounting & Bookkeeping", intro: "For businesses that need organised books and financial records.", examples: "Bookkeeping, payroll coordination, Virtual CFO, monthly MIS and cash-flow reporting.", slugs: ["accounting-bookkeeping", "payroll-compliance", "virtual-cfo-mis-reporting"], filter: "Accounting Services" },
              { name: "Trademark & Brand Protection", intro: "For businesses looking to protect their brand identity.", examples: "Trademark application support for brand names and logos.", slugs: ["trademark-registration"], filter: "Licenses" }
            ].map((category) => {
              const categoryServices = allServices.filter((service) => category.slugs.includes(service.slug));
              return (
                <div key={category.name} className="rounded-lg border border-silver bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="font-display text-xl font-semibold text-navy">{category.name}</h3>
                  <p className="mt-2 text-sm font-medium text-navy/80">{category.intro}</p>
                  <p className="mt-2 text-sm leading-6 text-navy/65">{category.examples}</p>
                  {categoryServices.length > 0 ? (
                    <ul className="mt-4 space-y-2 border-t border-silver/70 pt-4">
                      {categoryServices.map((service) => (
                        <li key={service._id || service.slug}>
                          <Link href={`/services/${service.slug}`} className="group flex items-start justify-between gap-3 text-sm text-navy hover:text-gold-dark">
                            <span><span className="font-medium">{service.name}</span>{service.shortDescription ? <span className="mt-0.5 block text-xs leading-5 text-navy/55">{service.shortDescription}</span> : null}</span>
                            <span className="shrink-0 text-gold-dark" aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 border-t border-silver/70 pt-4 text-xs leading-5 text-navy/55">Contact us to discuss availability and the right professional support for this requirement.</p>
                  )}
                  <Link href={`/services?category=${encodeURIComponent(category.filter)}`} className="mt-5 inline-flex text-xs font-semibold text-gold-dark hover:underline">View category details →</Link>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start gap-3 rounded-lg bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold">Not sure which service you need?</h3>
              <p className="mt-1 text-sm text-white/70">Tell us what you are trying to do. We will help identify the relevant service and document checklist.</p>
            </div>
            <a href="https://wa.me/919444614182?text=I%20need%20help%20choosing%20a%20FileFast%20service" target="_blank" rel="noopener noreferrer" className="btn-gold shrink-0">Ask on WhatsApp</a>
          </div>
          <div className="mt-6 text-center">
            <Link href="/services" className="text-sm font-semibold text-navy underline decoration-gold underline-offset-4">View the complete service directory</Link>
          </div>
        </div>
      </section>

            <section id="service-pricing" className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Transparent Professional Fees</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">Clear starting prices. No surprise scope.</h2>
            <p className="mt-4 text-sm leading-7 text-navy/70">Compare our introductory professional fees across tax, registrations, accounting and global compliance. Final fees are confirmed after checking your documents, transaction volume and exact scope.</p>
          </div>
          <div className="mt-8 rounded-lg border border-gold/40 bg-[#fffaf0] p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-gold-dark">New-client GST starter offer</p>
                <p className="mt-1 font-display text-2xl font-semibold text-navy">One eligible Nil GST return from ₹49</p>
                <p className="mt-2 max-w-2xl text-xs leading-5 text-navy/65">Professional fee for one basic nil GSTR-1 or GSTR-3B return only, after eligibility and document checks. It does not cover both returns, transaction reporting, reconciliation, notices or additional work. Confirm the total fee before authorising filing.</p>
              </div>
              <a href="https://wa.me/919444614182?text=I%20want%20to%20check%20eligibility%20for%20the%20FileFast%20GST%20starter%20offer" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-[#081b35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17375d]">Check offer eligibility</a>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service) => {
              const hasOffer = Boolean(service.offerPrice);
              return (
                <article key={service.slug} className="flex flex-col rounded-lg border border-silver/70 bg-white p-5 transition hover:border-gold hover:shadow-md">
                  <p className="eyebrow">{service.category}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-navy">{service.name}</h3>
                  <div className="mt-4">
                    {hasOffer ? (
                      <>
                        <p className="text-xs font-semibold uppercase tracking-wide text-green-700">{service.offerLabel || "Introductory professional fee"}</p>
                        <div className="mt-1 flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-3xl font-semibold text-navy">₹{Number(service.offerPrice).toLocaleString("en-IN")}</span>
                        </div>
                        {service.pricingUnit ? <p className="mt-1 text-xs text-navy/60">{service.pricingUnit}</p> : null}
                      </>
                    ) : <p className="font-display text-xl font-semibold text-navy">Custom quotation</p>}
                  </div>
                  <p className="mt-3 flex-1 text-xs leading-5 text-navy/65">{service.pricingNote || service.shortDescription}</p>
                  <Link href={`/services/${service.slug}`} className="mt-4 inline-flex text-sm font-semibold text-gold-dark underline underline-offset-4">View scope & pricing →</Link>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs leading-5 text-navy/55">All amounts are professional service fees in INR unless stated otherwise. Government/statutory fees, third-party charges and applicable GST are additional where relevant. Offer pricing applies only to the stated scope and eligible cases. No government approval or tax outcome is guaranteed.</p>
          <div className="mt-8 flex flex-col items-start gap-3 rounded-lg border border-gold/30 bg-[#fffaf0] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.14em] text-gold-dark">Start with a clear next step</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-navy">Not sure which compliance service fits?</h3>
              <p className="mt-1 text-sm leading-6 text-navy/65">Share your business type, location and requirement. We will help identify the relevant service and document checklist before any paid work begins.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <a href="#consultation" className="btn-gold">Request a consultation</a>
              <a href="https://wa.me/919444614182?text=Hello%20FileFast%2C%20please%20help%20me%20choose%20the%20right%20tax%20or%20compliance%20service." target="_blank" rel="noopener noreferrer" className="btn-navy-outline">WhatsApp us</a>
            </div>
          </div>

        </div>
      </section>

      {/* Genuine client feedback only; never populate this area with invented reviews. */}
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="container-page">
          <p className="eyebrow text-gold">Client Testimonials</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="mt-2 font-display text-3xl font-semibold">Feedback from our clients</h2>
            <div className="flex flex-wrap gap-2">
              <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-sm border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
                Read all Google reviews ↗
              </a>
              <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-sm border border-[#e8c77c]/70 px-4 py-2 text-sm font-semibold text-[#e8c77c] transition hover:bg-[#e8c77c] hover:text-[#081b35]">
                Leave honest feedback ↗
              </a>
            </div>
          </div>
          <p className="mt-3 text-sm text-white/65">Selected Google review highlights and published client feedback. Each Google excerpt links to the original listing.</p>
          <p className="mt-2 text-xs text-white/55">These are selected excerpts, not a complete copy of every Google review.</p>
          {testimonials.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 6).map((t) => <TestimonialCard key={t._id} testimonial={t} />)}
            </div>
          ) : (
            <div className="mt-8 max-w-2xl rounded-lg border border-white/15 bg-white/5 p-6">
              <p className="text-sm leading-7 text-white/80">This space is reserved for genuine client feedback. Reviews will appear here after they are added and published by the FileFast team.</p>
              <p className="mt-3 text-xs text-white/55">We do not publish sample or invented reviews.</p>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container-page py-16 sm:py-20">
        <p className="eyebrow text-center">Why Choose FileFast</p>
        <h2 className="mt-2 text-center font-display text-3xl font-semibold text-navy">
          Tax, VAT and Compliance Support Built Around Your Business
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((item) => (
            <div key={item.title} className="rounded-sm border border-silver/70 p-6">
              <div className="gold-rule" />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-silver/70 bg-white py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Global Tax & VAT</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Compliance support across borders</h2>
            <p className="mt-4 text-sm leading-7 text-navy/70">For businesses selling internationally, tax obligations can depend on customer location, goods movement, marketplace activity and business structure. FileFast helps organise the facts and coordinate the next steps for UK VAT, EU VAT and OSS/IOSS, UAE VAT, US tax and sales-tax workflows, alongside India GST and income-tax compliance.</p>
            <p className="mt-3 text-sm leading-7 text-navy/70">The exact scope depends on your case. Where local registration, tax advice or filing requires country-specific expertise, we help identify the need for an appropriate local professional.</p>
            <Link href="/global" className="btn-navy-outline mt-6 inline-flex">Explore Global Tax Support</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["India", "GST, ITR, TDS & business compliance"],
              ["United Kingdom", "VAT readiness & filing coordination"],
              ["European Union", "VAT, OSS/IOSS & cross-border records"],
              ["United Arab Emirates", "VAT readiness & return coordination"],
              ["United States", "Tax and sales-tax workflow coordination"],
              ["E-commerce", "Marketplace and multi-country tax records"]
            ].map(([title, body]) => (
              <div key={title} className="rounded-sm border border-silver/70 p-5">
                <h3 className="font-display text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeReferenceMedia />
      <HomeGrowthSections />

      <section className="bg-[#f5f7fa] py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Knowledge Centre</p><h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">Practical guides for better business decisions</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-navy/70">Understand filing requirements, documents, tax treatment and compliance workflows through focused guides, document checklists and official-source references.</p></div>
            <Link href="/blog" className="text-sm font-semibold text-gold-dark underline underline-offset-4">Explore all articles →</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {blogPosts.map((post) => <article key={post._id || post.slug} className="flex h-full flex-col rounded-xl border border-silver/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <p className="eyebrow">{post.category || "Business & Compliance"}</p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-navy">{post.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-navy/70">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex text-sm font-semibold text-gold-dark">Read the guide →</Link>
            </article>)}
          </div>
          {!blogPosts.length && <p className="mt-6 text-sm text-navy/65">New practical guides are being prepared. Contact FileFast for help with your requirement.</p>}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page py-16 sm:py-20">
        <p className="eyebrow text-center">FAQs</p>
        <h2 className="mt-2 text-center font-display text-3xl font-semibold text-navy">
          Common Questions
        </h2>
        <div className="mx-auto mt-10 max-w-2xl space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-sm border border-silver/70 p-5">
              <summary className="cursor-pointer font-semibold text-navy">{f.q}</summary>
              <p className="mt-2 text-sm text-navy/70">{f.a}</p>
            </details>
          ))}
          <div className="pt-2 text-center">
            <Link href="/faq" className="text-sm font-semibold text-gold-dark underline underline-offset-4">Browse all tax and compliance FAQs →</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="consultation" className="bg-silver-light py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Get Started</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy">
              Request a Consultation
            </h2>
            <p className="mt-3 text-sm text-navy/70">
              Tell us your business type, country and compliance requirement. We’ll review your request and explain the next steps.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/919444614182"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                WhatsApp Now
              </a>
              <a href="tel:+919444614182" className="btn-navy-outline">
                Call Now
              </a>
            </div>
          </div>
          <div className="rounded-sm border border-silver/70 bg-white p-6 sm:p-8">
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
