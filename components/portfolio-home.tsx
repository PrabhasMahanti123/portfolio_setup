import { ArrowUpRight, ArrowDown, Download, Github, Linkedin, Mail, Code2, GraduationCap, Home, Briefcase, User } from "lucide-react"
import { personalData, experienceData, skillsData, certificationsData } from "@/lib/data"
import { PortfolioContact } from "./portfolio-contact"
import { PortfolioBlogs } from "./portfolio-blogs"
import { AnimatedWords } from "./animated-words"
import { PortfolioMotion } from "./portfolio-motion"
import { SystemsLab } from "./systems-lab"
import { ProjectJourney } from "./project-journey"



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
      <section id="home" className="hero lab-hero motion-zone">
        <div className="atelier-wrap">
          <div className="hero-edition"><span>PRABHAS NAIDU MAHANTI / GENERATIVE AI ENGINEER</span><span>INDEPENDENT MIND. CONNECTED SYSTEMS.</span></div>
          <h1 className="atelier-title"><span>Human ideas.</span><span>Machine <em>scale.</em><span className="title-asterisk" aria-hidden="true">✳</span></span></h1>
          <div className="lab-hero-grid">
            <div className="hero-manifesto"><p className="eyebrow"><span className="status-dot" /> ENGINEERING THE IN-BETWEEN</p><p className="manifesto-copy">Hi, I’m Prabhas.<br />I turn <em>“what if”</em> into<br /><strong>systems that work.</strong></p><p className="hero-detail">Agent teams. Grounded answers. Healthcare automation. Thoughtfully engineered, from the first question to the final outcome.</p><div className="hero-actions"><a className="button button-primary" href="#projects">Enter selected work <ArrowDown size={15} /></a><a className="resume-text" href="/Prabhas_Naidu_GenAI_Resume.pdf" download>Résumé <Download size={14} /></a></div><div className="hero-socials"><a href={personalData.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={personalData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div></div>
            <SystemsLab />
          </div>
          <div className="hero-colophon"><span>BASED IN INDIA / BUILDING BEYOND BOUNDARIES</span><a href="#projects">SCROLL TO CONNECT THE DOTS <ArrowDown size={13} /></a></div>
        </div>
      </section>
      <section className="idea-bridge" aria-label="From complexity to clarity"><div className="bridge-sticky"><span className="bridge-label">THE PROCESS IS THE POINT.</span><div className="bridge-word word-complex">COMPLEXITY<span aria-hidden="true">↘</span></div><div className="bridge-word word-clarity"><span aria-hidden="true">↳</span>CLARITY.</div><p>Less noise. More purpose.<br />A few things I’ve built to get there.</p></div></section>

      <ProjectJourney />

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
