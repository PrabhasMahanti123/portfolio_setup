"use client"
import { useRef, useState } from "react"
import { ArrowUpRight, BookOpen, X } from "lucide-react"

const articles = [
  { category: "AGENT ENGINEERING", title: "When does a workflow need an agent?", summary: "A practical way to choose between predictable pipelines and autonomous tool use.", sections: [
    ["Start with the decision", "Before adding an agent, write down which steps are predictable and which require judgment. A formulary extraction pipeline may have a stable download–parse–validate sequence, while discovering the right document on an unfamiliar website can require adaptive decisions."],
    ["Use orchestration deliberately", "Anthropic distinguishes predefined workflows from agents that choose their own steps. Routing, parallel workers, and a supervisor are useful patterns when the problem calls for them. More agents also mean more coordination, latency, and opportunities for failure."],
    ["A project exercise", "For a browser-and-code orchestrator, define a small task graph with explicit dependencies. Give each worker a time budget and a typed result. Block downstream work when a required step fails. Keep approval checks outside model-generated decisions, and record enough evidence to debug a run."],
    ["What to measure", "Create a repeatable task set and compare a single pipeline with the orchestrated version. Record completion rate, incorrect actions, latency, and model cost. Keep the extra autonomy only where the measured benefit justifies it."],
  ], source: "https://www.anthropic.com/research/building-effective-agents", sourceName: "Anthropic — Building effective agents" },
  { category: "RETRIEVAL & RAG", title: "Better answers start before generation", summary: "Why document context, hybrid search, and evidence checks matter in a RAG assistant.", sections: [
    ["The missing-context problem", "A short chunk may contain the right words while losing the document context needed to understand them. In clinical guidelines, a paragraph can depend on its section, patient population, or document date. Preserve those fields during ingestion rather than hoping the generator reconstructs them."],
    ["Context and complementary retrieval", "Anthropic’s contextual retrieval approach adds explanatory context to chunks before indexing. Its research also combines lexical and semantic retrieval. BM25 can help match exact terminology; embeddings can help match related phrasing. Neither approach guarantees relevance on its own."],
    ["A MediRAG experiment", "Build a small, manually checked question set. For each question, label the expected document and page. Compare lexical retrieval, vector retrieval, and rank fusion with identical queries. Inspect failures before adjusting chunk size or adding another model."],
    ["Evidence is a product feature", "Show the retrieved passage and original page number beside each answer. Treat citation formatting and factual support as different checks: a valid citation ID can still point to irrelevant evidence. Include questions that the uploaded documents cannot answer and check whether the assistant abstains."],
  ], source: "https://www.anthropic.com/research/contextual-retrieval", sourceName: "Anthropic — Contextual Retrieval" },
]

export function PortfolioBlogs() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(0)
  function open(index: number) { setSelected(index); dialog.current?.showModal() }
  const article = articles[selected]
  return <section id="blogs" className="section blogs-section" aria-labelledby="blogs-title">
    <div className="wrap">
      <div className="section-heading" data-reveal><div><p className="eyebrow">FIELD NOTES / IDEAS WORTH EXPLORING</p><h2 id="blogs-title">The engineering notebook.</h2></div><p>Research-backed reading notes<br />for building useful AI systems.</p></div>
      <div className="blog-grid">{articles.map((post, index) => <button key={post.title} className="blog-card" onClick={() => open(index)} aria-haspopup="dialog"><BookOpen size={22} /><span className="eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.summary}</p><span className="blog-action">Read the note <ArrowUpRight size={18} /></span></button>)}</div>
    </div>
    <dialog ref={dialog} className="blog-dialog" aria-labelledby="blog-article-title" onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <article><button className="blog-close" aria-label="Close article" onClick={() => dialog.current?.close()}><X size={21} /></button><p className="eyebrow">{article.category}</p><h2 id="blog-article-title">{article.title}</h2><p className="blog-disclosure">Research reading note · Practical exercises are suggestions, not reported project results.</p>{article.sections.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}<footer><span>Further reading</span><a href={article.source} target="_blank" rel="noopener noreferrer">{article.sourceName} <ArrowUpRight size={15} /></a></footer></article>
    </dialog>
  </section>
}
