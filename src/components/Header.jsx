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
          <Image src="/logo.png" alt="FileFast â€“ Global Tax Compliance" width={190} height={54} priority className="h-11 w-auto object-contain" />
        </Link>

        <nav aria-label=¶»§q«^