import { Award, Briefcase, Code2, GraduationCap } from "lucide-react";
import { PortfolioContent } from "@/types/portfolio";

interface ExperienceAndSkillsProps {
  experience: PortfolioContent["experienceSection"];
  skills: PortfolioContent["skillsSection"];
  certifications: PortfolioContent["certificationsSection"];
}

export function ExperienceAndSkills({
  experience,
  skills,
  certifications,
}: ExperienceAndSkillsProps) {
  return (
    <>
      {/* Experiencia */}
      <section id="experience" className="border-b border-zinc-800/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">{experience.title}</h2>
            <p className="mt-2 text-zinc-400">{experience.subtitle}</p>
          </div>

          <div className="mt-12 space-y-6">
            {experience.items.map((item) => (
              <div
                key={item.role}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                      <Briefcase className="h-5 w-5 text-cyan-400" />
                      <span>{item.role}</span>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-300">{item.organization}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-zinc-400">
                    <p>{item.period}</p>
                    <p>{item.location}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack Técnico */}
      <section id="skills" className="border-b border-zinc-800/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">{skills.title}</h2>
            <p className="mt-2 text-zinc-400">{skills.subtitle}</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {skills.categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6"
              >
                <h3 className="flex items-center gap-2 font-mono text-sm font-semibold text-cyan-400">
                  <Code2 className="h-4 w-4" />
                  <span>{cat.title}</span>
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educación y Certificaciones */}
      <section id="certifications" className="border-b border-zinc-800/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-white">{certifications.title}</h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-cyan-400">
                <GraduationCap className="h-4 w-4" />
                <span>{certifications.educationTitle}</span>
              </h3>
              <div className="mt-4 space-y-4">
                {certifications.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-400">{edu.period}</span>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                        {edu.status}
                      </span>
                    </div>
                    <h4 className="mt-2 font-semibold text-white">{edu.degree}</h4>
                    <p className="mt-1 text-sm text-zinc-400">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-cyan-400">
                <Award className="h-4 w-4" />
                <span>{certifications.title}</span>
              </h3>
              <div className="mt-4 space-y-3">
                {certifications.items.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/30 p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{cert.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {cert.issuer} · {cert.year}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                      {cert.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}