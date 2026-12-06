import { ArrowUpRight, ArrowDown, Download, Github, Linkedin, Mail, Workflow, BookOpen, ScanLine, GraduationCap } from "lucide-react"
import { personalData, projectsData, experienceData, skillsData, certificationsData } from "@/lib/data"
import { PortfolioContact } from "./portfolio-contact"

const projectIcons = [Workflow, BookOpen, ScanLine]
const focusAreas = [
  { number: "01", name: "Agent orchestration", detail: "Coordinating tools and workflows", icon: Workflow },
  { number: "02", name: "Grounded retrieval", detail: "Connecting answers to evidence", icon: BookOpen },
  { number: "03", name: "Healthcare automation", detail: "Turning complex data into useful systems", icon: ScanLine },
]

export function PortfolioHome() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#home" aria-label="Prabhas Mahanti home"><span className="brand-mark">pm<span>.</span></span><span className="brand-name">Prabhas Mahanti</span></a>
        <nav className="site-nav" aria-label="Main navigation"><a href="#projects">Work</a><a href="#experience" className="nav-extra">Experience</a><a href="#about" className="nav-extra">About</a><a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={14} aria-hidden="true" /></a></nav>
      </div>
    </header>
    <main id="main-content">
      <section id="home" className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> GENERATIVE AI ENGINEER</p>
            <h1>Prabhas Naidu<br /><span>Mahanti.</span></h1>
            <p className="hero-description">I build intelligent systems<br className="desktop-break" /> that make complex work <em>simpler.</em></p>
            <p className="hero-detail">Agentic workflows, grounded AI, and healthcare automation. Currently engineering at Connected Value Health Solutions.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} aria-hidden="true" /></a><a className="button button-secondary" href="/Prabhas_Naidu_GenAI_Resume.pdf" download>Resume <Download size={16} aria-hidden="true" /></a></div>
            <div className="hero-socials"><a href={personalData.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a><a href={personalData.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a><span className="hero-location">Based in India</span></div>
          </div>
          <aside className="focus-panel" aria-label="Engineering focus">
            <div className="panel-top"><span className="eyebrow">WHAT I WORK ON</span><span className="panel-symbol" aria-hidden="true">↗</span></div>
            <p className="panel-title">From complex problems<br />to working systems.</p>
            <div className="focus-list">{focusAreas.map(area => <div className="focus-item" key={area.number}><span className="focus-icon"><area.icon size={21} strokeWidth={1.5} aria-hidden="true" /></span><div><h2>{area.name}</h2><p>{area.detail}</p></div><span className="focus-number">{area.number}</span></div>)}</div>
            <div className="panel-bottom"><span className="status-dot" /> Python / LangChain / AWS</div>
          </aside>
        </div>
        <div className="wrap hero-bottom"><span>THOUGHTFUL ENGINEERING. USEFUL AI.</span><a href="#projects">Selected work below <ArrowDown size={14} aria-hidden="true" /></a></div>
      </section>

      <section id="projects" className="section work-section" aria-labelledby="projects-title"><div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2 id="projects-title">Ideas, built into reality.</h2></div><p>Three projects at the intersection<br />of AI, automation, and real-world problems.</p></div>
        <div className="project-grid">{projectsData.map((project, index) => {
          const Icon = projectIcons[index]
          return <article className={`project-card project-${index + 1}`} key={project.id}>
            <div className="project-top"><span className="project-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span><span className="project-index">0{index + 1}</span></div>
            <p className="project-status"><span className="status-dot" /> {project.status}</p>
            <h3>{project.title}</h3><p className="project-description">{project.description}</p>
            <ul className="tag-list" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source on GitHub`}>View source <ArrowUpRight size={18} aria-hidden="true" /></a>
          </article>
        })}</div>
      </div></section>

      <section id="experience" className="section" aria-labelledby="experience-title"><div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">02 / EXPERIENCE</p><h2 id="experience-title">Building with purpose.</h2></div><p>AI engineering in healthcare,<br />from data pipelines to conversation.</p></div>
        {experienceData.map(job => <article className="experience-row" key={job.id}><div className="experience-date"><span className="status-dot" /> {job.date}</div><div><p className="company-name">{job.company}</p><h3>Generative AI Engineer</h3><p className="experience-description">{job.description}</p><ul className="tag-list" aria-label="Skills used">{job.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div></article>)}
      </div></section>

      <section id="about" className="section about-section" aria-labelledby="about-title"><div className="wrap">
        <div className="about-grid"><div><p className="eyebrow">03 / A LITTLE ABOUT ME</p><h2 id="about-title">Curious by nature.<br />An engineer by practice.</h2><p className="about-description">{personalData.about}</p></div><aside className="education-card"><GraduationCap size={28} strokeWidth={1.5} aria-hidden="true" /><p className="eyebrow">EDUCATION</p><h3>B.Tech in Computer Science & Engineering</h3><p>Artificial Intelligence</p><div className="education-bottom"><span>Amrita School of Engineering<br />2021 – 2025</span><strong>8.12<small>CGPA</small></strong></div></aside></div>
        <div id="skills" className="skills-grid">{skillsData.map(group => <div className="skill-group" key={group.category}><h3>{group.category}</h3><ul className="skill-list">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
      </div></section>

      <section id="certifications" className="section credentials-section" aria-labelledby="credentials-title"><div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">CONTINUOUS LEARNING</p><h2 id="credentials-title">Credentials & research.</h2></div></div>
        <div className="credentials-grid">{certificationsData.map(cert => <a className="credential-card" key={cert.id} href={cert.url} target="_blank" rel="noopener noreferrer"><span className="credential-type">CERTIFICATION / {cert.issuer}</span><h3>{cert.title}</h3><div><span>{cert.issueDate}</span><ArrowUpRight size={20} aria-hidden="true" /></div></a>)}</div>
        <article id="publications" className="publication"><span className="credential-type">PUBLICATION / IEEE · 2024</span><a href="https://doi.org/10.1109/TEMSCON-ASPAC59527.2023.10531394" target="_blank" rel="noopener noreferrer"><h3>Handwritten Digit Recognition using Convolutional Neural Network</h3><ArrowUpRight size={22} aria-hidden="true" /></a><p>TEMSCON Asia-Pacific · DOI: 10.1109/TEMSCON-ASPAC59527.2023.10531394</p></article>
      </div></section>
      <PortfolioContact />
    </main>
    <footer className="site-footer"><div className="wrap footer-inner"><p>© {new Date().getFullYear()} Prabhas Naidu Mahanti</p><a href="#home">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a><div><a href={personalData.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={18} /></a><a href={personalData.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a><a href={`mailto:${personalData.email}`} aria-label="Email"><Mail size={18} /></a></div></div></footer>
  </>
}
