import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsApi } from '../api';
import type { Project } from '../api/types';
import { ArrowRight, ArrowLeft, ExternalLink, Tag, Server } from 'lucide-react';
import { Seo } from '../components/Seo';
import { EndpointLink } from '../components/EndpointLink';

export const ProjectDetailPage: React.FC = () => {
  const { lang = 'fa', slug = '' } = useParams();
  const isFa = lang === 'fa';

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi.get(slug).then((data) => {
      setProject(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-slate-500 text-sm font-body">
        {isFa ? 'در حال بارگذاری جزئیات پروژه...' : 'Loading project details...'}
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 font-body">
        <p className="text-slate-900 dark:text-white text-lg font-bold">{isFa ? 'پروژه یافت نشد.' : 'Project not found.'}</p>
        <Link to={`/${lang}/projects`} className="text-sky-600 dark:text-sky-400 text-xs hover:underline">
          {isFa ? 'بازگشت به پروژه‌ها' : 'Back to projects'}
        </Link>
      </div>
    );
  }

  const destination = project.endpoint_url || `/${lang}/dashboards`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 text-start">
      <Seo
        title={`${isFa ? project.title_fa : project.title_en} | NextMinds`}
        description={(isFa ? project.description_fa : project.description_en).slice(0, 300)}
        path={`/projects/${project.slug}`}
        type="article"
      />
      <Link
        to={`/${lang}/projects`}
        className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
      >
        {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
        <span>{isFa ? 'بازگشت به همه پروژه‌ها' : 'Back to Projects'}</span>
      </Link>

      <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-sm space-y-8">
        
        {/* Project Thumbnail if available */}
        {project.thumbnail && (
          <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-100 dark:border-white/5 shadow-inner">
            <img 
              src={project.thumbnail} 
              alt={isFa ? project.title_fa : project.title_en}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-500/20 font-mono">
              {project.project_type.toUpperCase()}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-brand">
            {isFa ? project.title_fa : project.title_en}
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed font-body">
            {isFa ? project.description_fa : project.description_en}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/5">
          <Tag className="w-4 h-4 text-slate-400 me-1" />
          {project.tags_list.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Link to Subdomain or Endpoint */}
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white font-brand">
                {isFa ? 'دسترسی عملیاتی به سامانه' : 'Operational Endpoint'}
              </div>
              <div className="text-xs text-slate-500 font-mono" dir="ltr">
                {destination}
              </div>
            </div>
          </div>

          <EndpointLink
            to={destination}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 shadow-md shadow-sky-600/20 font-brand transition-all shrink-0"
          >
            <span>{isFa ? 'ورود به محیط سامانه' : 'Launch Endpoint'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </EndpointLink>
        </div>
      </div>
    </div>
  );
};
