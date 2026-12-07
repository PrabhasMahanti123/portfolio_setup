const systems = [
  { title: "An agent team, in motion", nodes: ["A complex task", "ORCHESTRATOR", "Browser worker", "Python worker", "Review + approve", "Combined result"], details: ["USER INTENT", "PLAN / DELEGATE", "RESEARCH", "EXECUTE", "VERIFY", "TRACEABLE OUTPUT"] },
  { title: "From question to evidence", nodes: ["Your question", "HYBRID RETRIEVAL", "Lexical search", "Vector search", "Page evidence", "Grounded answer"], details: ["QUERY", "FIND / COMBINE", "BM25", "SEMANTIC", "VERIFY SOURCES", "WITH CITATIONS"] },
  { title: "From the web to useful data", nodes: ["Plan directory", "AUTOMATION", "Discover pages", "Extract records", "Validate fields", "Structured data"], details: ["WEB SOURCE", "ROUTE / COORDINATE", "BROWSE", "PARSE", "CHECK", "READY TO USE"] },
]
const positions = [[73,120],[254,120],[448,35],[448,120],[448,205],[630,120]]
const paths = ["M130 120 H174", "M334 100 C365 100 350 35 382 35", "M334 120 H382", "M334 140 C365 140 350 205 382 205", "M514 35 C562 35 545 100 573 100", "M514 120 H573", "M514 205 C562 205 545 140 573 140"]

export function SystemBlueprint({ mode = 0, step = 4 }: { mode?: number; step?: number }) {
  const system = systems[mode]
  return <svg className="system-blueprint" viewBox="0 0 710 240" role="img" aria-label={`${system.title}: ${system.nodes.join(" to ")}`}>
    <g className="blueprint-routes">{paths.map((path,i) => <g key={path}><path d={path} /><path className={`signal-route ${step >= (i === 0 ? 2 : i < 4 ? 3 : 4) ? "route-on" : ""}`} d={path} pathLength="1" /></g>)}</g>
    {positions.map(([x,y],index) => { const stage = index === 0 ? 1 : index === 1 ? 2 : index === 5 ? 4 : 3; const width = index === 1 ? 160 : index === 0 || index === 5 ? 114 : 132; return <g key={index} className={`blueprint-node node-${index} ${step >= stage ? "node-on" : ""} ${step === stage ? "node-current" : ""}`} transform={`translate(${x},${y})`}>
      <rect x={-width/2} y="-34" width={width} height="68" rx="7" /><circle cx={-width/2+13} cy="-20" r="2" /><text className="node-number" x={width/2-13} y="-17" textAnchor="end">0{index+1}</text><text className="node-name" textAnchor="middle" y="4">{system.nodes[index]}</text><text className="node-detail" textAnchor="middle" y="22">{system.details[index]}</text>
    </g>})}
  </svg>
}
