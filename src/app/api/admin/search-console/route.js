import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Metric from "@/models/SearchConsoleMetric";
import { requireAdmin } from "@/lib/requireAdmin";
import { searchConsoleConfig, searchConsoleDateRange } from "@/lib/searchConsole";

export const dynamic = "force-dynamic";

function summarize(rows) {
  const clicks = rows.reduce((sum, row) => sum + row.clicks, 0);
  const impressions = rows.reduce((sum, row) => sum + row.impressions, 0);
  const positionWeight = rows.reduce((sum, row) => sum + (row.position * row.impressions), 0);
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position: impressions ? positionWeight / impressions : 0
  };
}

export async function GET(req) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  const config = searchConsoleConfig();
  try {
    await connectDB();
    const latest = await Metric.findOne({}).sort({ endDate: -1, updatedAt: -1 }).select("startDate endDate updatedAt").lean();
    const range = latest ? { startDate: latest.startDate, endDate: latest.endDate } : searchConsoleDateRange();
    const filter = { startDate: range.startDate, endDate: range.endDate };
    const [pages, queries] = await Promise.all([
      Metric.find({ ...filter, dimension: "page" }).sort({ clicks: -1 }).limit(100).lean(),
      Metric.find({ ...filter, dimension: "query" }).sort({ clicks: -1 }).limit(100).lean()
    ]);

    const pageSummary = summarize(pages);
    return NextResponse.json({
      configured: config.configured,
      missing: config.missing,
      property: config.configured ? process.env.GOOGLE_SEARCH_CONSOLE_PROPERTY : null,
      ...range,
      lastSyncedAt: latest?.updatedAt || null,
      summary: pageSummary,
      pages: pages.map((row) => ({ page: row.key, clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position })),
      queries: queries.map((row) => ({ query: row.key, clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position }))
    });
  } catch (error) {
    console.error("Search Console report failed", error?.message);
    return NextResponse.json({ error: "Unable to load Search Console report." }, { status: 503 });
  }
}
