"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const GROUPS = [
  {
    title: "Overview",
    links: [
      { href: "/admin/dashboard", label: "Dashboard", mark: "01" },
      { href: "/admin/analytics", label: "Analytics", mark: "02" },
      { href: "/admin/command-centre", label: "Command centre", mark: "03" },
      { href: "/admin/seo", label: "SEO & Google", mark: "04" }
    ]
  },
  {
    title: "Site experience",
    links: [
      { href: "/admin/homepage", label: "Homepage & Media", mark: "13" }
    ]
  },
  {
    title: "Website content",
    links: [
      { href: "/admin/homepage", label: "Homepage Sections", mark: "05" },
      { href: "/admin/services", label: "Services", mark: "06" },
      { href: "/admin/blog", label: "Blog & Articles", mark: "07" },
      { href: "/admin/editorial-studio", label: "Editorial Studio", mark: "08" },
      { href: "/admin/testimonials", label: "Testimonials", mark: "09" }
    ]
  },
  {
    title: "Business operations",
    links: [
      { href: "/admin/leads", label: "Leads", mark: "10" },
      { href: "/admin/follow-ups", label: "Follow-ups", mark: "11" },
      { href: "/admin/appointments", label: "Appointments", mark: "12" },
      { href: "/admin/payments", label: "Payments", mark: "13" }
    ]
  }
];

function NavigationGroups({ pathname, compact = false }) {
  return (
    <div className={compact ? "flex min-w-max gap-4" : "space-y-7"}>
      {GROUPS.map((group) => (
        <div key={group.title}>
          {!compact ? <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-navy/40">{group.title}</p> : null}
          <div className={compact ? "flex gap-1" : "space-y-1"}>
            {group.links.map((link) => {
              const active = pathname === link.href || (link.href !== "/admin/dashboard" && pathname.startsWith(link.href + "/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={compact
                    ? `whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${active ? "bg-navy text-white" : "text-navy/65 hover:bg-silver-light hover:text-navy"}`
                    : `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-navy text-white shadow-sm" : "text-navy/70 hover:bg-silver-light hover:text-navy"}`}
                >
                  {!compact ? <span className={`grid h-7 w-7 place-items-center rounded-lg text-[10px] font-bold ${active ? "bg-white/15 text-gold" : "bg-silver-light text-navy/45 group-hover:text-navy"}`}>{link.mark}</span> : null}
                  <span>{link.label}</span>
                  {!compact && active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gold" /> : null}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") return children;

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      <header className="sticky top-0 z-40 flex h-[68px] items-center justify-between border-b border-white/10 bg-[#071a32] px-4 text-white shadow-lg sm:px-6 lg:px-8">
        <Link href="/admin/dashboard" aria-label="FileFast admin dashboard" className="inline-flex rounded-lg bg-white px-2.5 py-1.5">
          <Image src="/logo.png" alt="FileFast Global" width={150} height={44} className="h-9 w-auto object-contain" priority />
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/65 sm:inline-flex">Admin workspace</span>
          <a href="/" target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 text-xs font-semibold text-white/75 transition hover:bg-white/10 hover:text-gold">View website ↗</a>
          <button onClick={handleLogout} className="rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white transition hover:border-gold hover:text-gold">Log out</button>
        </div>
      </header>

      <div className="mx-auto min-h-[calc(100vh-68px)] max-w-[1600px] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="hidden border-r border-silver/70 bg-white lg:block">
          <div className="sticky top-[68px] flex h-[calc(100vh-68px)] flex-col overflow-y-auto px-4 py-6">
            <div className="mb-7 px-3">
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-gold-dark">FileFast Global</p>
              <p className="mt-1 font-display text-lg font-semibold text-navy">Control room</p>
              <p className="mt-1 text-xs leading-5 text-navy/50">Manage your website and business workflow.</p>
            </div>
            <nav aria-label="Admin navigation" className="flex-1">
              <NavigationGroups pathname={pathname} />
            </nav>
            <div className="mt-8 rounded-xl border border-silver/70 bg-silver-light/70 p-4">
              <p className="text-xs font-semibold text-navy">Need the public site?</p>
              <a href="https://www.filefastglobal.com" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex text-xs font-semibold text-gold-dark underline underline-offset-4">Open FileFast Global ↗</a>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <nav aria-label="Mobile admin navigation" className="overflow-x-auto border-b border-silver/70 bg-white px-3 py-3 lg:hidden">
            <NavigationGroups pathname={pathname} compact />
          </nav>
          <main className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
