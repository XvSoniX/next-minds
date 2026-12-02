import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { BrandMark } from './BrandMark';
import { MindCompassMark } from './MindCompassMark';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const { lang = 'fa' } = useParams();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { key: 'services', label: t('nav.services'), href: `/${lang}#services` },
    { key: 'projects', label: t('nav.projects'), href: `/${lang}/projects` },
    { key: 'dashboards', label: t('nav.dashboards'), href: `/${lang}/dashboards` },
    { key: 'team', label: t('nav.team'), href: `/${lang}/team` },
    { key: 'hackathon', label: t('nav.hackathon'), href: `/${lang}/hackathon` },
    { key: 'surveys', label: t('nav.surveys'), href: `/${lang}/surveys` },
    { key: 'join', label: lang === 'fa' ? 'همکاری با ما' : 'Join NextMinds', href: `/${lang}/join` },
    { key: 'about', label: t('nav.about'), href: `/${lang}#about` },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 dark:bg-[#060B14]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-cyan-500/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Right (RTL): Brand Logo with Cyan Glow & High-Contrast Typography */}
        <div className="flex items-center gap-4">
        <Link to={`/${lang}`} className="flex items-center gap-3.5 group">
          <BrandMark size={46} />
          <div className="flex flex-col text-start">
            <span 
              className="text-2xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:drop-shadow-[0_0_14px_rgba(56,189,248,0.6)] transition-all"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Next<span className="text-sky-600 dark:text-[#38BDF8]">Minds</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-[#CBD5E1] leading-tight font-body -mt-0.5 transition-colors">
              {lang === 'fa' ? 'تکاپوگران سپهر مانا' : 'Takapoo Garan Sepehr Mana'}
            </span>
          </div>
        </Link>

        <Link
          to={`/${lang}/join`}
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-purple-200/80 dark:border-purple-500/30 bg-white/70 dark:bg-slate-900/60 px-3 py-1.5 hover:border-purple-400 dark:hover:border-violet-400 transition-colors"
          aria-label={lang === 'fa' ? 'ارزیابی MindCompass' : 'MindCompass assessment'}
        >
          <MindCompassMark size={30} />
          <span className="flex flex-col leading-tight text-start">
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Mind<span className="text-purple-600 dark:text-violet-300">Compass</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-body">
              {lang === 'fa' ? 'ارزیابی استعداد' : 'Talent assessment'}
            </span>
          </span>
        </Link>
        </div>

        {/* Center: Navigation Links with Cyan/Sky Hover */}
        <nav className="hidden lg:flex items-center gap-7" aria-label={lang === 'fa' ? "ناوبری اصلی" : "Main Navigation"}>
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors duration-150 font-body hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Left: Actions (Theme Toggle, Language Switcher, Gradient CTA) */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher />

          {/* Primary Header CTA: Blue to Cyan Gradient */}
          <Link
            to={`/${lang}/collaboration`}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#06B6D4] hover:from-[#0369A1] hover:to-[#0891B2] shadow-lg shadow-sky-500/20 active:scale-98 transition-all cursor-pointer font-brand border border-cyan-400/30"
          >
            <span>{t('nav.collaboration')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:rotate-270" aria-hidden="true" />
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-purple-900/40 border border-slate-200 dark:border-purple-500/20 focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
            aria-label={lang === 'fa' ? "منوی سایت" : "Site Menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 dark:border-cyan-500/20 bg-white/95 dark:bg-[#060B14]/95 px-5 py-6 space-y-3 backdrop-blur-xl">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-base font-medium text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-400 hover:bg-slate-50 dark:hover:bg-purple-900/30 font-body transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-200 dark:border-purple-500/20">
            <Link
              to={`/${lang}/collaboration`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#06B6D4] font-brand shadow-md shadow-cyan-500/20"
            >
              <span>{t('nav.collaboration')}</span>
              <ArrowUpRight className="w-4 h-4 rtl:rotate-270" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
