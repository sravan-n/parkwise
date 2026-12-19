const BASE_URL = "https://developer.nps.gov/api/v1";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: "API_KEY is not configured." });
  }

  const incomingUrl = request.url?.startsWith("http")
    ? new URL(request.url)
    : new URL(request.url ?? "/", "https://parkwise.local");
  const path = incomingUrl.pathname
    .replace(/^\/api\/nps\/?/, "")
    .replace(/^\/+/, "");

  if (!path || path.split("/").some((segment) => segment === "..")) {
    return response.status(400).json({ error: "A valid API path is required." });
  }

  const upstreamUrl = new URL(`${BASE_URL}/${path}`);
  for (const [name, value] of incomingUrl.searchParams.entries()) {
    upstreamUrl.searchParams.append(name, value);
  }

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      headers: {
        accept: "application/json",
        "X-Api-Key": apiKey,
      },
      signal: AbortSignal.timeout(8000),
    });
    const body = await upstreamResponse.text();

    response.status(upstreamResponse.status);
    response.setHeader(
      "content-type",
      upstreamResponse.headers.get("content-type") ?? "application/json",
    );
    if (upstreamResponse.ok) {
      response.setHeader(
        "cache-control",
        "s-maxage=3600, stale-while-revalidate=86400",
      );
    }
    return response.send(body);
  } catch (error) {
    if (error?.name === "AbortError" || error?.name === "TimeoutError") {
      return response.status(504).json({ error: "The NPS API request timed out." });
    }
    console.error("API proxy request failed", error);
    return response.status(502).json({ error: "Unable to reach the API." });
  }
}
