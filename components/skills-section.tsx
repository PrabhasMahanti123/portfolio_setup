import { skillsData } from "@/lib/data"
export function SkillsSection() {
  return <section id="skills" className="py-24 bg-black relative z-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Technical Skills</h2>
      <div className="grid md:grid-cols-2 gap-6">{skillsData.map(group => <article key={group.category} className="border border-white/15 rounded-2xl p-7 bg-slate-950">
        <group.icon className="text-cyan-400 h-7 w-7 mb-4" />
        <h3 className="text-xl font-semibold mb-5">{group.category}</h3>
        <ul className="flex flex-wrap gap-2">{group.skills.map(skill => <li key={skill} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-slate-200 text-sm">{skill}</li>)}</ul>
      </article>)}</div>
    </div>
  </section>
}
