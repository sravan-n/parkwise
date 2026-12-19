const BASE_URL = "https://developer.nps.gov/api/v1";

export default async function handler(request, response) {
  console.log("request.query:", JSON.stringify(request.query));
  console.log("request.url:", request.url);

  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: "API_KEY is not configured." });
  }

  const pathValue = request.query.path;
  const path = Array.isArray(pathValue) ? pathValue.join("/") : pathValue;
  if (!path || path.includes("..")) {
    return response.status(400).json({ error: "A valid API path is required." });
  }

  const upstreamUrl = new URL(`${BASE_URL}/${path}`);
  for (const [name, value] of Object.entries(request.query)) {
    if (name === "path") continue;

    if (Array.isArray(value)) {
      value.forEach((item) => upstreamUrl.searchParams.append(name, item));
    } else if (typeof value === "string") {
      upstreamUrl.searchParams.set(name, value);
    }
  }

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      headers: {
        accept: "application/json",
        "X-Api-Key": apiKey,
      },
    });
    const body = await upstreamResponse.text();

    response.status(upstreamResponse.status);
    response.setHeader(
      "content-type",
      upstreamResponse.headers.get("content-type") ?? "application/json",
    );
    return response.send(body);
  } catch (error) {
    console.error("API proxy request failed", error);
    return response.status(502).json({ error: "Unable to reach the API." });
  }
}
