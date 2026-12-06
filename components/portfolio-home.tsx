import { ArrowUpRight, ArrowDown, Download, Github, Linkedin, Mail, Code2, Workflow, BookOpen, ScanLine, GraduationCap, Home, Briefcase, User, Sparkles } from "lucide-react"
import { personalData, projectsData, experienceData, skillsData, certificationsData } from "@/lib/data"
import { PortfolioContact } from "./portfolio-contact"
import { PortfolioBlogs } from "./portfolio-blogs"
import { AnimatedWords } from "./animated-words"
import { PortfolioMotion } from "./portfolio-motion"
import { HeroAtmosphere, ProjectScene } from "./portfolio-scenes"

const projectIcons = [Workflow, BookOpen, ScanLine]


export function PortfolioHome() {
  return <>
    <PortfolioMotion />
    <div className="reading-progress" aria-hidden="true" />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#home" aria-label="Prabhas Mahanti home"><span className="brand-mark">pm<span>.</span></span><span className="brand-name">Prabhas Mahanti</span></a>
        <nav className="site-nav" aria-label="Main navigation"><a href="#projects">Work</a><a href="#experience" className="nav-extra">Experience</a><a href="#about" className="nav-extra">About</a><a href="#blogs">Blogs</a><a href="#contact" className="nav-contact">Let’s talk <ArrowUpRight size={14} aria-hidden="true" /></a></nav>
      </div>
    </header>
    <main id="main-content">
      <section id="home" className="hero motion-zone">
        <HeroAtmosphere />
        <div className="hero-content wrap">
          <p className="eyebrow hero-intro intro-one"><span className="status-dot" /> GENERATIVE AI ENGINEER <Sparkles size={13} aria-hidden="true" /></p>
          <h1 className="cinematic-name"><span className="name-mask"><span>Prabhas Naidu</span></span><span className="name-mask"><span className="gradient-name">Mahanti.</span></span></h1>
          <p className="hero-description hero-intro intro-two">Engineering intelligence.<br />Building <em>what’s next.</em></p>
          <p className="hero-detail hero-intro intro-three">I build agentic workflows, grounded AI, and healthcare automation that turn complex problems into meaningful impact.</p>
          <div className="hero-actions hero-intro intro-four"><a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} aria-hidden="true" /></a><a className="button button-secondary" href="/Prabhas_Naidu_GenAI_Resume.pdf" download>Download resume <Download size={16} aria-hidden="true" /></a></div>
          <div className="hero-socials hero-intro intro-five"><a href={personalData.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a><span className="social-divider" /><a href={personalData.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a></div>
        </div>
        <a className="scroll-invitation" href="#projects"><span className="scroll-mouse"><i /></span><span>SCROLL TO EXPLORE</span></a>
        <span className="hero-coordinate coordinate-left" aria-hidden="true">20.26 / PORTFOLIO</span><span className="hero-coordinate coordinate-right" aria-hidden="true">CRAFTED WITH INTENTION</span>
      </section>
      <div className="technology-band motion-zone" aria-label="Core technologies"><div className="technology-track">{[0, 1].map(copy => <div className="technology-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>{["PYTHON", "LANGCHAIN", "LANGGRAPH", "GENERATIVE AI", "FASTAPI", "AWS", "RAG SYSTEMS"].map(tech => <span key={tech}><Sparkles size={13} aria-hidden="true" />{tech}</span>)}</div>)}</div></div>

      <section id="projects" className="section work-section" aria-labelledby="projects-title"><div className="wrap">
        <div className="section-heading" data-reveal><div><p className="eyebrow">01 / SELECTED WORK</p><h2 id="projects-title"><AnimatedWords text="Selected work." /><br /><span className="section-title-accent">Built to solve.</span></h2></div><p>Three projects at the intersection<br />of AI, automation, and real-world problems.</p></div>
        <div className="project-grid">{projectsData.map((project, index) => {
          const Icon = projectIcons[index]
          return <div className="project-shell" key={project.id} data-reveal data-delay={index * 100}><article className={`project-card motion-zone project-${index + 1}`} data-tilt>
            <div className="project-top"><span className="project-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span><span className="project-index">0{index + 1}</span></div>
            <ProjectScene index={index} />
            <p className="project-status"><span className="status-dot" /> {project.status}</p>
            <h3>{project.title}</h3><p className="project-description">{project.description}</p>
            <ul className="tag-list" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source on GitHub`}>View source <ArrowUpRight size={18} aria-hidden="true" /></a>
          </article></div>
        })}</div>
      </div></section>

      <section id="experience" className="section" aria-labelledby="experience-title"><div className="wrap">
        <div className="section-heading" data-reveal><div><p className="eyebrow">02 / EXPERIENCE</p><h2 id="experience-title"><AnimatedWords text="Building with purpose." /></h2></div><p>AI engineering in healthcare,<br />from data pipelines to conversation.</p></div>
        {experienceData.map(job => <article className="experience-row" data-reveal key={job.id}><div className="experience-date"><span className="status-dot" /> {job.date}</div><div><p className="company-name">{job.company}</p><h3>{job.title}</h3><p className="experience-description">{job.description}</p><ul className="tag-list" aria-label="Skills used">{job.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div></article>)}
      </div></section>

      <section id="about" className="section about-section" aria-labelledby="about-title"><div className="wrap">
        <div className="about-grid" data-reveal><div><p className="eyebrow">03 / A LITTLE ABOUT ME</p><h2 id="about-title"><AnimatedWords text="Curious by nature." /><br /><AnimatedWords text="An engineer by practice." /></h2><p className="about-description">{personalData.about}</p></div><aside className="education-card"><GraduationCap size={28} strokeWidth={1.5} aria-hidden="true" /><p className="eyebrow">EDUCATION</p><h3>B.Tech in Computer Science & Engineering</h3><p>Artificial Intelligence</p><div className="education-bottom"><span>Amrita School of Engineering<br />2021 – 2025</span><strong>8.12<small>CGPA</small></strong></div></aside></div>
        <div id="skills" className="skills-grid">{skillsData.map(group => <div className="skill-group" data-reveal key={group.category}><h3>{group.category}</h3><ul className="skill-list">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div>
      </div></section>

      <section id="certifications" className="section credentials-section" aria-labelledby="credentials-title"><div className="wrap">
        <div className="section-heading" data-reveal><div><p className="eyebrow">CONTINUOUS LEARNING</p><h2 id="credentials-title"><AnimatedWords text="Credentials & research." /></h2></div></div>
        <div className="credentials-grid">{certificationsData.map(cert => <a className="credential-card" data-reveal key={cert.id} href={cert.url} target="_blank" rel="noopener noreferrer"><span className="credential-type">CERTIFICATION / {cert.issuer}</span><h3>{cert.title}</h3><div><span>{cert.issueDate}</span><ArrowUpRight size={20} aria-hidden="true" /></div></a>)}</div>
        <article id="publications" className="publication" data-reveal><span className="credential-type">PUBLICATION / IEEE · 2024</span><a href="https://doi.org/10.1109/TEMSCON-ASPAC59527.2023.10531394" target="_blank" rel="noopener noreferrer"><h3>Handwritten Digit Recognition using Convolutional Neural Network</h3><ArrowUpRight size={22} aria-hidden="true" /></a><p>TEMSCON Asia-Pacific · DOI: 10.1109/TEMSCON-ASPAC59527.2023.10531394</p></article>
      </div></section>
      <PortfolioBlogs />
      <PortfolioContact />
    </main>
    <nav className="floating-dock" aria-label="Section shortcuts">
      {[{ id: "home", label: "Home", icon: Home }, { id: "projects", label: "Projects", icon: Code2 }, { id: "experience", label: "Experience", icon: Briefcase }, { id: "about", label: "About", icon: User }, { id: "contact", label: "Contact", icon: Mail }].map(item => <a key={item.id} className="dock-link" href={`#${item.id}`} aria-label={item.label}><item.icon size={19} aria-hidden="true" /><span className="dock-tooltip">{item.label}</span></a>)}
    </nav>
    <footer className="site-footer"><div className="wrap footer-inner"><p>© {new Date().getFullYear()} Prabhas Naidu Mahanti</p><a href="#home">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a><div><a href={personalData.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={18} /></a><a href={personalData.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a><a href={`mailto:${personalData.email}`} aria-label="Email"><Mail size={18} /></a></div></div></footer>
  </>
}
