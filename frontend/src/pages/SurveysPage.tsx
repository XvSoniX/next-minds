import { Seo } from '../components/Seo';
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { surveysApi } from '../api';
import type { Survey } from '../api/types';
import { ClipboardList, ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';

export const SurveysPage: React.FC = () => {
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    surveysApi.list().then((data) => {
      setSurveys(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 text-start">
      <Seo title={isFa ? 'پرسشنامه‌ها و نظرسنجی سازمانی | NextMinds' : 'Surveys & Organizational Research | NextMinds'} description={isFa ? 'پرسشنامه‌ها و ابزارهای نظرسنجی NextMinds برای سنجش تجربه کارکنان، رضایت مشتری و پژوهش سازمانی.' : 'NextMinds survey tools for employee experience, customer satisfaction and organizational research.'} path="/surveys" />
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
            <ClipboardList className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight font-brand">
            {isFa ? 'پرسشنامه‌ها و مشارکت در تحقیقات مانا' : 'Research Surveys & Studies'}
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed font-body">
          {isFa
            ? 'با مشارکت در پرسشنامه‌های تحقیقات محصول تکاپوگران سپهر مانا، به طراحی محصولات و پلتفرم‌های داده‌محور بهتر کمک کنید. تمامی پاسخ‌ها به صورت امن ذخیره و تحلیل می‌شوند.'
            : 'Contribute to our product discovery and data research surveys. Responses are analyzed securely to shape human-centric software solutions.'}
        </p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500 text-sm font-body">
          {isFa ? 'در حال بارگذاری پرسشنامه‌ها...' : 'Loading surveys...'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {surveys.map((survey) => (
            <div
              key={survey.slug}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 font-mono">
                    {isFa ? 'پژوهش فعال' : 'Active Study'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    ID #{survey.id}
                  </span>
                </div>

                <Link to={`/${lang}/surveys/${survey.slug}`}>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors font-brand">
                    {isFa ? survey.title_fa : survey.title_en}
                  </h3>
                </Link>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-body">
                  {isFa ? survey.description_fa : survey.description_en}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-body">
                  {isFa ? 'زمان تخمینی: ۲ دقیقه' : 'Est. time: 2 mins'}
                </span>
                <Link
                  to={`/${lang}/surveys/${survey.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 transition-all font-brand"
                >
                  <span>{isFa ? 'شروع پرسشنامه' : 'Start Survey'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:rotate-270" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
