export default function Footer() {
  return (
    <footer className="border-t border-surface-line px-6 md:px-10 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display font-medium text-ink">
          George<span className="text-signal">.</span>dev
        </p>
        <p className="text-sm text-ink-dim font-mono">
          &copy; {new Date().getFullYear()} George Michael Victor. Built with React &amp; Tailwind.
        </p>
      </div>
    </footer>
  )
}
