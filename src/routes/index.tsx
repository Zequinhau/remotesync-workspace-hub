import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Home, MessageSquare, Users, Folder, Briefcase, Bell, User, Paperclip, Send, CheckCheck, Hash,
  MessagesSquare, FileText, Network, Building2, Crown, LayoutGrid, Zap, ShieldCheck, Mail, FolderOpen,
  Wrench, Sparkles, Search, ArrowRight, Plus, Minus, X, Check, Layers, Download, Target, Eye, Heart,
  TriangleAlert, Cpu,
} from "lucide-react";
import { useSettings } from "@/lib/settings";
import { CONTACT_EMAIL, DOWNLOAD_URL, DOWNLOAD_FILENAME } from "@/lib/i18n";
import { Header, Footer, BtnPrimary, BtnGhost, ColorPicker, useReveal, BTN_GHOST } from "@/components/site/Shell";
import { cn } from "@/lib/utils";

const TITLE = "RemoteSync App | Comunicação eficiente em um só lugar";
const DESC = "O RemoteSync centraliza a comunicação interna, documentos e conexões profissionais em um único ambiente, conectando empresas, equipes e freelancers.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const r = (n: number) => Math.round(n * 100) / 100;

const FILES = [
  { ext: "PDF", hue: 25 }, { ext: "PNG", hue: 200 }, { ext: "JPG", hue: 330 },
  { ext: "XLSX", hue: 150 }, { ext: "DOCX", hue: 255 }, { ext: "ZIP", hue: 75 },
];

function FileChip({ ext, hue, small }: { ext: string; hue: number; small?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-lg border border-border bg-card font-mono font-bold", small ? "px-2 py-1 text-[10px]" : "px-3 py-2 text-xs")}>
      <span className="size-2 rounded-sm" style={{ background: `oklch(0.7 0.16 ${hue})` }} />
      {ext}
    </span>
  );
}

function SectionHead({ eyebrow, title, p, center = true }: { eyebrow?: string; title: string; p?: string; center?: boolean }) {
  return (
    <div className={cn("reveal mb-12 max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {p && <p className="mt-4 text-lg text-muted-foreground">{p}</p>}
    </div>
  );
}

function Card({ icon: Icon, title, text, i = 0 }: { icon: React.ElementType; title: string; text: string; i?: number }) {
  return (
    <div className="reveal group rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow" style={{ transitionDelay: `${i * 60}ms` }}>
      <div className="mb-4 grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground transition group-hover:bg-gradient-brand group-hover:text-primary-foreground">
        <Icon size={20} />
      </div>
      <h3 className="mb-1.5 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

function Mockup() {
  const { t } = useSettings();
  const navIcons = [Home, MessageSquare, Users, Folder, Briefcase, Bell, User];
  return (
    <div className="relative" aria-label="Interface do RemoteSync" role="img">
      <div className="orb -right-10 top-10 size-72 bg-primary" />
      <div className="orb -left-10 bottom-0 size-60 bg-electric" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-glow">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-destructive/70" /><span className="size-2.5 rounded-full bg-muted-foreground/40" /><span className="size-2.5 rounded-full bg-success/70" />
          <span className="ml-3 text-[11px] text-muted-foreground">RemoteSync</span>
        </div>
        <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[52px_150px_1fr]">
          <div className="flex flex-col items-center gap-2 border-r border-border bg-background/60 py-3">
            {navIcons.map((I, i) => (
              <span key={i} title={t.mock.nav[i]} className={cn("grid size-9 place-items-center rounded-xl", i === 1 ? "bg-gradient-brand text-primary-foreground" : "text-muted-foreground")}><I size={16} /></span>
            ))}
          </div>
          <div className="hidden border-r border-border p-3 sm:block">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t.mock.sectors}</p>
            {t.mock.sectorList.map((s, i) => (
              <div key={s} className={cn("mb-1 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs", i === 0 ? "bg-accent text-accent-foreground font-semibold" : "text-muted-foreground")}>
                <Hash size={12} /> <span className="truncate">{s}</span>
                {i === 2 && <span className="ml-auto rounded-full bg-primary px-1.5 text-[9px] font-bold text-primary-foreground">3</span>}
              </div>
            ))}
            <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t.mock.files}</p>
            <div className="flex flex-wrap gap-1">{FILES.map((f) => <FileChip key={f.ext} {...f} small />)}</div>
          </div>
          <div className="flex min-h-[340px] flex-col">
            <div className="flex items-center gap-2 border-b border-border px-4 py-2.5 text-sm font-semibold"><Hash size={14} className="text-primary" />{t.mock.channel}</div>
            <div className="flex-1 space-y-3 p-4 text-xs">
              <Msg name="Carlos" c="var(--electric)" text={t.mock.m1}><div className="mt-1.5 flex items-center gap-2 rounded-lg border border-border bg-card p-2"><FileChip ext="PDF" hue={25} small /><span className="text-muted-foreground">relatorio-mensal.pdf</span></div></Msg>
              <Msg name="Ana" c="var(--primary)" text={t.mock.m2} read={t.mock.read} />
              <Msg name="Carlos" c="var(--electric)" text={t.mock.m3}><div className="mt-1.5 flex items-center gap-2 rounded-lg border border-border bg-card p-2"><FileChip ext="XLSX" hue={150} small /><span className="text-muted-foreground">planilha.xlsx</span></div></Msg>
              <p className="flex items-center gap-1.5 text-[11px] italic text-muted-foreground"><span className="flex gap-0.5"><span className="size-1 animate-pulse rounded-full bg-muted-foreground" /><span className="size-1 animate-pulse rounded-full bg-muted-foreground" /></span>{t.mock.typing}</p>
            </div>
            <div className="m-3 flex items-center gap-2 rounded-xl border border-border bg-background/60 p-1.5">
              <span className="grid size-8 place-items-center rounded-lg text-muted-foreground" aria-label={t.mock.attach}><Paperclip size={15} /></span>
              <span className="flex-1 text-xs text-muted-foreground">{t.mock.placeholder}</span>
              <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand text-primary-foreground" aria-label={t.mock.send}><Send size={14} /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Msg({ name, c, text, read, children }: { name: string; c: string; text: string; read?: string; children?: React.ReactNode }) {
  return (
    <div className="flex gap-2">
      <span className="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-bold text-primary-foreground" style={{ background: c }}>{name[0]}</span>
      <div className="min-w-0">
        <p className="font-semibold">{name} <span className="font-normal text-muted-foreground">09:{name === "Ana" ? "14" : "12"}</span></p>
        <p className="text-muted-foreground">{text}</p>
        {children}
        {read && <p className="mt-1 flex items-center gap-1 text-[10px] text-electric"><CheckCheck size={12} />{read}</p>}
      </div>
    </div>
  );
}

function Index() {
  const { t } = useSettings();
  useReveal();
  const [faq, setFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:pt-20">
            <div className="reveal">
              <span className="inline-flex rounded-full border border-primary/40 bg-accent/50 px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-accent-foreground">{t.hero.badge}</span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
                {t.hero.h1a} <span className="text-gradient">{t.hero.h1b}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t.hero.p}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BtnPrimary href={DOWNLOAD_URL} download={DOWNLOAD_FILENAME}><Download size={18} />{t.nav.download}</BtnPrimary>
                <BtnGhost href="#plataforma">{t.hero.cta2}<ArrowRight size={18} /></BtnGhost>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">{t.hero.info}</p>
            </div>
            <div className="reveal floaty"><Mockup /></div>
          </div>
        </section>

        {/* WHAT */}
        <section id="plataforma" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHead title={t.what.title} p={t.what.p} />
          <div className="grid gap-5 md:grid-cols-3">
            {t.what.pillars.map(([a, b], i) => <Card key={a} icon={[MessagesSquare, FileText, Network][i]} title={a} text={b} i={i} />)}
          </div>
        </section>

        {/* PROBLEM */}
        <section className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
            <SectionHead center={false} title={t.problem.title} p={t.problem.p} />
            <div className="reveal relative mx-auto aspect-square w-full max-w-md">
              <svg className="absolute inset-0 size-full" viewBox="0 0 400 400" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
                  return <line key={i} x1={200} y1={200} x2={r(200 + Math.cos(a) * 150)} y2={r(200 + Math.sin(a) * 150)} stroke="var(--primary)" strokeOpacity=".4" strokeDasharray="4 6" />;
                })}
              </svg>
              {t.problem.sources.map((s, i) => {
                const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
                const Icon = [MessageSquare, Mail, FileText, FolderOpen, Folder, Wrench][i];
                return (
                  <div key={s} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1" style={{ left: `${r(50 + Math.cos(a) * 37.5)}%`, top: `${r(50 + Math.sin(a) * 37.5)}%` }}>
                    <span className="grid size-12 place-items-center rounded-xl border border-border bg-card text-muted-foreground"><Icon size={20} /></span>
                    <span className="text-xs text-muted-foreground">{s}</span>
                  </div>
                );
              })}
              <div className="absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-gradient-brand text-center font-display text-lg font-extrabold text-primary-foreground shadow-glow">RemoteSync</div>
              <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-semibold"><span className="text-muted-foreground">{t.problem.a}</span> → <span className="text-gradient">{t.problem.b}</span></p>
            </div>
          </div>
        </section>

        {/* BUSINESS */}
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHead eyebrow={t.biz.eyebrow} title={t.biz.title} p={t.biz.p} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.biz.cards.map(([a, b], i) => <Card key={a} icon={[MessagesSquare, FileText, Crown, LayoutGrid, Zap, Layers][i]} title={a} text={b} i={i} />)}
          </div>
        </section>

        {/* FREELANCERS */}
        <section id="freelancers" className="relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-gradient-brand opacity-[0.08]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow={t.free.eyebrow} title={t.free.title} p={t.free.p} />
            <div className="reveal mx-auto mb-14 flex max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row">
              {t.free.flow.map((f, i) => (
                <div key={f} className="flex flex-col items-center gap-3 sm:flex-row">
                  <div className={cn("flex items-center gap-2 rounded-2xl border px-5 py-4 font-semibold", i === 1 ? "border-transparent bg-gradient-brand text-primary-foreground shadow-glow" : "border-border bg-card")}>
                    {[<User key="u" size={18} />, <Sparkles key="s" size={18} />, <Building2 key="b" size={18} />][i]}{f}
                  </div>
                  {i < 2 && <ArrowRight className="rotate-90 text-primary sm:rotate-0" />}
                </div>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.free.cards.map(([a, b], i) => <Card key={a} icon={[Briefcase, Search, MessageSquare, Network][i]} title={a} text={b} i={i} />)}
            </div>
          </div>
        </section>

        {/* DOCUMENTS */}
        <section id="documentos" className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <div className="reveal relative mx-auto grid aspect-square w-full max-w-md place-items-center">
            {FILES.map((f, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <div key={f.ext} className="converge absolute" style={{ "--x": `${r(Math.cos(a) * 160)}px`, "--y": `${r(Math.sin(a) * 160)}px`, animationDelay: `${i * 0.6}s` } as React.CSSProperties}>
                  <FileChip {...f} />
                </div>
              );
            })}
            <div className="relative grid size-36 place-items-center rounded-3xl border border-border bg-card shadow-glow">
              <Folder size={48} className="text-primary" />
            </div>
          </div>
          <div>
            <SectionHead center={false} title={t.docs.title} p={t.docs.p} />
            <div className="reveal flex flex-wrap gap-2">{FILES.map((f) => <FileChip key={f.ext} {...f} />)}</div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="recursos" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
            <SectionHead title={t.feat.title} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.feat.cards.map(([a, b], i) => <Card key={a} icon={[MessagesSquare, FileText, LayoutGrid, Network, Briefcase, Building2][i]} title={a} text={b} i={i} />)}
            </div>
          </div>
        </section>

        {/* PROJECT */}
        <section id="projeto" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
            <SectionHead eyebrow={t.proj.eyebrow} title={t.proj.title} p={t.proj.p} />
            <div className="reveal mx-auto mb-10 max-w-3xl rounded-2xl border border-primary/40 bg-accent p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{t.proj.idea.label}</p>
              <p className="mt-2 text-lg font-semibold leading-relaxed text-accent-foreground">{t.proj.idea.text}</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {t.proj.items.map(([a, b, c, h], i) => {
                const Icon = [Target, TriangleAlert, Cpu][i];
                return (
                  <div key={a} className="reveal group flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow" style={{ transitionDelay: `${i * 60}ms` }}>
                    <span className="mb-4 grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground transition group-hover:bg-gradient-brand group-hover:text-primary-foreground"><Icon size={20} /></span>
                    <h3 className="mb-1.5 text-lg font-semibold">{a}</h3>
                    <p className="mb-5 text-sm text-muted-foreground">{b}</p>
                    <Link to="/projeto" hash={h} className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">{c}<ArrowRight size={16} /></Link>
                  </div>
                );
              })}
            </div>
            <div className="reveal mt-10 text-center">
              <Link to="/projeto" className={cn(BTN_GHOST)}>{t.proj.btn}<ArrowRight size={18} /></Link>
            </div>
          </div>
        </section>

        {/* MVV */}
        <section id="quem-somos" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <SectionHead title={t.mvv.title} />
          <div className="grid gap-5 lg:grid-cols-3">
            <MvvCard icon={Target} title={t.mvv.mission}><p>{t.mvv.missionT}</p></MvvCard>
            <MvvCard icon={Eye} title={t.mvv.vision}><p>{t.mvv.visionT}</p></MvvCard>
            <MvvCard icon={Heart} title={t.mvv.values}>
              <ul className="space-y-3">{t.mvv.valuesL.map((v) => <li key={v} className="flex items-center gap-2 font-semibold text-foreground"><span className="size-2 rounded-full bg-gradient-brand" />{v}</li>)}</ul>
            </MvvCard>
          </div>
        </section>

        {/* SECURITY */}
        <section id="seguranca" className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
            <div>
              <SectionHead center={false} title={t.sec.title} p={t.sec.p} />
              <ul className="reveal space-y-3">{t.sec.points.map((p) => <li key={p} className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground"><Check size={16} /></span>{p}</li>)}</ul>
            </div>
            <div className="reveal relative mx-auto grid aspect-square w-full max-w-sm place-items-center" aria-hidden="true">
              {[100, 78, 56].map((s, i) => <div key={s} className="absolute rounded-full border border-primary/30" style={{ width: `${s}%`, height: `${s}%`, opacity: 0.5 + i * 0.2 }} />)}
              {[0, 1, 2, 3].map((i) => <span key={i} className="absolute size-3 rounded-full bg-electric" style={{ left: `${r(50 + Math.cos(i * 1.57 + 0.6) * 39)}%`, top: `${r(50 + Math.sin(i * 1.57 + 0.6) * 39)}%` }} />)}
              <div className="grid size-28 place-items-center rounded-3xl bg-gradient-brand text-primary-foreground shadow-glow"><ShieldCheck size={52} /></div>
            </div>
          </div>
        </section>

        {/* PERSONALIZATION */}
        <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <SectionHead title={t.pers.title} p={t.pers.p} />
          <div className="reveal flex flex-col items-center gap-3">
            <ColorPicker big className="justify-center" />
            <p className="text-sm text-muted-foreground">{t.pers.hint}</p>
          </div>
        </section>

        {/* HOW */}
        <section id="como-funciona" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
            <SectionHead title={t.how.title} p={t.how.flow.join(" → ")} />
            <ol className="grid gap-5 md:grid-cols-3">
              {t.how.steps.map(([a, b], i) => (
                <li key={a} className="reveal relative rounded-2xl border border-border bg-card p-7" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="text-gradient font-display text-5xl font-extrabold">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-semibold">{a}</h3>
                  <p className="mt-2 text-muted-foreground">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead title={t.ben.title} />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="reveal rounded-2xl border border-border bg-card p-7">
              <h3 className="mb-5 text-lg font-semibold text-muted-foreground">{t.ben.before}</h3>
              <ul className="space-y-3">{t.ben.beforeL.map((x) => <li key={x} className="flex items-center gap-3 text-muted-foreground"><X size={18} className="text-destructive" />{x}</li>)}</ul>
            </div>
            <div className="reveal rounded-2xl border border-primary/50 bg-card p-7 shadow-glow">
              <h3 className="mb-5 text-lg font-semibold text-gradient">{t.ben.after}</h3>
              <ul className="space-y-3">{t.ben.afterL.map((x) => <li key={x} className="flex items-center gap-3"><Check size={18} className="text-success" />{x}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="download" className="px-4 sm:px-6">
          <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-brand px-6 py-16 text-center text-primary-foreground sm:px-12">
            <div className="bg-grid absolute inset-0 opacity-40" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-3xl font-extrabold sm:text-5xl">{t.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg opacity-90">{t.cta.p}</p>
              <a href={DOWNLOAD_URL} download={DOWNLOAD_FILENAME} className="mt-8 inline-flex min-h-14 items-center gap-2 rounded-2xl bg-background px-8 py-4 text-lg font-extrabold text-foreground transition hover:-translate-y-0.5"><Download size={20} />{t.cta.btn}</a>
              <p className="mt-4 text-sm opacity-80">{t.cta.note}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
          <SectionHead title={t.faq.title} />
          <div className="space-y-3">
            {t.faq.items.map(([q, a], i) => (
              <div key={q} className="reveal rounded-2xl border border-border bg-card">
                <h3>
                  <button id={`faq-b-${i}`} aria-expanded={faq === i} aria-controls={`faq-p-${i}`} onClick={() => setFaq(faq === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                    {q}{faq === i ? <Minus size={18} className="shrink-0 text-primary" /> : <Plus size={18} className="shrink-0" />}
                  </button>
                </h3>
                <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} hidden={faq !== i} className="px-5 pb-5 text-muted-foreground">
                  {i === t.faq.items.length - 1 ? <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline">{a}</a> : a}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL */}
        <section className="mx-auto max-w-4xl px-4 pb-24 text-center sm:px-6">
          <div className="reveal">
            <h2 className="text-3xl font-extrabold sm:text-5xl">{t.final.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.final.p}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <BtnPrimary href={DOWNLOAD_URL} download={DOWNLOAD_FILENAME}><Download size={18} />{t.nav.download}</BtnPrimary>
              <BtnGhost href={`mailto:${CONTACT_EMAIL}`}><Mail size={18} />{t.final.talk}</BtnGhost>
            </div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-block text-sm text-muted-foreground hover:text-primary">{CONTACT_EMAIL}</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function MvvCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="reveal rounded-2xl border border-border bg-card p-7 text-muted-foreground">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-gradient-brand text-primary-foreground"><Icon size={20} /></span>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  );
}
