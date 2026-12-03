import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Seo, breadcrumbJsonLd, organizationJsonLd } from "../components/Seo";
import { findService, services } from "../data/services";

export const ServiceDetailPage: React.FC = () => {
  const { lang = "fa", slug } = useParams();
  const isFa = lang === "fa";
  const service = findService(slug);

  if (!service) return <Navigate to={`/${lang}/services`} replace />;

  const title = isFa ? service.titleFa : service.titleEn;
  const description = isFa ? service.descriptionFa : service.descriptionEn;

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
      <Seo
        title={`${title} | NextMinds`}
        description={description}
        path={`/services/${service.slug}`}
        jsonLd={[
          organizationJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: title,
            description,
            provider: { "@type": "Organization", name: "NextMinds", url: "https://nextminds.ir" },
            areaServed: "IR",
            serviceType: title,
          },
          breadcrumbJsonLd([
            { name: "خانه", path: `/${lang}` },
            { name: "خدمات", path: `/${lang}/services` },
            { name: title, path: `/${lang}/services/${service.slug}` },
          ]),
        ]}
      />

      <nav aria-label={isFa ? "مسیر صفحه" : "Breadcrumb"} className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link to={`/${lang}`} className="hover:text-sky-600 dark:hover:text-cyan-300">
          {isFa ? "خانه" : "Home"}
        </Link>
        <span>/</span>
        <Link to={`/${lang}/services`} className="hover:text-sky-600 dark:hover:text-cyan-300">
          {isFa ? "خدمات" : "Services"}
        </Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">{title}</span>
      </nav>

      <header className="space-y-4 text-start">
        <h1 className="font-brand text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-3xl text-base leading-9 text-slate-600 dark:text-slate-300">{description}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {isFa ? "مناسب برای: " : "Best for: "}
          {isFa ? service.audienceFa : service.audienceEn}
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-slate-900">
          <h2 className="font-brand text-lg font-bold text-slate-950 dark:text-white">
            {isFa ? "خروجی‌های خدمت" : "What you receive"}
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
            {(isFa ? service.deliverablesFa : service.deliverablesEn).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-slate-900">
          <h2 className="font-brand text-lg font-bold text-slate-950 dark:text-white">
            {isFa ? "نتیجهٔ مورد انتظار" : "Expected outcomes"}
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
            {(isFa ? service.outcomesFa : service.outcomesEn).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-3xl border border-sky-200 bg-sky-50 p-7 text-start dark:border-cyan-800 dark:bg-slate-900">
        <h2 className="font-brand text-xl font-bold text-slate-950 dark:text-white">
          {isFa ? "این خدمت برای شما مناسب است؟" : "Is this service right for you?"}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700 dark:text-slate-300">
          {isFa
            ? "در یک جلسهٔ کوتاه، مسئله، محدودیت‌ها و اولویت‌ها را بررسی می‌کنیم و اگر این خدمت پاسخ مناسبی نبود، صادقانه مسیر جایگزین را پیشنهاد می‌دهیم."
            : "In a short call we review the problem, constraints and priorities. If this service is not the right fit, we will say so and suggest an alternative."}
        </p>
        <Link
          to={`/${lang}/collaboration`}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-5 py-3 text-sm font-bold text-white"
        >
          {isFa ? "درخواست مشاوره" : "Request a consultation"}
          <ArrowUpRight className="h-4 w-4 rtl:rotate-270" />
        </Link>
      </section>

      <nav className="flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
        {services
          .filter((item) => item.slug !== service.slug)
          .map((item) => (
            <Link
              key={item.slug}
              to={`/${lang}/services/${item.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-sky-400 dark:border-white/10 dark:text-slate-200"
            >
              {isFa ? item.titleFa : item.titleEn}
              {isFa ? <ArrowLeft className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
            </Link>
          ))}
      </nav>
    </div>
  );
};
