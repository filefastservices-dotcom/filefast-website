"use client";

import { useCallback, useEffect, useState } from "react";

function Metric({ label, value, note }) {
  return (
    <div className="editorial-metric">
      <p>{label}</p>
      <strong>{Number(value || 0).toLocaleString("en-IN")}</strong>
      {note ? <span>{note}</span> : null}
    </div>
  );
}

function StatusBadge({ status }) {
  const label = status === "brief" ? "Long-form brief" : status === "published" ? "Published" : "Working draft";
  const className = status === "brief" ? "editorial-status editorial-status--brief" : status === "published" ? "editorial-status editorial-status--published" : "editorial-status";
  return <span className={className}>{label}</span>;
}

export default function EditorialStudioPage() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ status, category, q: query, page: String(page), pageSize: "25" });
      const response = await fetch("/api/admin/editorial-studio?" + params.toString(), { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load editorial data.");
      setData(result);
    } catch (err) {
      setError(err.message || "Could not load editorial data.");
    } finally {
      setLoading(false);
    }
  }, [status, category, query, page]);

  useEffect(() => { load(); }, [load]);

  function chooseStatus(value) {
    setStatus(value);
    setPage(1);
  }

  const summary = data?.summary || {};
  const pagination = data?.pagination || { page: 1, pages: 1, total: 0 };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">FileFast Global · Content operations</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-navy">Editorial Studio</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-navy/65">
            Manage long-form article assignments, working drafts, official-source checks and the SEO keyword map.
            New briefs are not published pages; they are editorial work items.
          </p>
        </div>
        <button type="button" onClick={load} disabled={loading} className="btn-navy-outline text-xs">
          {loading ? "Refreshing..." : "Refresh queue"}
        </button>
      </header>

      {error ? <p role="alert" className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Long-form assignments" value={summary.longFormBriefs} note="Unpublished · target 1,100 words each" />
        <Metric label="Existing working drafts" value={summary.existingDrafts} note="Require expansion and review" />
        <Metric label="SEO keyword targets" value={summary.keywordTargets} note="Search volume not yet validated" />
        <Metric label="Published backlog records" value={summary.publishedItems} note="Editorial folder only" />
        <Metric label="Drafts meeting 1,000 words" value={summary.draftsMeetingMinimum} note="Still require editorial and source review" />
        <Metric label="Drafts needing expansion" value={summary.draftsNeedingExpansion} note="Below the 1,000-word minimum" />
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Live database audit</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-navy">Blog SEO coverage</h2>
            <p className="mt-1 text-xs text-navy/55">Metrics below are calculated from saved blog records, not editorial backlog briefs.</p>
          </div>
          <a href="/admin/blog" className="btn-navy-outline text-xs">Manage blog records</a>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Metric label="Saved articles" value={summary.blogLibrary?.total} note={`${summary.blogLibrary?.published || 0} published · ${summary.blogLibrary?.drafts || 0} drafts`} />
          <Metric label="Publishing-ready" value={summary.blogLibrary?.ready} note="1,000+ words, meta title, description, primary keyword and HTTPS source" />
          <Metric label="Missing meta descriptions" value={summary.blogLibrary?.missingMetaDescription} note="Add a unique, accurate search summary" />
          <Metric label="Under 1,000 words" value={summary.blogLibrary?.underLength} note="Review depth before publishing" />
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Missing meta titles", summary.blogLibrary?.missingMetaTitle],
            ["Missing primary keywords", summary.blogLibrary?.missingPrimaryKeyword],
            ["Missing secondary keywords", summary.blogLibrary?.missingSecondaryKeywords],
            ["Missing HTTPS sources", summary.blogLibrary?.missingSource]
          ].map(([label, value]) => <div key={label} className="rounded-lg bg-silver-light/70 px-4 py-3"><p className="text-[11px] text-navy/55">{label}</p><strong className="mt-1 block text-lg text-navy">{Number(value || 0).toLocaleString("en-IN")}</strong></div>)}
        </div>
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <h2 className="font-display text-lg font-semibold text-navy">Metadata uniqueness checks</h2>
        <p className="mt-1 text-xs text-navy/55">Exact duplicate meta text can make pages harder to distinguish in search results.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Metric label="Duplicate meta-title groups" value={summary.duplicateMetaTitleGroups} note="Review titles and make each page distinct" />
          <Metric label="Duplicate meta-description groups" value={summary.duplicateMetaDescriptionGroups} note="Write a page-specific search summary" />
        </div>
        {(summary.duplicateMetaTitles?.length || summary.duplicateMetaDescriptions?.length) ? (
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {[["Repeated meta titles", summary.duplicateMetaTitles], ["Repeated meta descriptions", summary.duplicateMetaDescriptions]].map(([heading, groups]) => (
              <div key={heading}>
                <h3 className="text-sm font-semibold text-navy">{heading}</h3>
                <ul className="mt-2 space-y-2">
                  {groups.map((group) => <li key={group.articles.map((article) => article.id).join("-")} className="rounded-lg bg-silver-light/60 p-3">
                    <p className="text-xs leading-5 text-navy/70">{group.value}</p>
                    <p className="mt-1 text-[11px] text-navy/50">{group.articles.map((article) => article.title).join(" · ")}</p>
                  </li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : <p className="mt-3 text-sm text-emerald-700">No exact duplicate meta titles or descriptions detected.</p>}
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">Duplicate primary keywords</h2>
              <p className="mt-1 text-xs text-navy/55">Same primary phrase assigned to multiple saved articles.</p>
            </div>
            <strong className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-800">{Number(summary.duplicatePrimaryKeywordGroups || 0)}</strong>
          </div>
          {summary.duplicateKeywords?.length ? (
            <div className="mt-4 space-y-3">
              {summary.duplicateKeywords.map((group) => (
                <div key={group.keyword} className="border-b border-silver/60 pb-3 last:border-0">
                  <p className="text-sm font-semibold text-navy">{group.keyword} <span className="ml-1 text-xs font-normal text-navy/50">· {group.count} articles</span></p>
                  <ul className="mt-2 space-y-1">
                    {group.articles.map((article) => <li key={article.slug} className="text-xs text-navy/65"><a className="font-medium text-gold-dark underline underline-offset-2" href={`/admin/blog/${article.id}/edit`}>{article.title}</a> <span className="text-navy/40">({article.isPublished ? "published" : "draft"})</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          ) : <p className="mt-4 text-sm text-emerald-700">No duplicate primary keywords detected.</p>}
        </div>
        <div className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-navy">Articles needing attention</h2>
          <p className="mt-1 text-xs text-navy/55">Prioritised by number of missing SEO and content requirements.</p>
          {summary.articlesNeedingAttention?.length ? (
            <div className="mt-4 space-y-3">
              {summary.articlesNeedingAttention.map((article) => (
                <div key={article.slug} className="border-b border-silver/60 pb-3 last:border-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <a className="text-sm font-semibold text-gold-dark underline underline-offset-2" href={`/admin/blog/${article.id}/edit`}>{article.title}</a>
                    <span className="text-[10px] text-navy/45">{article.isPublished ? "Published" : "Draft"} · {article.wordCount.toLocaleString("en-IN")} words</span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-navy/65">{article.issues.join(" · ")}</p>
                </div>
              ))}
            </div>
          ) : <p className="mt-4 text-sm text-emerald-700">No article-level SEO issues detected.</p>}
        </div>
      </section>

      <section className="rounded-xl border border-silver/70 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-navy">Article pipeline</h2>
            <p className="mt-1 text-xs text-navy/55">{Number(summary.phases || 0)} backlog phases · {Number(summary.totalAssignments || 0).toLocaleString("en-IN")} total assignments</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#edf3fb] px-3 py-1.5 text-xs font-semibold text-navy">Target: 1,100 words</span>
            <span className="rounded-full bg-[#fff7e6] px-3 py-1.5 text-xs font-semibold text-[#8a5a00]">Minimum: 1,000 words</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-b border-silver/70 pb-4" role="tablist" aria-label="Editorial status filter">
          {[
            ["all", "All assignments"],
            ["briefs", "Long-form briefs"],
            ["drafts", "Working drafts"],
            ["needs-expansion", "Needs expansion"],
            ["review-queue", "Length + source ready"],
            ["published", "Published"]
          ].map(([value, label]) => (
            <button key={value} type="button" role="tab" aria-selected={status === value} onClick={() => chooseStatus(value)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${status === value ? "bg-navy text-white shadow-sm" : "bg-silver-light text-navy/65 hover:bg-silver"}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_260px_auto]">
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy/50">Search articles and keywords</span>
            <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search GST, ITR, VAT, title or keyword..." className="w-full rounded-lg border border-silver-dark/40 px-4 py-3 text-sm outline-none transition focus:border-gold" />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy/50">Category</span>
            <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="w-full rounded-lg border border-silver-dark/40 bg-white px-4 py-3 text-sm outline-none focus:border-gold">
              <option value="all">All categories</option>
              {(data?.categories || []).map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <div className="flex items-end">
            <button type="button" onClick={() => { setQuery(""); setCategory("all"); setStatus("all"); setPage(1); }} className="btn-navy-outline w-full text-xs">Clear filters</button>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-silver/70">
          <div className="hidden grid-cols-[minmax(0,1fr)_150px_120px_130px] gap-3 bg-silver-light px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-navy/55 md:grid">
            <span>Article assignment</span><span>Category</span><span>Word target</span><span>Status</span>
          </div>
          {loading && !data ? <p className="p-6 text-sm text-navy/55">Loading editorial queue...</p> : null}
          {!loading && data?.items?.length === 0 ? <p className="p-6 text-sm text-navy/55">No matching assignments. Try a different search or filter.</p> : null}
          <div className="divide-y divide-silver/60">
            {(data?.items || []).map((item) => (
              <article key={item.slug} className="grid gap-3 px-4 py-4 md:grid-cols-[minmax(0,1fr)_150px_120px_130px] md:items-center">
                <div className="min-w-0">
                  <h3 className="font-semibold leading-5 text-navy">{item.title}</h3>
                  <p className="mt-1 break-words text-xs text-navy/55">Primary keyword: {item.primaryKeyword || "Not assigned"}</p>
                  {item.sourceAuthorities?.length ? (
                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                      {item.sourceAuthorities.map((source) => (
                        <a key={source} href={source} target="_blank" rel="noopener noreferrer" className="inline-block text-[11px] font-medium text-gold-dark underline underline-offset-2">
                          {new URL(source).hostname.replace(/^www\./, "")} ↗
                        </a>
                      ))}
                    </div>
                  ) : <p className="mt-1 text-[11px] text-amber-700">Official source to be assigned</p>}
                  <p className="mt-1 text-[10px] text-navy/40">Phase {item.phase} · {item.slug}</p>
                  <a
                    href={"/admin/blog/new?title=" + encodeURIComponent(item.title) + "&slug=" + encodeURIComponent(item.slug) + "&category=" + encodeURIComponent(item.category) + "&keyword=" + encodeURIComponent(item.primaryKeyword || "") + "&sources=" + encodeURIComponent((item.sourceAuthorities || (item.sourceAuthority ? [item.sourceAuthority] : [])).join("\n")) + "&relatedKeywords=" + encodeURIComponent((item.relatedKeywords || []).join(", ")) + "&outline=" + encodeURIComponent((item.outline || []).join("\n")) + "&readerQuestion=" + encodeURIComponent(item.readerQuestion || "") + "&audience=" + encodeURIComponent(item.targetAudience || "") + "&angle=" + encodeURIComponent(item.editorialAngle || "") + "&topicFocus=" + encodeURIComponent(item.topicFocus || "") + "&excerpt=" + encodeURIComponent(item.excerpt || "")}
                    className="mt-3 inline-flex items-center rounded-lg border border-gold/50 bg-[#fffaf0] px-3 py-2 text-[11px] font-bold text-[#805a12] transition hover:bg-[#f7edda]"
                  >
                    Create draft in editor ↗
                  </a>
                </div>
                <div className="text-xs text-navy/65">{item.category}</div>
                <div className="text-xs text-navy/65">
                  <strong className="text-navy">{item.currentWordCount.toLocaleString("en-IN")}</strong> / {item.targetWordCount.toLocaleString("en-IN")} words
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-silver-light">
                    <div className="h-full rounded-full bg-gold-dark" style={{ width: `${Math.min(100, item.currentWordCount / Math.max(1, item.targetWordCount) * 100)}%` }} />
                  </div>
                </div>
                <div>
                  <StatusBadge status={item.editorialStatus}/>
                  <p className="mt-2 text-[10px] font-semibold text-navy/55">
                    {item.editorialStatus === "brief" ? "Outline only · writing not started" : item.currentWordCount >= 1000 ? "1,000-word minimum met" : `Needs ${(1000 - item.currentWordCount).toLocaleString("en-IN")} more words`}
                  </p>
                  <p className="mt-1 text-[10px] text-navy/45">{item.needsOfficialSourceReview ? "Source review required" : "Source reviewed"}</p>
                </div>
                {item.outline?.length ? <details className="md:col-span-4">
                  <summary className="cursor-pointer text-xs font-semibold text-gold-dark">View article outline</summary>
                  <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-5 text-navy/70">{item.outline.map((line, index) => <li key={index}>{line}</li>)}</ol>
                </details> : null}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-navy/50">Showing {data?.items?.length || 0} of {Number(pagination.total || 0).toLocaleString("en-IN")} matching assignments</p>
          <div className="flex items-center gap-2">
            <button type="button" disabled={pagination.page <= 1 || loading} onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded border border-silver px-3 py-2 text-xs font-semibold text-navy disabled:opacity-40">Previous</button>
            <span className="min-w-16 text-center text-xs text-navy/60">Page {pagination.page} / {pagination.pages}</span>
            <button type="button" disabled={pagination.page >= pagination.pages || loading} onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))} className="rounded border border-silver px-3 py-2 text-xs font-semibold text-navy disabled:opacity-40">Next</button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-silver/70 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-navy">Editorial quality gate</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-navy/70">
            <li>Every article must be original and reach at least 1,000 words.</li>
            <li>Check the relevant tax year, country, legal entity and transaction facts.</li>
            <li>Link to current official legislation, forms, instructions or authority guidance.</li>
            <li>Review duplicate intent, internal links, meta data and reader usefulness.</li>
            <li>Keep all new assignments unpublished until the editor approves the final draft.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-silver/70 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-navy">Keyword research status</h2>
          <p className="mt-2 text-sm leading-6 text-navy/70">{Number(summary.keywordTargets || 0).toLocaleString("en-IN")} unique keyword targets are stored in the research map. Search volume, ranking difficulty and commercial value still need validation in Google Search Console or a keyword research platform.</p>
          <a href="/admin/seo" className="mt-4 inline-flex text-sm font-semibold text-gold-dark underline underline-offset-4">Open SEO & Google Visibility →</a>
        </div>
      </section>
    </div>
  );
}
