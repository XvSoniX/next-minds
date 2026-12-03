import { Seo } from '../components/Seo';
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  BarChart3,
  ArrowLeft,
  ArrowRight,
  TrendingUp,
  Activity,
  Zap,
  Maximize2
} from 'lucide-react';

export const DashboardsPage: React.FC = () => {
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  const [activeRange, setActiveRange] = useState('30d');

  const ranges = [
    { key: '7d', label: isFa ? '۷ روز اخیر' : 'Last 7 Days' },
    { key: '30d', label: isFa ? '۳۰ روز اخیر' : 'Last 30 Days' },
    { key: '90d', label: isFa ? 'فصل جاری' : 'Quarter' },
  ];

  const metrics = [
    {
      title: isFa ? 'نرخ خودکارسازی فرآیندها' : 'Automation Throughput',
      val: '94.8%',
      change: '+4.2%',
      icon: Zap,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60',
    },
    {
      title: isFa ? 'میانگین زمان پاسخگویی سیستم' : 'Mean Process Latency',
      val: '18 ms',
      change: '-12%',
      icon: Activity,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60',
    },
    {
      title: isFa ? 'حجم داده‌های پردازش‌شده' : 'Aggregated Records',
      val: '1.42 M',
      change: '+28%',
      icon: TrendingUp,
      color: 'text-sky-500 bg-sky-50 dark:bg-sky-950/60',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 text-start">
      <Seo title={isFa ? 'داشبوردهای مدیریتی و هوش تجاری | NextMinds' : 'Management & BI Dashboards | NextMinds'} description={isFa ? 'مجموعه داشبوردهای نمونه NextMinds برای مدیریت عملکرد، فروش، مالی و عملیات با تمرکز بر تصمیم‌گیری.' : 'Sample NextMinds dashboards for performance, sales, finance and operations.'} path="/dashboards" />
      {/* Top Header */}
      <div className="space-y-4">
        <Link
          to={`/${lang}`}
          className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
        >
          {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
          <span>{isFa ? 'بازگشت به صفحه اصلی' : 'Back to Home'}</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <BarChart3 className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight font-brand">
            {isFa ? 'مرکز داشبوردهای هوش تجاری و پایش زنده' : 'Business Intelligence Hub'}
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed font-body">
          {isFa
            ? 'نمایش زنده و یکپارچه شاخص‌های کلیدی عملکرد (KPI)، لاگ‌های پردازش پایپ‌لاین و سنجه‌های تصمیم‌گیری مدیریتی مانا.'
            : 'Interactive live monitoring of enterprise KPIs, data throughput, and executive decision telemetry.'}
        </p>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 shadow-sm flex items-center justify-between"
          >
            <div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-body block mb-1">
                {m.title}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-950 dark:text-white font-mono">
                  {m.val}
                </span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                  {m.change}
                </span>
              </div>
            </div>
            <div className={`p-3 rounded-2xl ${m.color}`}>
              <m.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard Canvas Area */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-white/10">
          <div>
            <h3 className="text-lg font-bold text-slate-950 dark:text-white font-brand">
              {isFa ? 'پایش نرخ جریان داده و زمان پاسخگویی سامانه‌ها' : 'Data Pipeline Latency & Volume'}
            </h3>
            <span className="text-xs text-slate-500 font-mono">Telemetry Sensor #41</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-body">
              {ranges.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setActiveRange(r.key)}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    activeRange === r.key
                      ? 'bg-white dark:bg-slate-700 text-slate-950 dark:text-white shadow-sm font-semibold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <button className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mock Chart Visualization */}
        <div className="h-64 sm:h-80 w-full flex items-end gap-3 sm:gap-6 pt-8 pb-4 px-2">
          {[45, 62, 58, 80, 92, 75, 88, 95, 68, 84, 91, 100].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
              <div
                className="w-full rounded-t-xl bg-gradient-to-t from-sky-600 to-purple-600 group-hover:from-sky-500 group-hover:to-purple-500 transition-all duration-200"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-slate-400 font-mono">D{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
