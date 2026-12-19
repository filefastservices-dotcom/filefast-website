import { notFound } from "next/navigation";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import ServiceCard from "@/components/ServiceCard";
import { getServiceBySlug, getServices } from "@/lib/data";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  const rawTitle = service.metaTitle || service.name;
  const pageTitle = rawTitle.replace(/\s*\|\s*FileFast(?: Global)?$/i, "");
  return {
    title: pageTitle,
    description: service.metaDescription || service.shortDescription,
    keywords: service.seoKeywords || undefined,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      url: "https://www.filefastglobal.com/services/" + service.slug,
      title: pageTitle,
      description: service.metaDescription || service.shortDescription,
      images: service.ogImage ? [service.ogImage] : undefined
    }
  };
}

function Section({ eyebrow, title, children }) {
  return (
    <div className="service-content-section border-t border-silver/60 py-10 first:border-t-0 first:pt-0">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="mt-2 font-display text-2xl font-semibold text-navy">{title}</h2>}
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  let relatedServices = [];
  if (service.relatedServiceSlugs?.length) {
    const all = await getServices({});
    relatedServices = all.filter((s) => service.relatedServiceSlugs.includes(s.slug));
  }

  const whatsappMsg = `Hi FileFast, I'm interested in ${service.name}`;
  const serviceUrl = "https://www.filefastglobal.com/services/" + service.slug;
  const relatedGuidesByService = {
    "gst-registration": [["GST registration documents by business type", "gst-registration-documents-proprietorship-partnership-llp-company"], ["GST registration address-proof checklist", "gst-registration-address-proof-owned-rented-consent-premises"]],
    "gstr-1-filing": [["GST return filing guide for Indian businesses", "gst-return-filing-guide-india-businesses"], ["Documents required for GST returns", "documents-required-for-gst-return-filing"]],
    "gstr-3b-filing": [["GSTR-2B and purchase-register reconciliation", "gst-2b-vs-purchase-register-reconciliation"], ["GST return reconciliation checklist", "gst-return-reconciliation-month-end-checklist"], ["GSTR-9 annual return reconciliation", "gstr9-annual-return-reconciliation-checklist"], ["GST IMS monthly invoice review", "gst-ims-invoice-review-monthly-itc-workflow"]],
    "itr-filing": [["Individual and business ITR document checklist", "income-tax-return-documents-individual-business-checklist"], ["NRI income-tax return checklist", "nri-income-tax-return-india-checklist"], ["NRI India tax residency and travel-day records", "nri-india-tax-residency-travel-records-checklist"]],
    "msme-registration": [["Udyam MSME registration documents and benefits", "udyam-msme-registration-documents-benefits-and-process"]],
    "fssai-registration": [["Food-business registration and licence selection", "fssai-food-business-registration-license-selection-checklist"], ["Restaurant and cloud-kitchen compliance", "restaurant-cloud-kitchen-gst-fssai-compliance-tamil-nadu"]],
    "tds-return-filing": [["Quarterly TDS return filing checklist", "tds-return-filing-quarterly-checklist-form-24q-26q-27q"]],
    "iec-registration": [["IEC application checklist for importers and exporters", "iec-import-export-code-application-checklist"], ["GST export documentation and LUT", "gst-lut-export-without-payment-of-igst-guide"]],
    "gst-lut-filing": [["GST LUT filing for exports without payment of IGST", "gst-lut-export-without-payment-of-igst-guide"], ["GST for SaaS exporters", "gst-for-saas-exporters-india-lut-invoice-records"]],
    "gst-reconciliation-itc-review": [["GSTR-2B and purchase-register reconciliation", "gst-2b-vs-purchase-register-reconciliation"], ["Monthly GST ITC review checklist", "gst-itc-monthly-review-checklist-business"]],
    "gst-ims-itc-reconciliation": [["GSTR-2B and purchase-register reconciliation", "gst-2b-vs-purchase-register-reconciliation"], ["Monthly GST ITC review checklist", "gst-itc-monthly-review-checklist-business"]],
    "accounting-bookkeeping": [["Monthly bookkeeping checklist for small businesses", "monthly-bookkeeping-checklist-small-business-india"], ["Small-business month-end accounting checklist", "small-business-month-end-accounting-checklist-india"], ["Small-business month-end close and bank reconciliation", "small-business-month-end-books-bank-reconciliation-checklist"]],
    "marketplace-settlement-tcs-reconciliation": [["Marketplace settlement reconciliation guide", "gst-marketplace-settlement-reconciliation-guide"], ["E-commerce GST and seller invoicing", "ecommerce-marketplace-gst-compliance-seller-invoicing-tcs-reconciliation"]],
    "tiktok-shop-settlement-reconciliation": [["TikTok Shop settlement report reconciliation", "tiktok-shop-settlement-report-reconciliation-guide"]],
    "uk-vat-compliance": [["UK VAT registration for Indian businesses", "uk-vat-registration-indian-businesses-threshold-nonresident"], ["UK VAT return data reconciliation", "uk-vat-return-data-reconciliation"]],
    "uae-vat-compliance": [["UAE VAT registration readiness for businesses", "uae-vat-registration-business-readiness"], ["UAE VAT return records and reconciliation", "uae-vat-return-record-reconciliation"]],
    "us-tax-sales-tax": [["US sales-tax economic nexus review", "us-sales-tax-economic-nexus-review"], ["US marketplace facilitator records", "us-sales-tax-marketplace-facilitator-records"]],
    "global-expansion-advisory": [["US sales-tax economic nexus review", "us-sales-tax-economic-nexus-review"], ["UK VAT registration for Indian businesses", "uk-vat-registration-indian-businesses-threshold-nonresident"], ["UAE VAT registration readiness", "uae-vat-registration-business-readiness"]],
    "eu-vat-oss-ioss": [["EU OSS and IOSS for e-commerce sellers", "eu-oss-ioss-vat-registration-returns-indian-sellers-guide"]],
    "gst-notice-reply": [["GST notice response document checklist", "gst-notice-response-document-checklist"], ["GST ITC mismatch notice review", "gst-notice-itc-mismatch-reconciliation"]],
    "qrmp-scheme-support": [["GST return filing frequency and QRMP", "gst-return-filing-frequency-monthly-quarterly-qrmp"], ["Changing from monthly to quarterly GST returns", "gst-qrmp-scheme-change-monthly-quarterly-returns-guide"]],
    "gst-registration-cancellation": [["GST cancellation and GSTR-10 final return guide", "gst-registration-cancellation-gstr-10-final-return-guide"], ["GST registration cancellation exit checklist", "gst-registration-cancellation-exit-checklist"]],
    "gstr-10-final-return": [["GST cancellation and GSTR-10 final return guide", "gst-registration-cancellation-gstr-10-final-return-guide"]],
    "gst-refund-documentation-support": [["GST refund documentation for exporters", "gst-refund-exporter-document-pack"], ["GST refund checklist for exporters", "gst-refund-exporters-documentation-checklist"]],
    "quick-commerce-seller-onboarding": [["E-commerce GST and marketplace seller compliance", "ecommerce-marketplace-gst-compliance-seller-invoicing-tcs-reconciliation"], ["Marketplace settlement reconciliation", "marketplace-settlement-gst-tcs-reconciliation-online-sellers"]]
  };
  const relatedGuides = (relatedGuidesByService[service.slug] || []).map(([title, slug]) => ({ title, slug }));
  const internationalService = service.category === "Global Tax & VAT";
  const marketByServiceSlug = {
    "uk-vat-compliance": { "@type": "Country", name: "United Kingdom" },
    "eu-vat-oss-ioss": { "@type": "Place", name: "European Union" },
    "uae-vat-compliance": { "@type": "Country", name: "United Arab Emirates" },
    "us-tax-sales-tax": { "@type": "Country", name: "United States" }
  };
  const serviceArea = marketByServiceSlug[service.slug]
    || (internationalService
      ? [
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Place", name: "European Union" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "United States" }
        ]
      : { "@type": "Country", name: "India" });
  const schemaGraph = [
    {
      "@type": "Service",
      "@id": serviceUrl + "#service",
      name: service.name,
      description: service.shortDescription,
      url: serviceUrl,
      serviceType: service.category,
      areaServed: serviceArea,
      provider: {
        "@type": "ProfessionalService",
        name: "FileFast Global",
        url: "https://www.filefastglobal.com",
        telephone: "+91 9444614182",
        email: "contact@filefastglobal.com"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": serviceUrl + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.filefastglobal.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.filefastglobal.com/services" },
        { "@type": "ListItem", position: 3, name: service.name, item: serviceUrl }
      ]
    },
    ...(service.faqs?.length ? [{
      "@type": "FAQPage",
      "@id": serviceUrl + "#faq",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    }] : [])
  ];

  // Escape HTML-significant characters so CMS text cannot close the script element.
  const serializedSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": schemaGraph
  })
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializedSchema }} />
      <nav aria-label="Breadcrumb" className="container-page pt-6 text-xs text-navy/60">
        <Link href="/" className="hover:text-gold-dark">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/services" className="hover:text-gold-dark">Services</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="text-navy/80">{service.name}</span>
      </nav>
      {/* Hero */}
      <section className="service-hero">
  <div className="container-page grid gap-9 py-14 sm:py-18 lg:grid-cols-[1fr_360px] lg:items-center lg:py-20">
    <div>
      <p className="service-hero__eyebrow">{service.category} <span aria-hidden="true">/</span> FileFast Global</p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">{service.name}</h1>
      <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">{service.shortDescription}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={"https://wa.me/919444614182?text=" + encodeURIComponent(whatsappMsg)} target="_blank" rel="noopener noreferrer" className="service-hero__primary">Discuss this service <span aria-hidden="true">↗</span></a>
        <a href="#request-service" className="service-hero__secondary">Request a service quote</a>
      </div>
      <p className="mt-6 text-xs leading-6 text-white/50">Scope, documents, professional fees and any third-party requirements are confirmed before engagement.</p>
    </div>
    <aside className="service-hero__scope">
      <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold-dark">Your service pathway</p>
      <h2 className="mt-2 font-display text-xl font-semibold text-navy">A clear start to finish</h2>
      <ol className="mt-5 space-y-3">
        {[
          ["01", "Understand", "Clarify the requirement and business context"],
          ["02", "Assess", "Confirm scope, documents and dependencies"],
          ["03", "Prepare", "Organise information and coordinate the work"],
          ["04", "Review", "Confirm agreed deliverables and next steps"]
        ].map(([number, title, description]) => (
          <li key={number} className="flex gap-3 border-t border-slate-100 pt-3">
            <span className="service-hero__scope-number">{number}</span>
            <span><strong className="block text-sm text-navy">{title}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span></span>
          </li>
        ))}
      </ol>
    </aside>
  </div>
</section>

      <div className="service-detail-layout container-page grid gap-12 py-12 lg:grid-cols-3 lg:py-16">
        {/* Main content */}
        <div className="service-detail-main lg:col-span-2">
          {service.fullDescription && (
            <Section eyebrow="Overview" title="Service Overview">
              <p className="whitespace-pre-line text-sm leading-relaxed text-navy/80">
                {service.fullDescription}
              </p>
            </Section>
          )}

          {service.benefits?.length > 0 && (
            <Section eyebrow="Benefits" title="Why You Need This">
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-navy/80">
                    <span className="text-gold-dark">✓</span> {b}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {service.eligibility?.length > 0 && (
            <Section eyebrow="Eligibility" title="Who Can Apply">
              <ul className="space-y-2">
                {service.eligibility.map((e, i) => (
                  <li key={i} className="flex gap-2 text-sm text-navy/80">
                    <span className="text-gold-dark">•</span> {e}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {service.requiredDocuments?.length > 0 && (
            <Section eyebrow="Documents" title="Required Documents">
              <ul className="grid gap-2 sm:grid-cols-2">
                {service.requiredDocuments.map((d, i) => (
                  <li key={i} className="flex gap-2 text-sm text-navy/80">
                    <span className="text-gold-dark">•</span> {d}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {service.processFlow?.length > 0 && (
            <Section eyebrow="Process" title="How It Works">
              <ol className="space-y-5">
                {service.processFlow.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-display text-xl font-semibold text-gold-dark">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-semibold text-navy">{step.title}</p>
                      {step.description && (
                        <p className="mt-1 text-sm text-navy/70">{step.description}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          <Section eyebrow="Pricing" title="Professional Fees">
            {service.offerPrice ? (
              <div className="rounded-lg border border-gold/40 bg-[#fffaf0] p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-gold-dark">{service.offerLabel || "Introductory professional fee"}</p>
                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-3xl font-semibold text-navy">₹{Number(service.offerPrice).toLocaleString("en-IN")}</span>
                  {service.pricingUnit ? <span className="text-xs text-navy/60">{service.pricingUnit}</span> : null}
                </div>
                {service.pricingNote ? <p className="mt-3 text-sm leading-6 text-navy/70">{service.pricingNote}</p> : null}
              </div>
            ) : (
              <div className="rounded-lg border border-silver/70 bg-slate-50 p-5">
                <p className="font-display text-xl font-semibold text-navy">Custom quotation</p>
                <p className="mt-2 text-sm leading-6 text-navy/70">{service.pricingNote || service.pricingInfo}</p>
              </div>
            )}
            <p className="mt-3 text-xs leading-5 text-navy/55">Professional fees are confirmed after scope and document review. Government/statutory charges, third-party expenses and applicable GST are additional where relevant.</p>
          </Section>

          {service.faqs?.length > 0 && (
            <Section eyebrow="FAQs" title="Frequently Asked Questions">
              <div className="space-y-3">
                {service.faqs.map((f, i) => (
                  <details key={i} className="rounded-sm border border-silver/70 p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-navy">
                      {f.question}
                    </summary>
                    <p className="mt-2 text-sm text-navy/70">{f.answer}</p>
                  </details>
                ))}
              </div>
            </Section>
          )}

          {relatedGuides.length > 0 && (
            <Section eyebrow="Further reading" title="Helpful Guides & Checklists">
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/blog/${guide.slug}`}
                    className="group rounded-lg border border-silver/70 bg-white p-4 transition hover:border-gold/60 hover:bg-slate-50"
                  >
                    <span className="text-sm font-semibold text-navy group-hover:text-gold-dark">{guide.title}</span>
                    <span className="mt-2 block text-xs text-navy/55">Read the guide →</span>
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {relatedServices.length > 0 && (
            <Section eyebrow="Related" title="Related Services">
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedServices.map((s) => (
                  <ServiceCard key={s._id} service={s} />
                ))}
              </div>
            </Section>
          )}
        </div>

        {/* Sticky lead form sidebar */}
        <div className="service-detail-aside lg:col-span-1">
          <div id="request-service" className="service-enquiry-card scroll-mt-28 sticky top-24 rounded-xl border border-silver/70 bg-white p-6">
            <p className="font-display text-lg font-semibold text-navy">Request This Service</p>
            <p className="mt-1 text-sm text-navy/60">Share your requirement. We will review the details and confirm the appropriate scope and next steps.</p>
            <div className="mt-5">
              <LeadForm defaultService={service.name} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
