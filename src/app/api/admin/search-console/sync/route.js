import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Metric from "@/models/SearchConsoleMetric";
import { requireAdmin } from "@/lib/requireAdmin";
import { searchConsoleConfig, searchConsoleDateRange, querySearchConsole } from "@/lib/searchConsole";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req) {
  const denied = await requireAdmin(req);
  if (denied) return denied;

  const config = searchConsoleConfig();
  if (!config.configured) {
    return NextResponse.json({ error: "Google Search Console credentials are not configured.", missing: config.missing }, { status: 409 });
  }

  try {
    const range = searchConsoleDateRange();
    const [pages, queries] = await Promise.all([
      querySearchConsole(range.startDate, range.endDate, "page"),
      querySearchConsole(range.startDate, range.endDate, "query")
    ]);

    await connectDB();
    const ops = [
      ...pages.map((row) => ({
        updateOne: {
          filter: { startDate: range.startDate, endDate: range.endDate, dimension: "page", key: row.key },
          update: { $set: { ...row, startDate: range.startDate, endDate: range.endDate, dimension: "page" } },
          upsert: true
        }
      })),
      ...queries.map((row) => ({
        updateOne: {
          filter: { startDate: range.startDate, endDate: range.endDate, dimension: "query", key: row.key },
          update: { $set: { ...row, startDate: range.startDate, endDate: range.endDate, dimension: "query" } },
          upsert: true
        }
      }))
    ];

    if (ops.length) await Metric.bulkWrite(ops, { ordered: false });
    return NextResponse.json({ success: true, ...range, pages: pages.length, queries: queries.length });
  } catch (error) {
    console.error("Search Console sync failed", error?.message);
    return NextResponse.json({ error: "Search Console sync failed. Check OAuth credentials, property permissions and reporting limits." }, { status: 502 });
  }
}
