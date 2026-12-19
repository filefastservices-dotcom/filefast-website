import Link from "next/link";
import LeadForm from "@/components/LeadForm";

export const metadata = {
  title: "Marketplace Seller GST & Settlement Reconciliation | FileFast Global",
  description: "Monthly GST, TCS, marketplace settlement and bank reconciliation support for Indian e-commerce sellers. Share your platforms, GSTINs and order volume.",
  alternates: { canonical: "/online-seller-compliance" },
  openGraph: {
    url: "https://www.filefastglobal.com/online-seller-compliance",
    title: "E-commerce Seller GST & Settlement Reconciliation | FileFast Global",
    description: "Get help reconciling marketplace orders, refunds, fees, TCS, GST returns and bank payouts with a scope based on your seller operations."
  }
};

const challenges = [
  ["Payouts do not match sales", "Bridge gross orders to marketplace settlements and bank credits after returns, cancellations, fees and payout adjustments."],
  ["TCS and GST figures differ", "Compare marketplace TCS statements and available GST portal records with books and return data. Investigate differences instead of forcing a match."],
  ["Returns and fees are scattered", "Bring order, refund, credit-note, commission, fulfilment and payment reports into one period-wise reconciliation."],
  ["Monthly filing feels rushed", "Create a repeatable month-end document workflow for sales registers, GSTR-1, GSTR-3B and eligible ITC review, where included in the agreed scope."]
];

const deliverables = [
  "Marketplace-wise order and sales reconciliation",
  "Returns, cancellations, refunds and credit-note matching",
  "Commission, fulfilment and platform-fee reconciliation",
  "TCS comparison with books and available portal records",
  "Settlement-to-bank payout reconciliation",
  "GST return data preparation or filing support, if included in the agreed scope",
  "A monthly exception summary showing unmatched items and information still needed"
];

const documents = [
  "Marketplace order and sales exports for each platform",
  "Settlement and payout statements",
  "Returns, cancellations and refund reports",
  "Platform commission, fulfilment and advertising fee invoices",
  "TCS statements and GST portal records",
  "Sales register, previous GST returns and business GSTIN details",
  "Bank statements for the agreed reconciliation period"
];

const faqs = [
  ["Which sellers should request this review?", "Indian marketplace and online sellers who need help matching orders, refunds, platform deductions, TCS, GST records and bank payouts. Multi-platform and multi-GSTIN sellers can request a scope review."],
  ["Can you work with more than one marketplace?", "Multiple platforms can be included where the required reports are available. The quotation depends on platform count, order volume, GSTIN count and reconciliation depth."],
  ["Does the service include GST return filing?", "GST return preparation or filing can be included when it is specifically listed in the written scope. Settlement reconciliation and return filing are distinct work items, so confirm both before engagement."],
  ["What will the monthly fee be?", "The fee is quoted after reviewing platform count, monthly orders or invoices, GSTIN count, reporting period and the condition of the records. FileFast will confirm the deliverables and exclusions before work begins."],
  ["Do I need to share GST or marketplace passwords?", "No. Do not submit passwords, OTPs or account credentials through this form. FileFast will explain an appropriate secure document-sharing process if you proceed."]
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "E-commerce Marketplace Settlement, TCS and GST Reconciliation",
  serviceType: "Marketplace settlement reconciliation and GST compliance support",
  description: "Scoped reconciliation support for online sellers covering marketplace orders, returns, fees, TCS, GST records and bank payouts.",
  provider: {
    "@type": "ProfessionalService",
    name: "FileFast Global",
    url: "https://www.filefastglobal.com",
    telephone: "+91 94446 14182"
  },
  areaServed: { "@type": "Country", name: "India" },
  url: "https://www.filefastglobal.com/online-seller-compliance"
};

export default function OnlineSellerCompliancePage() {
  const serializedSchema = JSON.stringify(schema).replace(/</g, "\\u003c");
  return (
    <main className="bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializedSchema }} />
      <section className="relative overflow-hidden bg-[#081b35] text-white">
        <div className="absolute inset-0 opacity-30" aria-hidden="true" style={{ backgroundImage: "radial-gradient(circle at 82% 16%, rgba(214,170,69,.35), transparent 28%), radial-gradient(circle at 8% 90%, rgba(34,104,170,.45), transparent 34%)" }} />
        <div className="container-page relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#e8c77c]">FileFast Global · Online seller support</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">Your marketplace payout is not your sales report. Reconcile the full picture.</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">Bring orders, returns, platform fees, TCS, GST records and bank settlements into one monthly workflow. FileFast helps Indian online sellers organise and reconcile the records needed for clearer books and compliance.</p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs text-white/75">
              {["Marketplace sellers", "Multi-platform stores", "GST & TCS reconciliation", "Settlement-to-bank matching", "Monthly bookkeeping support"].map((item) => <span key={item} className="rounded-full border border-white/20 px-3 py-2">{item}</span>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#seller-enquiry" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#E8C77C] px-5 py-3 text-sm font-bold text-[#08172B]">Request a seller compliance review</a>
              <a href="https://wa.me/919444614182?text=I%20need%20marketplace%20seller%20GST%20and%20settlement%20reconciliation%20support" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white">Discuss on WhatsApp</a>
            </div>
            <p className="mt-5 text-xs leading-6 text-white/55">The exact tax treatment and filing requirements depend on your transactions, registrations and current law. Scope and fees are confirmed before engagement.</p>
          </div>
          <div id="seller-enquiry" className="scroll-mt-24 rounded-xl border border-white/15 bg-white p-6 text-navy shadow-2xl sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#9b742b]">Seller enquiry</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Tell us how your store operates</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Share your platforms, GSTINs and approximate monthly volume. These details help us assess the work before discussing a fee.</p>
            <div className="mt-6"><LeadForm defaultService="E-commerce / marketplace GST, TCS and settlement reconciliation" /></div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <div className="max-w-3xl">
          <p className="eyebrow">What makes seller reconciliation difficult?</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">One store. Several reports. One set of books that must agree.</h2>
          <p className="mt-4 text-sm leading-7 text-navy/70">Marketplace reports, customer invoices, refunds, fee invoices, TCS data and bank credits often describe different parts of the same activity. The job is to connect them with a clear audit trail—not treat the net payout as turnover.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {challenges.map(([title, description]) => <article key={title} className="rounded-lg border border-slate-200 bg-white p-5"><h3 className="font-display text-lg font-semibold text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></article>)}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="container-page grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Possible monthly work scope</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">A reconciliation process built around your seller volume.</h2>
            <ul className="mt-5 space-y-3">{deliverables.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="mt-1 text-[#9b742b]" aria-hidden="true">✓</span><span>{item}</span></li>)}</ul>
            <p className="mt-5 text-xs leading-6 text-slate-500">Each engagement has a written scope. Inventory accounting, backlog clean-up, tax notice representation, audit or certification, and other specialist work are included only where specifically agreed.</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-6 sm:p-8">
            <p className="eyebrow">Documents to prepare</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">Start with the reports you already have.</h2>
            <ul className="mt-5 space-y-3">{documents.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="mt-1 text-[#9b742b]" aria-hidden="true">•</span><span>{item}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <div className="max-w-3xl">
          <p className="eyebrow">How the review works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Know the workload before you commit.</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[["1. Share your seller profile", "Tell us the marketplaces, GSTIN count, approximate monthly orders and the periods needing attention."], ["2. Confirm the records and gaps", "We review the available reports and identify missing data, reconciliation depth and filing work requested."], ["3. Receive a written scope", "You receive the proposed deliverables, reporting frequency, professional fee and exclusions before onboarding."]].map(([title, description]) => <div key={title} className="rounded-lg border border-slate-200 bg-white p-5"><h3 className="font-semibold text-navy">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></div>)}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="container-page max-w-4xl py-14">
          <h2 className="font-display text-2xl font-semibold text-navy">Common questions from online sellers</h2>
          <div className="mt-6 divide-y divide-slate-200">
            {faqs.map(([question, answer]) => <details key={question} className="py-4"><summary className="cursor-pointer font-semibold text-navy">{question}</summary><p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="container-page py-12 text-center">
        <p className="eyebrow">Related FileFast services</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
          <Link href="/services/marketplace-settlement-tcs-reconciliation" className="font-semibold text-navy underline decoration-gold underline-offset-4">Marketplace settlement & TCS reconciliation</Link>
          <Link href="/services/ecommerce-tax-compliance" className="font-semibold text-navy underline decoration-gold underline-offset-4">E-commerce tax compliance</Link>
          <Link href="/services/accounting-bookkeeping" className="font-semibold text-navy underline decoration-gold underline-offset-4">Accounting & bookkeeping</Link>
        </div>
        <p className="mt-6 text-xs text-slate-500">Prefer to speak directly? <a href="tel:+919444614182" className="font-semibold text-navy">Call +91 94446 14182</a> or <a href="mailto:contact@filefastglobal.com" className="font-semibold text-navy">email FileFast</a>.</p>
      </section>
    </main>
  );
}
