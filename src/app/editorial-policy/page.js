export const metadata = {
  title: "Editorial Standards & Content Review Policy",
  description: "How FileFast Global researches, writes, sources, updates and corrects its GST, income-tax, accounting and business-compliance guides.",
  alternates: { canonical: "/editorial-policy" },
  openGraph: {
    url: "https://www.filefastglobal.com/editorial-policy",
    title: "Editorial Standards | FileFast Global",
    description: "Our approach to official sources, tax-year accuracy, updates, corrections and educational content.",
  },
};

const principles = [
  {
    title: "Primary sources first",
    text: "Guides are built around relevant official material wherever available: the Income Tax Department, GST Portal, CBIC, MCA, FSSAI, DGFT and the relevant overseas tax authority. A third-party summary is not treated as a substitute for the applicable Act, rules, notification, circular or official portal instruction.",
  },
  {
    title: "Tax year and jurisdiction matter",
    text: "A filing rule, form, threshold, tax rate or deadline can depend on the tax year, transaction date, business activity and jurisdiction. Our guides aim to identify the relevant period and explain where readers must check the current official position rather than copy an older example.",
  },
  {
    title: "Practical, document-led explanations",
    text: "We focus on checklists, record-keeping, reconciliations, questions to ask and common process gaps. Examples are educational and should not be treated as a ruling on an individual taxpayer's circumstances.",
  },
  {
    title: "Clear scope and professional boundaries",
    text: "FileFast Global provides tax and business-compliance support within the scope agreed with each client. Where a matter requires a regulated opinion, representation or specialist advice, it should be referred to an appropriately qualified professional. We do not imply that every article has been individually reviewed by a chartered accountant, lawyer or overseas tax adviser.",
  },
  {
    title: "Updates and corrections",
    text: "When we identify a material change or an error, we aim to review the affected page, update the explanation and reflect a genuine update date where the system records one. Readers can report a possible error, broken official link or outdated instruction by emailing filefast.services@gmail.com with the page URL and supporting source.",
  },
];

export default function EditorialPolicyPage() {
  return (
    <article className="container-page max-w-4xl py-14 sm:py-20">
      <p className="eyebrow">How our guides are prepared</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy">Editorial Standards & Content Review Policy</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-navy/70">
        FileFast Global publishes educational guides for individuals, founders, small businesses,
        online sellers and teams managing tax and business compliance. This policy explains how
        we approach research, sources, accuracy, updates and corrections.
      </p>

      <div className="mt-10 space-y-8">
        {principles.map((item, index) => (
          <section key={item.title} className="border-t border-silver/70 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold-dark">0{index + 1}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-navy/75">{item.text}</p>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-lg bg-slate-50 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-navy">Important information for readers</h2>
        <p className="mt-3 text-sm leading-7 text-navy/75">
          Website content is general educational information, not individual legal, tax, audit,
          investment or accounting advice. It may not cover every exception or later change.
          Confirm the current law, notification, form, portal instruction and deadline for your
          facts before acting. No article promises a filing approval, refund, tax result or
          government processing time.
        </p>
        <p className="mt-4 text-sm leading-7 text-navy/75">
          FileFast Global · Chennai, Tamil Nadu, India ·{" "}
          <a className="font-medium underline underline-offset-2" href="mailto:filefast.services@gmail.com">filefast.services@gmail.com</a>
        </p>
      </section>
    </article>
  );
}
