import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Send, ArrowLeft, ArrowRight, CheckCircle2, MessageSquare, ShieldCheck } from 'lucide-react';
import { contactApi } from '../api';
import { MindCompassMark } from '../components/MindCompassMark';
import { Seo } from '../components/Seo';

export const CollaborationPage: React.FC = () => {
  const { lang = 'fa' } = useParams();
  const isFa = lang === 'fa';

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await contactApi.submitCollaboration(formData);
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 text-start">
      <Seo
        title={isFa ? 'شروع همکاری و درخواست مشاوره | NextMinds' : 'Start a Project & Request Consultation | NextMinds'}
        description={
          isFa
            ? 'برای پروژه نرم‌افزاری، یکپارچه‌سازی سامانه‌ها، داشبورد Power BI یا اتوماسیون فرایند، درخواست مشاوره خود را ثبت کنید.'
            : 'Request a consultation for enterprise software, system integration, Power BI dashboards or process automation.'
        }
        path="/collaboration"
      />
      <div className="space-y-4">
        <Link
          to={`/${lang}`}
          className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 hover:underline font-body transition-colors"
        >
          {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
          <span>{isFa ? 'بازگشت به صفحه اصلی' : 'Back to Home'}</span>
        </Link>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight font-brand">
            {isFa ? 'شروع گفتگو و همکاری سازمانی' : 'Start Enterprise Collaboration'}
          </h1>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-body">
          {isFa
            ? 'اگر برای پروژه نرم‌افزاری، یکپارچه‌سازی فرآیند یا داشبوردهای هوش تجاری سازمان خود نیازمند همراهی تخصصی هستید، فرم زیر را تکمیل نمایید.'
            : 'If you are planning an enterprise software initiative, data engineering project, or BI dashboard, connect with us below.'}
        </p>
      </div>

      <Link
        to={`/${lang}/join`}
        className="flex flex-col gap-4 rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50 via-white to-sky-50 p-6 text-start shadow-sm transition hover:border-purple-400 dark:border-purple-500/30 dark:from-purple-950/40 dark:via-slate-900 dark:to-slate-900 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          <MindCompassMark size={52} />
          <div>
            <p className="text-base font-bold text-slate-950 dark:text-white font-brand">
              {isFa ? 'MindCompass — ارزیابی استعداد و علاقه‌مندی' : 'MindCompass — Talent & interest assessment'}
            </p>
            <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-300 font-body">
              {isFa
                ? 'اگر می‌خواهید به‌عنوان عضو تیم با ما همکاری کنید، ابتدا ارزیابی MindCompass را تکمیل کنید.'
                : 'If you would like to join our team, start by completing the MindCompass assessment.'}
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white font-brand">
          {isFa ? 'شروع ارزیابی' : 'Start assessment'}
          {isFa ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
        </span>
      </Link>

      <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-8 sm:p-12 shadow-sm">
        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white font-brand">
              {isFa ? 'درخواست شما با موفقیت ثبت شد' : 'Collaboration Request Received'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto font-body">
              {isFa
                ? 'تیم راهبری تکاپوگران سپهر مانا با شما تماس خواهند گرفت تا جلسه اولیه بررسی نیازمندی‌ها تنظیم شود.'
                : 'Our leadership team will reach out to organize an initial architectural discovery session.'}
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs font-semibold text-sky-600 hover:underline pt-2 font-brand cursor-pointer"
            >
              {isFa ? 'ارسال درخواست دیگر' : 'Submit Another Request'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                  {isFa ? 'نام و نام خانوادگی *' : 'Your Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                  placeholder={isFa ? 'نام شما' : 'Full Name'}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                  {isFa ? 'نام شرکت یا سازمان *' : 'Organization Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                  placeholder={isFa ? 'سازمان متبوع' : 'Organization'}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                  {isFa ? 'پست الکترونیکی کاری *' : 'Work Email *'}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                  placeholder="name@organization.ir"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                  {isFa ? 'شماره تماس مستقیم *' : 'Direct Phone Number *'}
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                  placeholder="0912..."
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                {isFa ? 'شرح مختصر پروژه، دامنه نیازمندی و اهداف مدنظر *' : 'Project Scope & Objectives *'}
              </label>
              <textarea
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-body"
                placeholder={isFa ? 'توضیحات تکمیلی پیرامون نوع سیستم، کاربران هدف، دیتابیس‌ها یا ضرب‌الاجل زمانی پروژه...' : 'Provide background regarding current systems and delivery goals...'}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-body">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{isFa ? 'اطلاعات شما نزد شرکت تکاپوگران سپهر مانا محرمانه است.' : 'Your data is strictly confidential with Takapoo Garan Sepehr Mana Co.'}</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-600 via-blue-600 to-purple-600 hover:from-sky-500 hover:to-purple-500 shadow-md shadow-sky-500/25 active:scale-98 transition-all flex items-center gap-2 cursor-pointer font-brand"
              >
                <span>{submitting ? (isFa ? 'در حال ثبت…' : 'Submitting…') : (isFa ? 'ثبت و هماهنگی جلسه' : 'Submit & Schedule')}</span>
                <Send className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
