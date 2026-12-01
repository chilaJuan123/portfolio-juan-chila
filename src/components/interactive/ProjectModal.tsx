"use client";

import { Cpu, Database, Server, Shield, X } from "lucide-react";
import { PortfolioContent, ProjectItem } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: PortfolioContent["projectsSection"]["modalLabels"];
  onClose: () => void;
}

export function ProjectModal({ project, labels, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <span className="font-mono text-xs text-cyan-400">{project.category}</span>
            <h3 id="modal-project-title" className="mt-1 text-xl font-bold text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm">
          <div>
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Cpu className="h-4 w-4" />
              <span>{labels.overview}</span>
            </h4>
            <p className="mt-2 leading-relaxed text-zinc-300">{project.architecture.overview}</p>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Shield className="h-4 w-4" />
              <span>{labels.security}</span>
            </h4>
            <ul className="mt-2 space-y-1.5 text-zinc-300">
              {project.architecture.securityControls.map((control) => (
                <li key={control} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{control}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Database className="h-4 w-4" />
              <span>{labels.dataFlow}</span>
            </h4>
            <ul className="mt-2 space-y-1.5 text-zinc-300">
              {project.architecture.dataFlow.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-800/90 bg-zinc-900/60 p-4">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
              <Server className="h-4 w-4 text-cyan-400" />
              <span>{labels.deployment}</span>
            </h4>
            <p className="mt-1.5 text-zinc-400">{project.architecture.deployment}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-zinc-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-700"
          >
            {labels.close}
          </button>
        </div>
      </div>
    </div>
  );
}