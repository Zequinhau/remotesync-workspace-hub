import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Accessibility, Menu, Moon, Sun, X, Mail } from "lucide-react";
import { useSettings, ACCENTS, FONT_SCALES, type Accent } from "@/lib/settings";
import { LANGS, CONTACT_EMAIL, DOWNLOAD_URL, DOWNLOAD_FILENAME, LOGIN_URL } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const ACCENT_SWATCH: Record<Accent, string> = {
  violet: "oklch(0.62 0.2 290)",
  blue: "oklch(0.62 0.2 255)",
  green: "oklch(0.62 0.17 155)",
  pink: "oklch(0.62 0.2 350)",
  orange: "oklch(0.68 0.17 50)",
  teal: "oklch(0.62 0.13 195)",
};

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold" aria-label="RemoteSync — início">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--electric)" />
            <stop offset="1" stopColor="var(--primary)" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#lg)" />
        <path d="M9 13a7 7 0 0 1 12-3M23 19a7 7 0 0 1-12 3" stroke="var(--primary-foreground)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M21 6v4h-4M11 26v-4h4" stroke="var(--primary-foreground)" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Remote<span className="text-gradient">Sync</span></span>
    </Link>
  );
}

export function BtnPrimary({ href, children, className, download }: { href: string; children: React.ReactNode; className?: string; download?: string }) {
  return (
    <a href={href} download={download} className={cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 py-2.5 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:brightness-110", className)}>
      {children}
    </a>
  );
}
export const BTN_GHOST = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card/40 px-5 py-2.5 font-semibold transition hover:-translate-y-0.5 hover:border-primary/60";

export function BtnGhost({ href, children, className, download }: { href: string; children: React.ReactNode; className?: string; download?: string }) {
  return (
    <a href={href} download={download} className={cn(BTN_GHOST, className)}>
      {children}
    </a>
  );
}

function A11yPanel({ onClose }: { onClose: () => void }) {
  const { t, lang, setLang, mode, setMode, accent, setAccent, scale, setScale } = useSettings();
  return (
    <div role="dialog" aria-label={t.a11y.title} className="absolute right-0 top-full mt-3 w-72 rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-glow">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-display font-semibold">{t.a11y.title}</p>
        <button onClick={onClose} aria-label={t.nav.close} className="rounded-md p-1 hover:bg-muted"><X size={16} /></button>
      </div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.a11y.lang}</p>
      <div className="mb-4 grid grid-cols-3 gap-1.5">
        {LANGS.map((l) => (
          <button key={l.id} onClick={() => setLang(l.id)} aria-pressed={lang === l.id} className={cn("rounded-lg border px-2 py-2 text-xs font-semibold", lang === l.id ? "border-primary bg-accent text-accent-foreground" : "border-border hover:bg-muted")}>{l.label}</button>
        ))}
      </div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.a11y.mode}</p>
      <div className="mb-4 grid grid-cols-2 gap-1.5">
        {(["dark", "light"] as const).map((m) => (
          <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m} className={cn("flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-sm font-semibold", mode === m ? "border-primary bg-accent text-accent-foreground" : "border-border hover:bg-muted")}>
            {m === "dark" ? <Moon size={14} /> : <Sun size={14} />} {m === "dark" ? t.a11y.dark : t.a11y.light}
          </button>
        ))}
      </div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.a11y.color}</p>
      <ColorPicker className="mb-4" />
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.a11y.font}</p>
      <div className="grid grid-cols-4 gap-1.5">
        {FONT_SCALES.map((s, i) => (
          <button key={s} onClick={() => setScale(s)} aria-pressed={scale === s} aria-label={`${t.a11y.font} ${Math.round(s * 100)}%`} className={cn("rounded-lg border py-2 font-bold", scale === s ? "border-primary bg-accent text-accent-foreground" : "border-border hover:bg-muted")} style={{ fontSize: `${12 + i * 2}px` }}>A</button>
        ))}
      </div>
      {accent && null}
    </div>
  );
}

export function ColorPicker({ className, big }: { className?: string; big?: boolean }) {
  const { accent, setAccent } = useSettings();
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {ACCENTS.map((a) => (
        <button key={a} onClick={() => setAccent(a)} aria-pressed={accent === a} aria-label={a}
          className={cn("rounded-full ring-offset-2 ring-offset-background transition hover:scale-110", big ? "size-12" : "size-8", accent === a && "ring-2 ring-foreground")}
          style={{ background: ACCENT_SWATCH[a] }} />
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [a11y, setA11y] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && (setA11y(false), setOpen(false));
    const c = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setA11y(false);
    window.addEventListener("keydown", k);
    document.addEventListener("mousedown", c);
    return () => { window.removeEventListener("keydown", k); document.removeEventListener("mousedown", c); };
  }, []);

  const links: [string, string][] = [
    ["/#inicio", t.nav.home], ["/#plataforma", t.nav.platform], ["/#recursos", t.nav.features],
    ["/#freelancers", t.nav.freelancers], ["/#seguranca", t.nav.security], ["/#como-funciona", t.nav.how], ["/#faq", t.nav.faq],
  ];

  return (
    <header className={cn("sticky top-0 z-50 transition-all", scrolled ? "glass border-b border-border" : "bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-1 xl:flex">
          {links.map(([h, l]) => <a key={h} href={h} className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground">{l}</a>)}
          <Link to="/projeto" className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>{t.nav.project}</Link>
          <Link to="/equipe" className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>{t.nav.team}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <div className="relative" ref={ref}>
            <button onClick={() => setA11y((v) => !v)} aria-expanded={a11y} aria-label={t.a11y.open} className="grid size-11 place-items-center rounded-xl border border-border hover:bg-muted">
              <Accessibility size={20} />
            </button>
            {a11y && <A11yPanel onClose={() => setA11y(false)} />}
          </div>
          <a href={LOGIN_URL} className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-muted sm:inline-flex">{t.nav.login}</a>
          <BtnPrimary href={DOWNLOAD_URL} download={DOWNLOAD_FILENAME} className="hidden text-sm sm:inline-flex">{t.nav.download}</BtnPrimary>
          <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? t.nav.close : t.nav.menu} className="grid size-11 place-items-center rounded-xl border border-border xl:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="glass border-t border-border xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {links.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">{l}</a>)}
            <Link to="/projeto" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">{t.nav.project}</Link>
            <Link to="/equipe" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium hover:bg-muted">{t.nav.team}</Link>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <BtnGhost href={LOGIN_URL}>{t.nav.login}</BtnGhost>
              <BtnPrimary href={DOWNLOAD_URL} download={DOWNLOAD_FILENAME}>{t.nav.download}</BtnPrimary>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useSettings();
  const hrefs = [["/#recursos", "/#plataforma", "/#documentos", "/#freelancers"], ["/#quem-somos", "/#quem-somos", "/#quem-somos", "/#quem-somos", "/equipe", "/projeto"], ["/#faq", `mailto:${CONTACT_EMAIL}`], ["#", "#"]];
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">{t.foot.slogan}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-flex items-center gap-2 text-sm hover:text-primary"><Mail size={16} />{CONTACT_EMAIL}</a>
        </div>
        {t.foot.cols.map(([title, items], ci) => (
          <div key={title}>
            <h2 className="mb-3 text-sm font-semibold">{title}</h2>
            <ul className="space-y-2">
              {items.map((it, i) => <li key={it}><a href={hrefs[ci][i] ?? "#"} className="text-sm text-muted-foreground hover:text-foreground">{it}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">{t.foot.rights}</p>
    </footer>
  );
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}
