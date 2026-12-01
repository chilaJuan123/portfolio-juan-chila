import { ArrowRight, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PortfolioContent } from "@/types/portfolio";

interface HeroProps {
  content: PortfolioContent;
}

export function Hero({ content }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/70 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.12),transparent_45%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{content.hero.badge}</span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {content.hero.name}
        </h1>

        <p className="mt-3 flex items-center gap-2 font-mono text-lg font-medium text-cyan-400 sm:text-xl">
          <Terminal className="h-5 w-5" />
          <span>{content.hero.role}</span>
        </p>

        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
          <p>{content.hero.bioParagraph1}</p>
          <p className="text-zinc-400">{content.hero.bioParagraph2}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <span>{content.hero.ctaPrimary}</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
          >
            <span>{content.hero.ctaSecondary}</span>
          </a>

          <div className="flex items-center gap-2 pl-1">
            <a
              href={content.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-2.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={content.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-2.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${content.social.email}`}
              aria-label="Email"
              className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-2.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}