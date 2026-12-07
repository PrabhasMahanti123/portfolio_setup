"use client"

import { useId, useRef } from "react"
import { ArrowUpRight, X } from "lucide-react"
import { SystemBlueprint } from "./system-blueprint"

const decisions = [
  ["Task dependencies", "A task graph makes prerequisites explicit so workers can run concurrently where their inputs are independent.", "Approval and failure", "Inspect where approval is required and how a failed task affects work that depends on it."],
  ["Complementary search", "Lexical search matches exact terms. Vector search can surface related passages that use different wording.", "Traceable answers", "Check the cited page against the answer to see whether the source actually supports it."],
  ["Separate collection from extraction", "Discovery locates relevant plan pages. Extraction turns page content into fields that downstream tools can use.", "Check before reuse", "Inspect the extracted fields for missing values and inconsistent formats before relying on the records."],
]

export function BlueprintInspector({ index, title, source }: { index: number; title: string; source: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useId()
  const [firstTitle, firstBody, secondTitle, secondBody] = decisions[index]

  return <>
    <button className="inspect-blueprint" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      Inspect blueprint <ArrowUpRight size={16} aria-hidden="true" />
    </button>
    <dialog className="blog-dialog blueprint-dialog" ref={dialog} aria-labelledby={heading} onClick={event => {
      if (event.target === dialog.current) dialog.current.close()
    }}>
      <article>
        <button className="blog-close" type="button" aria-label="Close blueprint" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <h2 id={heading}>{title}</h2>
        <div className="inspector-graph"><SystemBlueprint mode={index} /></div>
        <dl className="blueprint-decisions">
          <div><dt>{firstTitle}</dt><dd>{firstBody}</dd></div>
          <div><dt>{secondTitle}</dt><dd>{secondBody}</dd></div>
        </dl>
        <footer><a href={source} target="_blank" rel="noopener noreferrer">Browse source <ArrowUpRight size={16} /></a></footer>
      </article>
    </dialog>
  </>
}
