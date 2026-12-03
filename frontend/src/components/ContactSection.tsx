import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send, Phone, Mail, CheckCircle2, MapPin } from 'lucide-react';
import { contactApi, siteConfigApi } from '../api';
import type { SiteConfig } from '../api/types';
import { SectionHeading } from './SectionHeading';

export const ContactSection: React.FC<{ isFa?: boolean }> = ({ isFa: propIsFa }) => {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const isFa = propIsFa !== undefined
    ? propIsFa
    : (lang ? lang === 'fa' : !i18n.language.startsWith('en'));

  const [siteConfig, setSiteConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    siteConfigApi.get().then(setSiteConfig);
  }, []);

  const phoneHref = siteConfig?.phone || '+989912772691';
  const phoneDisplay = siteConfig
    ? (isFa ? siteConfig.phone_display_fa : siteConfig.phone_display_en)
    : (isFa ? '۰۹۹۱ ۲۷۷ ۲۶۹۱' : '0991 277 2691');
  const contactEmail = siteConfig?.contact_email || 'Info@nextMinds.ir';

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await contactApi.submitContact(formData);
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start p-8 sm:p-12 rounded-3xl bg-white/90 dark:bg-[#140E2B]/65 backdrop-blur-md border border-slate-200/90 dark:border-purple-500/25 shadow-xl shadow-slate-200/50 dark:shadow-xl relative overflow-hidden transition-colors duration-300">
        {/* Subtle ambient light */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Left Side: Contact Info & Channels */}
        <div className="lg:col-span-5 space-y-6 text-start relative z-10">
          <SectionHeading
            badge={isFa ? 'ارتباط مستقیم' : 'Direct Inquiries'}
            title={isFa ? 'آماده آغاز همکاری در چالش بعدی سازمان شما هستیم' : 'Ready for Your Next Enterprise Challenge'}
            description={isFa
              ? 'اگر در حال برنامه‌ریزی برای توسعه یک پلتفرم جدید، بازمهندسی سیستم‌های داده، یا داشبوردهای مدیریتی هستید، یک گفتگوی کوتاه می‌تواند اولین گام باشد.'
              : 'Whether exploring new system architectures, data pipelines, or executive dashboards, connect with our leadership.'}
          />

          <div className="space-y-3.5 pt-2">
            <a
              href={`tel:${phoneHref}`}
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B0719]/80 border border-slate-200 dark:border-purple-500/20 hover:border-sky-400 dark:hover:border-cyan-400/50 hover:bg-white dark:hover:bg-[#1A1235] transition-all text-slate-800 dark:text-slate-200 shadow-sm group"
            >
              <div className="p-2.5 rounded-xl bg-sky-100 dark:bg-cyan-500/10 text-sky-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-purple-300/70 font-body">{isFa ? 'تماس مستقیم تلفنی' : 'Direct Phone'}</div>
                <div className="text-sm font-bold font-mono text-slate-900 dark:text-white" dir="ltr">{phoneDisplay}</div>
              </div>
            </a>

            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B0719]/80 border border-slate-200 dark:border-purple-500/20 hover:border-sky-400 dark:hover:border-cyan-400/50 hover:bg-white dark:hover:bg-[#1A1235] transition-all text-slate-800 dark:text-slate-200 shadow-sm group"
            >
              <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-purple-300/70 font-body">{isFa ? 'مکاتبه رسمی سازمانی' : 'Corporate Email'}</div>
                <div className="text-sm font-bold font-mono text-slate-900 dark:text-white" dir="ltr">{contactEmail}</div>
              </div>
            </a>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B0719]/80 border border-slate-200 dark:border-purple-500/20 text-slate-800 dark:text-slate-200 shadow-sm">
              <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-purple-300/70 font-body">{isFa ? 'مرکز عملیات' : 'Location'}</div>
                <div className="text-xs font-semibold font-body text-slate-800 dark:text-slate-200">
                  {isFa ? 'تهران، شرکت تکاپوگران سپهر مانا' : 'Tehran, Takapoo Garan Sepehr Mana Co.'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Clean Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-slate-50/80 dark:bg-[#0B0719]/90 border border-slate-200 dark:border-purple-500/20 shadow-sm dark:shadow-lg relative z-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-300 dark:border-emerald-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-brand">
                {isFa ? 'پیام شما با موفقیت ثبت شد' : 'Message Sent Successfully'}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto font-body">
                {isFa
                  ? 'کارشناسان ما به زودی درخواست شما را بررسی کرده و جهت هماهنگی جلسه با شما تماس خواهند گرفت.'
                  : 'Our team will review your requirements and reach out to schedule an introductory discovery session.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-sky-600 dark:text-cyan-400 hover:underline pt-2 font-brand cursor-pointer"
              >
                {isFa ? 'ارسال یک پیام دیگر' : 'Send Another Message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-start">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                    {isFa ? 'نام و نام خانوادگی *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#140E2B]/80 border border-slate-300 dark:border-purple-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400 font-body transition-colors shadow-sm"
                    placeholder={isFa ? 'مثال: امیر رضایی' : 'e.g. John Doe'}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                    {isFa ? 'نام سازمان یا شرکت' : 'Organization'}
                  </label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#140E2B]/80 border border-slate-300 dark:border-purple-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400 font-body transition-colors shadow-sm"
                    placeholder={isFa ? 'سازمان متبوع' : 'Company Name'}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                    {isFa ? 'پست الکترونیکی *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#140E2B]/80 border border-slate-300 dark:border-purple-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400 font-body transition-colors shadow-sm"
                    placeholder="name@company.com"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                    {isFa ? 'شماره تماس' : 'Phone Number'}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#140E2B]/80 border border-slate-300 dark:border-purple-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400 font-body transition-colors shadow-sm"
                    placeholder="0912..."
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 font-body">
                  {isFa ? 'شرح کوتاه نیازمندی یا صورت مسئله *' : 'Project Brief *'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#140E2B]/80 border border-slate-300 dark:border-purple-500/25 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-cyan-400 font-body transition-colors resize-none shadow-sm"
                  placeholder={isFa ? 'حوزه مورد نیاز (معماری، داشبورد BI، توسعه نرم‌افزار، یکپارچه‌سازی...)' : 'Describe your project requirements...'}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-600 via-blue-600 to-purple-600 hover:from-sky-500 hover:to-purple-500 shadow-md shadow-sky-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer font-brand"
              >
                <span>{submitting ? (isFa ? 'در حال ثبت…' : 'Submitting…') : (isFa ? 'ارسال درخواست همکاری' : 'Send Inquiry')}</span>
                <Send className="w-4 h-4 rtl:rotate-180" />
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
