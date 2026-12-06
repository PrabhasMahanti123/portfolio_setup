
import { Github, Linkedin, Mail, Twitter, User, Code2, Database, Brain, Sparkles, Terminal, Smartphone, Shield, Award } from "lucide-react"

export const personalData = {
  name: "Prabhas Naidu Mahanti",
  role: "Generative AI Engineer",
  tagline: "Building agentic workflows, retrieval systems, and healthcare automation.",
  about: "I am a Generative AI Engineer at Connected Value Health Solutions. I build healthcare data pipelines, RAG assistants, and agentic automation using Python, LangChain, LangGraph, FastAPI, and AWS. My work spans benefit verification, large-scale PostgreSQL processing, and conversational AI. I hold a B.Tech in Computer Science and Engineering (Artificial Intelligence) from Amrita School of Engineering (2021–2025), with a CGPA of 8.12.",
  email: "prabhasnaidu2004@gmail.com",
  github: "https://github.com/PrabhasMahanti123",
  linkedin: "https://www.linkedin.com/in/prabhas-naidu-mahanti-995a39284/",
  location: "Vizianagaram, Andhra Pradesh, India",
}

export const socialLinks = [
  { name: "GitHub", url: personalData.github, icon: Github },
  { name: "LinkedIn", url: personalData.linkedin, icon: Linkedin },
  { name: "Email", url: `mailto:${personalData.email}`, icon: Mail },
]

export const skillsData = [
  { category: "Languages & Databases", skills: ["Python", "Java", "SQL", "PostgreSQL", "ChromaDB", "PGVector"], icon: Database },
  { category: "AI Frameworks", skills: ["LangChain", "LangGraph", "Hugging Face", "RAGAS", "FastAPI", "Playwright", "Streamlit", "Twilio"], icon: Brain },
  { category: "Cloud & Tools", skills: ["AWS", "GCP", "Git", "Claude", "Gemini", "Mistral", "Ollama"], icon: Terminal },
  { category: "Specializations", skills: ["Agentic AI", "RAG", "Hybrid Search", "Prompt Engineering", "Fine-Tuning"], icon: Code2 },
]

export const projectsData = [
  {
    id: 1,
    title: "Hierarchical Multi-Agent Orchestrator",
    description: "A local orchestration MVP built on browser and Python workers. Runs dependency-aware task plans with bounded concurrency, failure propagation, approval gates, and execution traces.",
    tags: ["TypeScript", "Playwright", "Python", "Task DAG"],
    link: "https://github.com/PrabhasMahanti123/multi-agent-orchestration",
    status: "Source available",
    category: "AI", featured: true,
    gradient: "from-teal-500 to-emerald-500",
  },
  {
    id: 2,
    title: "MediRAG: Clinical Q&A Assistant",
    description: "A reference implementation for question answering over clinical PDFs, with page-level evidence, BM25 and vector retrieval, optional Gemini generation, a FastAPI service, and Streamlit interface.",
    tags: ["Python", "ChromaDB", "FastAPI", "LangChain", "Streamlit"],
    link: "https://github.com/PrabhasMahanti123/MediRAG",
    status: "Source available",
    category: "AI", featured: true,
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    id: 3,
    title: "Agentic AI Formulary WebScraper",
    description: "Healthcare automation project for collecting Medicare plan details with LangGraph, AWS Bedrock, and Playwright.",
    tags: ["Python", "LangGraph", "AWS Bedrock", "Playwright"],
    link: "https://github.com/PrabhasMahanti123/formulary_automation_1",
    status: "Source available",
    category: "AI", featured: true,
    gradient: "from-orange-500 to-amber-500",
  },
]

export const experienceData = [
  {
    id: 1,
    title: "GEN AI Engineer",
    company: "Connected Value Health Solutions",
    date: "Jan 2025 – Present",
    description: "Designed an Electronic Benefit Verification pipeline using Mistral OCR and LLMs to organize 60M+ drug records in PostgreSQL. Built audited batch processing, optimized queries with partitioning and indexing, and developed a Twilio/Gemini RAG call center assistant and SQL-agent appointment scheduling.",
    skills: ["Python", "Mistral", "PostgreSQL", "AWS", "LangChain", "Twilio", "Gemini"],
  },
  {
    id: 2,
    title: "AI/ML Intern",
    company: "OnFocus Software Pvt Ltd.",
    date: "May 2024 – June 2024",
    description: "Developed PropGPT using LangChain and RAG to streamline property data workflows. Built a dataset of 1,000+ TGRERA-registered properties for accurate real estate information retrieval.",
    skills: ["Python", "LangChain", "OpenAI API", "FastAPI", "RAG"],
  },
]

export const certificationsData = [
    {
        id: 1,
        title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
        issuer: "Oracle",
        issueDate: "September 09, 2025",
        description: "Certified in building, tracing, evaluating, and deploying LLM applications using OCI Generative AI Service, with expertise in RAG, Semantic Search, Vector databases, and LangChain.",
        url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=EF409B8D47E617C042E02B852018EAE2CDA3F477605542F69DAA858714887272",
        icon: Shield,
        color: "from-red-500 to-orange-500",
        skills: ["Large Language Models", "OCI Generative AI", "RAG", "Vector Databases", "LangChain", "Semantic Search"]
    },
    {
        id: 2,
        title: "AWS Cloud Practitioner",
        issuer: "Amazon Web Services",
        issueDate: "September 2025",
        description: "Foundational understanding of AWS Cloud concepts, services, security, architecture, pricing, and support to build secure and robust cloud applications.",
        url: "https://www.credly.com/badges/e99e7df5-9928-449a-9034-a8c03d6275f6/linked_in_profile",
        icon: Award,
        color: "from-orange-500 to-yellow-500",
        skills: ["AWS Cloud", "Cloud Architecture", "Security", "Cost Management", "Well-Architected Framework"]
    }
]
