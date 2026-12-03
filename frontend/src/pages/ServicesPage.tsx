import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { Seo, breadcrumbJsonLd, organizationJsonLd } from "../components/Seo";
import { services } from "../data/services";

export const ServicesPage: React.FC = () => {
  const { lang = "fa" } = useParams();
  const isFa = lang === "fa";

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <Seo
        title={isFa ? "خدمات مهندسی نرم‌افزار و داده | NextMinds" : "Software Engineering & Data Services | NextMinds"}
        description={
          isFa
            ? "خدمات NextMinds: طراحی داشبورد Power BI، یکپارچه‌سازی سامانه‌ها و ETL، توسعه نرم‌افزار سفارشی سازمانی و اتوماسیون فرایندها."
            : "NextMinds services: Power BI dashboards, system integration and ETL, custom enterprise software, and process automation."
        }
        path="/services"
        jsonLd={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: "خانه", path: `/${lang}` },
            { name: "خدمات", path: `/${lang}/services` },
          ]),
        ]}
      />

      <header className="space-y-4 text-start">
        <Link
          to={`/${lang}`}
          className="inline-flex items-center gap-1.5 text-xs text-sky-600 hover:underline dark:text-sky-400"
        >
          {isFa ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
          {isFa ? "بازگشت به صفحه اصلی" : "Back to Home"}
        </Link>
        <div className="flex items-center gap-3">
          <span className="rounded-2xl border border-sky-500/20 bg-sky-50 p-2.5 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
            <Layers className="h-6 w-6" />
          </span>
          <h1 className="font-brand text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            {isFa ? "خدمات NextMinds" : "NextMinds Services"}
          </h1>
        </div>
        <p className="max-w-3xl text-sm leading-8 text-slate-600 dark:text-slate-300">
          {isFa
            ? "از داشبورد مدیریتی و خط لولهٔ داده تا سامانهٔ سفارشی و اتوماسیون فرایند؛ هر خدمت با تحلیل نیاز، معماری روشن و تحویل قابل اندازه‌گیری شروع می‌شود."
            : "From executive dashboards and data pipelines to custom systems and process automation, every engagement starts with clear requirements, architecture and measurable delivery."}
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.slug}
            to={`/${lang}/services/${service.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-sky-400 hover:shadow-lg dark:border-white/10 dark:bg-slate-900"
          >
            <div className="space-y-3">
              <h2 className="font-brand text-xl font-bold text-slate-950 dark:text-white">
                {isFa ? service.titleFa : service.titleEn}
              </h2>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                {isFa ? service.shortFa : service.shortEn}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-cyan-300">
              {isFa ? "جزئیات خدمت" : "Service details"}
              <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-270" />
            </span>
          </Link>
        ))}
      </div>

      <div className="rounded-3xl border border-sky-200 bg-sky-50 p-7 text-start dark:border-cyan-800 dark:bg-slate-900">
        <h2 className="font-brand text-xl font-bold text-slate-950 dark:text-white">
          {isFa ? "از کجا شروع کنیم؟" : "Where to start?"}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700 dark:text-slate-300">
          {isFa
            ? "یک جلسهٔ کوتاه برای شناخت مسئله کافی است. در همان جلسه مشخص می‌کنیم کدام خدمت، چه خروجی و چه بازهٔ زمانی برای شما منطقی است."
            : "A short discovery call is enough. Together we clarify which service, deliverable and timeline make sense for you."}
        </p>
        <Link
          to={`/${lang}/collaboration`}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-5 py-3 text-sm font-bold text-white"
        >
          {isFa ? "درخواست مشاوره" : "Request a consultation"}
          <ArrowUpRight className="h-4 w-4 rtl:rotate-270" />
        </Link>
      </div>
    </div>
  );
};
