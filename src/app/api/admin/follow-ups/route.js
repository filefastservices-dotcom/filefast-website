import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { requireAdmin } from "@/lib/requireAdmin";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const unauthorized = await requireAdmin(req);
  if (unauthorized) return unauthorized;

  try {
    await connectDB();
    const now = new Date();
    // Follow-up dates are business dates in India, independent of the server's timezone.
    const indiaDateParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(now);
    const indiaDate = Object.fromEntries(indiaDateParts.map((part) => [part.type, part.value]));
    const todayKey = `${indiaDate.year}-${indiaDate.month}-${indiaDate.day}`;
    const startToday = new Date(`${todayKey}T00:00:00+05:30`);
    const endToday = new Date(startToday.getTime() + 24 * 60 * 60 * 1000);
    const endWindow = new Date(startToday.getTime() + 8 * 24 * 60 * 60 * 1000);

    const openStatuses = ["new", "contacted", "qualified"];
    const base = { status: { $in: openStatuses } };
    const overdueQuery = { ...base, followUpAt: { $lt: startToday, $ne: null } };
    const todayQuery = { ...base, followUpAt: { $gte: startToday, $lt: endToday } };
    const upcomingQuery = { ...base, followUpAt: { $gte: endToday, $lt: endWindow } };
    const [overdue, dueToday, upcoming, overdueTotal, dueTodayTotal, upcomingTotal, unscheduled, totals] = await Promise.all([
      Lead.find(overdueQuery).sort({ followUpAt: 1 }).limit(100).lean(),
      Lead.find(todayQuery).sort({ followUpAt: 1 }).limit(100).lean(),
      Lead.find(upcomingQuery).sort({ followUpAt: 1 }).limit(100).lean(),
      Lead.countDocuments(overdueQuery),
      Lead.countDocuments(todayQuery),
      Lead.countDocuments(upcomingQuery),
      Lead.countDocuments({ ...base, $or: [{ followUpAt: null }, { followUpAt: { $exists: false } }] }),
      Lead.countDocuments(base)
    ]);

    return NextResponse.json({
      generatedAt: now.toISOString(),
      summary: {
        overdue: overdueTotal,
        dueToday: dueTodayTotal,
        upcoming: upcomingTotal,
        unscheduled,
        openLeads: totals
      },
      overdue,
      dueToday,
      upcoming
    });
  } catch (error) {
    console.error("Follow-up dashboard failed:", error?.message || "Unknown error");
    return NextResponse.json({ error: "Unable to load follow-up tasks." }, { status: 503 });
  }
}
