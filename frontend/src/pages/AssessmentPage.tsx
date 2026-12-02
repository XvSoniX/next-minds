import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { talentApi, type PublicItem } from "../api/talent";

type SavedAnswers = Record<string, unknown>;
type Config = Awaited<ReturnType<typeof talentApi.config>>;

export function AssessmentPage() {
  const { lang = "fa" } = useParams();
  const navigate = useNavigate();
  const en = lang === "en";
  const token = localStorage.getItem("mindcompass_token") || "";
  const [stage, setStage] = useState(1);
  const [items, setItems] = useState<PublicItem[]>([]);
  const [answers, setAnswers] = useState<SavedAnswers>(() => { try { return JSON.parse(localStorage.getItem("mindcompass_answers") || "{}"); } catch { return {}; } });
  const [config, setConfig] = useState<Config | null>(null);
  const [roleChoices, setRoleChoices] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem("mindcompass_roles") || "[]"); } catch { return []; } });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const current = useMemo(() => items, [items]);

  useEffect(() => {
    if (!token) { navigate(`/${lang}/join`, { replace: true }); return; }
    if (stage === 1) { void talentApi.config().then(setConfig).catch(() => setError(en ? "The role catalog could not be loaded." : "???????? ????? ?????? ????? ???.")); return; }
    void talentApi.stage(stage - 1, token).then((data) => { setItems(data.items); setError(""); }).catch(() => setError(en ? "This assessment stage is unavailable." : "??? ????? ?? ??????? ?? ????? ????."));
    sessionStorage.setItem("mc_stage_started", String(Date.now()));
  }, [stage, token, lang, navigate, en]);

  function setAnswer(id: string, value: unknown) { const next = { ...answers, [id]: value }; setAnswers(next); localStorage.setItem("mindcompass_answers", JSON.stringify(next)); }
  function toggleRole(id: string, checked: boolean) { const next = checked ? [...roleChoices, id] : roleChoices.filter((value) => value !== id); setRoleChoices(next); localStorage.setItem("mindcompass_roles", JSON.stringify(next)); }

  async function advance() {
    setError(""); setBusy(true);
    try {
      if (stage === 1) { if (!roleChoices.length) { setError(en ? "Choose at least one role area." : "?????? ?? ???? ?????? ?????? ????."); return; } await talentApi.roles(token, roleChoices); setStage(2); return; }
      const rows = items.map((item) => ({ item_id: item.id, value: answers[item.id], time_ms: Math.max(0, Date.now() - Number(sessionStorage.getItem("mc_stage_started") || Date.now())) })).filter((row) => row.value !== undefined);
      if (rows.length) await talentApi.answers(stage - 1, token, rows, Math.floor((Date.now() - Number(sessionStorage.getItem("mc_stage_started") || Date.now())) / 1000));
      if (stage === 7) { const result = await talentApi.submit(token); setDone(true); localStorage.removeItem("mindcompass_token"); localStorage.removeItem("mindcompass_profile"); localStorage.removeItem("mindcompass_answers"); localStorage.removeItem("mindcompass_roles"); setError(result.message); }
      else setStage((value) => value + 1);
    } catch { setError(en ? "We could not save this stage. Please review your answers and try again." : "????? ??? ????? ????? ???. ??????? ?? ????? ? ?????? ???? ????."); }
    finally { setBusy(false); }
  }

  if (done) return <main className="mx-auto max-w-2xl px-4 py-20 text-center text-slate-900 dark:text-white"><section className="glass-panel rounded-3xl p-10"><h1 className="text-3xl font-bold">{en ? "Thank you" : "???? ?? ?????? ???"}</h1><p className="mt-5 leading-8">{error}</p><Link className="mt-6 inline-block text-sky-700 dark:text-cyan-300" to={`/${lang}`}>{en ? "Return to NextMinds" : "?????? ?? NextMinds"}</Link></section></main>;

  return <main className="mx-auto max-w-3xl px-4 py-12 text-slate-900 dark:text-white"><section className="glass-panel rounded-3xl p-6 sm:p-10"><p className="text-sm text-slate-600 dark:text-slate-300">{en ? `Stage ${stage} of 7` : `????? ${stage} ?? ?`}</p><h1 className="mt-2 text-2xl font-bold">{en ? "Assessment" : "??????? ???????? ???"}</h1><div className="mt-5 h-2 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-sky-600 transition-all" style={{ width: `${stage / 7 * 100}%` }} /></div><div className="mt-8 space-y-6">{stage === 1 ? <fieldset className="space-y-3"><legend className="font-medium">{en ? "Choose up to three role areas" : "?? ?? ???? ?????? ?? ?????? ????"}</legend>{(config?.roles ?? []).map((role) => <label key={role.id} className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700"><input type="checkbox" checked={roleChoices.includes(role.id)} disabled={!roleChoices.includes(role.id) && roleChoices.length >= 3} onChange={(event) => toggleRole(role.id, event.target.checked)} /><span>{role.title_fa}<small className="block text-slate-600 dark:text-slate-400">{role.short_desc_fa}</small></span></label>)}</fieldset> : current.map((item) => <fieldset key={item.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><legend className="px-2 font-medium">{item.text_fa}</legend>{item.options?.length ? <div className="mt-3 grid gap-2">{item.options.map((option) => <label key={option.id} className="flex cursor-pointer items-start gap-3 rounded-xl p-3 hover:bg-sky-50 dark:hover:bg-slate-800"><input type="radio" name={item.id} checked={String(answers[item.id]) === String(option.id)} onChange={() => setAnswer(item.id, option.id)} /><span>{option.text_fa}</span></label>)}</div> : <textarea value={String(answers[item.id] ?? "")} onChange={(event) => setAnswer(item.id, event.target.value)} maxLength={4000} rows={4} aria-label={item.text_fa} className="mt-3 w-full rounded-xl border border-slate-300 bg-white/80 p-3 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white" placeholder="پاسخ خود را اینجا بنویسید" />}</fieldset>)}{stage !== 1 && !current.length && !error && <p className="text-sm text-slate-600 dark:text-slate-300">{en ? "No questions are available for this stage." : "???? ??? ????? ????? ????? ????."}</p>}</div>{error && <p role="alert" className="mt-5 text-sm text-red-700 dark:text-red-300">{error}</p>}<button onClick={() => void advance()} disabled={busy || (stage !== 1 && (!current.length || !!error))} className="mt-8 w-full rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white disabled:opacity-60">{busy ? (en ? "Saving?" : "?? ??? ??????") : stage === 7 ? (en ? "Submit" : "??? ?????") : (en ? "Save and continue" : "????? ? ?????")}</button><p className="mt-4 text-xs text-slate-600 dark:text-slate-400">{en ? "Answers are saved on this device and after each stage." : "??????? ??? ??? ?????? ? ?? ?? ?? ????? ????? ???????."}</p></section></main>;
}
