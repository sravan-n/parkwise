import { useEffect } from "react";

const SITE_URL = "https://parkwiseus.com";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  image?: string;
  jsonLd?: Record<string, unknown>;
}

function setMeta(selector: string, attribute: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const [name, value] = selector
      .replace(/^\[/, "")
      .replace(/\]$/, "")
      .split("=");
    element.setAttribute(name, value.replace(/["']/g, ""));
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, content);
}

export default function Seo({
  title,
  description,
  canonicalPath,
  image,
  jsonLd,
}: SeoProps) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const socialImage = image || DEFAULT_IMAGE;

    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[property="og:image"]', "content", socialImage);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", socialImage);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-parkwise-seo]',
    );
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.type = "application/ld+json";
      structuredData.dataset.parkwiseSeo = "";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = jsonLd ? JSON.stringify(jsonLd) : "";
  }, [canonicalPath, description, image, jsonLd, title]);

  return null;
}
