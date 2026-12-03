import { useEffect } from "react";
import { useParams } from "react-router-dom";

export const SITE_URL = "https://nextminds.ir";

type SeoProps = {
  title: string;
  description: string;
  /** Path without language prefix, e.g. "/services/power-bi". */
  path: string;
  type?: "website" | "article" | "profile";
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
  noindex?: boolean;
};

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    if (hreflang) element.hreflang = hreflang;
    document.head.appendChild(element);
  }
  element.href = href;
}

export function Seo({ title, description, path, type = "website", jsonLd, noindex = false }: SeoProps) {
  const { lang = "fa" } = useParams();

  useEffect(() => {
    const suffix = lang === "fa" ? " | تکاپوگران سپهر مانا (NextMinds)" : " | NextMinds";
    const fullTitle = title.includes("NextMinds") || title.includes("تکاپوگران") ? title : `${title}${suffix}`;
    const canonical = `${SITE_URL}/${lang}${path}`;

    document.title = fullTitle;
    upsertMeta('meta[name="title"]', { name: "title", content: fullTitle });
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large" });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: type });
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: "NextMinds" });
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: lang === "fa" ? "fa_IR" : "en_US" });
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    upsertLink("canonical", canonical);
    upsertLink("alternate", `${SITE_URL}/fa${path}`, "fa");
    upsertLink("alternate", `${SITE_URL}/en${path}`, "en");
    upsertLink("alternate", `${SITE_URL}/fa${path}`, "x-default");

    const scriptId = "nextminds-jsonld";
    document.getElementById(scriptId)?.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, type, jsonLd, noindex, lang]);

  return null;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "تکاپوگران سپهر مانا (NextMinds)",
    alternateName: "NextMinds",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    email: "Info@nextMinds.ir",
    telephone: "+989912772691",
    address: { "@type": "PostalAddress", addressLocality: "تهران", addressCountry: "IR" },
    description: "توسعه نرم‌افزار سازمانی، مهندسی داده، داشبوردهای Power BI و یکپارچه‌سازی سامانه‌ها.",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "NextMinds",
    url: SITE_URL,
    inLanguage: ["fa-IR", "en"],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
