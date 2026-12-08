import Link from "next/link";

export const metadata = {
  openGraph: {
    url: "https://www.filefastglobal.com/global",
    title: "Global Tax & Compliance Support | FileFast Global",
    description: "Global tax, VAT and compliance coordination for Indian businesses and founders expanding to the UK, EU, UAE and US markets.",
  },
  alternates: { canonical: "/global" },
  title: "Global Tax & Compliance Support",
  description:
    "Global tax, VAT and compliance coordination for Indian businesses and founders expanding to the UK, EU, UAE and US markets."
};

const MARKETS = [
  {
    name: "India",
    services: ["GST registration, returns and monthly compliance", "GST reconciliation and eligible ITC review", "Income-tax return preparation", "TDS/TCS and business compliance"]
  },
  {
    name: "United Kingdom",
    services: ["VAT registration assessment and application coordination", "Recurring VAT return preparation workflow", "Making Tax Digital readiness and records", "Marketplace and cross-border VAT review"],
    links: [{ label: "UK VAT compliance support", href: "/services/uk-vat-compliance" }]
  },
  {
    name: "United States",
    services: ["Sales-tax nexus and registration readiness", "State sales-tax return coordination", "E-commerce marketplace transaction review", "Federal and state tax workflow coordination"],
    links: [{ label: "US tax and sales-tax support", href: "/services/us-tax-sales-tax" }]
  },
  {
    name: "United Arab Emirates",
    services: ["VAT registration readiness and documentation", "Periodic VAT return coordination", "Input-tax and transaction record review", "Business compliance documentation"],
    links: [{ label: "UAE VAT compliance support", href: "/services/uae-vat-compliance" }]
  },
  {
    name: "European Union",
    services: ["EU VAT registration readiness", "Union and non-Union OSS / IOSS workflows", "Cross-border e-commerce VAT review", "Local-country filing coordination"],
    links: [{ label: "EU VAT, OSS & IOSS support", href: "/services/eu-vat-oss-ioss" }]
  }
];

const GLOBAL_GUIDANCE = [
  { title: "Choose the right starting point", text: "Expansion work begins with the facts: where customers are located, how invoices are issued, whether goods move across borders, where teams work and which entities receive payment. This helps identify the questions that need country-specific professional review before a deadline arrives." },
  { title: "Keep records ready from day one", text: "A strong compliance file normally includes company registrations, PAN and GST records, ownership details, contracts, invoice samples, expected turnover, bank and payment-flow information. Preparing this early makes conversations with local advisers faster and more accurate." },
  { title: "Coordinate, do not guess", text: "VAT, sales tax, corporate tax and payroll rules depend on facts and local law. FileFast Global helps organise the India-side work and coordinate with appropriately qualified country-specific professionals where required." }
];

const FAQS = [
  { question: "Can FileFast Global help with UK VAT and Making Tax Digital?", answer: "We can help you organise information, understand the usual registration and reporting workflow, and coordinate with UK specialists where a local review or filing is required." },
  { question: "Do you provide EU VAT, OSS or IOSS support?", answer: "We help founders prepare the business, invoicing and transaction information needed for an EU VAT, OSS or IOSS assessment, then coordinate the next step with the relevant local professional." },
  { question: "Can you advise on UAE VAT or US tax?", answer: "We provide process coordination and India-side compliance support. UAE and US tax outcomes depend on the precise facts, so country-specific advice and filings are handled with the appropriate local professional review." },
  { question: "What should I bring to a global tax consultation?", answer: "Bring your company documents, GST and PAN details, target countries, customer locations, expected turnover, invoice examples, contracts and a short explanation of how payments and delivery work." }
];

export default function GlobalTaxPage() {
  return (
    <>
      <section className="global-page-hero">
  <div className="container-page grid gap-10 py-16 sm:py-20 lg:min-h-[590px] lg:grid-cols-[1fr_.9fr] lg:items-center lg:py-24">
    <div>
      <p className="global-page-hero__eyebrow">International tax & business compliance</p>
      <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">Take your business across borders. <span>Keep compliance in view.</span></h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-white/70">Plan the next market with a clearer view of VAT, sales-tax, records and reporting requirements. FileFast helps Indian and overseas businesses organise information and coordinate with qualified local professionals where needed.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/global-tax-quote" className="global-page-hero__primary">Request a country assessment ↗</Link><Link href="/appointments" className="global-page-hero__secondary">Book a consultation</Link></div>
      <p className="mt-6 text-xs leading-6 text-white/45">India-based service coordination · UK · EU · UAE · US</p>
    </div>
    <div className="global-page-hero__visual" aria-label="Illustrative international tax market coverage">
      <div className="global-page-hero__globe"><span>IN</span><span>GB</span><span>EU</span><span>AE</span><span>US</span></div>
      <div className="global-page-hero__visual-note"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-gold-dark">Cross-border readiness</p><p className="mt-2 font-display text-xl font-semibold text-navy">One organised view of your markets.</p><p className="mt-2 text-sm leading-6 text-slate-600">Business model · Transaction records · Jurisdiction review · Local specialist coordination</p></div>
    </div>
  </div>
</section>

      <section className="container-page py-16 sm:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow">Where we help</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Practical support, market by market.
          </h2>
          <p className="mt-4 text-navy/70">
            Start with a single market or build a coordinated plan for multiple countries. We make the process clearer, with specialist local review where required.
          </p>
        </div>

        <div className="global-market-grid mt-10 grid gap-5 md:grid-cols-2">
          {MARKETS.map((market) => (
            <article key={market.name} className="global-market-card rounded-xl border border-silver/70 bg-white p-7">
              <div className="flex items-center justify-between"><span className="global-market-card__code">{({"India":"IN","United Kingdom":"GB","United States":"US","United Arab Emirates":"AE","European Union":"EU"})[market.name]}</span><span className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Market {String(MARKETS.indexOf(market)+1).padStart(2,"0")}</span></div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-navy">{market.name}</h3>
              <ul className="mt-4 space-y-2 text-sm text-navy/70">
                {market.services.map((service) => (
                  <li key={service} className="flex gap-2"><span className="text-gold-dark">✓</span>{service}</li>
                ))}
              </ul>
              <div className="mt-5 border-t border-silver/70 pt-4"><Link href={market.links?.[0]?.href || "/services"} className="text-sm font-semibold text-gold-dark underline-offset-4 hover:underline">{market.links?.[0]?.label || "Explore India tax services"} →</Link></div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page py-14">
        <div className="max-w-3xl">
          <p className="eyebrow">Country-specific guides</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Explore tax guidance for your target market.</h2>
          <p className="mt-4 text-sm leading-7 text-navy/70">Each guide explains the records to prepare, common cross-border questions and where local professional review may be required.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["UK VAT for Indian businesses", "/global/uk-vat-for-indian-businesses"],
            ["EU VAT, OSS & IOSS for Indian sellers", "/global/eu-vat-for-indian-sellers"],
            ["UAE VAT for Indian businesses", "/global/uae-vat-for-indian-businesses"],
            ["US sales tax for Indian sellers", "/global/us-sales-tax-for-indian-sellers"]
          ].map(([label, href]) => <Link key={href} href={href} className="rounded-sm border border-silver/70 bg-white p-5 text-sm font-semibold text-navy hover:border-gold/70 hover:text-gold-dark">{label} <span aria-hidden="true">→</span></Link>)}
        </div>
      </section>

      <section className="border-y border-silver/70 bg-silver-light py-16">
        <div className="container-page grid gap-8 md:grid-cols-3">
          <div><h2 className="font-display text-xl font-semibold text-navy">1. Assess</h2><p className="mt-2 text-sm text-navy/70">Clarify your business model, target countries and deadlines.</p></div>
          <div><h2 className="font-display text-xl font-semibold text-navy">2. Prepare</h2><p className="mt-2 text-sm text-navy/70">Organise registrations, documentation, invoicing and reporting requirements.</p></div>
          <div><h2 className="font-display text-xl font-semibold text-navy">3. Coordinate</h2><p className="mt-2 text-sm text-navy/70">Keep filings and local specialist reviews on track as your business grows.</p></div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow">Global tax readiness</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">Expand with a clear compliance plan.</h2>
          <p className="mt-4 text-navy/70">Selling internationally can create VAT, sales-tax, invoicing, record-keeping and reporting questions long before a formal filing is due. FileFast Global gives founders a practical starting point: identify the markets involved, prepare the right information and coordinate reliable local review where required.</p>
          <p className="mt-4 text-navy/70">This approach is particularly useful for Indian businesses entering the UK, European Union, UAE or United States, and for overseas founders managing India-side GST, income-tax or business-registration requirements. It does not replace country-specific tax or legal advice; it helps make the next conversation efficient and well prepared.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {GLOBAL_GUIDANCE.map((item) => (
            <article key={item.title} className="rounded-sm border border-silver/70 bg-white p-7">
              <h3 className="font-display text-xl font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-navy/70">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-silver/70 bg-silver-light py-16">
        <div className="container-page max-w-4xl">
          <p className="eyebrow">Frequently asked questions</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Global tax and VAT coordination</h2>
          <div className="mt-8 space-y-5">
            {FAQS.map((faq) => (
              <article key={faq.question} className="rounded-sm border border-silver/70 bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-navy">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 text-center sm:py-24">
        <h2 className="font-display text-3xl font-semibold text-navy">Ready to enter a new market?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-navy/70">Book a consultation and tell us which countries you are targeting.</p>
        <Link href="/appointments" className="btn-gold mt-7">Book a consultation</Link>
        <p className="mx-auto mt-8 max-w-3xl text-xs leading-5 text-navy/55">Information on this site is general business guidance, not legal or tax advice. Country-specific filings and advice are subject to the relevant local professional review.</p>
      </section>
    </>
  );
}
