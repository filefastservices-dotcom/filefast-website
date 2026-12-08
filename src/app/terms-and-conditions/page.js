export const metadata = {
  title: "Terms & Conditions",
  description: "Website terms for accessing FileFast Global's information and requesting tax, accounting and business compliance services.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: { url: "https://www.filefastglobal.com/terms-and-conditions", title: "Terms & Conditions | FileFast Global", description: "Terms for using the FileFast Global website and requesting services." }
};

const sections = [
  ["Website information", "The information on this website is provided for general business and educational purposes. It is not a personalised tax opinion, legal opinion, audit report or assurance that a particular filing position is correct."],
  ["Service engagement and scope", "A website enquiry, WhatsApp message or appointment request does not by itself create a professional engagement. The service, deliverables, responsibilities, professional fee, timeline assumptions and exclusions are confirmed separately in writing before paid work begins."],
  ["Client information and cooperation", "You are responsible for providing complete, accurate and timely information relevant to the requested service, reviewing documents and draft information supplied for your approval, and promptly notifying FileFast of any change that may affect the agreed work."],
  ["Fees and third-party costs", "The applicable professional fee, payment schedule and scope are confirmed in the written quotation or engagement communication. Government or statutory charges, applicable taxes, bank or platform charges and third-party professional expenses are separate where relevant and should be identified before engagement."],
  ["Deadlines and authority decisions", "Preparation and coordination depend on receiving the required records and approvals in time. Filing acceptance, registration, refund, assessment, verification and processing decisions are made by the relevant government authority or regulator and are not controlled by FileFast."],
  ["Specialist and jurisdiction-specific work", "Some services may require review, advice, representation or filing by a professional licensed or authorised in the relevant jurisdiction. Where such involvement is needed, the proposed scope and the role of the local professional should be clarified before the work proceeds."],
  ["Website content and intellectual property", "Unless stated otherwise, website text, branding, graphics and original materials are owned by or used with permission by FileFast Global. You may not reproduce or commercially exploit them without prior written permission."],
  ["External websites", "Links to government portals, regulators, marketplaces and other external websites are provided for convenience or reference. FileFast does not control those websites, their availability or their content."],
  ["Changes and contact", "Website information and these terms may be updated. The terms and scope in a signed or otherwise accepted service engagement will govern the specific assignment where they differ from general website information. For questions, contact filefast.services@gmail.com or +91 94446 14182."]
];

export default function TermsPage() {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <p className="eyebrow">Website terms</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-navy">Terms & Conditions</h1>
      <p className="mt-2 text-xs text-navy/50">Last updated: December 8, 2026</p>
      <p className="mt-5 text-sm leading-7 text-navy/70">These terms apply to use of the FileFast Global website. A specific service engagement may have additional written terms and a confirmed scope.</p>
      {sections.map(([title, body]) => <section key={title} className="mt-8 space-y-3"><h2 className="font-display text-xl font-semibold text-navy">{title}</h2><p className="text-sm leading-7 text-navy/75">{body}</p></section>)}
      <p className="mt-10 rounded-lg border border-gold/30 bg-[#FFFCF4] p-5 text-xs leading-6 text-navy/65">These website terms are general information and should be reviewed for legal suitability before production publication. A specific engagement letter or accepted quotation may contain additional terms.</p>
    </article>
  );
}
