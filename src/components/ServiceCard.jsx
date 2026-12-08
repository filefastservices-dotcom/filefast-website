import Link from "next/link";

export default function ServiceCard({ service }) {
  return (
    <Link href={"/services/" + service.slug} className="service-directory-card group">
      <div className="flex items-start justify-between gap-3">
        <p className="service-directory-card__category">{service.category}</p>
        <span className="service-directory-card__arrow" aria-hidden="true">↗</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-navy group-hover:text-gold-dark">{service.name}</h3>
      <p className="mt-3 text-sm leading-7 text-navy/65">{service.shortDescription}</p>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-slate-100 pt-4">
        {service.offerPrice ? (
          <span className="text-sm font-bold text-navy">From ₹{Number(service.offerPrice).toLocaleString("en-IN")}{service.pricingUnit ? <span className="ml-1 text-xs font-normal text-slate-500">{service.pricingUnit}</span> : null}</span>
        ) : <span className="text-sm font-semibold text-navy">Custom quotation</span>}
        <span className="text-xs font-bold text-gold-dark">View scope & fees</span>
      </div>
    </Link>
  );
}
