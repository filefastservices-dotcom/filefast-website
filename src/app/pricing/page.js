import Link from "next/link";
import { getServices } from "@/lib/data";

export const metadata = {
  title: "Pricing & Compliance Packages | FileFast Global",
  description: "View FileFast Global's published GST, ITR, registration and accounting service fees, compare compliance engagement options, and request a clear scope-based quotation.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    url: "https://www.filefastglobal.com/pricing",
    title: "Pricing & Compliance Packages | FileFast Global",
    description: "Compare published FileFast Global service fees and discuss the right recurring India compliance, accounting or international tax engagement."
  }
};

const PACKAGES = [
  {
    name: "Starter",
    audience: "For individuals and early-stage businesses",
    summary: "A focused starting point for selected registrations, returns or essential compliance tasks.",
    scope: ["Selected individual service or filing", "Initial requirement and document review", "Clear scope and fee confirmation"],
    tone: "light"
  },
  {
    name: "Growth",
    audience: "For growing businesses and online sellers",
    summary: "A recurring compliance arrangement shaped around the business's filing calendar and transaction activity.",
    scope: ["Agreed recurring tax and compliance tasks", "Periodic record and reconciliation workflow", "Defined service frequency and transaction limits"],
    tone: "dark"
  },
  {
    name: "Business Plus",
    audience: "For established businesses",
    summary: "A broader engagement combining accounting support with selected tax and business compliance coordination.",
    scope: ["Agreed bookkeeping and accounting scope", "Selected tax and statutory compliance coordination", "Reporting and review cadence agreed in advance"],
    tone: "gold"
  },
  {
    name: "Global",
    audience: "For cross-border and international businesses",
    summary: "A market-specific assessment for international VAT, sales tax and expansion-related compliance coordination.",
    scope: ["Country and transaction-flow assessment", "Documentation and reporting readiness", "Local specialist coordination where required"],
    tone: "light"
  }
];

export default async function PricingPage() {
  const services = await getServices();
  const categories = [...new Set(services.map((service) => service.category).filter(Boolean))].sort();
  const byCategory = categories.map((category) => ({
    category,
    services: services.filter((service) => service.category === category)
  }));

  return (
    <>
      <section className="pricing-page-hero">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <p className="pricing-page-hero__eyebrow">Clear fees. Defined scope. Better planning.</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">Professional support, with pricing you can understand.</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">Review published individual service fees or discuss a recurring engagement. Every proposal confirms what is included, the filing frequency, transaction limits and any third-party costs before work begins.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/appointments" className="pricing-page-hero__primary">Discuss your requirements ↗</Link>
            <Link href="/services" className="pricing-page-hero__secondary">Browse individual services</Link>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-18">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Engagement options</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Choose the level of support your business needs.</h2>
          <p className="mt-4 text-sm leading-7 text-navy/65">These are engagement structures, not fixed-price bundles. The actual services and professional fees are confirmed after reviewing your requirement and expected workload.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((item, index) => (
            <article key={item.name} className={"pricing-package pricing-package--" + item.tone}>
              <div className="flex items-center justify-between gap-3"><span className="pricing-package__number">0{index + 1}</span><span className="text-[10px] font-bold uppercase tracking-[.14em] opacity-65">Engagement type</span></div>
              <h3 className="mt-7 font-display text-2xl font-semibold">{item.name}</h3>
              <p className="mt-2 text-xs font-semibold opacity-75">{item.audience}</p>
              <p className="mt-4 min-h-[90px] text-sm leading-7 opacity-80">{item.summary}</p>
              <ul className="mt-5 space-y-3 border-t border-current/15 pt-5 text-sm">
                {item.scope.map((scope) => <li key={scope} className="flex gap-2"><span aria-hidden="true">✓</span><span>{scope}</span></li>)}
              </ul>
              <Link href="/appointments" className="mt-7 inline-flex text-sm font-bold underline decoration-[#C9A24B] underline-offset-4">Discuss this engagement ↗</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#F8F9FB] py-14 sm:py-18">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Individual service fees</p><h2 className="mt-2 font-display text-3xl font-semibold text-navy">Published service pricing</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-navy/65">Prices shown below are the current service records published by FileFast. Where no amount is published, request a scope-based quotation.</p></div>
            <p className="text-xs text-navy/55">{services.length} services in the directory</p>
          </div>
          <div className="mt-8 space-y-7">
            {byCategory.map((group) => (
              <section key={group.category} className="pricing-category">
                <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-display text-xl font-semibold text-navy">{group.category}</h3><Link href={"/services?category=" + encodeURIComponent(group.category)} className="text-xs font-bold text-gold-dark underline underline-offset-4">View services ↗</Link></div>
                <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {group.services.map((service) => (
                    <Link key={service._id || service.slug} href={"/services/" + service.slug} className="pricing-service-row">
                      <span className="min-w-0"><strong className="block text-sm text-navy">{service.name}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{service.shortDescription}</span>{service.pricingNote ? <span className="mt-2 block line-clamp-3 text-[11px] font-normal leading-5 text-slate-500">{service.pricingNote}</span> : null}</span>
                      <span className="shrink-0 text-right text-sm font-bold text-navy">{service.offerPrice ? "₹" + Number(service.offerPrice).toLocaleString("en-IN") : "Quote"}<span className="mt-1 block text-[10px] font-semibold text-gold-dark">{service.offerLabel || (service.offerPrice ? "Published fee" : "On assessment")}</span><span className="mt-1 block text-[10px] font-normal text-slate-500">{service.pricingUnit || (service.offerPrice ? "Published fee" : "On assessment")}</span></span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {!services.length && <p className="mt-6 rounded-xl border border-silver bg-white p-6 text-sm text-navy/60">Service pricing will be published here when available. Contact FileFast for a quotation.</p>}
        </div>
      </section>

      <section className="container-page py-14 sm:py-18">
        <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="eyebrow">Before you engage</p><h2 className="mt-2 font-display text-3xl font-semibold text-navy">What your quotation should clarify.</h2><p className="mt-3 text-sm leading-7 text-navy/65">A professional fee is only meaningful when the work and its limits are clear. Ask us to confirm the following in writing before you proceed.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Professional service fee", "The agreed fee for FileFast's stated scope."],
              ["Applicable GST", "Whether GST is chargeable on the professional fee."],
              ["Government and statutory charges", "Any portal, registration or statutory amounts payable separately."],
              ["Third-party professional costs", "Any local specialist or external professional charges, where required."],
              ["Transaction and volume limits", "The record, invoice or transaction volume covered by the engagement."],
              ["Exclusions and renewal", "Out-of-scope work, additional charges and recurring renewal terms."]
            ].map(([title, text]) => <article key={title} className="rounded-xl border border-silver/70 bg-white p-5"><h3 className="font-semibold text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-navy/65">{text}</p></article>)}
          </div>
        </div>
        <p className="mt-8 rounded-xl border border-gold/30 bg-[#FFFCF4] p-5 text-xs leading-6 text-navy/65">Displayed service prices are indicative of the current published service records and may depend on the stated scope. Government charges, applicable GST and third-party professional expenses are additional where relevant. No tax outcome, refund or approval is guaranteed.</p>
      </section>
    </>
  );
}
