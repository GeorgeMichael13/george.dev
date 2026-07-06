import type { Project } from '../data/projects'

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 h-8 bg-[#1B1F2B] border-b border-black/20">
      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
      <span className="ml-3 text-[10px] font-mono text-white/40 truncate">{url}</span>
    </div>
  )
}

export default function ProjectMockup({ project }: { project: Project }) {
  return (
    <div className="rounded-lg overflow-hidden border border-surface-line">
      <BrowserChrome url={project.live?.replace('https://', '') ?? project.title} />
      <div className="aspect-[400/220] bg-surface overflow-hidden">
        <img
          src={project.image}
          alt={`Screenshot of the ${project.title} live site`}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </div>
  )
}
