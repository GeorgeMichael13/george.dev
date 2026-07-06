import { ExternalLink, Github } from 'lucide-react'
import Reveal from './Reveal'
import ProjectMockup from './ProjectMockup'
import { projects } from '../data/projects'

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-num font-mono text-sm text-ink-dim mb-3" data-num="03 /">
            Portfolio
          </p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4 max-w-xl">
            A few things I've shipped
          </h2>
          <p className="text-ink-dim max-w-xl">
            A few of the products I've designed and built end to end.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <div className="h-full flex flex-col rounded-xl border border-surface-line bg-surface-panel overflow-hidden hover:border-signal/50 transition-colors">
                <ProjectMockup project={project} />

                <div className="p-6 flex flex-col flex-1">
                  <p className="font-mono text-xs text-signal-soft uppercase tracking-wider mb-1">
                    {project.tagline}
                  </p>
                  <h3 className="font-display font-medium text-xl text-ink mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-dim leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-1 rounded-md bg-surface text-ink-dim border border-surface-line"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-soft hover:text-ember transition-colors"
                      >
                        Live site <ExternalLink size={14} />
                      </a>
                    )}
                    {project.code?.map((c) => (
                      <a
                        key={c.url}
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-ink-dim hover:text-ink transition-colors"
                      >
                        <Github size={14} /> {c.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
