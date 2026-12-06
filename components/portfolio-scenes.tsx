import { ArrowRight, Brain, Code2, Database, FileText, Search, ShieldCheck, Workflow } from "lucide-react"

export function HeroAtmosphere() {
  return <div className="hero-atmosphere" aria-hidden="true">
    <div className="hero-grid-lines" />
    <div className="aurora aurora-cyan" /><div className="aurora aurora-violet" />
    <div className="lamp-beam" /><div className="lamp-line" />
    <div className="orbital-ring ring-one" /><div className="orbital-ring ring-two" />
    <div className="star star-one" /><div className="star star-two" /><div className="star star-three" /><div className="star star-four" />
  </div>
}

export function ProjectScene({ index }: { index: number }) {
  if (index === 0) return <div className="project-scene scene-agents" aria-hidden="true">
    <div className="scene-grid" /><div className="scene-caption">MULTI-AGENT EXECUTION GRAPH</div>
    <div className="agent-supervisor"><Brain size={19} /><span>Orchestrator</span><i /></div>
    <div className="connector connector-vertical" /><div className="connector connector-horizontal" />
    <div className="agent-workers"><div><Search size={18} /><span>Browser</span><small>Research</small></div><div><Code2 size={18} /><span>Python</span><small>Execute</small></div><div><Workflow size={18} /><span>Supervisor</span><small>Coordinate</small></div></div>
    <div className="scene-footer"><i /> Plan → Execute → Combine</div>
  </div>
  if (index === 1) return <div className="project-scene scene-rag" aria-hidden="true">
    <div className="scene-grid" /><div className="scene-caption">EVIDENCE, CONNECTED</div>
    <div className="document-stack"><div /><div /><div><FileText size={26} /><span>Clinical guidelines</span><small>Source documents</small></div></div>
    <div className="retrieval-line"><span /><ArrowRight size={18} /></div>
    <div className="evidence-result"><span className="result-label"><ShieldCheck size={13} /> GROUNDED RESPONSE</span><div className="text-line long" /><div className="text-line" /><div className="text-line medium" /><div className="citation-pills"><span>[1] Page 12</span><span>[2] Page 28</span></div></div>
    <div className="scene-footer">Retrieve. Verify. Cite.</div>
  </div>
  return <div className="project-scene scene-scraper" aria-hidden="true">
    <div className="scene-grid" /><div className="scene-caption">FROM WEB TO STRUCTURED DATA</div>
    <div className="mini-browser"><div className="browser-bar"><i /><i /><i /><span>Medicare plan directory</span></div><div className="browser-content"><div className="text-line long" /><div className="text-line" /><div className="scan-window"><span /><div /><div /><div /></div></div></div>
    <div className="data-badge"><Database size={16} /><span>Structured records</span><ShieldCheck size={13} /></div>
    <div className="scene-footer"><i /> Discover → Extract → Structure</div>
  </div>
}
