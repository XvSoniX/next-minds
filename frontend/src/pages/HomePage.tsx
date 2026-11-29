import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import {
  BarChart3,
  Code2,
  ArrowUpRight,
  Workflow,
  Users,
  Compass,
  CheckCircle2,
  ExternalLink,
  Layers,
  GraduationCap,
  Building2
} from 'lucide-react';
import { teamApi, projectsApi } from '../api';
import type { TeamMember, Project } from '../api/types';
import { AnimatedHeroVisual } from '../components/AnimatedHeroVisual';
import { SectionHeading } from '../components/SectionHeading';
import { ApproachSection } from '../components/ApproachSection';
import { ContactSection } from '../components/ContactSection';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [projectsList, setProjectsList] = useState<Project[]>([]);

  useEffect(() => {
    teamApi.list().then(setTeamMembers);
    projectsApi.list({ featured: true }).then(setProjectsList);
  }, []);

  const getPhotoSrc = (person: TeamMember) => {
    if (person.photo) {
      if (person.photo.startsWith('http')) return person.photo;
      const base = import.meta.env.VITE_API_BASE_URL || '';
      return `${base}${person.photo.startsWith('/') ? '' : '/'}${person.photo}`;
    }
    return `/team/${person.slug}.jpg`;
  };

  return (
    <div className="space-y-24 md:space-y-32 pb-24">
      
      {/* ========================================================
          HERO SECTION: Cosmic Neural 2-Column Responsive Layout
          (Seamless Background - No Overflow Clipping)
          ======================================================== */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Right Column (RTL): Content & Calls to Action (6 cols) */}
            <div className="lg:col-span-6 space-y-6 text-start">
              
              {/* Capsule Badge with Subtle Border */}
              <div
                className="animate-hero-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-50 dark:bg-[#140C30] border border-sky-200/80 dark:border-purple-500/35 text-xs text-slate-700 dark:text-slate-300 shadow-sm transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#0284C7] dark:bg-[#22D3EE] animate-pulse" />
                <span className="font-brand font-bold text-slate-900 dark:text-white tracking-wide">NextMinds</span>
                <span className="text-sky-500 dark:text-purple-400">|</span>
                <span className="text-slate-600 dark:text-slate-300 font-body">
                  {isFa ? 'شرکت تکاپوگران سپهر مانا (ثبت ۶۷۶۱۸۳)' : 'Takapoo Garan Sepehr Mana Co. (Reg. 676183)'}
                </span>
              </div>

              {/* Large H1 Headline with Tight Leading and Gradient */}
              <h1
                className="animate-hero-title text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 dark:text-[#F8FAFC] font-brand leading-tight transition-colors"
              >
                {isFa ? (
                  <>
                    مهندسی راهکارهای <span className="text-gradient-neural">هوشمند داده و</span> زیرساخت‌های یکپارچه
                  </>
                ) : (
                  <>
                    Engineering <span className="text-gradient-neural">Intelligent Data &</span> Resilient Architecture
                  </>
                )}
              </h1>

              {/* Subtitle Description Paragraph */}
              <p
                className="animate-hero-desc text-sm sm:text-base text-slate-600 dark:text-[#CBD5E1] leading-relaxed font-body max-w-xl transition-colors"
              >
                {isFa 
                  ? 'طراحی و توسعه پلتفرم‌های سفارشی سازمانی، داشبوردهای هوش تجاری (BI)، معماری گردش‌کار و اتصال امن داده‌ها برای تصمیم‌گیری چابک و ارزش‌آفرین.'
                  : 'Architecting custom enterprise systems, strategic BI analytics, workflow orchestration, and resilient data infrastructure built for visionary organizations.'}
              </p>

              {/* 2 Primary & Secondary Buttons Side-by-Side */}
              <div
                className="animate-hero-actions flex flex-wrap items-center gap-4 pt-1"
              >
                {/* 1. Primary CTA: Amber Gold #F59E0B with Dark Text #090514 */}
                <Link
                  to={`/${lang}/collaboration`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-[#090514] bg-[#F59E0B] hover:bg-[#D97706] shadow-lg shadow-amber-500/20 hover:-translate-y-0.5 active:scale-98 transition-all duration-200 cursor-pointer font-brand border border-amber-400"
                >
                  <span>{isFa ? 'شروع همکاری و مشاوره تخصصی ↗' : 'Initiate Collaboration ↗'}</span>
                </Link>

                {/* 2. Secondary CTA: Glass Style with 1px border */}
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-[#140C30] hover:bg-slate-50 dark:hover:bg-[#1A1040] hover:-translate-y-0.5 border border-slate-300 dark:border-purple-500/30 shadow-sm transition-all duration-200 cursor-pointer font-brand"
                >
                  <span>{isFa ? 'بررسی سامانه‌ها و پروژه‌ها' : 'Explore Solutions'}</span>
                </a>
              </div>

              {/* 3 Green/Cyan Checkmarks for Key Capabilities */}
              <div className="animate-hero-features pt-2 flex flex-wrap items-center gap-5 text-xs text-slate-700 dark:text-slate-300 font-body transition-colors">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-[#22D3EE] shrink-0" />
                  <span>{isFa ? 'راهکارهای عملیاتی سازمانی' : 'Enterprise Operational Solutions'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{isFa ? 'اتصال بلادرنگ داده‌ها' : 'Real-Time Data Integration'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-[#22D3EE] shrink-0" />
                  <span>{isFa ? 'معماری پایدار و امن' : 'Resilient & Secure Architecture'}</span>
                </div>
              </div>

            </div>

            {/* Left Column (Desktop): Bento System Architecture Widget (6 cols) */}
            <div className="lg:col-span-6 w-full flex justify-center animate-hero-visual">
              <AnimatedHeroVisual />
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SERVICES SECTION: Cosmic Glass Cards
          ======================================================== */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <SectionHeading
          badge={t('nav.services')}
          badgeIcon={<Compass className="w-4 h-4 text-cyan-400" />}
          title={isFa ? 'خدمات مهندسی نرم‌افزار، داده و معماری سازمانی' : 'Engineering, Data & Enterprise Architecture'}
          description={isFa
            ? 'ترکیب دانش مدیریتی و تخصص فنی برای ساخت محصولاتی که ارزش عملیاتی پایدار خلق می‌کنند.'
            : 'Bridging managerial strategy and deep software engineering to deliver lasting business outcomes.'}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
          
          {/* Service 1: Flagship Software Engineering */}
          <div className="md:col-span-7 p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between text-start relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-300 flex items-center justify-center mb-6 border border-purple-500/30">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-sky-600 dark:text-cyan-400 font-mono tracking-wider">
                CORE PLATFORMS
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1 mb-3 font-brand">
                {isFa ? 'توسعه نرم‌افزارهای سفارشی و پلتفرم‌های هسته' : 'Custom Software & Core Platforms'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
                {isFa 
                  ? 'مهندسی سامانه‌های تحت وب و موبایل با معماری ماژولار و رویدادمحور. طراحی از نیازسنجی تا پیاده‌سازی بکند و فرانت‌اند با تمرکز بر مقیاس‌پذیری و دسترس‌پذیری بالا.'
                  : 'High-concurrency web and mobile solutions engineered with modular, event-driven architectures from requirements to zero-downtime deployment.'}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">React / Next.js</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Django / Python</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Microservices</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">PostgreSQL</span>
            </div>
          </div>

          {/* Service 2: BI & Data Analytics */}
          <div className="md:col-span-5 p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between text-start relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6 border border-amber-500/30">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 font-mono tracking-wider">
                DECISION INTELLIGENCE
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-3 font-brand">
                {isFa ? 'هوش تجاری، Power BI و تحلیل داده' : 'BI, Power BI & Data Analytics'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
                {isFa 
                  ? 'تبدیل کلان‌داده‌های نامنظم سازمان به سنجه‌های واضح و داشبوردهای تصویری بلادرنگ برای پشتیبانی از تصمیمات هیئت‌مدیره و مدیران ارشد.'
                  : 'Transforming scattered organizational data into executive dashboards and predictive KPI visualizations.'}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-amber-100/70 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-300/40 dark:border-amber-500/20 font-mono">Power BI Pro</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">DAX Modeling</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Data Warehousing</span>
            </div>
          </div>

          {/* Service 3: Integration & Workflow */}
          <div className="md:col-span-6 p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between text-start group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-sky-600 dark:text-cyan-400 flex items-center justify-center mb-6 border border-cyan-500/30">
                <Workflow className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-sky-600 dark:text-cyan-400 font-mono tracking-wider">
                PROCESS & PIPELINE
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-3 font-brand">
                {isFa ? 'یکپارچه‌سازی سامانه‌ها و اتوماسیون فرایندها (BPM)' : 'System Integration & BPM Automation'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
                {isFa 
                  ? 'اتصال پایگاه‌های داده و سامانه‌های جزیره‌ای از طریق معماری API امن، خط‌لوله‌های خودکار ETL و موتورهای گردش‌کار سازمانی.'
                  : 'Connecting fragmented enterprise silos with secure API layers, ETL pipelines, and Camunda BPM orchestration.'}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Camunda</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">REST & GraphQL</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Kafka / Event-Bus</span>
            </div>
          </div>

          {/* Service 4: Research & Innovation */}
          <div className="md:col-span-6 p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between text-start group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/30">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono tracking-wider">
                RESEARCH & CAPACITY
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-3 font-brand">
                {isFa ? 'مشاوره فناوری، پژوهش کاربردی و انتقال دانش' : 'Tech Advisory & Applied Research'}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
                {isFa 
                  ? 'برگزاری چالش‌های فناورانه و هکاتون‌ها، نیازسنجی دقیق بازار و ارتقای ظرفیت فنی تیم‌های مشتری با استانداردهای مدرن روز دنیا.'
                  : 'Fostering tech capacity, organizing targeted corporate hackathons, and empowering in-house teams.'}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Hackathon Engine</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Product Discovery</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-purple-950/60 text-slate-700 dark:text-purple-200 border border-slate-200 dark:border-purple-500/20 font-mono">Mentorship</span>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          PROJECTS HUB: Verified Deployments with Glass Aesthetics
          ======================================================== */}
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel relative overflow-hidden text-start">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-cyan-400 font-body">
                <Layers className="w-4 h-4" />
                <span>{isFa ? 'اکوسیستم راهکارها و پروژه‌ها' : 'Verified Deployments'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-brand">
                {isFa ? 'سامانه‌های عملیاتی و پلتفرم‌های مانا' : 'Operational Platforms & Live Mocks'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl font-body">
                {isFa
                  ? 'سامانه‌ها و بسترهای طراحی‌شده توسط تکاپوگران سپهر مانا با معماری امن، دسترسی اختصاصی و مستندات عملیاتی.'
                  : 'Production platforms, analytical hubs, and interactive demos hosted under NextMinds ecosystem.'}
              </p>
            </div>

            <Link
              to={`/${lang}/projects`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-[rgba(26,17,55,0.8)] hover:bg-slate-200 dark:hover:bg-purple-900/60 text-slate-800 dark:text-white text-xs font-semibold border border-slate-200 dark:border-purple-500/30 shrink-0 font-brand transition-all shadow-sm"
            >
              <span>{isFa ? 'کاتالوگ جامع پروژه‌ها' : 'View Full Catalog'}</span>
              <ArrowUpRight className="w-4 h-4 rtl:rotate-270" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectsList.slice(0, 3).map((proj) => (
              <div
                key={proj.slug}
                className="flex flex-col justify-between rounded-2xl bg-slate-50/90 dark:bg-[rgba(15,10,35,0.7)] border border-slate-200 dark:border-purple-500/25 overflow-hidden shadow-sm hover:border-sky-400 dark:hover:border-cyan-400/50 transition-all duration-200 group"
              >
                {/* Real Image Preview */}
                <div className="relative aspect-video w-full bg-slate-100 dark:bg-[#070412] overflow-hidden border-b border-slate-200 dark:border-purple-500/20">
                  {proj.thumbnail ? (
                    <img
                      src={proj.thumbnail}
                      alt={isFa ? proj.title_fa : proj.title_en}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 font-mono text-xs">
                      NextMinds Platform
                    </div>
                  )}
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-md text-[10px] font-bold text-sky-700 dark:text-cyan-300 bg-white/90 dark:bg-[#0B0719]/85 backdrop-blur-md font-mono border border-sky-200 dark:border-cyan-500/30 shadow-sm">
                    {proj.project_type.toUpperCase()}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <Link to={`/${lang}/projects/${proj.slug}`}>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors font-brand">
                        {isFa ? proj.title_fa : proj.title_en}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-body line-clamp-3 mb-4">
                      {isFa ? proj.description_fa : proj.description_en}
                    </p>
                  </div>

                  <Link
                    to={proj.endpoint_url || `/${lang}/dashboards`}
                    className="inline-flex items-center justify-between text-xs font-semibold text-sky-600 dark:text-cyan-400 hover:text-sky-700 dark:hover:text-cyan-300 pt-3 border-t border-slate-200 dark:border-purple-500/20 font-brand"
                  >
                    <span>{isFa ? 'مشاهده جزئیات سامانه' : 'Launch System'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          APPROACH & METHODOLOGY
          ======================================================== */}
      <ApproachSection isFa={isFa} />

      {/* ========================================================
          TEAM SECTION: معرفی تیم با کارت‌های ۳ نفره و لودر هوشمند
          ======================================================== */}
      <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-start">
          <SectionHeading
            badge={isFa ? 'معرفی تیم' : 'Our Team'}
            badgeIcon={<Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
            title={isFa ? 'معرفی تیم راهبری و مهندسی NextMinds' : 'NextMinds Leadership & Engineering Team'}
            description={isFa
              ? 'تیم شرکت تکاپوگران سپهر مانا با ترکیب نگاه مدیریتی و تخصص مهندسی نرم‌افزار و معماری داده.'
              : 'Our leadership bridges executive management with software engineering rigor.'}
          />

          <Link
            to={`/${lang}/team`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-[rgba(26,17,55,0.8)] hover:bg-slate-200 dark:hover:bg-purple-900/60 text-slate-800 dark:text-white text-xs font-semibold border border-slate-200 dark:border-purple-500/30 shrink-0 font-brand transition-all shadow-sm"
          >
            <span>{isFa ? 'مشاهده کامل معرفی تیم' : 'View Full Team'}</span>
            <ArrowUpRight className="w-4 h-4 rtl:rotate-270" />
          </Link>
        </div>

        {/* 3 Leadership & Engineering Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((person) => (
            <div
              key={person.slug}
              className="p-7 rounded-3xl glass-panel glass-panel-hover flex flex-col justify-between group relative overflow-hidden text-start"
            >
              <div>
                {/* Executive Avatar with Logo Orbit Ring & Auto-image Loader */}
                <div className="flex items-center justify-between mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-purple-900/50 dark:to-slate-900 border border-slate-300 dark:border-purple-500/30 flex items-center justify-center text-xl font-bold font-brand text-slate-900 dark:text-white shadow-inner overflow-hidden">
                      <img
                        src={getPhotoSrc(person)}
                        alt={person.name_fa}
                        className="w-full h-full object-cover rounded-2xl"
                        onError={(e) => {
                          (e.currentTarget as HTMLElement).style.display = 'none';
                          const fallback = (e.currentTarget as HTMLElement).nextElementSibling;
                          if (fallback) (fallback as HTMLElement).classList.remove('hidden');
                        }}
                      />
                      <span className="hidden w-full h-full flex items-center justify-center font-brand font-bold text-slate-900 dark:text-white">
                        {person.initials}
                      </span>
                    </div>
                    {/* Orbit Ring Accent in Gold */}
                    <div className="absolute -bottom-1 -end-1 w-5 h-5 rounded-full bg-white dark:bg-[#0B0719] flex items-center justify-center shadow">
                      <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                    </div>
                  </div>

                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-sky-50 dark:bg-purple-950/80 text-sky-700 dark:text-cyan-300 border border-sky-200 dark:border-cyan-500/25">
                    TEAM
                  </span>
                </div>

                {/* Name & Role */}
                <Link to={`/${lang}/team/${person.slug}`}>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-cyan-400 transition-colors font-brand">
                    {isFa ? person.name_fa : person.name_en}
                  </h3>
                </Link>

                <p className="text-xs font-semibold text-sky-600 dark:text-cyan-400 mt-1 mb-3 font-brand">
                  {isFa ? person.role_fa : person.role_en}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-body mb-5">
                  {isFa ? person.bio_fa : person.bio_en}
                </p>

                {/* Academic Credentials Box */}
                {person.education_fa_list && person.education_fa_list.length > 0 && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[rgba(15,10,35,0.7)] border border-slate-200 dark:border-purple-500/20 space-y-1 mb-4 text-slate-700 dark:text-slate-300">
                    {person.education_fa_list.map((edu, eIdx) => (
                      <div key={eIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700 dark:text-slate-300 font-body">
                        <GraduationCap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
                        <span>{edu}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to={`/${lang}/team/${person.slug}`}
                className="inline-flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-400 pt-3 border-t border-slate-200 dark:border-purple-500/20 font-brand"
              >
                <span>{isFa ? 'پروفایل و حوزه‌های مسئولیت' : 'View Full Profile'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:rotate-270" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          ABOUT & LEGAL CORPORATE IDENTITY
          ======================================================== */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="p-8 sm:p-12 rounded-3xl glass-panel">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-start">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-cyan-400 font-body">
                <Building2 className="w-4 h-4" />
                <span>{isFa ? 'هویت حقوقی و ساختار شرکتی' : 'Corporate Governance'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-brand">
                {isFa ? 'شرکت تکاپوگران سپهر مانا (NextMinds)' : 'Takapoo Garan Sepehr Mana Co.'}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
                {isFa
                  ? 'شرکت تکاپوگران سپهر مانا با شماره ثبت رسمی ۶۷۶۱۸۳ در اداره ثبت شرکت‌های تهران، با هدف ارائه راهکارهای نوین مهندسی نرم‌افزار، معماری پایگاه داده، هوش تجاری و بهینه‌سازی فرایندهای سازمانی تأسیس شده است. برند NextMinds بازوی نوآوری و توسعه فناوری این شرکت است.'
                  : 'Takapoo Garan Sepehr Mana Co. (Registration No. 676183) is dedicated to enterprise software engineering, data architecture, and workflow transformation. NextMinds represents our innovation and product engineering front.'}
              </p>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-50 dark:bg-[rgba(15,10,35,0.7)] border border-slate-200 dark:border-purple-500/25 space-y-3 font-body text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-purple-500/20">
                <span className="text-slate-500 dark:text-slate-400">{isFa ? 'شماره ثبت:' : 'Registration No:'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{isFa ? '۶۷۶۱۸۳' : '676183'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-purple-500/20">
                <span className="text-slate-500 dark:text-slate-400">{isFa ? 'دامنه اختصاصی:' : 'Dedicated Domain:'}</span>
                <span className="font-bold text-sky-600 dark:text-cyan-400 font-mono">nextminds.ir</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-purple-500/20">
                <span className="text-slate-500 dark:text-slate-400">{isFa ? 'ارتباط رسمی:' : 'Official Contact:'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">tgsepma@gmail.com</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500 dark:text-slate-400">{isFa ? 'مرکز نوآوری:' : 'Innovation Hub:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{isFa ? 'تهران، ایران' : 'Tehran, Iran'}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          CONTACT SECTION
          ======================================================== */}
      <ContactSection isFa={isFa} />

    </div>
  );
};
