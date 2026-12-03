import { Seo } from '../components/Seo';
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Rocket, ArrowLeft, ArrowRight, Terminal, Award, Users } from 'lucide-react';

export const HackathonPage: React.FC = () => {
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 text-start">
      <Seo title={isFa ? 'رویدادها و هکاتون‌های فناورانه | NextMinds' : 'Technology Events & Hackathons | NextMinds'} description={isFa ? 'طراحی و برگزاری رویدادهای نوآوری و هکاتون توسط NextMinds برای تیم‌های فناورانه و سازمان‌ها.' : 'NextMinds designs and runs innovation events and hackathons for technology teams and organizations.'} path="/hackathon" />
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
            <Rocket className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight font-brand">
            {isFa ? 'رویداد چالش و هکاتون‌های فناورانه NextMinds' : 'NextMinds Hackathon Platform'}
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed font-body">
          {isFa
            ? 'بستر تخصصی برگزاری مسابقات نوآوری، حل مسائل پیچیده صنعت و توسعه راهکارهای پیشرو هوش مصنوعی و داده توسط شرکت تکاپوگران سپهر مانا.'
            : 'Competitive engineering challenge platform empowering tech talents to solve real-world industry problems.'}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 sm:p-14 text-center space-y-6 shadow-sm">
        <div className="inline-flex p-4 rounded-3xl bg-gradient-to-tr from-sky-50 via-purple-50 to-amber-50 dark:from-slate-800 dark:to-slate-950 text-sky-600 dark:text-sky-400 border border-slate-200 dark:border-white/10 shadow-sm">
          <Rocket className="w-12 h-12" />
        </div>
        <h3 className="text-2xl font-bold text-slate-950 dark:text-white font-brand">
          {isFa ? 'زیرساخت اختصاصی میزبانی چالش‌های نوآوری' : 'Dedicated Challenge Infrastructure'}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-body leading-relaxed">
          {isFa
            ? 'این سامانه برای ارزیابی خودکار کدها، داشبوردهای رتبه‌بندی تیمی بلادرنگ، داوری شفاف و ارائه صورت مسئله‌های کاربردی طراحی و پیاده‌سازی شده است.'
            : 'Configured with live telemetry leaderboards, automated code evaluation pipelines, and transparent judging.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-4 text-start font-body">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-white/5">
            <Terminal className="w-5 h-5 text-sky-600 dark:text-sky-400 mb-2" />
            <div className="text-xs font-bold text-slate-900 dark:text-white font-brand">
              {isFa ? 'داوری خودکار' : 'Automated Judging'}
            </div>
            <div className="text-[11px] text-slate-500">
              {isFa ? 'ارزیابی فنی بلادرنگ الگوریتم‌ها' : 'Real-Time Technical Evaluation'}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-white/5">
            <Award className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2" />
            <div className="text-xs font-bold text-slate-900 dark:text-white font-brand">
              {isFa ? 'لیدربورد زنده' : 'Live Leaderboard'}
            </div>
            <div className="text-[11px] text-slate-500">
              {isFa ? 'رتبه‌بندی شفاف تیم‌های شرکت‌کننده' : 'Transparent Team Standings'}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-white/5">
            <Users className="w-5 h-5 text-purple-600 dark:text-purple-400 mb-2" />
            <div className="text-xs font-bold text-slate-900 dark:text-white font-brand">
              {isFa ? 'منتورینگ تخصصی' : 'Expert Mentorship'}
            </div>
            <div className="text-[11px] text-slate-500">
              {isFa ? 'راهبری توسط ارشدترین مهندسان' : 'Led by Senior Tech Architects'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
