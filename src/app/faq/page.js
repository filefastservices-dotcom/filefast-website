import Link from "next/link";

export const metadata = {
  title: "Tax, GST & Business Compliance FAQs | FileFast Global",
  description: "Answers to common questions about GST filing, ITR preparation, business registrations, marketplace reconciliation, accounting and international tax coordination.",
  alternates: { canonical: "/faq" },
  openGraph: {
    url: "https://www.filefastglobal.com/faq",
    title: "Tax, GST & Business Compliance FAQs | FileFast Global",
    description: "Practical answers about GST, ITR, business registrations, accounting and global compliance support.",
  },
};

const faqs = [
  {
    q: "Which services does FileFast Global support?",
    a: "FileFast Global supports agreed GST registration and return workflows, ITR preparation and filing coordination, TDS/TCS return support, business registrations and licence processes, accounting and bookkeeping, e-commerce settlement reconciliation, and selected international VAT or tax-compliance coordination. The service page explains the scope and documents for each service.",
  },
  {
    q: "Can I use FileFast if my business is outside Chennai?",
    a: "FileFast is based in Chennai and can handle many document-led workflows remotely across India. Availability depends on the service, the taxpayer or business facts, the relevant jurisdiction and whether an in-person or appropriately licensed professional is required.",
  },
  {
    q: "What documents should I prepare before asking for GST registration support?",
    a: "The usual starting point is PAN and identity details, business constitution documents where applicable, authorised signatory details and principal place-of-business evidence. A rented, leased, owned or consent-based premises can require different supporting records. Use the current GST Portal checklist for the exact application and applicant type.",
  },
  {
    q: "What records are useful before preparing GST returns?",
    a: "Keep the sales and purchase registers, tax invoices, credit and debit notes, available GSTR-2B data, previous return acknowledgements, payment and bank records, e-invoice or e-way bill data where applicable, and a list of transactions needing review. The exact set depends on the return period, business activity and reconciliation scope.",
  },
  {
    q: "Can FileFast help reconcile GST data with Amazon, Flipkart or Meesho settlements?",
    a: "FileFast can help organise marketplace order, sales, refund, fee, settlement and TCS records and compare them with the books and relevant GST records. The marketplace report, seller account, transaction period and available tax statements determine the actual reconciliation work.",
  },
  {
    q: "What should I keep ready for an income-tax return?",
    a: "Depending on income sources, useful records can include PAN, bank statements, salary or business records, Form 16 where applicable, AIS, TIS, Form 26AS, tax-payment details, investment and capital-gains statements, rental records and prior-year returns. The applicable return form and required schedules depend on the tax year and taxpayer's circumstances.",
  },
  {
    q: "Can FileFast assist an NRI with Indian income-tax records?",
    a: "FileFast can help organise Indian income documents and coordinate an agreed ITR preparation workflow. Residential status, treaty relief, foreign income, foreign assets and cross-border tax questions require a year-specific review and may need an appropriately qualified tax professional.",
  },
  {
    q: "Can you help with FSSAI, Udyam, trade licence or trademark processes?",
    a: "FileFast can help identify the relevant application route, organise supporting documents and coordinate the agreed application process. Eligibility, licence category and local permissions depend on the actual activity, premises, business structure and current authority requirements.",
  },
  {
    q: "Does FileFast provide UK, EU, UAE or US tax support?",
    a: "FileFast offers selected cross-border VAT and tax-compliance coordination for businesses reviewing UK, EU, UAE and US requirements. The scope is confirmed case by case. Regulated advice, tax opinions or representation are referred to appropriately qualified professionals where required.",
  },
  {
    q: "How are professional fees confirmed?",
    a: "Fees depend on the service, number of registrations or transactions, tax period, document quality and complexity. FileFast confirms the agreed scope and professional fee before work begins. Government charges, statutory fees, third-party costs and applicable taxes are separate where relevant.",
  },
  {
    q: "How long will a registration, filing or refund take?",
    a: "Preparation time depends on receiving complete and consistent information. Government processing, verification, approval and refund timelines are determined by the relevant authority and cannot be guaranteed by FileFast.",
  },
  {
    q: "How should I share tax and identity documents safely?",
    a: "Use a channel and process agreed with FileFast and share only records needed for the requested service. Never send passwords, OTPs, banking PINs or account login credentials in an enquiry form, email or chat. Ask for a secure document-sharing method when the records are sensitive.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.filefastglobal.com/faq#faq",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FaqPage() {
  const jsonLd = JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

  return (
    <article className="container-page max-w-4xl py-14 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <p className="eyebrow">Help centre</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy">Tax, GST &amp; Business Compliance FAQs</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-navy/70">
        Clear starting points for individuals, founders, small businesses and online sellers.
        Each answer is general information; the right compliance route depends on your records,
        business activity, tax year and current official requirements.
      </p>

      <div className="mt-9 space-y-3">
        {faqs.map((item, index) => (
          <details key={item.q} className="group rounded-lg border border-silver/70 bg-white p-5">
            <summary className="cursor-pointer list-none pr-7 font-semibold text-navy marker:hidden">
              <span className="mr-3 text-xs font-semibold text-gold-dark">{String(index + 1).padStart(2, "0")}</span>
              {item.q}
            </summary>
            <p className="mt-4 pl-8 text-sm leading-7 text-navy/75">{item.a}</p>
          </details>
        ))}
      </div>

      <section className="mt-12 rounded-lg bg-navy p-6 text-white sm:p-8">
        <p className="eyebrow text-gold">Need a specific answer?</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">Share your requirement with FileFast</h2>
        <p className="mt-3 text-sm leading-6 text-white/75">Tell us your business type, service requirement and relevant period. We can help identify the next document checklist and appropriate service scope.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-gold">Contact FileFast</Link>
          <Link href="/appointments" className="rounded-sm border border-white/40 px-5 py-3 text-sm font-semibold text-white">Request a consultation</Link>
        </div>
      </section>
    </article>
  );
}
