import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { talentApi, type PublicItem } from "../api/talent";
import { MindCompassMark } from "../components/MindCompassMark";
import { Seo } from "../components/Seo";

type SavedAnswers = Record<string, unknown>;
type Config = Awaited<ReturnType<typeof talentApi.config>>;

const TOTAL_STEPS = 7;
const PAGE_SIZE = 10;

const toFa = (value: number | string) =>
  String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

function readableError(error: unknown, fallback: string): string {
  const data = (error as { response?: { data?: unknown } })?.response?.data;
  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (typeof data === "object") {
    const entries = Object.entries(data as Record<string, unknown>);
    const labels: Record<string, string> = {
      token: "نشست ارزیابی",
      answers: "پاسخ‌ها",
      detail: "",
      non_field_errors: "",
      item_id: "شناسه سؤال",
      value: "مقدار پاسخ",
    };
    const messages = entries.flatMap(([key, value]) => {
      const text = Array.isArray(value) ? value.join(" ") : String(value);
      const label = labels[key];
      return label === "" ? [text] : [`${label ?? key}: ${text}`];
    });
    if (messages.length) return messages.join(" | ");
  }
  return fallback;
}

function readProfileName(): string {
  try {
    const profile = JSON.parse(localStorage.getItem("mindcompass_profile") || "{}");
    const name = `${profile.first_name ?? ""} ${profile.last_name ?? ""}`.trim();
    return name;
  } catch {
    return "";
  }
}

export function AssessmentPage() {
  const { lang = "fa" } = useParams();
  const navigate = useNavigate();
  const en = lang === "en";
  const token = localStorage.getItem("mindcompass_token") || "";

  const [stage, setStage] = useState(1);
  const [page, setPage] = useState(0);
  const [items, setItems] = useState<PublicItem[]>([]);
  const [answers, setAnswers] = useState<SavedAnswers>(() => {
    try {
      return JSON.parse(localStorage.getItem("mindcompass_answers") || "{}");
    } catch {
      return {};
    }
  });
  const [config, setConfig] = useState<Config | null>(null);
  const [roleChoices, setRoleChoices] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("mindcompass_roles") || "[]");
    } catch {
      return [];
    }
  });
  const [feedback, setFeedback] = useState(() => localStorage.getItem("mindcompass_feedback") || "");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [candidateName, setCandidateName] = useState("");
  const [missing, setMissing] = useState<string[]>([]);
  const [stageLoading, setStageLoading] = useState(false);
  const topRef = useRef<HTMLDivElement | null>(null);

  const isRoleStep = stage === 1;
  const isFinalStep = stage === TOTAL_STEPS;

  useEffect(() => {
    if (done) return;
    if (!token) {
      navigate(`/${lang}/join`, { replace: true });
      return;
    }
    if (isRoleStep) {
      void talentApi
        .config(lang)
        .then(setConfig)
        .catch(() => setError(en ? "The role catalog could not be loaded." : "فهرست نقش‌ها بارگذاری نشد."));
      return;
    }
    let cancelled = false;
    setStageLoading(true);
    setItems([]);
    setError("");
    void talentApi
      .stage(stage - 1, token, lang)
      .then((data) => {
        if (cancelled) return;
        setItems(data.items);
        setError("");
        setStageLoading(false);
      })
      .catch((cause) => {
        if (cancelled) return;
        setStageLoading(false);
        const status = (cause as { response?: { status?: number } })?.response?.status;
        if (status === 404) {
          localStorage.removeItem("mindcompass_token");
          localStorage.removeItem("mindcompass_answers");
          localStorage.removeItem("mindcompass_roles");
          localStorage.setItem(
            "mindcompass_notice",
            en
              ? "We could not find your assessment session. Please enter your details again to continue."
              : "نشست ارزیابی پیدا نشد. لطفاً برای ادامه، مشخصات خود را دوباره وارد کنید.",
          );
          navigate(`/${lang}/join`, { replace: true });
          return;
        }
        setError(
          readableError(cause, en ? "This assessment stage is unavailable." : "این مرحله ارزیابی در دسترس نیست."),
        );
      });
    sessionStorage.setItem("mc_stage_started", String(Date.now()));
    return () => {
      cancelled = true;
    };
  }, [stage, token, lang, navigate, en, isRoleStep, done]);

  const setAnswer = useCallback((id: string, value: unknown) => {
    setAnswers((previous) => {
      const next = { ...previous, [id]: value };
      localStorage.setItem("mindcompass_answers", JSON.stringify(next));
      return next;
    });
    setMissing((previous) => previous.filter((value) => value !== id));
  }, []);

  function toggleRole(id: string, checked: boolean) {
    const next = checked ? [...roleChoices, id] : roleChoices.filter((value) => value !== id);
    setRoleChoices(next);
    localStorage.setItem("mindcompass_roles", JSON.stringify(next));
  }

  const isAnswered = useCallback(
    (item: PublicItem) => {
      const value = answers[item.id];
      if (value === undefined || value === null) return false;
      return !(typeof value === "string" && value.trim() === "");
    },
    [answers],
  );

  const unanswered = useMemo(() => items.filter((item) => !isAnswered(item)), [items, isAnswered]);
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const pageItems = items.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const pageAnswered = pageItems.filter(isAnswered).length;

  const stageTitle = config?.stages?.[stage - 2]?.title_fa ?? "";
  const overallProgress = isRoleStep ? 0 : ((stage - 2 + (safePage + 1) / pageCount) / (TOTAL_STEPS - 1)) * 100;

  function scrollToTop() {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function scrollToItem(id: string) {
    const element = document.getElementById(`item-${id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
    element?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
  }

  function jumpToItem(id: string) {
    const index = items.findIndex((item) => item.id === id);
    if (index >= 0) setPage(Math.floor(index / PAGE_SIZE));
    window.setTimeout(() => scrollToItem(id), 120);
  }

  async function advance() {
    if (stageLoading) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      if (isRoleStep) {
        if (!roleChoices.length) {
          setError(en ? "Choose at least one role area." : "حداقل یک حوزه نقش انتخاب کنید.");
          return;
        }
        await talentApi.roles(token, roleChoices);
        setItems([]);
        setStage(2);
        setPage(0);
        scrollToTop();
        return;
      }

      if (unanswered.length) {
        const ids = unanswered.map((item) => item.id);
        setMissing(ids);
        const firstIndex = items.findIndex((item) => item.id === ids[0]);
        const firstPage = Math.floor(firstIndex / PAGE_SIZE) + 1;
        const firstNumber = firstIndex + 1;
        setError(
          en
            ? `${ids.length} question(s) are still unanswered. The first one is question ${firstNumber} on page ${firstPage}; we moved you there.`
            : `${toFa(ids.length)} پرسش بی‌پاسخ مانده است. نخستین پرسش بی‌پاسخ، پرسش ${toFa(firstNumber)} در صفحهٔ ${toFa(firstPage)} است و به همان‌جا منتقل شدید.`,
        );
        jumpToItem(ids[0]);
        return;
      }

      const elapsed = Math.max(0, Date.now() - Number(sessionStorage.getItem("mc_stage_started") || Date.now()));
      const elapsedMs = Math.min(elapsed, 86_400_000);
      const rows = items.map((item) => ({
        item_id: item.id,
        value: answers[item.id],
        time_ms: elapsedMs,
      }));
      await talentApi.answers(stage - 1, token, rows, Math.min(86_400, Math.floor(elapsed / 1000)));

      if (isFinalStep) {
        setCandidateName(readProfileName());
        const result = await talentApi.submit(token, feedback);
        setDone(true);
        localStorage.removeItem("mindcompass_token");
        localStorage.removeItem("mindcompass_answers");
        localStorage.removeItem("mindcompass_roles");
        localStorage.removeItem("mindcompass_feedback");
        setNotice(result.message);
      } else {
        setItems([]);
        setStage((value) => value + 1);
        setPage(0);
        scrollToTop();
      }
    } catch (cause) {
      setError(
        readableError(
          cause,
          en
            ? "We could not save this stage. Please review your answers and try again."
            : "مرحله ذخیره نشد. پاسخ‌ها را بررسی و دوباره تلاش کنید.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  function goBack() {
    setError("");
    setMissing([]);
    if (safePage > 0) {
      setPage(safePage - 1);
      scrollToTop();
      return;
    }
    if (stage > 1) {
      setItems([]);
      setStage((value) => value - 1);
      setPage(0);
      scrollToTop();
    }
  }

  function goNextPage() {
    if (safePage < pageCount - 1) {
      setPage(safePage + 1);
      scrollToTop();
      return;
    }
    void advance();
  }

  if (done) {
    const name = candidateName || (en ? "dear friend" : "دوست عزیز");
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center text-slate-900 dark:text-white">
        <section className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-purple-400/20 blur-3xl" />
          <div className="relative flex flex-col items-center gap-5">
            <MindCompassMark size={92} />
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {en ? "Assessment complete" : "ارزیابی با موفقیت ثبت شد"}
            </span>
            <h1 className="text-2xl font-bold sm:text-3xl">
              {en ? `Thank you, ${name}!` : `${name} عزیز، از شما سپاسگزاریم!`}
            </h1>
            <p className="max-w-xl text-base leading-9 text-slate-700 dark:text-slate-200">
              {en
                ? "You just finished the MindCompass assessment. Your answers are saved and our team will review them with care. Every thoughtful answer helps us build a better team — and we are glad you are part of this story."
                : "شما ارزیابی MindCompass را با موفقیت به پایان رساندید. پاسخ‌هایتان با دقت ثبت شد و تیم ما با نگاه دقیق و منصفانه آن را بررسی می‌کند. هر پاسخ سنجیدهٔ شما، یک قدم به ساختن تیمی بهتر نزدیک‌مان می‌کند و خوشحالیم که شما بخشی از این مسیر هستید."}
            </p>
            <p className="max-w-xl text-sm leading-8 text-slate-600 dark:text-slate-300">
              {en
                ? "Keep your curiosity alive; the best chapters are written by people who keep learning. We will contact you soon."
                : "کنجکاوی‌تان را زنده نگه دارید؛ بهترین فصل‌های زندگی را کسانی می‌نویسند که از یادگیری دست نمی‌کشند. به‌زودی با شما تماس می‌گیریم."}
            </p>
            {notice && (
              <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                {notice}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to={`/${lang}`}
                className="rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white transition hover:bg-sky-800"
              >
                {en ? "Back to NextMinds" : "بازگشت به NextMinds"}
              </Link>
              <Link
                to={`/${lang}/collaboration`}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-600 dark:text-slate-200"
              >
                {en ? "About collaboration" : "دربارهٔ همکاری"}
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-900 dark:text-white">
      <Seo
        title={en ? "MindCompass Assessment" : "ارزیابی MindCompass"}
        description={en ? "Private assessment flow." : "فرایند خصوصی ارزیابی."}
        path="/join/assessment"
        noindex
      />
      <section className="glass-panel rounded-3xl p-6 sm:p-10" ref={topRef}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <MindCompassMark size={40} withText subtitle={en ? "Talent assessment" : "ارزیابی استعداد"} />
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {en ? `Step ${stage} of ${TOTAL_STEPS}` : `گام ${toFa(stage)} از ${toFa(TOTAL_STEPS)}`}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">{en ? "Assessment" : "ارزیابی استعداد"}</h1>
          {stageTitle && <p className="text-sm font-medium text-sky-700 dark:text-cyan-300">{stageTitle}</p>}
        </div>

        <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-600 to-purple-500 transition-all"
            style={{ width: `${Math.max(4, overallProgress)}%` }}
          />
        </div>

        {!isRoleStep && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span>
              {en
                ? `Page ${safePage + 1} of ${pageCount} · ${pageAnswered}/${pageItems.length} answered`
                : `صفحهٔ ${toFa(safePage + 1)} از ${toFa(pageCount)} · ${toFa(pageAnswered)} از ${toFa(pageItems.length)} پاسخ داده شده`}
            </span>
            <span className="text-purple-700 dark:text-violet-300">
              {en ? "10 questions per page" : "هر صفحه ۱۰ پرسش"}
            </span>
          </div>
        )}

        <div className="mt-8 space-y-6">
          {isRoleStep ? (
            <fieldset className="space-y-3">
              <legend className="font-medium">
                {en ? "Choose up to three role areas" : "تا سه حوزه نقش انتخاب کنید"}
              </legend>
              {(config?.roles ?? []).map((role) => (
                <label
                  key={role.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-sky-300 dark:border-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={roleChoices.includes(role.id)}
                    disabled={!roleChoices.includes(role.id) && roleChoices.length >= 3}
                    onChange={(event) => toggleRole(role.id, event.target.checked)}
                  />
                  <span>
                    {role.title_fa}
                    <small className="block text-slate-600 dark:text-slate-400">{role.short_desc_fa}</small>
                  </span>
                </label>
              ))}
            </fieldset>
          ) : (
            <>
              {pageItems.map((item, index) => {
                const isMissing = missing.includes(item.id);
                const number = safePage * PAGE_SIZE + index + 1;
                return (
                  <fieldset
                    key={item.id}
                    id={`item-${item.id}`}
                    className={`rounded-2xl border p-4 transition-colors ${
                      isMissing
                        ? "border-red-400 bg-red-50/60 dark:border-red-500 dark:bg-red-950/30"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <legend className="px-2 font-medium">
                      <span className="text-slate-500 dark:text-slate-400">{toFa(number)}. </span>
                      {item.text_fa}
                    </legend>
                    {item.options?.length ? (
                      <div className="mt-3 grid gap-2">
                        {item.options.map((option) => (
                          <label
                            key={option.id}
                            className="flex cursor-pointer items-start gap-3 rounded-xl p-3 transition hover:bg-sky-50 dark:hover:bg-slate-800"
                          >
                            <input
                              type="radio"
                              name={item.id}
                              checked={String(answers[item.id]) === String(option.id)}
                              onChange={() => setAnswer(item.id, option.id)}
                            />
                            <span>{option.text_fa}</span>
                          </label>
                        ))}
                      </div>
                    ) : (
                      <textarea
                        value={String(answers[item.id] ?? "")}
                        onChange={(event) => setAnswer(item.id, event.target.value)}
                        maxLength={4000}
                        rows={4}
                        aria-label={item.text_fa}
                        className="mt-3 w-full rounded-xl border border-slate-300 bg-white/80 p-3 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                        placeholder={en ? "Write your answer here" : "پاسخ خود را اینجا بنویسید"}
                      />
                    )}
                  </fieldset>
                );
              })}

              {isFinalStep && safePage === pageCount - 1 && (
                <fieldset className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 dark:border-cyan-800 dark:bg-slate-900/60">
                  <legend className="px-2 font-medium">
                    {en ? "Anything else you want us to know?" : "هر چیزی که دوست دارید درباره خودتان بگویید"}
                  </legend>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {en
                      ? "Optional: a project you are proud of, a constraint we should know, or a question for us."
                      : "اختیاری: پروژه‌ای که به آن افتخار می‌کنید، محدودیتی که باید بدانیم، یا پرسشی از ما."}
                  </p>
                  <textarea
                    value={feedback}
                    onChange={(event) => {
                      setFeedback(event.target.value);
                      localStorage.setItem("mindcompass_feedback", event.target.value);
                    }}
                    maxLength={4000}
                    rows={5}
                    className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                </fieldset>
              )}

              {stageLoading && (
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {en ? "Loading questions…" : "در حال بارگذاری پرسش‌ها…"}
                </p>
              )}

              {!stageLoading && !items.length && !error && (
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {en ? "No questions are available for this stage." : "برای این مرحله پرسشی در دسترس نیست."}
                </p>
              )}
            </>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          >
            <p>{error}</p>
            {missing.length > 0 && (
              <ul className="mt-2 space-y-1">
                {missing.slice(0, 8).map((id) => {
                  const item = items.find((row) => row.id === id);
                  return (
                    <li key={id}>
                      <button type="button" className="text-start underline" onClick={() => jumpToItem(id)}>
                        {item ? item.text_fa.slice(0, 70) : id}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {!isRoleStep && unanswered.length > 0 && !error && (
          <p className="mt-4 text-sm text-amber-700 dark:text-amber-300">
            {en
              ? `${unanswered.length} question(s) left in this step.`
              : `${toFa(unanswered.length)} پرسش در این گام بی‌پاسخ مانده است.`}
          </p>
        )}

        {!isRoleStep && pageCount > 1 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {Array.from({ length: pageCount }, (_, index) => {
              const slice = items.slice(index * PAGE_SIZE, index * PAGE_SIZE + PAGE_SIZE);
              const complete = slice.length > 0 && slice.every(isAnswered);
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setPage(index);
                    scrollToTop();
                  }}
                  aria-current={index === safePage ? "page" : undefined}
                  className={`h-9 min-w-9 rounded-lg px-2 text-sm font-semibold transition ${
                    index === safePage
                      ? "bg-sky-700 text-white"
                      : complete
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {toFa(index + 1)}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {!isRoleStep && (
            <button
              type="button"
              onClick={goBack}
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 disabled:opacity-60 dark:border-slate-600 dark:text-slate-200"
            >
              <ArrowRight className="h-4 w-4 rtl:block ltr:hidden" aria-hidden="true" />
              <ArrowLeft className="h-4 w-4 ltr:block rtl:hidden" aria-hidden="true" />
              {safePage > 0 ? (en ? "Previous page" : "صفحهٔ قبل") : en ? "Previous step" : "گام قبل"}
            </button>
          )}
          {isRoleStep && stage > 1 && (
            <button
              type="button"
              onClick={goBack}
              disabled={busy}
              className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 disabled:opacity-60 dark:border-slate-600 dark:text-slate-200"
            >
              {en ? "Previous step" : "گام قبل"}
            </button>
          )}
          <button
            type="button"
            onClick={goNextPage}
            disabled={busy || stageLoading || (!isRoleStep && !items.length)}
            className="flex-1 rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white transition hover:bg-sky-800 disabled:opacity-60"
          >
            {busy
              ? en
                ? "Saving…"
                : "در حال ذخیره…"
              : !isRoleStep && safePage < pageCount - 1
                ? en
                  ? "Next page"
                  : "صفحهٔ بعد"
                : isFinalStep
                  ? en
                    ? "Submit assessment"
                    : "ثبت نهایی"
                  : en
                    ? "Save and continue"
                    : "ذخیره و ادامه"}
          </button>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-purple-500" aria-hidden="true" />
          {en
            ? "Answers are saved on this device and after each step."
            : "پاسخ‌ها روی همین دستگاه و پس از هر گام ذخیره می‌شوند."}
        </p>
      </section>
    </main>
  );
}
