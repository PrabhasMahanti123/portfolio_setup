"use client"
import { projectsData } from "@/lib/data"
import { Github, ArrowUpRight } from "lucide-react"

export function ProjectsBento() {
  return (
    <section id="projects" className="py-24 relative z-20" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="projects-heading" className="text-3xl md:text-5xl font-bold">Featured Projects</h2>
          <p className="text-neutral-400 mt-4">Agent orchestration, grounded retrieval, and healthcare automation.</p>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projectsData.map(project => (
            <article key={project.id} className="flex flex-col rounded-3xl border border-white/15 bg-slate-950/90 p-7 overflow-hidden">
              <div className={`h-1 rounded-full bg-gradient-to-r ${project.gradient} mb-6`} />
              <p className="text-xs uppercase tracking-wider text-cyan-300 mb-3">{project.status}</p>
              <h3 className="text-xl font-semibold text-white mb-4">{project.title}</h3>
              <p className="text-slate-300 leading-relaxed mb-6">{project.description}</p>
              <ul className="flex flex-wrap gap-2 mb-8" aria-label="Technologies">
                {project.tags.map(tag => <li key={tag} className="text-xs text-cyan-200 bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20">{tag}</li>)}
              </ul>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 text-white hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 rounded p-2" aria-label={`View ${project.title} on GitHub`}>
                  <Github className="h-4 w-4" /> View source <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : <p className="mt-auto text-sm text-slate-400 p-2">Repository link will be added with the source.</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
