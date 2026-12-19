import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { getServices } from "@/lib/data";

export const metadata = {
  openGraph: {
    url: "https://www.filefastglobal.com/services",
    title: "GST, ITR, IMS, ITC & Business Compliance Services | FileFast Global",
    description: "Explore GST returns, GST IMS and ITC reconciliation, exporter refund support, marketplace TCS reconciliation, ITR, TDS/TCS, accounting and global VAT coordination from Chennai, India.",
  },
  alternates: { canonical: "/services" },
  title: "GST, ITR, GSTR-10, QRMP & Global Business Services",
  description: "Explore GST filing, GSTR-10, QRMP, IMS and ITC reconciliation, UK company setup readiness, TikTok Shop settlement reconciliation, bookkeeping and global VAT support."
};

const CATEGORIES = [
  "GST Services",
  "Income Tax Services",
  "Business Registration",
  "Licenses",
  "Compliance Services",
  "Accounting Services",
  "Digital Business Services",
  "Global Tax & VAT"
];

export default async function ServicesPage({ searchParams }) {
  const activeCategory = searchParams?.category || "";
  const services = await getServices(activeCategory ? { category: activeCategory } : {});

  return (
    <>
      <section className="services-page-hero">
        <div className="container-page grid gap-8 py-14 sm:py-18 lg:grid-cols-[1fr_360px] lg:items-end lg:py-20">
          <div>
            <p className="services-page-hero__eyebrow">FileFast Global · Service directory</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">{activeCategory || "Tax, accounting & business compliance"}</h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Explore support for individuals, founders, established businesses and online sellers. Each service page explains its scope, documents, process and professional fee information.</p>
          </div>
          <div className="services-page-hero__note">
            <span className="text-xs font-bold uppercase tracking-[.16em] text-gold-dark">Not sure where to begin?</span>
            <p className="mt-2 font-display text-xl font-semibold text-navy">Start with your business requirement.</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Tell us what you are trying to do. We can help identify the relevant service and document checklist.</p>
            <Link href="/appointments" className="mt-4 inline-flex text-sm font-bold text-navy underline decoration-gold underline-offset-4">Request a consultation ↗</Link>
            <Link href="/online-seller-compliance" className="mt-3 block text-sm font-bold text-navy underline decoration-gold underline-offset-4">Online seller GST & settlement support ↗</Link>
          </div>
        </div>
      </section>
      <section className="container-page py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Find the right support</p><h2 className="mt-2 font-display text-2xl font-semibold text-navy sm:text-3xl">Browse by service category</h2></div>
          <p className="text-sm text-navy/60">{services.length} {services.length === 1 ? "service" : "services"} shown</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/services" className={"services-filter-pill " + (!activeCategory ? "services-filter-pill--active" : "")}>All services</Link>
          {CATEGORIES.map((cat) => (
            <Link key={cat} href={"/services?category=" + encodeURIComponent(cat)} className={"services-filter-pill " + (activeCategory === cat ? "services-filter-pill--active" : "")}>{cat}</Link>
          ))}
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.length > 0 ? services.map((s) => <ServiceCard key={s._id} service={s} />) : (
            <p className="col-span-full rounded-xl border border-silver/70 bg-white px-6 py-12 text-center text-sm text-navy/60">No services found in this category yet.</p>
          )}
        </div>
      </section>
      <section className="services-page-bottom">
        <div className="container-page flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="font-display text-2xl font-semibold text-white">Need a wider compliance review?</h2><p className="mt-2 text-sm text-white/65">Discuss recurring accounting, tax and business compliance requirements.</p></div>
          <Link href="/business-compliance-review" className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#E8C77C] px-5 py-3 text-sm font-bold text-[#08172B]">Request a compliance review</Link>
        </div>
      </section>
    </>
  );
}
