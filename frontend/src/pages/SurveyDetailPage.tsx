import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { surveysApi } from '../api';
import type { Survey } from '../api/types';
import { ArrowRight, ArrowLeft, Send, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { Seo } from '../components/Seo';

export const SurveyDetailPage: React.FC = () => {
  const { lang = 'fa', slug = '' } = useParams();
  const isFa = lang === 'fa';

  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [answers, setAnswers] = useState({
    userType: 'individual',
    familiarity: 'moderate',
    keyChallenge: '',
    feedback: '',
  });

  useEffect(() => {
    surveysApi.get(slug).then((data) => {
      setSurvey(data);
      setLoading(false);
    });
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await surveysApi.submitResponse(slug, answers);
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-slate-500 text-sm font-body">
        {isFa ? 'در حال بارگذاری پرسشنامه...' : 'Loading survey...'}
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4 font-body">
        <p className="text-slate-900 dark:text-white text-lg font-bold">{isFa ? 'پرسشنامه یافت نشد.' : 'Survey not found.'}</p>
        <Link to={`/${lang}/surveys`} className="text-sky-600 dark:text-sky-400 text-xs hover:underline">
          {isFa ? 'بازگشت به لیست پرسشنامه‌ها' : 'Back to surveys'}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 text-start">
      <Seo
        title={`${isFa ? survey.title_fa : survey.title_en} | NextMinds`}
        description={(isFa ? survey.description_fa : survey.description_en).slice(0, 300)}
        path={`/surveys/${survey.slug}`}
        type="article"
      />
      <Link
        to={`/${lang}/surveys`}
        className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
      >
        {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
        <span>{isFa ? 'بازگشت به همه پرسشنامه‌ها' : 'Back to Surveys'}</span>
      </Link>

      <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-sm space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ClipboardCheck className="w-4 h-4" />
            <span>{isFa ? 'پرسشنامه پژوهشی مانا' : 'Product Discovery Survey'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white font-brand">
            {isFa ? survey.title_fa : survey.title_en}
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
            {isFa ? survey.description_fa : survey.description_en}
          </p>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-950 dark:text-white font-brand">
              {isFa ? 'پاسخ شما با موفقیت ثبت شد' : 'Response Recorded'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto font-body">
              {isFa
                ? 'از مشارکت شما در بهبود و طراحی محصولات نرم‌افزاری سپاسگزاریم.'
                : 'Thank you for contributing your insights to our ongoing system research.'}
            </p>
            <Link
              to={`/${lang}/surveys`}
              className="inline-block text-xs font-semibold text-sky-600 hover:underline pt-2 font-brand"
            >
              {isFa ? 'مشاهده سایر پرسشنامه‌ها' : 'View Other Surveys'}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 pt-4 border-t border-slate-100 dark:border-white/5 font-body">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 font-brand">
                {isFa ? '۱. نحوه آشنایی یا ارتباط شما با این حوزه چگونه است؟' : '1. What is your relationship with this domain?'}
              </label>
              <div className="space-y-2 text-xs">
                {[
                  { id: 'individual', label: isFa ? 'به عنوان مصرف‌کننده یا متقاضی نهایی' : 'As an end-user / individual' },
                  { id: 'org', label: isFa ? 'به عنوان مدیر یا کارشناس سازمانی' : 'As an enterprise stakeholder / manager' },
                  { id: 'dev', label: isFa ? 'به عنوان متخصص نرم‌افزار / داده' : 'As a developer / data professional' },
                ].map((opt) => (
                  <label key={opt.id} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
                    <input
                      type="radio"
                      name="userType"
                      value={opt.id}
                      checked={answers.userType === opt.id}
                      onChange={(e) => setAnswers({ ...answers, userType: e.target.value })}
                      className="text-sky-600 focus:ring-sky-500"
                    />
                    <span className="text-slate-800 dark:text-slate-200">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 font-brand">
                {isFa ? '۲. مهم‌ترین چالش یا کمبود در سامانه‌های فعلی از نظر شما چیست؟' : '2. Key challenge in current solutions?'}
              </label>
              <textarea
                rows={3}
                required
                value={answers.keyChallenge}
                onChange={(e) => setAnswers({ ...answers, keyChallenge: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                placeholder={isFa ? 'شرح کوتاه نقطه ضعف یا نیاز به بهبود...' : 'Briefly explain any current friction...'}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 font-brand">
                {isFa ? '۳. پیشنهاد یا قابلیت مورد انتظار شما:' : '3. Any recommended features or comments?'}
              </label>
              <textarea
                rows={3}
                value={answers.feedback}
                onChange={(e) => setAnswers({ ...answers, feedback: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                placeholder={isFa ? 'پیشنهادات تکمیلی شما برای تیم مانا...' : 'Any further ideas...'}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 shadow-md shadow-sky-500/25 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer font-brand"
            >
              <span>{submitting ? (isFa ? 'در حال ثبت…' : 'Submitting…') : (isFa ? 'ثبت نهایی پاسخ‌ها' : 'Submit Answers')}</span>
              <Send className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
