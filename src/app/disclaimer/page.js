export const metadata = {
  title: "Professional Disclaimer",
  description: "Important information about the scope of FileFast Global's tax, accounting and compliance website content and services.",
  alternates: { canonical: "/disclaimer" },
  openGraph: { url: "https://www.filefastglobal.com/disclaimer", title: "Professional Disclaimer | FileFast Global", description: "Understand the scope and limitations of general information and compliance coordination." }
};

const sections = [
  ["General information only", "Content on this website, including articles, FAQs, examples and checklists, is for general information and education. It is not individual tax, legal, accounting, investment or other regulated professional advice and should not be relied on as a substitute for reviewing your facts."],
  ["Rules can change", "Tax and compliance requirements, forms, thresholds, portal processes and filing deadlines may change. Always verify the current position against the relevant government or regulator source and the facts of the relevant tax period or transaction."],
  ["Service scope", "FileFast Global provides agreed tax, accounting, documentation and business-compliance assistance and coordination. The exact service scope depends on the engagement. Where local tax advice, regulated representation or a filing by an authorised professional is required, an appropriately qualified local specialist may need to be involved."],
  ["No guaranteed outcomes", "No registration, licence, refund, tax saving, approval, filing acceptance or processing time is guaranteed. Decisions and processing are determined by the relevant government authority, regulator, marketplace or other third party."],
  ["Examples and indicative fees", "Examples, document lists, service descriptions and published starting fees are illustrative or indicative unless a written quotation confirms the specific scope, amount, applicable taxes, government charges and exclusions for your assignment."],
  ["Use of enquiry forms", "Do not submit passwords, OTPs, banking PINs, account login credentials or complete sensitive financial records through ordinary website enquiry forms, email or public chat. Share only the minimum information needed to explain your requirement and request an agreed secure document-sharing method for later records."],
  ["External sources", "Links to official portals and external resources are provided to help readers find relevant information. FileFast is not responsible for the availability, accuracy or changes made to external websites."]
];

export default function DisclaimerPage() {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <p className="eyebrow">Important information</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy">Professional Disclaimer</h1>
      <p className="mt-2 text-xs text-navy/50">Last updated: December 8, 2026</p>
      <p className="mt-5 text-sm leading-7 text-navy/70">Please read this page before relying on information published on the FileFast Global website or requesting services.</p>
      {sections.map(([title, body]) => <section key={title} className="mt-8 space-y-3"><h2 className="font-display text-xl font-semibold text-navy">{title}</h2><p className="text-sm leading-7 text-navy/75">{body}</p></section>)}
    </article>
  );
}
