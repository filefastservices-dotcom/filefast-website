"use client";
import { useEffect, useState } from "react";

function Metric({ label, value, note }) {
  return <div className="rounded border border-silver/70 bg-white p-4"><p className="text-xs uppercase text-navy/50">{label}</p><p className="mt-2 text-2xl font-semibold text-navy">{value}</p>{note ? <p className="mt-1 text-[11px] text-navy/50">{note}</p> : null}</div>;
}

function Table({ title, rows, field }) {
  return <section className="rounded border border-silver/70 bg-white p-5"><h2 className="font-semibold text-navy">{title}</h2>{rows?.length ? <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[500px] text-left text-xs"><thead><tr className="border-b"><th className="py-2">{field === "page" ? "Landing page" : "Search query"}</th><th className="px-2 text-right">Clicks</th><th className="px-2 text-right">Impressions</th><th className="px-2 text-right">CTR</th><th className="px-2 text-right">Position</th></tr></thead><tbody>{rows.slice(0, 20).map((row) => <tr key={row[field]} className="border-b border-silver/50"><td className="max-w-[300px] break-all py-3">{row[field]}</td><td className="px-2 text-right">{row.clicks}</td><td className="px-2 text-right">{row.impressions}</td><td className="px-2 text-right">{(row.ctr * 100).toFixed(2)}%</td><td className="px-2 text-right">{row.position.toFixed(1)}</td></tr>)}</tbody></table></div> : <p className="mt-3 text-sm text-navy/55">No synced Search Console data yet.</p>}</section>;
}

export default function AdminSeoPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  async function load() {
    const response = await fetch("/api/admin/search-console", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw Error(result.error || "Could not load Search Console data");
    setData(result);
  }
  useEffect(() => { load().catch((err) => setError(err.message)); }, []);
  async function sync() {
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/search-console/sync", { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw Error(result.error || "Search Console sync failed");
      setNotice("Synced " + result.pages + " pages and " + result.queries + " queries, " + result.startDate + " to " + result.endDate);
      await load();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  const summary = data?.summary || {};
  return <div className="mx-auto max-w-6xl space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="eyebrow">Website growth centre</p><h1 className="mt-1 font-display text-2xl font-semibold text-navy">SEO & Google Visibility</h1><p className="mt-1 text-sm text-navy/60">Search Console snapshot, clicks, impressions and landing-page opportunities.</p></div><button onClick={sync} disabled={busy || !data?.configured} className="btn-gold text-xs">{busy ? "Syncing..." : "Sync latest data"}</button></div>
    {error ? <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
    {notice ? <p role="status" className="text-sm text-emerald-800">{notice}</p> : null}
    {data && !data.configured ? <section className="rounded border border-amber-200 bg-amber-50 p-5"><h2 className="font-semibold">Google connection required</h2><p className="mt-2 text-sm">Add these server-only variables in Vercel. Never use NEXT_PUBLIC_ for credentials.</p><ul className="mt-2 list-disc pl-5 text-xs leading-6">{data.missing.map((item) => <li key={item}>{item}</li>)}</ul><p className="mt-2 text-xs">The Google account must have access to the exact Search Console property.</p><a className="mt-3 inline-block text-xs underline" href="https://github.com/filefastservices-dotcom/filefast-website/blob/feat/lead-generation-machine-upgrade/docs/SEARCH_CONSOLE_SETUP.md" target="_blank" rel="noopener noreferrer">Open setup guide</a></section> : null}
    {data ? <>
      <p className="text-xs text-navy/50">Property: {data.property || "Not configured"} · Exact reporting period: {data.startDate} to {data.endDate} · Last sync: {data.lastSyncedAt ? new Date(data.lastSyncedAt).toLocaleString("en-IN") : "Never"}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Metric label="Clicks (top 100 pages)" value={summary.clicks || 0}/><Metric label="Impressions (top 100 pages)" value={summary.impressions || 0}/><Metric label="Weighted CTR" value={((summary.ctr || 0) * 100).toFixed(2) + "%"}/><Metric label="Impression-weighted position" value={(summary.position || 0).toFixed(1)}/></div>
      <Table title="Top search queries (up to 100)" rows={data.queries} field="query"/>
      <Table title="Top landing pages (up to 100)" rows={data.pages} field="page"/>
      <p className="text-xs leading-5 text-navy/45">Metrics shown are limited to the top 100 stored rows per dimension for the exact reporting window. Search Console may omit anonymised queries and delays final data by several days. Older snapshots are not combined with this one.</p>
    </> : null}
  </div>;
}
