export function searchConsoleConfig() {
  const keys = [
    "GOOGLE_SEARCH_CONSOLE_CLIENT_ID",
    "GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET",
    "GOOGLE_SEARCH_CONSOLE_REFRESH_TOKEN",
    "GOOGLE_SEARCH_CONSOLE_PROPERTY"
  ];
  return { configured: keys.every((key) => Boolean(process.env[key])), missing: keys.filter((key) => !process.env[key]) };
}

async function getAccessToken() {
  const config = searchConsoleConfig();
  if (!config.configured) throw new Error("Search Console credentials missing");

  const body = new URLSearchParams({
    client_id: process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_ID,
    client_secret: process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET,
    refresh_token: process.env.GOOGLE_SEARCH_CONSOLE_REFRESH_TOKEN,
    grant_type: "refresh_token"
  });

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store"
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error("Google OAuth token refresh failed");
  return data.access_token;
}

const MAX_ROWS = 25000;
const MAX_PAGES = 20;

export async function querySearchConsole(startDate, endDate, dimension) {
  if (!["page", "query"].includes(dimension)) throw new Error("Unsupported Search Console dimension");
  const accessToken = await getAccessToken();
  const url = "https://www.googleapis.com/webmasters/v3/sites/" +
    encodeURIComponent(process.env.GOOGLE_SEARCH_CONSOLE_PROPERTY) + "/searchAnalytics/query";

  const rows = [];
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: [dimension],
        type: "web",
        rowLimit: MAX_ROWS,
        startRow: page * MAX_ROWS,
        dataState: "final"
      }),
      cache: "no-store"
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "Search Console API error");

    const pageRows = (data.rows || []).map((row) => ({
      key: row.keys?.[0] || "",
      clicks: Number(row.clicks || 0),
      impressions: Number(row.impressions || 0),
      ctr: Number(row.ctr || 0),
      position: Number(row.position || 0)
    })).filter((row) => row.key);

    rows.push(...pageRows);
    if (pageRows.length < MAX_ROWS) return rows;
  }

  throw new Error("Search Console returned more than the supported row limit. Narrow the reporting range and sync again.");
}

export function searchConsoleDateRange(now = new Date()) {
  const end = new Date(now);
  end.setUTCDate(end.getUTCDate() - 3);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 27);
  return { startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) };
}
