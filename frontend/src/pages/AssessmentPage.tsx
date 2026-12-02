import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { talentApi, type PublicItem } from "../api/talent";

type SavedAnswers = Record<string, unknown>;
type Config = Awaited<ReturnType<typeof talentApi.config>>;

const TOTAL_STEPS = 7;

const toFa = (value: number | string) =>
  String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

function readableError(error: unknown, fallback: string): string {
  const data = (error as { response?: { data?: unknown } })?.response?.data;
  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (typeof data === "object") {
    const entries = Object.entries(data as Record<string, unknown>);
    const messages = entries.flatMap(([key, value]) => {
      const text = Array.isArray(value) ? value.join(" ") : String(value);
      return key === "detail" || key === "non_field_errors" ? [text] : [`${key}: ${text}`];
    });
    if (messages.length) return messages.join(" | ");
  }
  return fallback;
}

export function AssessmentPage() {
  const { lang = "fa" } = useParams();
  const navigate = useNavigate();
  const en = lang === "en";
  const token = localStorage.getItem("mindcompass_token") || "";

  const [stage, setStage] = useState(1);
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
  const [missing, setMissing] = useState<string[]>([]);
  const topRef = useRef<HTMLDivElement | null>(null);

  const isRoleStep = stage === 1;
  const isFinalStep = stage === TOTAL_STEPS;

  useEffect(() => {
    if (!token) {
      navigate(`/${lang}/join`, { replace: true });
      return;
    }
    if (isRoleStep) {
      void talentApi
        .config()
        .then(setConfig)
        .catch(() => setError(en ? "The role catalog could not be loaded." : "فهرست نقش‌ها بارگذاری نشد."));
      return;
    }
    void talentApi
      .stage(stage - 1, token)
      .then((data) => {
        setItems(data.items);
        setError("");
      })
      .catch((cause) =>
        setError(readableError(cause, en ? "This assessment stage is unavailable." : "این مرحله ارزیابی در دسترس نیست.")),
      );
    sessionStorage.setItem("mc_stage_started", String(Date.now()));
  }, [stage, token, lang, navigate, en, isRoleStep]);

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

  const unanswered = useMemo(
    () =>
      items.filter((item) => {
        const value = answers[item.id];
        if (value === undefined || value === null) return true;
        return typeof value === "string" && value.trim() === "";
      }),
    [items, answers],
  );

  const stageTitle = config?.stages?.[stage - 2]?.title_fa ?? "";

  function scrollToItem(id: string) {
    const element = document.getElementById(`item-${id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
    element?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
  }

  async function advance() {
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
        setStage(2);
        return;
      }

      if (unanswered.length) {
        const ids = unanswered.map((item) => item.id);
        setMissing(ids);
        setError(
          en
            ? `${ids.length} question(s) are still unanswered. The first one is highlighted below.`
            : `${toFa(ids.length)} پرسش بی‌پاسخ مانده است. نخستین پرسش بی‌پاسخ در پایین مشخص شده است.`,
        );
        scrollToItem(ids[0]);
        return;
      }

      const elapsed = Math.max(0, Date.now() - Number(sessionStorage.getItem("mc_stage_started") || Date.now()));
      const rows = items.map((item) => ({
        item_id: item.id,
        value: answers[item.id],
        time_ms: elapsed,
      }));
      await talentApi.answers(stage - 1, token, rows, Math.floor(elapsed / 1000));

      if (isFinalStep) {
        const result = await talentApi.submit(token, feedback);
        setDone(true);
        localStorage.removeItem("mindcompass_token");
        localStorage.removeItem("mindcompass_profile");
        localStorage.removeItem("mindcompass_answers");
        localStorage.removeItem("mindcompass_roles");
        localStorage.removeItem("mindcompass_feedback");
        setNotice(result.message);
      } else {
        setStage((value) => value + 1);
        topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (cause) {
      setError(
        readableError(
          cause,
          en ? "We could not save this stage. Please review your answers and try again." : "مرحله ذخیره نشد. پاسخ‌ها را بررسی و دوباره تلاش کنید.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  function goBack() {
    setError("");
    setMissing([]);
    if (stage > 1) setStage((value) => value - 1);
  }

  if (done) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center text-slate-900 dark:text-white">
        <section className="glass-panel rounded-3xl p-10">
          <h1 className="text-3xl font-bold">{en ? "Thank you" : "با تشکر از شما"}</h1>
          <p className="mt-5 leading-8">{notice}</p>
          <Link className="mt-6 inline-block text-sky-700 dark:text-cyan-300" to={`/${lang}`}>
            {en ? "Return to NextMinds" : "بازگشت به NextMinds"}
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-900 dark:text-white">
      <section className="glass-panel rounded-3xl p-6 sm:p-10" ref={topRef}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {en ? `Step ${stage} of ${TOTAL_STEPS}` : `گام ${toFa(stage)} از ${toFa(TOTAL_STEPS)}`}
          </p>
          {stageTitle && <p className="text-sm font-medium text-sky-700 dark:text-cyan-300">{stageTitle}</p>}
        </div>
        <h1 className="mt-2 text-2xl font-bold">{en ? "Assessment" : "ارزیابی استعداد"}</h1>
        <div className="mt-5 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-sky-600 transition-all"
            style={{ width: `${(stage / TOTAL_STEPS) * 100}%` }}
          />
        </div>

        <div className="mt-8 space-y-6">
          {isRoleStep ? (
            <fieldset className="space-y-3">
              <legend className="font-medium">
                {en ? "Choose up to three role areas" : "تا سه حوزه نقش انتخاب کنید"}
              </legend>
              {(config?.roles ?? []).map((role) => (
                <label
                  key={role.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700"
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
              {items.map((item, index) => {
                const isMissing = missing.includes(item.id);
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
                      <span className="text-slate-500 dark:text-slate-400">{toFa(index + 1)}. </span>
                      {item.text_fa}
                    </legend>
                    {item.options?.length ? (
                      <div className="mt-3 grid gap-2">
                        {item.options.map((option) => (
                          <label
                            key={option.id}
                            className="flex cursor-pointer items-start gap-3 rounded-xl p-3 hover:bg-sky-50 dark:hover:bg-slate-800"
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

              {isFinalStep && (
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

              {!items.length && !error && (
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {en ? "No questions are available for this stage." : "برای این مرحله پرسشی در دسترس نیست."}
                </p>
              )}
            </>
          )}
        </div>

        {error && (
          <div role="alert" className="mt-5 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">
            <p>{error}</p>
            {missing.length > 0 && (
              <ul className="mt-2 space-y-1">
                {missing.slice(0, 8).map((id) => {
                  const item = items.find((row) => row.id === id);
                  return (
                    <li key={id}>
                      <button type="button" className="text-start underline" onClick={() => scrollToItem(id)}>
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

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {stage > 1 && (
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
            onClick={() => void advance()}
            disabled={busy || (!isRoleStep && !items.length)}
            className="flex-1 rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            {busy
              ? en
                ? "Saving…"
                : "در حال ذخیره…"
              : isFinalStep
                ? en
                  ? "Submit"
                  : "ثبت نهایی"
                : en
                  ? "Save and continue"
                  : "ذخیره و ادامه"}
          </button>
        </div>
        <p className="mt-4 text-xs text-slate-600 dark:text-slate-400">
          {en
            ? "Answers are saved on this device and after each step."
            : "پاسخ‌ها روی همین دستگاه و پس از هر گام ذخیره می‌شوند."}
        </p>
      </section>
    </main>
  );
}
