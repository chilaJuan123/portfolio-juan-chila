"use client";

import { useState } from "react";
import { ExternalLink, Layers } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { PortfolioContent, ProjectItem } from "@/types/portfolio";
import { ProjectModal } from "@/components/interactive/ProjectModal";

interface ProjectsSectionProps {
  section: PortfolioContent["projectsSection"];
}

export function ProjectsSection({ section }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="border-b border-zinc-800/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white">{section.title}</h2>
          <p className="mt-2 text-zinc-400">{section.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {section.items.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition hover:border-cyan-500/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-cyan-400">{project.category}</span>
                  <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{project.summary}</p>

                <div className="mt-4 space-y-2 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3.5 text-xs text-zinc-400">
                  <p>
                    <strong className="text-zinc-200">Impacto: </strong>
                    {project.impact}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/25"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{section.viewArchitectureBtn}</span>
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>{section.viewRepoBtn}</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{section.viewLiveBtn}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        labels={section.modalLabels}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}