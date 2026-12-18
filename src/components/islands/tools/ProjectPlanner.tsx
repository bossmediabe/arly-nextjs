import { useEffect, useState } from "react";
import { Calculator, ClipboardCheck, PenTool, Palette, Leaf, TrendingUp, StickyNote, Trash2, Printer, Send, CheckCircle2, Loader2, Plus, ChefHat, ListChecks } from "lucide-react";
import { localizePath, type Lang } from "@/i18n/config";
import { addEntry, loadProject, onProjectChange, projectToText, removeEntry, saveProject, type ProjectEntryKind, type ProjectFile } from "@/lib/project-store";
import { Honeypot } from "../form-utils";
import { Field, Panel } from "./shared";

/** Tool 9 — one project file combining everything saved in the other tools (presentation p.11). */
const ICON: Record<ProjectEntryKind, typeof Calculator> = { calculator: Calculator, check: ClipboardCheck, design: PenTool, studio: ChefHat, material: Palette, energy: Leaf, value: TrendingUp, note: StickyNote };

const T = {
  nl: {
    name: "Naam van uw project", namePh: "Bv. Renovatie rijwoning Hasselt", area: "Oppervlakte (m²)", empty: "Uw project is nog leeg.", emptyText: "Gebruik de tools en klik op ‘Bewaar in mijn project’. Alles komt hier samen.",
    start: "Start met", note: "Notitie toevoegen", notePh: "Bv. Zolder later als bureau, budget max. € 60.000…", room: "Ruimte (optioneel)", add: "Toevoegen", noteTitle: "Notitie",
    print: "Afdrukken / PDF", clear: "Alles wissen", confirmClear: "Klik nogmaals om alles te wissen",
    sendTitle: "Stuur uw project naar ARLY Construct", sendText: "Met uw toestemming ontvangen we uw keuzes, berekeningen en ontwerpen als één dossier. We nemen contact op voor een plaatsbezoek.",
    yourName: "Naam", email: "E-mail", phone: "Telefoon", consent: "Ik ga akkoord dat ARLY Construct mijn project en gegevens gebruikt om mijn aanvraag te behandelen.", send: "Project versturen",
    sent: "Bedankt! Uw project is verstuurd. We nemen snel contact met u op.", error: "Versturen mislukt. Probeer opnieuw of bel ons.", required: "Vul naam, e-mail of telefoon in en geef toestemming.",
    checklist: "Renovatie-checklist", checks: ["Foto's van elke ruimte gemaakt", "Plannen of afmetingen verzameld", "Budget en prioriteiten bepaald", "Vergunningsplicht nagevraagd bij de gemeente", "Premies en leningen bekeken", "Planning en tijdelijk wonen bedacht"],
    tools: { calc: "Renovatiecalculator", check: "Renovatiecheck", ai: "Ontwerpstudio" }, items: "items",
  },
  fr: {
    name: "Nom de votre projet", namePh: "Ex. : Rénovation maison mitoyenne Hasselt", area: "Surface (m²)", empty: "Votre projet est encore vide.", emptyText: "Utilisez les outils et cliquez sur « Enregistrer dans mon projet ». Tout se retrouve ici.",
    start: "Commencer par", note: "Ajouter une note", notePh: "Ex. : grenier plus tard en bureau, budget max. 60.000 €…", room: "Pièce (facultatif)", add: "Ajouter", noteTitle: "Note",
    print: "Imprimer / PDF", clear: "Tout effacer", confirmClear: "Cliquez encore pour tout effacer",
    sendTitle: "Envoyez votre projet à ARLY Construct", sendText: "Avec votre accord, nous recevons vos choix, calculs et designs en un seul dossier. Nous vous contactons pour une visite.",
    yourName: "Nom", email: "E-mail", phone: "Téléphone", consent: "J'accepte qu'ARLY Construct utilise mon projet et mes données pour traiter ma demande.", send: "Envoyer le projet",
    sent: "Merci ! Votre projet a été envoyé. Nous vous contactons rapidement.", error: "Échec de l'envoi. Réessayez ou appelez-nous.", required: "Indiquez nom, e-mail ou téléphone et donnez votre accord.",
    checklist: "Check-list rénovation", checks: ["Photos de chaque pièce prises", "Plans ou dimensions rassemblés", "Budget et priorités fixés", "Permis vérifié auprès de la commune", "Primes et prêts consultés", "Planning et logement temporaire prévus"],
    tools: { calc: "Calculateur", check: "Check-up", ai: "Studio de design" }, items: "éléments",
  },
  en: {
    name: "Project name", namePh: "E.g. Terraced house renovation, Hasselt", area: "Floor area (m²)", empty: "Your project is still empty.", emptyText: "Use the tools and click ‘Save to my project’. Everything comes together here.",
    start: "Start with", note: "Add a note", notePh: "E.g. attic as an office later, budget max. €60,000…", room: "Room (optional)", add: "Add", noteTitle: "Note",
    print: "Print / PDF", clear: "Clear all", confirmClear: "Click again to clear everything",
    sendTitle: "Send your project to ARLY Construct", sendText: "With your consent we receive your choices, calculations and designs as one file. We'll contact you to arrange a site visit.",
    yourName: "Name", email: "Email", phone: "Phone", consent: "I agree that ARLY Construct may use my project and details to handle my request.", send: "Send project",
    sent: "Thank you! Your project has been sent. We'll be in touch soon.", error: "Sending failed. Please try again or call us.", required: "Enter your name, email or phone and give consent.",
    checklist: "Renovation checklist", checks: ["Photos taken of every room", "Plans or measurements gathered", "Budget and priorities set", "Permit requirements checked with the council", "Grants and loans reviewed", "Schedule and temporary living arranged"],
    tools: { calc: "Cost calculator", check: "Renovation check", ai: "Design Studio" }, items: "items",
  },
};

export default function ProjectPlanner({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [p, setP] = useState<ProjectFile>({ name: "", entries: [], updatedAt: 0 });
  const [note, setNote] = useState("");
  const [noteRoom, setNoteRoom] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [checks, setChecks] = useState<boolean[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const load = () => setP(loadProject());
    load();
    try { setChecks(JSON.parse(localStorage.getItem("arly-checklist") ?? "[]")); } catch { /* ignore */ }
    return onProjectChange(load);
  }, []);

  const update = (patch: Partial<ProjectFile>) => { const next = { ...p, ...patch }; setP(next); saveProject(next); };
  const toggleCheck = (i: number) => { const n = [...checks]; n[i] = !n[i]; setChecks(n); localStorage.setItem("arly-checklist", JSON.stringify(n)); };

  async function send(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!String(fd.get("name")).trim() || (!String(fd.get("email")).trim() && !String(fd.get("phone")).trim()) || !fd.get("consent")) return setErr(t.required);
    setErr(null);
    const done = t.checks.filter((_, i) => checks[i]);
    fd.set("kind", "project");
    fd.set("lang", lang);
    fd.set("project", projectToText(p) + (done.length ? `\n\nChecklist ✓: ${done.join(", ")}` : ""));
    if (p.area) fd.set("area", String(p.area));
    // Attach design concepts as images so the team sees them in the email.
    let n = 0;
    for (const entry of p.entries) for (const img of entry.images ?? []) {
      if (n >= 6) break;
      const blob = await (await fetch(img)).blob();
      fd.append("files", new File([blob], `ontwerp-${++n}.jpg`, { type: "image/jpeg" }));
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      setStatus(res.ok ? "ok" : "error");
    } catch { setStatus("error"); }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-5">
        <Panel className="grid gap-4 sm:grid-cols-[1fr_160px]">
          <Field label={t.name}><input className="field" value={p.name} placeholder={t.namePh} onChange={(e) => update({ name: e.target.value })} /></Field>
          <Field label={t.area}><input className="field" type="number" min={0} value={p.area ?? ""} onChange={(e) => update({ area: Number(e.target.value) || undefined })} /></Field>
        </Panel>

        {p.entries.length === 0 ? (
          <Panel className="text-center">
            <p className="font-display text-[24px]">{t.empty}</p>
            <p className="mx-auto mt-2 max-w-md text-muted">{t.emptyText}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="w-full text-[13px] font-semibold text-muted">{t.start}</span>
              <a href={localizePath("/tools/kostencalculator", lang)} className="btn-ghost !py-2.5 text-[14px]"><Calculator className="size-4" />{t.tools.calc}</a>
              <a href={localizePath("/tools/renovatiecheck", lang)} className="btn-ghost !py-2.5 text-[14px]"><ClipboardCheck className="size-4" />{t.tools.check}</a>
              <a href={localizePath("/tools/ontwerpstudio", lang)} className="btn-ghost !py-2.5 text-[14px]"><PenTool className="size-4" />{t.tools.ai}</a>
            </div>
          </Panel>
        ) : (
          <ul className="space-y-3">
            {p.entries.map((e) => {
              const Icon = ICON[e.kind] ?? StickyNote;
              return (
                <li key={e.id} className="card flex gap-4 p-5 break-inside-avoid">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink text-oak"><Icon className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[16.5px] font-semibold">{e.title}{e.room && e.kind !== "design" ? <span className="font-normal text-muted"> · {e.room}</span> : null}</p>
                    <ul className="mt-1.5 space-y-0.5 text-[14px] text-muted">{e.lines.map((l, i) => <li key={i}>{l}</li>)}</ul>
                    {e.images && e.images.length > 0 && (
                      <div className="mt-3 flex gap-2">{e.images.map((src, i) => <img key={i} src={src} alt="" className="h-24 w-32 rounded-lg object-cover" />)}</div>
                    )}
                  </div>
                  <button type="button" onClick={() => removeEntry(e.id)} aria-label="Delete" className="no-print self-start rounded-lg p-2 text-muted hover:bg-sand hover:text-warn"><Trash2 className="size-4" /></button>
                </li>
              );
            })}
          </ul>
        )}

        <Panel className="no-print">
          <p className="field-label">{t.note}</p>
          <div className="grid gap-2 sm:grid-cols-[1fr_180px_auto]">
            <input className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.notePh} />
            <input className="field" value={noteRoom} onChange={(e) => setNoteRoom(e.target.value)} placeholder={t.room} />
            <button type="button" className="btn-ink" disabled={!note.trim()} onClick={() => { addEntry({ kind: "note", title: t.noteTitle, room: noteRoom || undefined, lines: [note.trim()] }); setNote(""); setNoteRoom(""); }}>
              <Plus className="size-4" />{t.add}
            </button>
          </div>
        </Panel>

        <div className="no-print flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className="btn-ghost" disabled={!p.entries.length}><Printer className="size-4" />{t.print}</button>
          {p.entries.length > 0 && (
            <button type="button" onClick={() => { if (confirm) { update({ entries: [] }); setConfirm(false); } else setConfirm(true); }} className="btn-ghost !text-warn">
              <Trash2 className="size-4" />{confirm ? t.confirmClear : t.clear}
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
        <Panel>
          <p className="flex items-center gap-2 font-display text-[22px]"><ListChecks className="size-5 text-brass" />{t.checklist}</p>
          <ul className="mt-4 space-y-2">
            {t.checks.map((c, i) => (
              <li key={c}><label className="flex cursor-pointer items-start gap-3 text-[14.5px]"><input type="checkbox" checked={!!checks[i]} onChange={() => toggleCheck(i)} className="mt-0.5 size-5 accent-[var(--color-brass)]" />{c}</label></li>
            ))}
          </ul>
        </Panel>
        <div className="no-print rounded-[var(--radius-card)] bg-ink p-6 text-white sm:p-7">
          {status === "ok" ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center"><CheckCircle2 className="size-10 text-[#8fd3a8]" /><p>{t.sent}</p></div>
          ) : (
            <form onSubmit={send} className="relative space-y-3">
              <Honeypot />
              <p className="font-display text-[22px] leading-tight">{t.sendTitle}</p>
              <p className="text-[14px] text-white/65">{t.sendText}</p>
              <input name="name" className="field" placeholder={`${t.yourName} *`} autoComplete="name" />
              <input name="email" type="email" className="field" placeholder={t.email} autoComplete="email" />
              <input name="phone" type="tel" className="field" placeholder={t.phone} autoComplete="tel" />
              <label className="flex cursor-pointer items-start gap-3 text-[13px] text-white/70"><input type="checkbox" name="consent" value="yes" className="mt-0.5 size-5 accent-[var(--color-brass)]" />{t.consent}</label>
              {(err || status === "error") && <p className="text-[13.5px] text-[#f0a37c]">{err ?? t.error}</p>}
              <button type="submit" disabled={status === "sending" || !p.entries.length} className="btn-brass w-full">
                {status === "sending" ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-4" />}{t.send}{p.entries.length ? ` (${p.entries.length} ${t.items})` : ""}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
