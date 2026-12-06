import { personalData, certificationsData, projectsData } from "@/lib/data"
import { Brain, Code2, Award, Cpu } from "lucide-react"

export function AboutSection() {
  const facts = [
    { value: "2025", label: "Working since", icon: Brain },
    { value: String(projectsData.length), label: "Featured projects", icon: Code2 },
    { value: String(certificationsData.length), label: "Certifications", icon: Award },
    { value: "Gen AI", label: "Engineering focus", icon: Cpu },
  ]
  return <section id="about" className="py-24 bg-slate-950 relative z-20">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-8">About Me</h2>
      <p className="text-slate-300 text-lg leading-relaxed max-w-4xl mx-auto text-center">{personalData.about}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">{facts.map(fact => <div key={fact.label} className="flex flex-col items-center text-center p-5 bg-white/5 rounded-xl border border-white/10">
        <fact.icon className="w-7 h-7 text-cyan-400 mb-3" />
        <span className="text-2xl font-bold text-white">{fact.value}</span>
        <span className="text-sm text-slate-400 mt-2">{fact.label}</span>
      </div>)}</div>
    </div>
  </section>
}
