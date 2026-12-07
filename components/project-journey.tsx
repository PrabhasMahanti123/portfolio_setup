import { ArrowUpRight, ArrowDown } from "lucide-react"
import { projectsData } from "@/lib/data"
import { BlueprintInspector } from "./blueprint-inspector"
import { SystemBlueprint } from "./system-blueprint"

const chapters = ["COORDINATE THE COMPLEX.", "CONNECT THE KNOWLEDGE.", "AUTOMATE THE ORDINARY."]
const shortNames = ["AGENTS", "EVIDENCE", "AUTOMATION"]

export function ProjectJourney() {
  return <section id="projects" className="project-journey" aria-labelledby="projects-title">
    <div className="journey-sticky">
      <div className="journey-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2 id="projects-title">Ideas into <em>systems.</em></h2></div><span className="journey-instruction">SCROLL TO TRAVEL <ArrowDown size={15} /></span></div>
      <div className="journey-window"><div className="journey-track">
        {projectsData.map((project, index) => <article className={`journey-panel chapter-${index}`} key={project.id} aria-labelledby={`chapter-title-${index}`}>
          <div className="chapter-copy"><span className="chapter-kicker">0{index + 1} / {chapters[index]}</span><h3 id={`chapter-title-${index}`}>{project.title}</h3><p>{project.description}</p><ul className="tag-list" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><BlueprintInspector index={index} title={project.title} source={project.link} /><a href={project.link} target="_blank" rel="noopener noreferrer" className="chapter-link">Explore source <ArrowUpRight size={21} /><span className="project-status">Source available</span></a></div>
          <div className="chapter-art motion-zone"><span className="chapter-ghost" aria-hidden="true">0{index + 1}</span><div className="project-blueprint"><div className="blueprint-caption"><span>SYSTEM BLUEPRINT / 0{index+1}</span><span>↗</span></div><SystemBlueprint mode={index} /><div className="blueprint-legend"><i /> ARCHITECTURE AT A GLANCE</div></div><span className="art-caption" aria-hidden="true">{shortNames[index]} / AN ENGINEERING EXPLORATION</span></div>
        </article>)}
      </div></div>
      <div className="journey-navigation" aria-label="Project chapters">{shortNames.map((name,index) => <a key={name} href={`#chapter-title-${index}`} data-chapter={index}><span>0{index + 1}</span> {name}<i /></a>)}</div>
    </div>
  </section>
}
