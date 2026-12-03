import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const SITE = "https://nextminds.ir";
const dist = join(process.cwd(), "dist");
const template = await readFile(join(dist, "index.html"), "utf8");

const routes = [
  {
    path: "",
    fa: {
      title: "تکاپوگران سپهر مانا (NextMinds) | توسعه نرم‌افزار سازمانی و مهندسی داده",
      description:
        "NextMinds (تکاپوگران سپهر مانا) در توسعه نرم‌افزار سازمانی، مهندسی داده، داشبورد Power BI و یکپارچه‌سازی سامانه‌ها کمک می‌کند.",
      h1: "تکاپوگران سپهر مانا (NextMinds)",
      text: "طراحی و توسعه سامانه‌های سازمانی، داشبوردهای هوش تجاری، یکپارچه‌سازی داده و اتوماسیون فرایند برای سازمان‌هایی که به داده و نرم‌افزار قابل اتکا نیاز دارند.",
    },
    en: {
      title: "NextMinds | Enterprise Software & Data Engineering",
      description:
        "NextMinds builds enterprise software, data platforms, Power BI dashboards and system integrations.",
      h1: "NextMinds — Takapoo Garan Sepehr Mana",
      text: "Enterprise software, business intelligence dashboards, data integration and process automation for organizations that need dependable systems.",
    },
  },
  {
    path: "/services",
    fa: {
      title: "خدمات مهندسی نرم‌افزار و داده | NextMinds",
      description:
        "خدمات NextMinds: طراحی داشبورد Power BI، یکپارچه‌سازی سامانه‌ها و ETL، توسعه نرم‌افزار سفارشی سازمانی و اتوماسیون فرایندها.",
      h1: "خدمات NextMinds",
      text: "از داشبورد مدیریتی و خط لولهٔ داده تا سامانهٔ سفارشی و اتوماسیون فرایند؛ هر خدمت با تحلیل نیاز، معماری روشن و تحویل قابل اندازه‌گیری.",
    },
    en: {
      title: "Software Engineering & Data Services | NextMinds",
      description:
        "NextMinds services: Power BI dashboards, system integration and ETL, custom enterprise software, and process automation.",
      h1: "NextMinds Services",
      text: "From executive dashboards and data pipelines to custom systems and process automation.",
    },
  },
  {
    path: "/services/power-bi-dashboards",
    fa: {
      title: "طراحی داشبورد Power BI | NextMinds",
      description:
        "طراحی داشبورد Power BI از تعریف شاخص تا مدل داده، کنترل دسترسی و انتشار گزارش برای تصمیم‌گیری مدیریتی.",
      h1: "طراحی داشبورد Power BI",
      text: "داشبوردهای مدیریتی و تحلیلی با مدل داده قابل نگهداری، کنترل دسترسی و مستندسازی.",
    },
    en: {
      title: "Power BI Dashboard Development | NextMinds",
      description:
        "End-to-end Power BI dashboards: KPI definition, data modeling, access control and publishing.",
      h1: "Power BI Dashboard Development",
      text: "Executive and analytical dashboards with maintainable data models and access control.",
    },
  },
  {
    path: "/services/etl-system-integration",
    fa: {
      title: "یکپارچه‌سازی سامانه‌ها و ETL | NextMinds",
      description:
        "اتصال امن سامانه‌های سازمانی و ساخت خط لولهٔ دادهٔ قابل اتکا با ETL/ELT برای گزارش‌گیری یکپارچه.",
      h1: "یکپارچه‌سازی سامانه‌ها و ETL",
      text: "اتصال داده‌های پراکنده در سامانه‌های مالی، فروش، تولید و منابع انسانی به یک منبع قابل اعتماد.",
    },
    en: {
      title: "System Integration & ETL | NextMinds",
      description:
        "Secure system integration and reliable ETL/ELT pipelines for unified reporting.",
      h1: "System Integration & ETL",
      text: "Connecting data across finance, sales, operations and HR systems into one reliable source.",
    },
  },
  {
    path: "/services/custom-enterprise-software",
    fa: {
      title: "توسعه نرم‌افزار سفارشی سازمانی | NextMinds",
      description:
        "طراحی و توسعه سامانهٔ سفارشی سازمانی با معماری روشن، امنیت، نقش‌های دسترسی و مسیر رشد.",
      h1: "توسعه نرم‌افزار سفارشی سازمانی",
      text: "سامانه‌های اختصاصی متناسب با فرایند واقعی سازمان، از تحلیل نیازمندی تا آموزش و پشتیبانی.",
    },
    en: {
      title: "Custom Enterprise Software | NextMinds",
      description:
        "Custom enterprise systems with clear architecture, security, role-based access and a growth path.",
      h1: "Custom Enterprise Software",
      text: "Systems shaped around your real processes, from requirements to training and support.",
    },
  },
  {
    path: "/services/process-automation-bpm",
    fa: {
      title: "اتوماسیون فرایندها و BPM | NextMinds",
      description:
        "نقشه‌برداری فرایند، حذف گلوگاه‌های دستی و پیاده‌سازی گردش کار قابل پیگیری با اتوماسیون و BPM.",
      h1: "اتوماسیون فرایندها و BPM",
      text: "شفاف‌سازی گردش کار، کاهش خطا و اندازه‌گیری زمان چرخهٔ فرایندهای سازمانی.",
    },
    en: {
      title: "Process Automation & BPM | NextMinds",
      description:
        "Process mapping, removal of manual bottlenecks and traceable workflows with automation and BPM.",
      h1: "Process Automation & BPM",
      text: "Clearer workflows, fewer errors and measurable cycle times.",
    },
  },
  {
    path: "/projects",
    fa: {
      title: "پروژه‌ها و نمونه‌کارها | NextMinds",
      description:
        "نمونه پروژه‌های NextMinds در توسعه سامانه‌های سازمانی، داشبوردهای هوش تجاری، یکپارچه‌سازی داده و رویدادهای فناورانه.",
      h1: "پروژه‌ها و نمونه‌کارهای NextMinds",
      text: "نمونه‌هایی از سامانه‌های سازمانی، داشبوردهای تحلیلی و پروژه‌های داده.",
    },
    en: {
      title: "Projects & Case Studies | NextMinds",
      description:
        "Selected NextMinds projects in enterprise systems, BI dashboards, data integration and technology events.",
      h1: "NextMinds Projects & Case Studies",
      text: "Selected enterprise systems, analytical dashboards and data projects.",
    },
  },
  {
    path: "/dashboards",
    fa: {
      title: "داشبوردهای مدیریتی و هوش تجاری | NextMinds",
      description:
        "مجموعه داشبوردهای نمونه NextMinds برای مدیریت عملکرد، فروش، مالی و عملیات با تمرکز بر تصمیم‌گیری.",
      h1: "داشبوردهای مدیریتی و هوش تجاری",
      text: "نمونه داشبوردهای عملکرد، فروش، مالی و عملیات.",
    },
    en: {
      title: "Management & BI Dashboards | NextMinds",
      description: "Sample NextMinds dashboards for performance, sales, finance and operations.",
      h1: "Management & BI Dashboards",
      text: "Sample performance, sales, finance and operations dashboards.",
    },
  },
  {
    path: "/surveys",
    fa: {
      title: "پرسشنامه‌ها و نظرسنجی سازمانی | NextMinds",
      description:
        "پرسشنامه‌ها و ابزارهای نظرسنجی NextMinds برای سنجش تجربه کارکنان، رضایت مشتری و پژوهش سازمانی.",
      h1: "پرسشنامه‌ها و نظرسنجی سازمانی",
      text: "ابزارهای سنجش تجربه کارکنان، رضایت مشتری و پژوهش سازمانی.",
    },
    en: {
      title: "Surveys & Organizational Research | NextMinds",
      description:
        "NextMinds survey tools for employee experience, customer satisfaction and organizational research.",
      h1: "Surveys & Organizational Research",
      text: "Tools for employee experience, customer satisfaction and organizational research.",
    },
  },
  {
    path: "/collaboration",
    fa: {
      title: "شروع همکاری و درخواست مشاوره | NextMinds",
      description:
        "برای پروژه نرم‌افزاری، یکپارچه‌سازی سامانه‌ها، داشبورد Power BI یا اتوماسیون فرایند، درخواست مشاوره خود را ثبت کنید.",
      h1: "شروع همکاری و درخواست مشاوره",
      text: "فرم درخواست مشاوره برای پروژه‌های نرم‌افزاری، داده و هوش تجاری.",
    },
    en: {
      title: "Start a Project & Request Consultation | NextMinds",
      description:
        "Request a consultation for enterprise software, system integration, Power BI dashboards or process automation.",
      h1: "Start a Project & Request Consultation",
      text: "Consultation request form for software, data and business intelligence projects.",
    },
  },
  {
    path: "/join",
    fa: {
      title: "همکاری با NextMinds | ارزیابی MindCompass",
      description:
        "برای همکاری با NextMinds، مشخصات خود را ثبت کنید و ارزیابی استعداد و علاقه‌مندی MindCompass را تکمیل کنید.",
      h1: "همکاری با NextMinds",
      text: "ثبت مشخصات و شروع ارزیابی MindCompass برای همکاری با تیم NextMinds.",
    },
    en: {
      title: "Join NextMinds | MindCompass Assessment",
      description:
        "Apply to join NextMinds and complete the MindCompass talent and interest assessment.",
      h1: "Join NextMinds",
      text: "Submit your details and start the MindCompass assessment.",
    },
  },
  {
    path: "/join/assessment",
    noindex: true,
    fa: {
      title: "ارزیابی MindCompass | NextMinds",
      description: "فرایند خصوصی ارزیابی MindCompass.",
      h1: "ارزیابی MindCompass",
      text: "این صفحه بخشی از فرایند خصوصی ارزیابی است.",
    },
    en: {
      title: "MindCompass Assessment | NextMinds",
      description: "Private MindCompass assessment flow.",
      h1: "MindCompass Assessment",
      text: "This page is part of the private assessment flow.",
    },
  },
  {
    path: "/hackathon",
    fa: {
      title: "رویدادها و هکاتون‌های فناورانه | NextMinds",
      description:
        "طراحی و برگزاری رویدادهای نوآوری و هکاتون توسط NextMinds برای تیم‌های فناورانه و سازمان‌ها.",
      h1: "رویدادها و هکاتون‌های فناورانه",
      text: "طراحی و اجرای رویدادهای نوآوری و هکاتون.",
    },
    en: {
      title: "Technology Events & Hackathons | NextMinds",
      description:
        "NextMinds designs and runs innovation events and hackathons for technology teams and organizations.",
      h1: "Technology Events & Hackathons",
      text: "Innovation events and hackathons designed and delivered by NextMinds.",
    },
  },
];

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function renderPage(lang, route) {
  const meta = route[lang];
  const canonical = `${SITE}/${lang}${route.path}`;
  const staticLinks = routes
    .filter((item) => item.path === "" || item.path === "/services" || item.path === "/projects")
    .map((item) => `<a href="${SITE}/${lang}${item.path}">${escapeHtml(item[lang].h1)}</a>`)
    .join(" · ");
  const staticContent = `<main style="max-width:900px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.9"><h1>${escapeHtml(
    meta.h1,
  )}</h1><p>${escapeHtml(meta.text)}</p><p>${staticLinks}</p></main>`;

  let html = template;
  html = html.replace(/<html[^>]*>/, `<html lang="${lang}" dir="${lang === "fa" ? "rtl" : "ltr"}" class="dark">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonical}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
  );
  html = html.replace(
    /<\/head>/,
    `  <link rel="canonical" href="${canonical}" />\n    <link rel="alternate" hreflang="fa" href="${SITE}/fa${route.path}" />\n    <link rel="alternate" hreflang="en" href="${SITE}/en${route.path}" />\n    <link rel="alternate" hreflang="x-default" href="${SITE}/fa${route.path}" />\n    <meta name="robots" content="${route.noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large"}" />\n    <script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "تکاپوگران سپهر مانا (NextMinds)",
      alternateName: "NextMinds",
      url: SITE,
      logo: `${SITE}/favicon.svg`,
      email: "Info@nextMinds.ir",
      telephone: "+989912772691",
      address: { "@type": "PostalAddress", addressLocality: "تهران", addressCountry: "IR" },
    })}</script>\n  </head>`,
  );
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${staticContent}</div>`);
  return html;
}

for (const route of routes) {
  for (const lang of ["fa", "en"]) {
    const target = join(dist, lang, route.path.replace(/^\//, ""), "index.html");
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, renderPage(lang, route), "utf8");
  }
}

// Dynamic detail pages are rendered by React. These shells keep direct links
// working while the client resolves the actual project or survey slug.
const shells = [
  {
    dir: "projects",
    fa: {
      title: "جزئیات پروژه | NextMinds",
      description: "جزئیات پروژه‌های NextMinds در توسعه نرم‌افزار، داده و هوش تجاری.",
      h1: "جزئیات پروژه",
      text: "در حال بارگذاری جزئیات پروژه.",
    },
    en: {
      title: "Project Details | NextMinds",
      description: "NextMinds project details in software, data and business intelligence.",
      h1: "Project Details",
      text: "Loading project details.",
    },
  },
  {
    dir: "surveys",
    fa: {
      title: "جزئیات پرسشنامه | NextMinds",
      description: "پرسشنامه‌ها و نظرسنجی‌های سازمانی NextMinds.",
      h1: "جزئیات پرسشنامه",
      text: "در حال بارگذاری پرسشنامه.",
    },
    en: {
      title: "Survey Details | NextMinds",
      description: "NextMinds organizational surveys and questionnaires.",
      h1: "Survey Details",
      text: "Loading survey.",
    },
  },
];

for (const shell of shells) {
  for (const lang of ["fa", "en"]) {
    const target = join(dist, lang, shell.dir, "_shell.html");
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, renderPage(lang, { path: `/${shell.dir}`, fa: shell.fa, en: shell.en }), "utf8");
  }
}

const sitemapEntries = routes.filter((route) => !route.noindex).flatMap((route) =>
  ["fa", "en"].map(
    (lang) =>
      `  <url><loc>${SITE}/${lang}${route.path}</loc><changefreq>monthly</changefreq><priority>${
        route.path === "" ? "1.0" : route.path.startsWith("/services") ? "0.8" : "0.6"
      }</priority></url>`,
  ),
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries.join(
  "\n",
)}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /nextminds-admin/\nDisallow: /fa/join/assessment\nDisallow: /en/join/assessment\n\nSitemap: ${SITE}/sitemap.xml\n`;

await writeFile(join(dist, "sitemap.xml"), sitemap, "utf8");
await writeFile(join(dist, "robots.txt"), robots, "utf8");
const publicDir = join(process.cwd(), "public");
await writeFile(join(publicDir, "sitemap.xml"), sitemap, "utf8");
await writeFile(join(publicDir, "robots.txt"), robots, "utf8");

await writeFile(
  join(dist, "404.html"),
  `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>صفحه پیدا نشد | NextMinds</title><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:sans-serif;text-align:center;padding:80px 20px"><h1>صفحه پیدا نشد</h1><p>نشانی واردشده وجود ندارد یا جابه‌جا شده است.</p><p><a href="/fa">بازگشت به صفحه اصلی</a></p></body></html>`,
  "utf8",
);

console.log(`SEO files generated for ${routes.length * 2} routes.`);
