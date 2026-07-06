import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import profile from '../assets/profile.png'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 md:px-10 overflow-hidden"
    >
      {/* ambient background grid, purely decorative */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--c-ink)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-ink)) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-signal/20 blur-[120px] pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center w-full">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="font-mono text-sm text-signal-soft tracking-widest uppercase mb-5"
          >
            Frontend Engineer
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display font-semibold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6"
          >
            Hi, I'm George
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-signal to-ember">
              Michael Victor
            </span>
          </motion.h1>

          <motion.p variants={item} className="text-ink-dim text-lg leading-relaxed max-w-md mb-8">
            I build fast, accessible, user-focused web applications with
            React, Next.js and TypeScript — turning designs into real
            products people enjoy using.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-10">
            <button
              onClick={() =>
                document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-surface hover:bg-signal-soft transition-colors"
            >
              View my work
            </button>
            <button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 rounded-full border border-surface-line px-6 py-3 text-sm font-medium text-ink hover:border-signal hover:text-signal-soft transition-colors"
            >
              Get in touch
            </button>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-5">
            <a
              href="https://github.com/GeorgeMichael13"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-ink-dim hover:text-signal-soft transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/michael-george-3a52013b5"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-ink-dim hover:text-signal-soft transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:michaelgeo1324@gmail.com"
              aria-label="Email"
              className="text-ink-dim hover:text-signal-soft transition-colors"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* rotating conic ring, the hero's signature element */}
            <div
              className="absolute -inset-4 rounded-full opacity-70 animate-spin-slow"
              style={{
                background:
                  'conic-gradient(from 0deg, #7C5CFC, #FF6B4A, #7C5CFC, transparent, #7C5CFC)',
                WebkitMaskImage:
                  'radial-gradient(closest-side, transparent calc(100% - 10px), black calc(100% - 8px))',
                maskImage:
                  'radial-gradient(closest-side, transparent calc(100% - 10px), black calc(100% - 8px))',
              }}
            />

            {/* floating photo */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-3 rounded-full overflow-hidden border-4 border-surface bg-surface-panel"
            >
              <img
                src={profile}
                alt="Portrait of George Michael Victor"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* floating tech badges */}
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="absolute -left-6 top-8 bg-surface-panel border border-surface-line rounded-xl px-3 py-1.5 text-xs font-mono text-signal-soft shadow-lg"
            >
              React
            </motion.span>
            <motion.span
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -right-4 top-1/3 bg-surface-panel border border-surface-line rounded-xl px-3 py-1.5 text-xs font-mono text-ember shadow-lg"
            >
              TypeScript
            </motion.span>
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              className="absolute left-2 -bottom-4 bg-surface-panel border border-surface-line rounded-xl px-3 py-1.5 text-xs font-mono text-signal-soft shadow-lg"
            >
              Next.js
            </motion.span>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-dim hover:text-signal-soft transition-colors"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  )
}
