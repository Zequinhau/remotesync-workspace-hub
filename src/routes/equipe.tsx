import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Code2, HeartHandshake, BookOpen, Globe } from "lucide-react";
import { useSettings } from "@/lib/settings";
import { Header, Footer, useReveal } from "@/components/site/Shell";

const TITLE = "Equipe RemoteSync | Quem criou o app";
const DESC = "Conheça Isabela Caetano, Jennifer Michele, Miguel e David Emilio, a equipe por trás do RemoteSync.";

export const Route = createFileRoute("/equipe")({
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
  component: Team,
});

const ICONS = [Code2, HeartHandshake, BookOpen, Globe];

function Team() {
  const { t } = useSettings();
  useReveal();
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} />{t.team.back}</Link>
          <div className="reveal mb-14 max-w-2xl">
            <h1 className="text-4xl font-extrabold sm:text-5xl">{t.team.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{t.team.p}</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {t.team.members.map(([name, role, desc], i) => {
              const Icon = ICONS[i];
              const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("");
              return (
                <li key={name} className="reveal group rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="flex items-start gap-5">
                    <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-gradient-brand font-display text-2xl font-extrabold text-primary-foreground shadow-glow" aria-hidden="true">{initials}</span>
                    <div>
                      <h2 className="text-2xl font-bold">{name}</h2>
                      <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground"><Icon size={13} />{role}</p>
                      <p className="mt-3 text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
