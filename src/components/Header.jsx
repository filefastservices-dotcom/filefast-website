import Image from "next/image";
import Link from "next/link";

const INDIA_LINKS = [
  { href: "/services?category=GST%20Services", label: "GST services" },
  { href: "/services?category=Income%20Tax%20Services", label: "Income tax & TDS" },
  { href: "/services?category=Business%20Registration", label: "Business registrations" },
  { href: "/services?category=Accounting%20Services", label: "Accounting & bookkeeping" }
];

const BUSINESS_LINKS = [
  { href: "/services?category=Digital%20Business%20Services", label: "E-commerce compliance" },
  { href: "/services?category=Licenses", label: "Licences & registrations" },
  { href: "/services?category=Compliance%20Services", label: "Business compliance" },
  { href: "/pricing", label: "Pricing & engagement options" },
  { href: "/business-compliance-review", label: "Compliance review" }
];

function MenuLinks({ items }) {
  return <div className="site-nav-menu__panel">{items.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>;
}

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-40">
      <div className="container-page flex min-h-[76px] items-center justify-between gap-4">
        <Link href="/" aria-label="FileFast Global home" className="flex shrink-0 items-center">
          <Image src="/logo.png" alt="FileFast – Global Tax Compliance" width={190} height={54} priority className="h-11 w-auto object-contain" />
        </Link>

        <nav aria-label="Main navigation" className="site-desktop-nav">
          <Link href="/" className="site-nav-link">Home</Link>
          <details className="site-nav-menu">
            <summary>India Tax & Compliance <span aria-hidden="true">⌄</span></summary>
            <MenuLinks items={INDIA_LINKS} />
          </details>
          <Link href="/global" className="site-nav-link">Global Tax</Link>
          <Link href="/services?category=Accounting%20Services" className="site-nav-link">Accounting</Link>
          <Link href="/pricing" className="site-nav-link">Pricing</Link>
          <details className="site-nav-menu">
            <summary>Business Services <span aria-hidden="true">⌄</span></summary>
            <MenuLinks items={BUSINESS_LINKS} />
          </details>
          <details className="site-nav-menu">
            <summary>Resources <span aria-hidden="true">⌄</span></summary>
            <MenuLinks items={[{href:"/blog",label:"Knowledge centre"},{href:"/faq",label:"Frequently asked questions"},{href:"/testimonials",label:"Client feedback"}]} />
          </details>
          <Link href="/about" className="site-nav-link">About</Link>
          <Link href="/contact" className="site-nav-link">Contact</Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a href="https://wa.me/919444614182" target="_blank" rel="noopener noreferrer" className="site-header__whatsapp">WhatsApp</a>
          <Link href="/business-compliance-review#request-review" className="site-header__cta">Get a Compliance Review</Link>
        </div>

        <details className="site-mobile-menu">
          <summary aria-label="Open navigation menu"><span></span><span></span><span></span></summary>
          <nav aria-label="Mobile navigation" className="site-mobile-menu__panel">
            <Link href="/">Home</Link>
            <p>India Tax & Compliance</p>
            {INDIA_LINKS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/global">Global Tax</Link>
            <Link href="/services?category=Accounting%20Services">Accounting</Link>
            <Link href="/pricing">Pricing & engagement options</Link>
            <p>Business Services</p>
            {BUSINESS_LINKS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/blog">Resources & Knowledge Centre</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/business-compliance-review#request-review" className="site-mobile-menu__cta">Request a Review</Link>
            <a href="https://wa.me/919444614182" target="_blank" rel="noopener noreferrer">WhatsApp FileFast</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
