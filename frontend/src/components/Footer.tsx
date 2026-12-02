import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Phone, Mail, ShieldCheck, MapPin, Globe, Sparkles, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { siteConfigApi } from '../api';
import type { SiteConfig } from '../api/types';
import { MindCompassMark } from './MindCompassMark';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { lang = 'fa' } = useParams();
  const currentYear = new Date().getFullYear();
  const [siteConfig, setSiteConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    siteConfigApi.get().then(setSiteConfig);
  }, []);

  const phoneHref = siteConfig?.phone || '+989912272691';
  const phoneDisplay = siteConfig
    ? (lang === 'fa' ? siteConfig.phone_display_fa : siteConfig.phone_display_en)
    : t('contact.phone');
  const contactEmail = siteConfig?.contact_email || t('contact.email');

  return (
    <footer className="w-full bg-slate-100/90 dark:bg-[#040810] border-t border-slate-200/90 dark:border-cyan-500/20 relative overflow-hidden text-slate-600 dark:text-slate-400 text-sm transition-colors duration-300">
      {/* Soft Ambient glow at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-sky-500/5 dark:from-purple-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-gradient-to-r from-purple-600/15 via-cyan-500/10 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand & Legal Info (Col 1: 5 cols) */}
          <div className="md:col-span-4 space-y-4 text-start">
            <div className="flex items-center gap-3">
              <BrandMark size={44} />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-slate-900 dark:text-white font-brand tracking-tight">
                  Next<span className="text-sky-600 dark:text-cyan-400">Minds</span>
                </span>
                <span className="text-xs text-slate-500 dark:text-purple-300/80 font-body">
                  {lang === 'fa' ? 'شرکت تکاپوگران سپهر مانا' : 'Takapoo Garan Sepehr Mana Co.'}
                </span>
              </div>
            </div>

            <Link
              to={`/${lang}/join`}
              className="inline-flex items-center gap-3 rounded-2xl border border-purple-200/80 dark:border-purple-500/25 bg-white/80 dark:bg-[#140E2B]/70 px-3 py-2 hover:border-purple-400 dark:hover:border-violet-400 transition-colors"
            >
              <MindCompassMark size={34} />
              <span className="flex flex-col text-start leading-tight">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Mind<span className="text-purple-600 dark:text-violet-300">Compass</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-body">
                  {lang === 'fa' ? 'ارزیابی استعداد و علاقه‌مندی' : 'Talent & interest assessment'}
                </span>
              </span>
            </Link>
            
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-body text-xs sm:text-sm max-w-sm">
              {t('about.description')}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[#140E2B]/80 border border-slate-200 dark:border-purple-500/25 text-xs text-slate-700 dark:text-slate-300 font-body shadow-sm">
                <ShieldCheck className="w-4 h-4 text-amber-500 dark:text-amber-400" aria-hidden="true" />
                <span>
                  {lang === 'fa' ? 'ثبت شرکت‌ها:' : 'Reg No:'}{' '}
                  <strong className="text-slate-900 dark:text-white font-mono">{t('brand.registrationNumber')}</strong>
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#140E2B]/80 border border-slate-200 dark:border-purple-500/25 text-xs text-sky-600 dark:text-cyan-400 font-mono shadow-sm">
                <Globe className="w-3.5 h-3.5 text-sky-500 dark:text-cyan-400" />
                <span>nextminds.ir</span>
              </div>
            </div>
          </div>

          {/* Quick Links (Col 2: 2 cols) */}
          <div className="md:col-span-2 space-y-3 text-start">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-500 dark:text-cyan-400" />
              {lang === 'fa' ? 'بخش‌های اصلی' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm font-body">
              <li>
                <Link to={`/${lang}/projects`} className="hover:text-sky-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-300 transition-colors inline-flex items-center gap-1">
                  <span>{t('nav.projects')}</span>
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/dashboards`} className="hover:text-sky-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-300 transition-colors inline-flex items-center gap-1">
                  <span>{t('nav.dashboards')}</span>
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/team`} className="hover:text-sky-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-300 transition-colors inline-flex items-center gap-1">
                  <span>{t('nav.team')}</span>
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/hackathon`} className="hover:text-sky-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-300 transition-colors inline-flex items-center gap-1">
                  <span>{t('nav.hackathon')}</span>
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/join`} className="hover:text-sky-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-300 transition-colors inline-flex items-center gap-1">
                  <span>{lang === 'fa' ? 'همکاری با ما' : 'Join NextMinds'}</span>
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/surveys`} className="hover:text-sky-600 dark:hover:text-cyan-400 text-slate-600 dark:text-slate-300 transition-colors inline-flex items-center gap-1">
                  <span>{t('nav.surveys')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions & Services (Col 3: 3 cols) */}
          <div className="md:col-span-3 space-y-3 text-start">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
              {lang === 'fa' ? 'راهکارها و خدمات' : 'Solutions & Core'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-body text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-cyan-400" />
                <span>{lang === 'fa' ? 'سامانه‌های کلان‌داده و تحلیل هوشمند' : 'Big Data & Intelligent Analytics'}</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400" />
                <span>{lang === 'fa' ? 'داشبوردهای هوش تجاری (BI) سازمانی' : 'Enterprise BI & Power BI Dashboards'}</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                <span>{lang === 'fa' ? 'معماری میکروسرویس و پایداری ابری' : 'Microservices & Cloud Resiliency'}</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <span>{lang === 'fa' ? 'پلتفرم‌های نظرسنجی و هوش اجتماعی' : 'Survey Platforms & Public Intelligence'}</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-cyan-400" />
                <span>{lang === 'fa' ? 'طراحی و برگزاری رویدادهای نوآوری و هکاتون' : 'Innovation Events & Hackathon Platform'}</span>
              </li>
            </ul>
          </div>

          {/* Contact & Office (Col 4: 3 cols) */}
          <div className="md:col-span-3 space-y-3 text-start">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
              {t('nav.contact')}
            </h4>
            <div className="space-y-3 text-sm font-body">
              <a
                href={`tel:${phoneHref}`}
                className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors p-2 rounded-lg bg-white dark:bg-[#140E2B]/50 border border-slate-200 dark:border-purple-500/20 shadow-sm"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs">{phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${contactEmail}`}
                className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors p-2 rounded-lg bg-white dark:bg-[#140E2B]/50 border border-slate-200 dark:border-purple-500/20 shadow-sm"
                dir="ltr"
              >
                <Mail className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs">{contactEmail}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-xs p-2 rounded-lg bg-white dark:bg-[#140E2B]/50 border border-slate-200 dark:border-purple-500/20 shadow-sm">
                <MapPin className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>{lang === 'fa' ? 'تهران، شرکت تکاپوگران سپهر مانا' : 'Tehran, Takapoo Garan Sepehr Mana Co.'}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-14 pt-8 border-t border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-body">
          <p>© {currentYear} {t('contact.rights')}</p>
          <div
            className="flex items-center justify-center rounded-xl bg-white px-3 py-2 shadow-sm"
            aria-label={lang === 'fa' ? 'نماد اعتماد الکترونیکی' : 'E-commerce trust seal'}
            dangerouslySetInnerHTML={{
              __html:
                "<a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=8803499&Code=DztazBLzKDxz8C0oV97diTKrVRKIhvZ6'><img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=8803499&Code=DztazBLzKDxz8C0oV97diTKrVRKIhvZ6' alt='' style='cursor:pointer' code='DztazBLzKDxz8C0oV97diTKrVRKIhvZ6'></a>",
            }}
          />
          <div className="flex items-center gap-4 text-slate-400 font-mono">
            <span>Takapoo Garan Sepehr Mana (NextMinds)</span>
            <a href="https://nextminds.ir" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline inline-flex items-center gap-0.5">
              nextminds.ir
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
