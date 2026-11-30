import Link from "next/link";

const PATHS = [
  { number: "01", title: "Start or formalise a business", body: "Choose a structure, organise registrations and understand the documents needed before applying.", href: "/services", action: "Explore registrations", tone: "blue" },
  { number: "02", title: "Keep tax records under control", body: "Plan GST, income-tax and TDS workflows around reconciliations, source documents and filing periods.", href: "/blog", action: "Read practical guides", tone: "gold" },
  { number: "03", title: "Sell across borders", body: "Map marketplace activity, customer locations, VAT exposure and the need for local specialist support.", href: "/global", action: "Explore global support", tone: "teal" }
];

const CONTROL_POINTS = [
  ["Document readiness", "A clear list of records before work begins"],
  ["Reconciliation first", "Compare books, portal data and payment records"],
  ["Review before filing", "Resolve exceptions and confirm the final scope"],
  ["Evidence retained", "Keep acknowledgements and working papers organised"]
];

export default function HomeGrowthSections() {
  return (
    <>
      <section className="home-pathways-section relative overflow-hidden py-16 sm:py-24">
        <div className="home-pathways-glow" aria-hidden="true" />
        <div className="container-page relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">A clearer route forward</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">One business. Different compliance stages. A more organised way to manage them.</h2>
            <p className="mt-4 text-sm leading-7 text-navy/65 sm:text-base">Start with the situation you are in today. Find the right service, understand the records to prepare and move to the next step with a documented workflow.</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PATHS.map((item) => (
              <article key={item.number} className={`home-pathway-card home-pathway-card--${item.tone}`}>
                <div className="flex items-center justify-between">
                  <span className="home-pathway-number">{item.number}</span>
                  <span className="home-pathway-mark" aria-hidden="true">↗</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold leading-snug text-navy">{item.title}</h3>
                <p className="mt-3 min-h-[76px] text-sm leading-7 text-navy/65">{item.body}</p>
                <Link href={item.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy underline decoration-gold underline-offset-4">{item.action} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071a32] py-16 text-white sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#e8c77c]">The FileFast workflow</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">Good compliance is built on a good process.</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">A practical sequence helps reduce missing documents, unexplained differences and last-minute surprises. The exact steps vary by service and jurisdiction.</p>
            <Link href="/contact" className="mt-7 inline-flex rounded-lg bg-[#e8c77c] px-5 py-3 text-sm font-bold text-[#071a32] transition hover:-translate-y-0.5 hover:bg-white">Talk through your requirement <span className="ml-2">→</span></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {CONTROL_POINTS.map(([title, body], index) => (
              <div key={title} className="home-control-card">
                <span className="text-xs font-bold tracking-[.18em] text-[#e8c77c]">STEP 0{index + 1}</span>
                <h3 className="mt-3 text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
