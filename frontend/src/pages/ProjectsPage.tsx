import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsApi } from '../api';
import type { Project } from '../api/types';
import {
  FolderKanban,
  ExternalLink,
  Search,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { Seo } from '../components/Seo';
import { EndpointLink } from '../components/EndpointLink';

export const ProjectsPage: React.FC = () => {
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    projectsApi.list().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  const filterTabs = [
    { key: 'all', label: isFa ? 'همه پروژه‌ها' : 'All Projects' },
    { key: 'webapp', label: isFa ? 'سامانه‌ها و وب' : 'Web & Apps' },
    { key: 'dashboard', label: isFa ? 'داشبوردهای BI' : 'Dashboards & BI' },
    { key: 'event', label: isFa ? 'رویداد و هکاتون' : 'Events & Hackathons' },
  ];

  const filteredProjects = projects.filter((item) => {
    const matchesFilter = activeFilter === 'all' || item.project_type === activeFilter;
    const title = isFa ? item.title_fa : item.title_en;
    const desc = isFa ? item.description_fa : item.description_en;
    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <Seo
        title={isFa ? 'پروژه‌ها و نمونه‌کارها | NextMinds' : 'Projects & Case Studies | NextMinds'}
        description={
          isFa
            ? 'نمونه پروژه‌های NextMinds در توسعه سامانه‌های سازمانی، داشبوردهای هوش تجاری، یکپارچه‌سازی داده و رویدادهای فناورانه.'
            : 'Selected NextMinds projects in enterprise systems, BI dashboards, data integration and technology events.'
        }
        path="/projects"
      />
      {/* Top Header */}
      <div className="space-y-4 text-start">
        <Link
          to={`/${lang}`}
          className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
        >
          {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
          <span>{isFa ? 'بازگشت به صفحه اصلی' : 'Back to Home'}</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <FolderKanban className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight font-brand">
            {isFa ? 'اکوسیستم راهکارها و پروژه‌های NextMinds' : 'Projects & Solutions Ecosystem'}
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed font-body">
          {isFa
            ? 'مجموعه پلتفرم‌های عملیاتی، سوپراپلیکیشن‌ها، داشبوردهای مدیریتی و زیرساخت‌های طراحی‌شده توسط شرکت تکاپوگران سپهر مانا.'
            : 'Explore operational platforms, mobile super-apps, management dashboards, and tools built by Takapoo Garan Sepehr Mana.'}
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-2 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 font-body">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === tab.key
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm ring-1 ring-slate-900/10 dark:ring-white/10'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isFa ? 'جستجو در پروژه‌ها و تگ‌ها...' : 'Search projects or tags...'}
            className="w-full ps-9 pe-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
          />
        </div>
      </div>

      {/* Projects Grid with Real Images */}
      {loading ? (
        <div className="text-center py-24 text-slate-500 text-sm font-body">
          {isFa ? 'در حال دریافت اطلاعات پروژه‌ها...' : 'Loading projects catalog...'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.slug}
              className="flex flex-col justify-between rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden group text-start"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="relative aspect-video w-full bg-slate-100 dark:bg-slate-950 overflow-hidden border-b border-slate-100 dark:border-white/5">
                  {proj.thumbnail ? (
                    <img
                      src={proj.thumbnail}
                      alt={isFa ? proj.title_fa : proj.title_en}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 font-mono text-xs">
                      NextMinds Platform
                    </div>
                  )}
                  <span className="absolute top-3 start-3 px-2.5 py-1 rounded-md text-[10px] font-bold text-white bg-slate-950/80 backdrop-blur-md font-mono">
                    {proj.project_type.toUpperCase()}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    {proj.tags_list.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link to={`/${lang}/projects/${proj.slug}`}>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2 hover:text-sky-600 dark:hover:text-sky-400 transition-colors font-brand">
                      {isFa ? proj.title_fa : proj.title_en}
                    </h3>
                  </Link>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-body">
                    {isFa ? proj.description_fa : proj.description_en}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <EndpointLink
                  to={proj.endpoint_url || `/${lang}/projects/${proj.slug}`}
                  className="inline-flex items-center justify-between w-full text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-500 pt-3 border-t border-slate-100 dark:border-white/10 font-brand"
                >
                  <span>{isFa ? 'ورود به صفحه سامانه' : 'Launch System Endpoint'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </EndpointLink>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
