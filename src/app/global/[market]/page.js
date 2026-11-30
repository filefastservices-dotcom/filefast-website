import Link from "next/link";
import { notFound } from "next/navigation";

const SITE = "https://www.filefastglobal.com";

const MARKETS = {
  "uk-vat-for-indian-businesses": {
    country: "United Kingdom",
    short: "UK VAT readiness for Indian businesses",
    title: "UK VAT for Indian Businesses | Registration & Returns Support",
    description: "Understand UK VAT registration, marketplace sales, import records and return preparation when an Indian business sells to UK customers. FileFast Global coordinates records and specialist review.",
    h1: "UK VAT support for Indian businesses selling to the United Kingdom",
    intro: "Selling to UK customers can create VAT responsibilities even when your company is based in India. The correct position depends on the type of supply, where goods are located, who sells them, how orders are fulfilled and whether an online marketplace is involved. FileFast Global helps Indian founders organise the facts and coordinate a UK-specific review before registration or filing decisions are made.",
    focus: ["UK VAT registration readiness for overseas sellers", "Marketplace and direct-to-customer sales record review", "Import VAT, stock location and fulfilment information", "VAT return data preparation and reconciliation", "Making Tax Digital record-readiness coordination"],
    checklist: ["Indian entity incorporation and PAN details", "UK sales invoices, credit notes and order-level exports", "Customer type and delivery destination by transaction", "Inventory location, fulfilment and import/customs records", "Marketplace statements, fees and tax-collected reports", "Existing UK VAT number, returns and HMRC correspondence, if any"],
    steps: [{title:"Map the selling model",text:"Identify the contracting seller, goods location, customer type, marketplace involvement and delivery route."},{title:"Review the VAT questions",text:"Prepare the transaction facts for a UK registration and treatment assessment. Do not assume the domestic turnover threshold applies to an overseas seller."},{title:"Prepare the records",text:"Organise invoices, refunds, marketplace statements, import evidence and accounting summaries for review."},{title:"Coordinate the next step",text:"Confirm whether a UK tax agent or other qualified local professional is needed for registration, advice or filing."}],
    faqs: [
      ["Does the UK VAT registration threshold automatically apply to an Indian company?","No. HMRC guidance says the normal UK registration threshold does not apply to a non-established taxable person making taxable supplies in the UK. The legal test depends on whether the business has a UK establishment and makes, or intends to make, taxable supplies. Marketplace and goods-location rules can change the analysis."],
      ["Does selling through a UK marketplace remove every VAT responsibility?","No. Marketplace rules can treat the marketplace as the supplier for certain transactions, but not every sale or tax obligation is covered. Keep marketplace and direct-sale transactions identifiable and have the facts reviewed."],
      ["Do I need to form a UK company before registering for UK VAT?","Not necessarily. VAT registration and company incorporation are separate questions. A business may have VAT obligations without incorporating a UK company."],
      ["What should an Indian seller prepare first?","Prepare entity details, product or service descriptions, sales by channel, customer and delivery locations, inventory locations, import records, marketplace statements, refunds and prior HMRC records."]
    ],
    service: ["/services/uk-vat-compliance","UK VAT registration and returns support"],
    article: ["/blog/uk-vat-marketplace-vs-direct-sales-indian-sellers","UK VAT: marketplace vs direct sales"],
    official: [{label:"HMRC: Who should register for VAT",url:"https://www.gov.uk/government/publications/vat-notice-7001-should-i-be-registered-for-vat/vat-notice-7001-should-i-be-registered-for-vat"},{label:"HMRC: When to register for VAT",url:"https://www.gov.uk/register-for-vat"}],
    note:"This page is general business information, not a UK tax opinion. Registration liability, effective dates, marketplace treatment and filing requirements must be confirmed against current HMRC rules and the actual transactions."
  },
  "eu-vat-for-indian-sellers": {
    country: "European Union",
    short: "EU VAT, OSS and IOSS readiness for Indian sellers",
    title: "EU VAT for Indian Sellers | OSS & IOSS Compliance Support",
    description: "Prepare an Indian e-commerce business for EU VAT, OSS and IOSS review. Understand goods location, customer country, import flows and local registration questions with FileFast Global.",
    h1: "EU VAT, OSS and IOSS support for Indian online sellers",
    intro: "The European Union is a single market, but VAT outcomes still depend on the Member State, seller establishment, goods location, customer type and route used to deliver an order. OSS and IOSS are distinct reporting schemes, not universal replacements for every local VAT registration. FileFast Global helps Indian sellers map their transactions and prepare a reliable evidence pack for country-specific review.",
    focus: ["EU VAT readiness for cross-border e-commerce", "Union and non-Union OSS scheme assessment preparation", "IOSS workflow and import transaction data organisation", "Stock, fulfilment and domestic registration risk mapping", "Marketplace, refunds and country-level sales reconciliation"],
    checklist: ["Indian company and ownership information", "Countries where inventory is stored or orders are dispatched", "Order-level sales, refunds and customer country data", "Marketplace and payment processor reports", "Import declarations, customs and carrier records", "Existing EU VAT registrations, OSS/IOSS identifiers and returns"],
    steps: [{title:"Map each sales flow",text:"Record where goods start, where they end, who the customer is, and whether the order is direct or marketplace-facilitated."},{title:"Separate the VAT schemes",text:"Identify which transactions may fall under Union OSS, non-Union OSS, IOSS or ordinary domestic VAT reporting."},{title:"Prepare country-level records",text:"Reconcile orders, refunds, imports, marketplace reports and stock locations."},{title:"Confirm local requirements",text:"Coordinate the eligibility, registration and filing questions with the relevant Member State professional where needed."}],
    faqs: [
      ["Is OSS the same as IOSS?","No. OSS schemes cover defined categories of cross-border supplies, while IOSS is designed for qualifying distance sales of imported goods to EU consumers. The correct route depends on the seller, transaction and goods flow."],
      ["Does OSS remove the need for every local VAT registration?","No. OSS does not automatically cover all domestic transactions or remove registration requirements that may arise from storing goods, making local supplies or carrying out other activities in a Member State."],
      ["Can an Indian seller use IOSS directly?","The ability to use IOSS depends on the seller's establishment and the applicable intermediary rules. Some non-EU sellers need an EU-established intermediary. Confirm the current requirements before onboarding."],
      ["What records should I prepare?","Keep order-level sales, customer country, dispatch and destination, refunds, marketplace statements, import data, customs evidence, stock locations and existing VAT registrations."]
    ],
    service: ["/services/eu-vat-oss-ioss","EU VAT, OSS and IOSS compliance support"],
    article: ["/blog/eu-oss-ioss-indian-ecommerce-seller-records","EU OSS and IOSS: scheme and records"],
    official: [{label:"European Commission: VAT One Stop Shop guides",url:"https://vat-one-stop-shop.ec.europa.eu/guides_en"},{label:"European Commission: VAT One Stop Shop",url:"https://vat-one-stop-shop.ec.europa.eu/index_en"}],
    note:"EU VAT and customs rules change over time and may differ by Member State. This page is a preparation guide, not a determination of OSS/IOSS eligibility or local tax liability."
  },
  "uae-vat-for-indian-businesses": {
    country: "United Arab Emirates",
    short: "UAE VAT readiness for Indian businesses",
    title: "UAE VAT for Indian Businesses | Registration & Returns Support",
    description: "Review UAE VAT registration questions, non-resident taxable supplies, invoices and return records for Indian businesses. FileFast Global helps prepare documents and coordinate local review.",
    h1: "UAE VAT support for Indian businesses and cross-border sellers",
    intro: "An Indian company can have UAE VAT questions even if it has no UAE-incorporated entity. The key issues include the nature and place of taxable supplies, whether the business is resident or non-resident for UAE VAT purposes, and whether another party is responsible for accounting for VAT. FileFast Global helps prepare the business facts and records for a UAE-specific assessment.",
    focus: ["UAE VAT registration readiness for resident and non-resident businesses", "Taxable supply and import record organisation", "VAT return data preparation and reconciliation", "Input-tax evidence and invoice review preparation", "Coordination with UAE tax professionals where local advice is needed"],
    checklist: ["Indian company incorporation and ownership details", "Contracts and description of goods or services supplied", "UAE customer and supplier information", "Sales, purchase and expense invoices", "Import/export and customs records where applicable", "Existing TRN, VAT returns and FTA correspondence"],
    steps: [{title:"Understand the UAE activity",text:"Identify the supply, customer, place of supply, import route and whether a UAE-based party accounts for VAT."},{title:"Check registration questions",text:"Distinguish resident threshold rules from the special position of non-resident businesses."},{title:"Prepare supporting evidence",text:"Organise contracts, invoices, transaction summaries and import/export documents."},{title:"Coordinate registration or return work",text:"Confirm the local professional scope and filing responsibility before any submission."}],
    faqs: [
      ["What is the UAE mandatory VAT registration threshold for a UAE-resident business?","The Federal Tax Authority states AED 375,000 for the value of taxable supplies and imports over the previous 12 months or expected in the next 30 days. A voluntary registration threshold of AED 187,500 may apply to eligible resident businesses."],
      ["Does the AED 375,000 threshold apply to non-resident businesses?","The FTA states that a non-resident business making taxable supplies in the UAE may have to register regardless of value where no other person is responsible for accounting for the VAT. The resident threshold should not be assumed to protect an overseas seller."],
      ["Must an Indian company establish a UAE company to register for VAT?","VAT registration and legal-entity incorporation are separate matters. Whether a non-resident must register depends on its taxable supplies and whether another person accounts for VAT in the UAE."],
      ["How is UAE VAT registration submitted?","The FTA directs applicants to create or access an EmaraTax account, create a taxable-person profile and apply for VAT registration through the account. Eligibility and documents should be checked before submission."]
    ],
    service: ["/services/uae-vat-compliance","UAE VAT registration and returns support"],
    article: ["/blog/uae-vat-registration-indian-nonresident-business-checklist","UAE VAT: non-resident checklist"],
    official: [{label:"UAE Federal Tax Authority: VAT registration",url:"https://www.tax.gov.ae/en/services/vat.registration.aspx"},{label:"UAE Federal Tax Authority: VAT registration guidance",url:"https://tax.gov.ae/en/content/registration.for.vat.aspx"}],
    note:"Thresholds and registration tests must be checked against current FTA rules and the facts of the business. This page is general information and is not a UAE tax opinion."
  },
  "us-sales-tax-for-indian-sellers": {
    country: "United States",
    short: "US sales-tax readiness for Indian sellers",
    title: "US Sales Tax for Indian Sellers | State Nexus Support",
    description: "Prepare an Indian e-commerce business for US state sales-tax review. Organise state-level sales, inventory, marketplace and exemption records with FileFast Global.",
    h1: "US sales-tax support for Indian e-commerce sellers",
    intro: "The United States does not have one nationwide state sales-tax registration that covers every seller and transaction. Sales-tax obligations are determined under state and sometimes local rules. An Indian seller's position can depend on sales into each state, inventory or fulfilment locations, taxable product categories, marketplace activity and direct website orders. FileFast Global helps organise the evidence for a state-by-state review and coordinate qualified US tax support where required.",
    focus: ["State-by-state economic nexus data preparation", "Marketplace facilitator and direct-sale reconciliation", "Inventory and fulfilment location mapping", "Sales-tax registration and filing workflow coordination", "Exemption certificate and product-taxability record preparation"],
    checklist: ["Legal entity and ownership details", "Sales by state and reporting period", "Product descriptions and taxable/exempt classifications", "Marketplace facilitator reports and settlement statements", "Direct website orders, refunds and shipping data", "Inventory, warehouse and fulfilment locations", "Existing state registrations, returns and notices"],
    steps: [{title:"Build a state sales picture",text:"Separate gross sales, taxable sales, exempt sales, refunds and marketplace transactions by destination state."},{title:"Map possible nexus connections",text:"Review economic activity alongside physical presence, inventory, employees, agents and fulfilment arrangements."},{title:"Identify marketplace-covered sales",text:"Separate transactions where a marketplace may collect tax from direct sales and other seller responsibilities."},{title:"Coordinate state-specific review",text:"Confirm registration, filing frequency and responsible filer with an appropriately qualified US professional."}],
    faqs: [
      ["Is there one US sales-tax threshold for every state?","No. State rules differ in their thresholds, measurement periods, transaction tests and taxable-sales definitions. A state-by-state review is required."],
      ["What does economic nexus mean?","Economic nexus generally refers to a connection created by a seller's level of economic activity in a state, such as sales or transaction volume. The exact test is set by each state and may change."],
      ["If a marketplace collects sales tax, am I fully covered?","Not necessarily. Marketplace facilitator laws may shift collection and remittance for covered transactions, but direct sales, registrations, returns, income-tax questions and other obligations may remain."],
      ["What records should an Indian seller prepare?","Prepare sales by state, product descriptions, refunds, marketplace and direct-sale reports, inventory locations, exemption records, existing registrations and state notices."]
    ],
    service: ["/services/us-tax-sales-tax","US tax and sales-tax compliance coordination"],
    article: ["/blog/us-sales-tax-marketplace-direct-sales-indian-sellers","US sales tax: marketplace vs direct sales"],
    official: [{label:"Federation of Tax Administrators: State tax agency links",url:"https://taxadmin.org/state-tax-agencies/"},{label:"Streamlined Sales Tax: State resources",url:"https://www.streamlinedsalestax.org/for-businesses"}],
    note:"This page is not a determination of nexus or taxability. US state and local rules vary. Registration and filing decisions should be confirmed with a qualified professional for each relevant state."
  }
};

export function generateStaticParams() {
  return Object.keys(MARKETS).map((market) => ({ market }));
}

export async function generateMetadata({ params }) {
  const { market } = await params;
  const page = MARKETS[market];
  if (!page) return {};
  const url = `/global/${market}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    keywords: [page.country + " tax support for Indian businesses", page.country + " VAT compliance", page.country + " e-commerce tax", "cross-border tax compliance India", "FileFast Global"],
    openGraph: { type: "article", url: SITE + url, title: page.title, description: page.description, siteName: "FileFast Global" },
    twitter: { card: "summary_large_image", title: page.title, description: page.description }
  };
}

export async function generateMetadata({ params }) {
  const { market } = await params;
  const page = MARKETS[market];
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/global/${market}`,
    },
    openGraph: {
      type: "website",
      url: `${SITE}/global/${market}`,
      title: page.title,
      description: page.description,
    },
  };
}

function Section({ eyebrow, title, children }) {
  return <section className="border-t border-slate-200 py-9 first:border-t-0 first:pt-0">
    <p className="text-xs font-bold uppercase tracking-[.16em] text-[#9b762f]">{eyebrow}</p>
    <h2 className="mt-2 font-display text-2xl font-semibold text-navy">{title}</h2>
    <div className="mt-4 text-sm leading-7 text-slate-700">{children}</div>
  </section>;
}

export default async function InternationalMarketPage({ params }) {
  const { market } = await params;
  const page = MARKETS[market];
  if (!page) notFound();
  const url = SITE + "/global/" + market;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": url + "#service", name: page.short, serviceType: "International tax compliance coordination", provider: { "@type": "ProfessionalService", name: "FileFast Global", url: SITE }, areaServed: page.country, url },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "Global tax support", item: SITE + "/global" }, { "@type": "ListItem", position: 3, name: page.country, item: url }] },
      { "@type": "FAQPage", mainEntity: page.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }
    ]
  };
  const safeSchema = JSON.stringify(schema).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeSchema }} />
    <nav aria-label="Breadcrumb" className="container-page pt-6 text-xs text-slate-500"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/global">Global tax support</Link><span aria-hidden="true"> / </span><span aria-current="page">{page.country}</span></nav>
    <section className="bg-[#081b35] py-16 text-white sm:py-24">
      <div className="container-page max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#e8c77c]">International tax & compliance · {page.country}</p>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-5xl">{page.h1}</h1>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-white/75 sm:text-base">{page.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/global-tax-quote" className="inline-flex rounded-md bg-[#e8c77c] px-5 py-3 text-sm font-bold text-[#081b35]">Request an assessment</Link>
          <a href={`https://wa.me/919444614182?text=${encodeURIComponent("I need help with " + page.country + " tax compliance.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white">WhatsApp FileFast</a>
        </div>
      </div>
    </section>
    <main className="container-page grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:py-16">
      <div>
        <Section eyebrow="Where to start" title={`What Indian businesses need to review for ${page.country}`}><p>{page.intro}</p></Section>
        <Section eyebrow="Service scope" title={`How FileFast supports ${page.country} compliance`}><ul className="grid gap-3 sm:grid-cols-2">{page.focus.map(item => <li key={item} className="rounded-lg border border-slate-200 bg-white p-4"><span className="font-semibold text-navy">{item}</span></li>)}</ul></Section>
        <Section eyebrow="Preparation checklist" title="Documents and data to organise"><p className="mb-3">The final checklist depends on the business model and local requirements. These records are a useful starting point:</p><ul className="grid gap-2 sm:grid-cols-2">{page.checklist.map(item => <li key={item} className="flex gap-2"><span className="font-bold text-[#9b762f]">✓</span><span>{item}</span></li>)}</ul></Section>
        <Section eyebrow="Our workflow" title="A clear four-step process"><ol className="space-y-5">{page.steps.map((step,i) => <li key={step.title} className="flex gap-4"><span className="font-display text-xl font-semibold text-[#9b762f]">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-semibold text-navy">{step.title}</h3><p className="mt-1">{step.text}</p></div></li>)}</ol></Section>
        <Section eyebrow="Common questions" title={`Frequently asked questions about ${page.country} compliance`}><div className="space-y-3">{page.faqs.map(([question,answer]) => <details key={question} className="rounded-lg border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold text-navy">{question}</summary><p className="mt-3">{answer}</p></details>)}</div></Section>
        <Section eyebrow="Official information" title="Government and regulator resources"><ul className="space-y-2">{page.official.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#8b682b] underline underline-offset-4">{item.label} ↗</a></li>)}</ul><p className="mt-4 text-xs leading-6 text-slate-500">{page.note}</p></Section>
      </div>
      <aside className="space-y-5">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#9b762f]">Related FileFast service</p><Link href={page.service[0]} className="mt-3 block font-display text-xl font-semibold text-navy hover:text-[#8b682b]">{page.service[1]} →</Link><p className="mt-3 text-sm leading-6 text-slate-600">Review the service scope and prepare your records before requesting a case-specific quotation.</p><Link href="/global-tax-quote" className="mt-5 inline-flex w-full justify-center rounded-md bg-[#081b35] px-4 py-3 text-sm font-bold text-white">Get a tailored quote</Link></div>
        <div className="rounded-xl border border-slate-200 bg-white p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#9b762f]">Read the guide</p><Link href={page.article[0]} className="mt-3 block font-display text-lg font-semibold text-navy hover:text-[#8b682b]">{page.article[1]} →</Link><p className="mt-2 text-sm leading-6 text-slate-600">Explore the records and practical issues behind this market's compliance workflow.</p></div>
        <div className="rounded-xl bg-slate-50 p-6"><h2 className="font-display text-lg font-semibold text-navy">Serving businesses from India</h2><p className="mt-2 text-sm leading-6 text-slate-600">FileFast Global is based in Chennai, India. We help organise India-side records and coordinate cross-border compliance workflows with local professionals where needed.</p><a href="mailto:filefast.services@gmail.com" className="mt-4 block text-sm font-semibold text-[#8b682b]">filefast.services@gmail.com</a><a href="tel:+919444614182" className="mt-2 block text-sm font-semibold text-[#8b682b]">+91 94446 14182</a></div>
      </aside>
    </main>
  </>;
}
