import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FileText, Trash2 } from "lucide-react";
import { talentApi, type CandidateApplication, type TalentConfig } from "../api/talent";
import { MindCompassMark } from "../components/MindCompassMark";
import { Seo } from "../components/Seo";

const blank: CandidateApplication = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  info_notice_accepted: false,
  website: "",
};

const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export function JoinPage() {
  const { lang = "fa" } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const en = lang === "en";
  const [config, setConfig] = useState<TalentConfig | null>(null);
  const [form, setForm] = useState<CandidateApplication>(() => {
    try {
      const saved = localStorage.getItem("mindcompass_profile");
      return saved ? { ...blank, ...JSON.parse(saved), info_notice_accepted: false } : blank;
    } catch {
      return blank;
    }
  });
  const [resume, setResume] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const formStartedAt = useRef(Date.now());

  useEffect(() => {
    const notice = localStorage.getItem("mindcompass_notice");
    if (notice) {
      setError(notice);
      localStorage.removeItem("mindcompass_notice");
    }
    void talentApi
      .config(lang)
      .then(setConfig)
      .catch(() =>
        setError(
          en
            ? "The application service is unavailable. Please try again later."
            : "سرویس ثبت‌نام در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.",
        ),
      );
  }, [en]);

  const update = (key: keyof CandidateApplication, value: string | boolean) => {
    setFieldErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setForm((current) => ({ ...current, [key]: value }));
  };

  function pickResume(file: File | null) {
    setError("");
    if (!file) {
      setResume(null);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!RESUME_EXTENSIONS.some((extension) => lower.endsWith(extension))) {
      setError(en ? "The resume must be a PDF, DOC or DOCX file." : "فایل رزومه باید PDF، DOC یا DOCX باشد.");
      return;
    }
    if (file.size > RESUME_MAX_BYTES) {
      setError(en ? "The resume must be smaller than 5 MB." : "حجم فایل رزومه نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }
    setResume(file);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    setLoading(true);
    try {
      let token = localStorage.getItem("mindcompass_pending_token") || "";
      let storedProfile = "";
      try {
        storedProfile = localStorage.getItem("mindcompass_profile") || "";
      } catch {
        storedProfile = "";
      }
      const currentProfile = JSON.stringify(form);
      if (token) {
        // A stale token from an earlier attempt is the most common cause of a
        // confusing "could not save" error. Verify it before reusing it, and
        // start a fresh application when the details have changed.
        try {
          const state = await talentApi.status(token);
          if (state.status !== "draft" || storedProfile !== currentProfile) token = "";
        } catch (cause) {
          // Older deployments do not expose /status/. Fall back to /resume/
          // so a resumed application is not discarded because of a missing route.
          const code = (cause as { response?: { status?: number } })?.response?.status;
          let reusable = false;
          if (code === 404) {
            try {
              const state = await talentApi.resume(token);
              reusable = !state.status || state.status === "draft";
            } catch {
              reusable = false;
            }
          }
          if (!reusable || storedProfile !== currentProfile) token = "";
        }
      }
      if (!token) {
        const { resume_token } = await talentApi.apply({
          ...form,
          form_duration_s: Math.max(0, Math.round((Date.now() - formStartedAt.current) / 1000)),
        });
        token = resume_token;
        localStorage.setItem("mindcompass_pending_token", token);
        localStorage.setItem("mindcompass_profile", JSON.stringify(form));
        localStorage.removeItem("mindcompass_answers");
        localStorage.removeItem("mindcompass_roles");
        localStorage.removeItem("mindcompass_feedback");
      }
      if (resume) {
        try {
          await talentApi.uploadResume(token, resume);
        } catch {
          setError(
            en
              ? "Your details were saved, but the resume upload failed. Please pick the file again and retry."
              : "مشخصات شما ثبت شد اما بارگذاری رزومه انجام نشد. لطفاً فایل را دوباره انتخاب کنید و مجدداً تلاش کنید.",
          );
          return;
        }
      }
      localStorage.setItem("mindcompass_token", token);
      localStorage.removeItem("mindcompass_pending_token");
      navigate(`/${lang}/join/assessment`);
    } catch (cause) {
      const data = (cause as { response?: { data?: unknown } })?.response?.data;
      const labels: Record<string, string> = {
        first_name: en ? "First name" : "نام",
        last_name: en ? "Last name" : "نام خانوادگی",
        phone: en ? "Phone number" : "شماره تماس",
        email: en ? "Email" : "ایمیل",
        info_notice_accepted: en ? "Information notice" : "متن اطلاع‌رسانی",
        non_field_errors: en ? "Form" : "فرم",
        detail: en ? "Form" : "فرم",
      };
      const nextFieldErrors: Record<string, string> = {};
      const general: string[] = [];
      if (data && typeof data === "object") {
        for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
          const text = Array.isArray(value) ? value.join(" ") : String(value);
          if (labels[key]) nextFieldErrors[key] = text;
          else general.push(text);
        }
      }
      setFieldErrors(nextFieldErrors);
      setError(
        general.join(" ") ||
          (en
            ? "We could not save your details. Please check the highlighted fields and try again."
            : "ثبت اطلاعات انجام نشد. لطفاً فیلدهای مشخص‌شده را بررسی و دوباره تلاش کنید."),
      );
    } finally {
      setLoading(false);
    }
  }

  const field = (key: keyof CandidateApplication, title: string, type = "text", required = false) => (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{title}</span>
      <input
        required={required}
        type={type}
        value={String(form[key] ?? "")}
        onChange={(event) => update(key, event.target.value)}
        aria-invalid={fieldErrors[key] ? true : undefined}
        className={`w-full rounded-xl border bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:ring-2 dark:bg-slate-900 dark:text-white ${
          fieldErrors[key]
            ? "border-red-400 focus:border-red-500 focus:ring-red-200 dark:border-red-500"
            : "border-slate-300 focus:border-sky-500 focus:ring-sky-200 dark:border-slate-600 dark:focus:border-cyan-400 dark:focus:ring-cyan-900/40"
        }`}
      />
      {fieldErrors[key] && (
        <span className="block text-xs text-red-700 dark:text-red-300">{fieldErrors[key]}</span>
      )}
    </label>
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 text-slate-900 dark:text-white">
      <Seo
        title={en ? "Join NextMinds | MindCompass Assessment" : "همکاری با NextMinds | ارزیابی MindCompass"}
        description={
          en
            ? "Apply to join NextMinds and complete the MindCompass talent and interest assessment."
            : "برای همکاری با NextMinds، مشخصات خود را ثبت کنید و ارزیابی استعداد و علاقه‌مندی MindCompass را تکمیل کنید."
        }
        path="/join"
      />
      <section className="glass-panel rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <MindCompassMark size={56} withText subtitle={en ? "Mind compass" : "قطب‌نمای ذهن"} />
          <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-950/50 dark:text-violet-200">
            {en ? "Step 1 · Your details" : "گام ۱ · مشخصات شما"}
          </span>
        </div>
        <h1 className="mt-6 text-3xl font-bold">{en ? "Join NextMinds" : "همکاری با NextMinds"}</h1>
        <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">
          {en
            ? "MindCompass helps us understand how you think, what motivates you, and where you can grow. Answer honestly and at your own pace; there are no trick questions."
            : config?.intro_fa}
        </p>

        <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
          {field("first_name", en ? "First name" : "نام", "text", true)}
          {field("last_name", en ? "Last name" : "نام خانوادگی", "text", true)}
          {field("phone", en ? "Phone" : "شماره تماس", "tel", true)}
          {field("email", en ? "Email" : "ایمیل", "email", true)}
          {field("city", en ? "City (optional)" : "شهر (اختیاری)")}
          {field("field_of_study", en ? "Field of experience (optional)" : "حوزهٔ تجربه (اختیاری)")}

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-sm font-medium">
              {en ? "Why would you like to collaborate? (optional)" : "چرا مایل به همکاری با ما هستید؟ (اختیاری)"}
            </span>
            <textarea
              rows={4}
              value={form.motivation_text ?? ""}
              onChange={(event) => update("motivation_text", event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>

          <div className="sm:col-span-2 rounded-2xl border border-dashed border-purple-300 bg-purple-50/60 p-4 dark:border-purple-500/40 dark:bg-purple-950/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="rounded-xl bg-white p-2 text-purple-600 shadow-sm dark:bg-slate-900 dark:text-violet-300">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    {en ? "Upload your resume (optional)" : "رزومهٔ خود را بارگذاری کنید (اختیاری)"}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {en
                      ? "PDF, DOC or DOCX · up to 5 MB. You can also add it later."
                      : "PDF، DOC یا DOCX · حداکثر ۵ مگابایت. اگر فعلاً آماده نیست، بعداً هم می‌توانید اضافه کنید."}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {resume && (
                  <button
                    type="button"
                    onClick={() => {
                      setResume(null);
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                    className="rounded-xl p-2 text-slate-500 transition hover:bg-white hover:text-red-600 dark:hover:bg-slate-900"
                    aria-label={en ? "Remove file" : "حذف فایل"}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              aria-label={en ? "Resume file" : "فایل رزومه"}
              onChange={(event) => pickResume(event.target.files?.[0] ?? null)}
              className="mt-3 block w-full cursor-pointer rounded-xl border border-purple-200 bg-white px-3 py-2 text-sm text-slate-700 file:me-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-purple-600 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-purple-700 dark:border-purple-500/40 dark:bg-slate-900 dark:text-slate-200"
            />
            {resume && (
              <p className="mt-3 truncate rounded-lg bg-white/80 px-3 py-2 text-xs text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                {resume.name} · {Math.max(1, Math.round(resume.size / 1024))} KB
              </p>
            )}
          </div>

          <div className="sm:col-span-2 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-7 text-slate-800 dark:border-cyan-800 dark:bg-slate-900 dark:text-slate-200">
            {en
              ? "Your details will be used to review your application and contact you."
              : config?.info_notice_fa ||
                "اطلاعات شما فقط برای بررسی درخواست و تماس دربارهٔ همکاری استفاده می‌شود."}
          </div>

          <label className="flex items-start gap-2 text-sm leading-6 sm:col-span-2">
            <input
              type="checkbox"
              required
              checked={form.info_notice_accepted}
              onChange={(event) => update("info_notice_accepted", event.target.checked)}
              className="mt-1"
            />
            <span>{en ? "I have read the information notice above." : "متن اطلاع‌رسانی بالا را خوانده‌ام."}</span>
          </label>
          {fieldErrors.info_notice_accepted && (
            <p className="text-xs text-red-700 dark:text-red-300 sm:col-span-2">{fieldErrors.info_notice_accepted}</p>
          )}

          <label aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
            Website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={form.website ?? ""}
              onChange={(event) => update("website", event.target.value)}
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-300 sm:col-span-2">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white transition hover:bg-sky-800 disabled:opacity-60 sm:col-span-2"
          >
            {loading ? (en ? "Saving…" : "در حال ثبت…") : en ? "Continue to assessment" : "ادامه به ارزیابی"}
          </button>
        </form>

        <p className="mt-5 text-xs text-slate-600 dark:text-slate-400">
          {en
            ? "The assessment is decision support. A human interview makes the final decision."
            : "این ارزیابی فقط به تصمیم‌گیری کمک می‌کند؛ تصمیم نهایی پس از گفت‌وگوی انسانی گرفته می‌شود."}
        </p>
        <Link className="mt-5 inline-block text-sm text-sky-700 dark:text-cyan-300" to={`/${lang}/collaboration`}>
          {i18n.language === "fa" ? "دربارهٔ همکاری" : "About collaboration"}
        </Link>
      </section>
    </main>
  );
}
