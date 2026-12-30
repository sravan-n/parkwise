const BASE_URL = "https://developer.nps.gov/api/v1";
const SITE_URL = "https://parkwiseus.com";

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).send("Method not allowed.");
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return response.status(500).send("API_KEY is not configured.");
  }

  try {
    const upstreamUrl = new URL(`${BASE_URL}/parks`);
    upstreamUrl.searchParams.set("limit", "500");

    const upstreamResponse = await fetch(upstreamUrl, {
      headers: {
        accept: "application/json",
        "X-Api-Key": apiKey,
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!upstreamResponse.ok) {
      return response.status(502).send("Unable to load park sitemap.");
    }

    const body = await upstreamResponse.json();
    const parkCodes = (body.data ?? [])
      .map((park) => park.parkCode)
      .filter(
        (parkCode) =>
          typeof parkCode === "string" && /^[a-z0-9]{2,10}$/i.test(parkCode),
      );

    const urls = [
      `${SITE_URL}/`,
      ...parkCodes.map((parkCode) => `${SITE_URL}/parks/${parkCode}`),
    ];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map(
        (url) =>
          `  <url><loc>${escapeXml(url)}</loc><changefreq>weekly</changefreq></url>`,
      ),
      "</urlset>",
    ].join("\n");

    response.setHeader("content-type", "application/xml; charset=utf-8");
    response.setHeader(
      "cache-control",
      "public, s-maxage=86400, stale-while-revalidate=604800",
    );
    return response.status(200).send(xml);
  } catch (error) {
    console.error("Unable to generate sitemap", error);
    return response.status(502).send("Unable to generate sitemap.");
  }
}
