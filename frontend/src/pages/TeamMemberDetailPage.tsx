import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { teamApi } from '../api';
import type { TeamMember } from '../api/types';
import { ArrowRight, ArrowLeft, GraduationCap, Award, ShieldCheck } from 'lucide-react';

export const TeamMemberDetailPage: React.FC = () => {
  const { lang = 'fa', slug = '' } = useParams();
  const isFa = lang === 'fa';

  const [member, setMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    teamApi.get(slug).then((data) => {
      setMember(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-slate-500 text-sm font-body">
        {isFa ? 'در حال بارگذاری پروفایل...' : 'Loading profile...'}
      </div>
    );
  }

  if (!member) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4 font-body">
        <p className="text-slate-900 dark:text-white text-lg font-bold">{isFa ? 'عضو تیم یافت نشد.' : 'Team member not found.'}</p>
        <Link to={`/${lang}/team`} className="text-sky-600 dark:text-sky-400 text-xs hover:underline">
          {isFa ? 'بازگشت به تیم' : 'Back to team'}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 text-start">
      <Link
        to={`/${lang}/team`}
        className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
      >
        {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
        <span>{isFa ? 'بازگشت به لیست مدیران و تیم' : 'Back to Team'}</span>
      </Link>

      <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-sm space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-950 border border-slate-200 dark:border-white/10 flex items-center justify-center text-3xl font-bold text-slate-900 dark:text-white font-brand shadow-inner">
            {member.photo ? (
              <img src={member.photo} alt={member.name_fa} className="w-full h-full object-cover rounded-3xl" />
            ) : (
              <span>{member.initials}</span>
            )}
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white font-brand">
              {isFa ? member.name_fa : member.name_en}
            </h1>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 text-xs font-semibold font-brand">
              <Award className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>{isFa ? member.role_fa : member.role_en}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-white/5 font-body">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-brand">
            {isFa ? 'درباره و پیشینه تخصصی' : 'Professional Summary'}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {isFa ? member.bio_fa : member.bio_en}
          </p>
        </div>

        {/* Education */}
        {((isFa ? member.education_fa_list : member.education_en_list).length > 0) && (
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-white/5 font-body">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 font-brand">
              <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>{isFa ? 'مدارک و سوابق تحصیلی' : 'Education & Credentials'}</span>
            </h3>
            <ul className="space-y-2">
              {(isFa ? member.education_fa_list : member.education_en_list).map((edu, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Corporate Trust Box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/10 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-body">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{lang === 'fa' ? 'شرکت تکاپوگران سپهر مانا — شماره ثبت رسمی ۶۷۶۱۸۳' : 'Takapoo Garan Sepehr Mana Co. — Reg. 676183'}</span>
        </div>
      </div>
    </div>
  );
};
