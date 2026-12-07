"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Play, RotateCcw } from "lucide-react"
import { SystemBlueprint } from "./system-blueprint"

const stages = ["Input", "Plan", "Process", "Result"]
const modes = ["Agents", "Retrieval", "Automation"]
const logs = [
  ["Waiting for an idea.", "Task received. Define the goal.", "Plan the work. Assign responsibilities.", "Research, execute, and review.", "Combine results. Keep the execution trace."],
  ["Waiting for a question.", "Read the question. Preserve its context.", "Retrieve complementary evidence.", "Compare matches and original pages.", "Compose an answer with supporting citations."],
  ["Waiting for a source.", "Start with the plan directory.", "Route the collection workflow.", "Discover, extract, and validate.", "Return structured, checked records."],
]

export function SystemsLab() {
  const [mode, setMode] = useState(0)
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  function clear() { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  function choose(index: number) { clear(); setMode(index); setStep(0); setRunning(false) }
  function run() {
    clear()
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(4); setRunning(false); return }
    setStep(1); setRunning(true)
    for (let next = 2; next <= 4; next++) timers.current.push(setTimeout(() => { setStep(next); if (next === 4) setRunning(false) }, (next - 1) * 650))
  }
  return <div className="systems-lab" data-mode={mode}>
    <div className="lab-topline"><span><i /> THE SYSTEMS PLAYGROUND</span><span>INTERACTIVE ARCHITECTURE DEMO</span></div>
    <div className="lab-controls"><div className="lab-modes" role="group" aria-label="Architecture example">{modes.map((name,index) => <button key={name} aria-pressed={mode === index} onClick={() => choose(index)}>{name}<span>0{index+1}</span></button>)}</div><ArrowUpRight size={19} aria-hidden="true" /></div>
    <div className="lab-board"><span className="board-axis axis-top">INTENT → ORCHESTRATION → OUTCOME</span><SystemBlueprint mode={mode} step={step} /><span className="board-axis axis-bottom">ILLUSTRATION / NO BACKEND REQUESTS</span></div>
    <div className="lab-stages" role="group" aria-label="Inspect a demo stage">
      {stages.map((stage, index) => <button key={stage} type="button" aria-pressed={step === index + 1} onClick={() => {
        clear()
        setRunning(false)
        setStep(index + 1)
      }}>{stage}</button>)}
    </div>
    <div className="lab-console"><div role="status" aria-live="polite"><span className="console-prefix">{String(step).padStart(2,"0")} /</span><p>{logs[mode][step]}</p></div><button className="lab-run" onClick={run} disabled={running}>{step === 4 ? <RotateCcw size={13} /> : <Play size={13} />}{running ? "Tracing…" : step === 4 ? "Run again" : "Run visual demo"}</button></div>
  </div>
}
