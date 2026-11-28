import React from 'react';
import { Search, Layers, Cpu, Rocket } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export const ApproachSection: React.FC<{ isFa: boolean }> = ({ isFa }) => {
  const steps = [
    {
      num: '۰۱',
      enNum: '01',
      icon: Search,
      colorClass: 'text-purple-400 bg-purple-950/60 ring-purple-500/30',
      title: isFa ? 'کشف مسئله و مدل‌سازی داده' : 'Discovery & Data Modeling',
      desc: isFa
        ? 'تحلیل عمیق فرآیندهای کسب‌وکار، مصاحبه با ذی‌نفعان، استخراج نیازمندی‌ها و تعیین معماری داده پایه.'
        : 'Deep analysis of enterprise workflows, stakeholder discovery, and structuring data foundations.'
    },
    {
      num: '۰۲',
      enNum: '02',
      icon: Layers,
      colorClass: 'text-cyan-400 bg-cyan-950/60 ring-cyan-500/30',
      title: isFa ? 'طراحی معماری و پروتوتایپ' : 'Architecture & Prototyping',
      desc: isFa
        ? 'تفکیک سرویس‌ها، طراحی اسکیمای دیتابیس، ساخت ماک‌های تعاملی و اعتبارسنجی اولیه مدل با تیم کارفرما.'
        : 'Service modularization, database schema design, and interactive prototype validation.'
    },
    {
      num: '۰۳',
      enNum: '03',
      icon: Cpu,
      colorClass: 'text-emerald-400 bg-emerald-950/60 ring-emerald-500/30',
      title: isFa ? 'توسعه چابک و مهندسی داده' : 'Agile Engineering & Pipelines',
      desc: isFa
        ? 'تولید کدهای پایدار بک‌اند (Django) و فرانت‌اند (React)، پایپ‌لاین‌های ETL و تضمین کیفیت مستمر.'
        : 'Building resilient backend APIs, reactive frontend layers, and continuous integration pipelines.'
    },
    {
      num: '۰۴',
      enNum: '04',
      icon: Rocket,
      colorClass: 'text-amber-400 bg-amber-950/60 ring-amber-500/30',
      title: isFa ? 'استقرار، داشبوردسازی و پشتیبانی' : 'Deployment, Dashboards & Scaling',
      desc: isFa
        ? 'داکرایز و استقرار روی سرورهای امن، اتصال به داشبوردهای زنده Power BI و نگهداری تخصصی مداوم.'
        : 'Dockerized secure server deployment, Power BI live analytics connection, and enterprise support.'
    }
  ];

  return (
    <section id="approach" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <SectionHeading
        badge={isFa ? 'متدولوژی اجرا' : 'Our Methodology'}
        title={isFa ? 'فرآیند گام‌به‌گام همکاری با NextMinds' : 'From Discovery to Scalable Delivery'}
        description={isFa
          ? 'ما با یک رویکرد ساختاریافته و شفاف، ایده‌ها و نیازمندی‌های پیچیده سازمانی را به سیستم‌های نرم‌افزاری پایدار و ارزش‌آفرین تبدیل می‌کنیم.'
          : 'A disciplined, engineering-first approach that bridges the gap between organizational goals and dependable software.'}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative mt-10">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="p-7 rounded-3xl bg-white dark:bg-[#140E2B]/65 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/20 hover:border-sky-400 dark:hover:border-purple-500/40 shadow-sm hover:shadow-md dark:shadow-lg dark:hover:shadow-purple-900/20 transition-all duration-300 flex flex-col justify-between space-y-6 group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ring-1 ${step.colorClass}`}>
                  <step.icon className="w-6 h-6" />
                </div>
                <span className="text-2xl font-black text-slate-300 dark:text-purple-400/40 group-hover:text-sky-600 dark:group-hover:text-purple-300/80 transition-colors font-brand">
                  {isFa ? step.num : step.enNum}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-brand">
                {step.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-body">
                {step.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-purple-500/15 flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-purple-300/60">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-cyan-400/60 group-hover:bg-cyan-400 transition-colors" />
              <span>Phase {idx + 1} Delivery</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
