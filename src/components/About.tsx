import { MapPin, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import { experience, education, skills } from '../data/experience'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-num font-mono text-sm text-ink-dim mb-3" data-num="01 /">
            About me
          </p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4">
            Building for real people, not just for demos
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-12 mt-12">
          <Reveal delay={0.1} className="lg:col-span-2">
            <p className="text-ink-dim leading-relaxed mb-6">
              Frontend Engineer and Digital Innovation Enthusiast with
              experience building scalable, user-focused web applications
              using React, Next.js, TypeScript, and modern frontend
              technologies. Skilled in developing responsive digital
              platforms, integrating APIs, and delivering high-performance
              user experiences across real-world applications.
            </p>
            <p className="text-ink-dim leading-relaxed mb-6">
              I've collaborated within cross-functional teams to ship
              AI-powered applications, real-time communication systems, and
              data-driven platforms — always with an eye on accessibility,
              communication, and operational efficiency.
            </p>
            <p className="text-ink-dim leading-relaxed mb-8">
              Currently expanding my expertise into full-stack architecture,
              AI systems, and scalable digital infrastructure.
            </p>

            <div className="flex items-center gap-2 text-sm text-ink-dim mb-2">
              <MapPin size={16} className="text-signal-soft" />
              Ibadan, Oyo, Nigeria
            </div>
            <div className="rounded-xl border border-surface-line bg-surface-panel px-5 py-4">
              <p className="font-mono text-xs text-ink-dim uppercase tracking-wider mb-1">
                Education
              </p>
              <p className="text-ink font-medium">{education.school}</p>
              <p className="text-sm text-ink-dim">
                {education.degree} · {education.period}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-3">
            <div className="grid sm:grid-cols-2 gap-5 mb-12">
              {Object.entries(skills).map(([category, items]) => (
                <div
                  key={category}
                  className="rounded-xl border border-surface-line bg-surface-panel p-5"
                >
                  <p className="font-mono text-xs text-signal-soft uppercase tracking-wider mb-3">
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface text-ink-dim border border-surface-line"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs text-signal-soft uppercase tracking-wider mb-5">
              Experience
            </p>
            <div className="relative pl-6 border-l border-surface-line space-y-10">
              {experience.map((exp) => (
                <div key={exp.role + exp.org} className="relative">
                  <span className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-signal border-4 border-surface" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-display font-medium text-lg text-ink">
                      {exp.role} · {exp.org}
                    </h3>
                    <span className="font-mono text-xs text-ink-dim">{exp.period}</span>
                  </div>
                  <p className="text-xs text-ink-dim mb-3">{exp.location}</p>
                  <ul className="space-y-1.5 mb-3">
                    {exp.points.map((point) => (
                      <li key={point} className="text-sm text-ink-dim leading-relaxed pl-4 relative">
                        <span className="absolute left-0 top-[0.6em] w-1.5 h-1.5 rounded-full bg-surface-line" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {exp.links && (
                    <div className="flex flex-wrap gap-3">
                      {exp.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-signal-soft hover:text-ember transition-colors"
                        >
                          {link.label}
                          <ExternalLink size={12} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
