import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Target, TriangleAlert, Cpu, Download } from "lucide-react";
import { useSettings } from "@/lib/settings";
import { DOWNLOAD_URL, DOWNLOAD_FILENAME } from "@/lib/i18n";
import { Header, Footer, useReveal, BTN_GHOST } from "@/components/site/Shell";
import { cn } from "@/lib/utils";

const TITLE = "Projeto RemoteSync | Objetivo, problema e tecnologias";
const DESC = "O objetivo geral do RemoteSync, o problema que identificamos nos profissionais iniciantes e as tecnologias usadas: Kotlin, HTML/CSS, Android Studio, GitHub, VSCode, Room e Flask.";

export const Route = createFileRoute("/projeto")({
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
  component: Project,
});

const ICONS = [Target, TriangleAlert, Cpu];

function Block({ i, title, text }: { i: number; title: string; text: string }) {
  const Icon = ICONS[i];
  return (
    <section id={["objetivo", "problema", "tecnologias"][i]} className="reveal scroll-mt-24 rounded-3xl border border-border bg-card p-7 sm:p-10">
      <div className="flex items-start gap-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow"><Icon size={22} /></span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">0{i + 1}</p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </div>
    </section>
  );
}

function Project() {
  const { t } = useSettings();
  useReveal();
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} />{t.proj.back}</Link>
          <div className="reveal mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">{t.proj.eyebrow}</p>
            <h1 className="text-4xl font-extrabold sm:text-5xl">{t.proj.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{t.proj.p}</p>
          </div>

          <div className="reveal mb-10 rounded-3xl border border-primary/40 bg-accent p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{t.proj.idea.label}</p>
            <p className="mt-3 text-xl font-semibold leading-relaxed text-accent-foreground sm:text-2xl">{t.proj.idea.text}</p>
          </div>

          <div className="space-y-5">
            <Block i={0} title={t.proj.objetivo.title} text={t.proj.objetivo.text} />
            <Block i={1} title={t.proj.problema.title} text={t.proj.problema.text} />
          </div>

          <section id="tecnologias" className="reveal mt-12 scroll-mt-24">
            <h2 className="text-2xl font-bold sm:text-3xl">{t.proj.tec.title}</h2>
            <p className="mt-3 text-muted-foreground">{t.proj.tec.p}</p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {t.proj.tec.groups.map(([group, items], i) => (
                <div key={group} className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-glow" style={{ transitionDelay: `${i * 60}ms` }}>
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground">{group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((it) => (
                      <li key={it} className={cn("rounded-xl border border-primary/40 bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground")}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="reveal mt-12 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className={cn(BTN_GHOST, "flex-1")}><ArrowLeft size={18} />{t.proj.back}</Link>
            <a href={DOWNLOAD_URL} download={DOWNLOAD_FILENAME} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 py-2.5 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"><Download size={18} />{t.nav.download}</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
