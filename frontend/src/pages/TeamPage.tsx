import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { teamApi } from '../api';
import type { TeamMember } from '../api/types';
import { Users, ArrowRight, ArrowLeft, GraduationCap, Award, ArrowUpRight } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    teamApi.list().then((data) => {
      setTeam(data);
      setLoading(false);
    });
  }, []);

  const getPhotoSrc = (person: TeamMember) => {
    if (person.photo) {
      if (person.photo.startsWith('http')) return person.photo;
      const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9000';
      return `${base}${person.photo.startsWith('/') ? '' : '/'}${person.photo}`;
    }
    return `/team/${person.slug}.jpg`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 text-start">
      <div className="space-y-4">
        <Link
          to={`/${lang}`}
          className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
        >
          {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
          <span>{isFa ? 'بازگشت به صفحه اصلی' : 'Back to Home'}</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-purple-50 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <Users className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight font-brand">
            {isFa ? 'معرفی تیم NextMinds' : 'NextMinds Team'}
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed font-body">
          {isFa
            ? 'شرکت تکاپوگران سپهر مانا با تلفیق تخصص مدیریت سازمان و مهندسی نرم‌افزار، راهبری پروژه‌های کلان داده و سیستم‌های نرم‌افزاری را به ثمر می‌رساند.'
            : 'NextMinds brings together enterprise strategic leadership and software architecture to engineer robust digital systems.'}
        </p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500 text-sm font-body">
          {isFa ? 'در حال بارگذاری اطلاعات تیم...' : 'Loading team profiles...'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((person) => (
            <div
              key={person.slug}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-6 group text-start relative overflow-hidden"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-center text-2xl font-bold font-brand text-slate-900 dark:text-white shadow-inner overflow-hidden">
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
                    <div className="absolute -bottom-1 -end-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center shadow">
                      <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    TEAM
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white group-hover:text-sky-600 dark:hover:text-sky-400 transition-colors font-brand">
                    {isFa ? person.name_fa : person.name_en}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 mt-1.5 px-3 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 text-xs font-semibold font-brand">
                    <Award className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>{isFa ? person.role_fa : person.role_en}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-body">
                  {isFa ? person.bio_fa : person.bio_en}
                </p>
              </div>

              {((isFa ? person.education_fa_list : person.education_en_list).length > 0) && (
                <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-mono">
                    <GraduationCap className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    <span>{isFa ? 'سوابق و مدارک تحصیلی' : 'Academic Credentials'}</span>
                  </span>
                  <div className="space-y-1.5">
                    {(isFa ? person.education_fa_list : person.education_en_list).map((edu, idx) => (
                      <div key={idx} className="text-xs text-slate-700 dark:text-slate-300 font-body flex items-start gap-1.5">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>{edu}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Link
                to={`/${lang}/team/${person.slug}`}
                className="inline-flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 pt-3 border-t border-slate-100 dark:border-white/10 font-brand"
              >
                <span>{isFa ? 'مشاهده سوابق و مسئولیت‌ها' : 'View Full Details'}</span>
                <ArrowUpRight className="w-4 h-4 rtl:rotate-270" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
