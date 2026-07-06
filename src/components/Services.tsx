import { Code2, LayoutGrid, Plug, Gauge, Layers, Smartphone, GitBranch, Zap } from 'lucide-react'
import Reveal from './Reveal'
import { services, type Service } from '../data/services'

const icons: Record<Service['icon'], typeof Code2> = {
  code: Code2,
  layout: LayoutGrid,
  plug: Plug,
  gauge: Gauge,
  layers: Layers,
  smartphone: Smartphone,
  'git-branch': GitBranch,
  zap: Zap,
}

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-10 bg-surface-panel/40">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="section-num font-mono text-sm text-ink-dim mb-3" data-num="02 /">
            Services
          </p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4 max-w-xl">
            What I can build for you
          </h2>
          <p className="text-ink-dim max-w-xl">
            From a single polished landing page to a full product frontend —
            here's where I add the most value.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {services.map((service, i) => {
            const Icon = icons[service.icon]
            return (
              <Reveal key={service.title} delay={i * 0.06}>
                <div className="group h-full rounded-xl border border-surface-line bg-surface p-6 hover:border-signal/50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-signal/10 flex items-center justify-center mb-5 group-hover:bg-signal/20 transition-colors">
                    <Icon size={18} className="text-signal-soft" />
                  </div>
                  <h3 className="font-display font-medium text-base text-ink mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-dim leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
