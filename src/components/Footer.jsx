import Image from "next/image";
import Link from "next/link";

const TOP_SERVICES = [
  { label: "Global Tax & VAT Support", href: "/global" },
  { label: "UK VAT Registration & Returns", href: "/services/uk-vat-compliance" },
  { label: "EU VAT, OSS & IOSS", href: "/services/eu-vat-oss-ioss" },
  { label: "US Sales Tax Coordination", href: "/services/us-tax-sales-tax" },
  { label: "UAE VAT Compliance", href: "/services/uae-vat-compliance" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-silver">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Link href="/" aria-label="FileFast Global home" className="inline-flex rounded bg-white p-2">
            <Image src="/logo.png" alt="FileFast – Global Tax Compliance" width={190} height={54} className="h-12 w-auto object-contain" />
          </Link>
          <p className="mt-3 text-sm text-silver/80">GST, income tax, accounting and global tax compliance support.</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
            <a href="https://www.linkedin.com/in/gnanavelm/" target="_blank" rel="noopener noreferrer" className="hover:text-gold">LinkedIn ↗</a>
            <a href="https://www.instagram.com/file_fast/" target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram ↗</a>
          </div>
          <div className="gold-rule mt-5" />
        </div>
        <div>
          <p className="eyebrow text-gold">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-gold">All Services</Link></li>
            <li><Link href="/pricing" className="hover:text-gold">Pricing & Packages</Link></li>
            <li><Link href="/global" className="hover:text-gold">Global Tax</Link></li>
            <li><Link href="/about" className="hover:text-gold">About Founder</Link></li>
            <li><Link href="/testimonials" className="hover:text-gold">Testimonials</Link></li>
            <li><Link href="/faq" className="hover:text-gold">FAQs</Link></li>
            <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-gold">Editorial Standards</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-gold">Terms & Conditions</Link></li>
            <li><Link href="/disclaimer" className="hover:text-gold">Disclaimer</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">Top Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {TOP_SERVICES.map((service) => (
              <li key={service.href}><Link href={service.href} className="hover:text-gold">{service.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-silver/90">
            <li>122-72, RA Puram, Thideer Nagar, Kotturpuram, Chennai, Tamil Nadu – 600028</li>
            <li><a href="tel:+919444614182" className="hover:text-gold">+91 94446 14182</a></li>
            <li><a href="mailto:filefast.services@gmail.com" className="hover:text-gold">filefast.services@gmail.com</a></li>
            <li><a href="https://www.filefastglobal.com" className="hover:text-gold">www.filefastglobal.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-silver/60">© {new Date().getFullYear()} FileFast – Global Tax Compliance. All rights reserved.</div>
    </footer>
  );
}
