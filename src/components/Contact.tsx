import { Mail, Phone, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const contactMethods = [
  {
    label: 'Email',
    value: 'michaelgeo1324@gmail.com',
    href: 'mailto:michaelgeo1324@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '0706 938 8250',
    href: 'tel:+2347069388250',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'michael-george-3a52013b5',
    href: 'https://www.linkedin.com/in/michael-george-3a52013b5',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'GeorgeMichael13',
    href: 'https://github.com/GeorgeMichael13',
    icon: Github,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-num font-mono text-sm text-ink-dim mb-3" data-num="04 /">
            Contact
          </p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4 max-w-xl">
            Let's build something together
          </h2>
          <p className="text-ink-dim max-w-xl mb-12">
            Have a project in mind or an opportunity to discuss? Reach out
            through any of the channels below — I typically respond within a
            day.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {contactMethods.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex items-center justify-between gap-4 rounded-xl border border-surface-line bg-surface-panel p-6 hover:border-signal/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-signal/10 flex items-center justify-center group-hover:bg-signal/20 transition-colors shrink-0">
                    <c.icon size={18} className="text-signal-soft" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-ink-dim uppercase tracking-wider mb-0.5">
                      {c.label}
                    </p>
                    <p className="text-ink font-medium break-all">{c.value}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-ink-dim group-hover:text-signal-soft transition-colors shrink-0"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
