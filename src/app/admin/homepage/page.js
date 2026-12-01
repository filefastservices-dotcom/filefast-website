"use client";

import { useState } from "react";
import Link from "next/link";

const TABS = [
  { id: "overview", label: "Homepage overview" },
  { id: "media", label: "Images & videos" },
  { id: "seo", label: "SEO & content" }
];

const MEDIA = [
  { title: "Modern business workspace", type: "Photography", source: "Unsplash · Blake Wisz", href: "https://unsplash.com/photos/man-working-on-laptop-in-modern-office-meeting-room-6PndD8S9XMw", image: "https://images.unsplash.com/photo-1770048532712-4fde5ef7eb90?auto=format&fit=crop&w=900&q=80" },
  { title: "Digital invoicing and finance", type: "Photography", source: "Unsplash · SumUp", href: "https://unsplash.com/photos/a-person-sitting-at-a-desk-with-a-laptop-and-papers-YDe0nOZyLHI", image: "https://images.unsplash.com/photo-1735825764485-93a381fd5779?auto=format&fit=crop&w=700&q=80" },
  { title: "Business document review", type: "Photography", source: "Unsplash · Vitaly Gariev", href: "https://unsplash.com/photos/man-in-office-reviewing-documents-at-desk-documents-cX62K66gMUk", image: "https://images.unsplash.com/photo-1758876020300-76a782ca51c6?auto=format&fit=crop&w=700&q=80" }
];

const VIDEOS = [
  { title: "How to file ITR-1", publisher: "Income Tax Department", id: "S7V2HkkknbM", url: "https://www.youtube.com/watch?v=S7V2HkkknbM" },
  { title: "How to file ITR in offline mode", publisher: "Income Tax Department", id: "naIvEN0I1WY", url: "https://www.youtube.com/watch?v=naIvEN0I1WY" },
  { title: "How to file ITR-4", publisher: "Income Tax Department", id: "kemaNkvJ_HU", url: "https://www.youtube.com/watch?v=kemaNkvJ_HU" }
];

function PanelLink({ href, title, description, label = "Open workspace" }) {
  return <Link href={href} className="group rounded-xl border border-silver/70 bg-white p-5 transition hover:-translate-y-0.5 hover:border-gold hover:shadow-md"><p className="font-display text-lg font-semibold text-navy">{title}</p><p className="mt-2 text-sm leading-6 text-navy/60">{description}</p><span className="mt-4 inline-flex text-xs font-bold text-gold-dark">{label} →</span></Link>;
}

export default function AdminHomepagePage() {
  const [tab, setTab] = useState("overview");
  const active = TABS.find((item) => item.id === tab);
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Site experience · Admin workspace</p><h1 className="mt-1 font-display text-3xl font-semibold text-navy">Homepage & Media Control</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-navy/65">Review the public homepage structure, reference assets and connected content workspaces. Public pages remain separate from this protected admin area.</p></div>
        <a href="https://www.filefastglobal.com" target="_blank" rel="noopener noreferrer" className="btn-gold text-xs">View live website ↗</a>
      </header>

      <div className="flex flex-wrap gap-2 rounded-xl border border-silver/70 bg-white p-2" role="tablist" aria-label="Homepage control tabs">
        {TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)} className={`rounded-lg px-4 py-2.5 text-xs font-bold transition ${tab === item.id ? "bg-navy text-white shadow-sm" : "text-navy/60 hover:bg-silver-light hover:text-navy"}`}>{item.label}</button>)}
      </div>

      <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-gold-dark">Selected workspace</p><h2 className="mt-1 font-display text-xl font-semibold text-navy">{active.label}</h2></div><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold text-slate-600">Preview & navigation</span></div>

      {tab === "overview" ? <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <PanelLink href="/admin/dashboard" title="Dashboard" description="Review website operations, leads, testimonials and quick actions." />
        <PanelLink href="/admin/services" title="Service catalogue" description="Manage service pages, descriptions, pricing information and publication status." />
        <PanelLink href="/admin/blog" title="Blog management" description="Review and manage published articles and editorial records." />
        <PanelLink href="/admin/editorial-studio" title="Editorial Studio" description="Track long-form briefs, article drafts, word counts and official-source review gates." />
        <PanelLink href="/admin/seo" title="SEO & Google visibility" description="Review Search Console performance, landing pages, clicks and query opportunities." />
        <PanelLink href="/admin/testimonials" title="Testimonials" description="Review genuine customer feedback before publishing it on the website." />
      </section> : null}

      {tab === "media" ? <section className="space-y-6">
        <div className="rounded-xl border border-silver/70 bg-white p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-display text-xl font-semibold text-navy">Homepage reference photography</h3><p className="mt-1 text-sm text-navy/60">Current externally hosted images and their attribution links.</p></div><a className="text-xs font-bold text-gold-dark underline underline-offset-4" href="https://github.com/filefastservices-dotcom/filefast-website/blob/main/src/components/HomeReferenceMedia.jsx" target="_blank" rel="noopener noreferrer">Open media source file ↗</a></div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">{MEDIA.map((item) => <article key={item.title} className="overflow-hidden rounded-xl border border-silver/70"><img src={item.image} alt={item.title} loading="lazy" className="h-44 w-full object-cover" /><div className="p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">{item.type}</p><h4 className="mt-1 font-semibold text-navy">{item.title}</h4><p className="mt-1 text-xs text-navy/55">{item.source}</p><a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-navy underline underline-offset-4">View original source ↗</a></div></article>)}</div>
        </div>
        <div className="rounded-xl border border-silver/70 bg-white p-5"><h3 className="font-display text-xl font-semibold text-navy">Official tax tutorial videos</h3><p className="mt-1 text-sm text-navy/60">Embedded from the Income Tax Department's public YouTube resources.</p><div className="mt-5 grid gap-5 lg:grid-cols-2">{VIDEOS.map((video) => <article key={video.id} className="overflow-hidden rounded-xl border border-silver/70"><div className="aspect-video bg-navy"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div className="p-4"><h4 className="font-semibold text-navy">{video.title}</h4><p className="mt-1 text-xs text-navy/55">{video.publisher}</p><a href={video.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-gold-dark underline underline-offset-4">Open source video ↗</a></div></article>)}</div></div>
        <p className="text-xs leading-5 text-navy/50">Media replacement is currently source-controlled through the homepage media component. Check licence, attribution, accessibility text, loading behaviour and mobile crop before replacing an asset.</p>
      </section> : null}

      {tab === "seo" ? <section className="grid gap-4 md:grid-cols-2">
        <PanelLink href="/admin/seo" title="Search Console performance" description="Connect and review real Google clicks, impressions, CTR and average positions." />
        <PanelLink href="/admin/editorial-studio" title="Keyword & editorial pipeline" description="Review the keyword map and article assignments. Search-volume validation is a separate research step." />
        <PanelLink href="/admin/blog" title="Published content" description="Review public articles, metadata and publication status." />
        <PanelLink href="/admin/services" title="Service landing pages" description="Keep service pages specific, accurate and connected to relevant guides." />
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 md:col-span-2"><h3 className="font-semibold text-amber-950">Publishing rule</h3><p className="mt-2 text-sm leading-6 text-amber-900/75">Do not publish a brief as an article. Complete the original article, verify current official sources, check the applicable jurisdiction and tax year, add useful examples and internal links, then approve it for publication.</p></div>
      </section> : null}
    </div>
  );
}
