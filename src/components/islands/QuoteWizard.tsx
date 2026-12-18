import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2 } from "lucide-react";
import type { UI } from "@/i18n/ui";
import type { Lang } from "@/i18n/config";
import { loadProject, projectToText } from "@/lib/project-store";
import { FileDrop, Honeypot, submitForm, type FormStatus } from "./form-utils";

interface Props {
  lang: Lang;
  t: UI["quote"];
  tf: UI["form"];
  /** Work types shown in step 1 (the service categories, localized). */
  works: string[];
}

type Data = Record<string, string>;

export default function QuoteWizard({ lang, t, tf, works }: Props) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [data, setData] = useState<Data>({ visit: "yes", contactPref: t.contactPrefs[0] });
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });
  const [projectText, setProjectText] = useState("");
  const [attachProject, setAttachProject] = useState(true);

  // Prefill from ?werk=… (links from room hotspots / service pages) and from the saved project.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const w = params.get("werk");
    if (w) {
      const match = works.find((x) => x.toLowerCase() === w.toLowerCase());
      if (match) setSelected([match]);
      else setData((d) => ({ ...d, message: w }));
    }
    const p = loadProject();
    if (p.entries.length) setProjectText(projectToText(p));
    if (p.area) setData((d) => ({ ...d, area: String(p.area) }));
  }, [works]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const Choice = ({ name, options }: { name: string; options: string[] }) => (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={data[name] === o} onClick={() => setData((d) => ({ ...d, [name]: o }))} className="chip">
          {o}
        </button>
      ))}
    </div>
  );

  function next() {
    setError(null);
    if (step === 0 && !selected.length) return setError(t.errorWork);
    if (step === 1 && !data.postcode?.trim()) return setError(t.errorRequired);
    setStep((s) => s + 1);
    document.getElementById("wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 3) return next();
    if (!data.firstName?.trim() || !data.lastName?.trim() || !data.email?.trim() || !data.phone?.trim() || data.consent !== "yes") {
      return setError(t.errorRequired);
    }
    setError(null);
    const fd = new FormData(e.currentTarget);
    fd.set("kind", "quote");
    fd.set("lang", lang);
    fd.set("works", selected.join(", "));
    fd.set("name", `${data.firstName} ${data.lastName}`.trim());
    for (const k of ["email", "phone", "contactPref", "propertyType", "buildYear", "area", "postcode", "city", "timing", "budget", "message"]) {
      if (data[k]) fd.set(k, data[k]);
    }
    fd.set("visit", data.visit === "yes" ? "ja" : "nee");
    if (projectText && attachProject) fd.set("project", projectText);
    files.forEach((f) => fd.append("files", f));
    setStatus({ state: "sending" });
    setStatus(await submitForm(fd, tf));
  }

  if (status.state === "ok") {
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-ok/10"><CheckCircle2 className="size-9 text-ok" /></span>
        <h2 className="text-[32px]">{t.successTitle}</h2>
        <p className="lead max-w-md">{t.successText}</p>
      </div>
    );
  }

  return (
    <form id="wizard" onSubmit={submit} className="relative" noValidate>
      <Honeypot />
      {/* Progress */}
      <ol className="mb-8 grid grid-cols-4 gap-2">
        {t.steps.map((label, i) => (
          <li key={label} className="flex flex-col gap-2">
            <span className={`h-1.5 rounded-full transition ${i <= step ? "bg-brass" : "bg-line"}`} />
            <span className={`flex items-center gap-1.5 text-[12.5px] font-semibold ${i === step ? "text-ink" : "text-muted"}`}>
              {i < step ? <Check className="size-3.5 text-brass" /> : <span className="tabular-nums">{i + 1}.</span>}
              <span className="hidden sm:inline">{label}</span>
            </span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-5">
          <div>
            <h2 className="text-[28px] leading-tight">{t.s1Title}</h2>
            <p className="mt-1 text-[14px] text-muted">{t.s1Hint}</p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {works.map((w) => {
              const on = selected.includes(w);
              return (
                <button
                  key={w}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(on ? selected.filter((x) => x !== w) : [...selected, w])}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] font-medium transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/50"}`}
                >
                  <span className={`inline-flex size-5 shrink-0 items-center justify-center rounded-md border ${on ? "border-brass bg-brass" : "border-line"}`}>
                    {on && <Check className="size-3.5 text-white" />}
                  </span>
                  {w}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <h2 className="text-[28px] leading-tight">{t.s2Title}</h2>
          <div><span className="field-label">{t.propertyType}</span><Choice name="propertyType" options={t.propertyTypes} /></div>
          <div><span className="field-label">{t.buildYear}</span><Choice name="buildYear" options={t.buildYears} /></div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label><span className="field-label">{t.area}</span><input className="field" inputMode="numeric" value={data.area ?? ""} onChange={set("area")} placeholder="100" /></label>
            <label><span className="field-label">{t.postcode} *</span><input className="field" inputMode="numeric" maxLength={6} value={data.postcode ?? ""} onChange={set("postcode")} placeholder="3500" autoComplete="postal-code" /></label>
            <label><span className="field-label">{t.city}</span><input className="field" value={data.city ?? ""} onChange={set("city")} placeholder="Hasselt" autoComplete="address-level2" /></label>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-[28px] leading-tight">{t.s3Title}</h2>
          <div><span className="field-label">{t.timing}</span><Choice name="timing" options={t.timings} /></div>
          <div><span className="field-label">{t.budget}</span><Choice name="budget" options={t.budgets} /></div>
          <label className="block"><span className="field-label">{t.description}</span><textarea className="field min-h-32 resize-y" value={data.message ?? ""} onChange={set("message")} placeholder={t.descriptionPlaceholder} /></label>
          <FileDrop t={tf} files={files} setFiles={setFiles} />
          <label className="flex cursor-pointer items-center gap-3 text-[15px]">
            <input type="checkbox" className="size-5 accent-[var(--color-brass)]" checked={data.visit === "yes"} onChange={(e) => setData((d) => ({ ...d, visit: e.target.checked ? "yes" : "no" }))} />
            {t.visit}
          </label>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <h2 className="text-[28px] leading-tight">{t.s4Title}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className="field-label">{t.firstName} *</span><input className="field" value={data.firstName ?? ""} onChange={set("firstName")} autoComplete="given-name" /></label>
            <label><span className="field-label">{t.lastName} *</span><input className="field" value={data.lastName ?? ""} onChange={set("lastName")} autoComplete="family-name" /></label>
            <label><span className="field-label">{t.email} *</span><input type="email" className="field" value={data.email ?? ""} onChange={set("email")} autoComplete="email" /></label>
            <label><span className="field-label">{t.phone} *</span><input type="tel" className="field" value={data.phone ?? ""} onChange={set("phone")} autoComplete="tel" placeholder="0470 12 34 56" /></label>
          </div>
          <div><span className="field-label">{t.contactPref}</span><Choice name="contactPref" options={t.contactPrefs} /></div>
          {projectText && (
            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-brass-soft p-4 text-[14.5px]">
              <input type="checkbox" className="mt-0.5 size-5 accent-[var(--color-brass)]" checked={attachProject} onChange={(e) => setAttachProject(e.target.checked)} />
              {t.attachProject}
            </label>
          )}
          <label className="flex cursor-pointer items-start gap-3 text-[14px] text-muted">
            <input type="checkbox" className="mt-0.5 size-5 accent-[var(--color-brass)]" checked={data.consent === "yes"} onChange={(e) => setData((d) => ({ ...d, consent: e.target.checked ? "yes" : "no" }))} />
            {t.consent} *
          </label>
        </div>
      )}

      {(error || status.state === "error") && <p className="mt-5 rounded-lg bg-warn/10 px-4 py-3 text-[14px] text-warn">{error ?? status.message}</p>}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => { setError(null); setStep(step - 1); }} className="btn-ghost">
            <ArrowLeft className="size-4" />{t.back}
          </button>
        ) : <span />}
        {step < 3 ? (
          <button type="button" onClick={next} className="btn-ink">{t.next}<ArrowRight className="size-4" /></button>
        ) : (
          <button type="submit" className="btn-brass" disabled={status.state === "sending"}>
            {status.state === "sending" ? <><Loader2 className="size-5 animate-spin" />{t.sending}</> : <>{t.submit}<ArrowRight className="size-4" /></>}
          </button>
        )}
      </div>
    </form>
  );
}
