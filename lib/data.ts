
import { Github, Linkedin, Mail, Twitter, User, Code2, Database, Brain, Sparkles, Terminal, Smartphone, Shield, Award } from "lucide-react"

export const personalData = {
    name: "Prabhas Mahanti",
    role: "AI Engineer",
    tagline: "Crafting intelligent solutions that transform healthcare through cutting-edge AI.",
    about: "I am a passionate AI Engineer and Full-Stack Developer with a deep focus on building scalable, intelligent applications. My expertise lies in bridging the gap between complex AI models and intuitive user interfaces. I specialize in Generative AI, Computer Vision, and modern web technologies.",
    email: "your.email@example.com",
    github: "https://github.com/PrabhasMahanti123",
    linkedin: "https://linkedin.com/in/yourprofile",
    location: "New Delhi, India",
}

export const socialLinks = [
    {
        name: "GitHub",
        url: "https://github.com/PrabhasMahanti123",
        icon: Github,
    },
    {
        name: "LinkedIn",
        url: "https://linkedin.com/in/yourprofile",
        icon: Linkedin,
    },
    {
        name: "Twitter",
        url: "https://twitter.com/yourhandle",
        icon: Twitter,
    },
    {
        name: "Email",
        url: "mailto:your.email@example.com",
        icon: Mail,
    },
]

export const skillsData = [
    {
        category: "Languages",
        skills: ["Python", "TypeScript", "JavaScript", "SQL", "C++"],
        icon: Terminal
    },
    {
        category: "AI & ML",
        skills: ["TensorFlow", "PyTorch", "LangChain", "OpenAI API", "Hugging Face", "RAG"],
        icon: Brain
    },
    {
        category: "Frontend",
        skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js"],
        icon: Code2
    },
    {
        category: "Backend",
        skills: ["Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Redis"],
        icon: Database
    },
]

export const projectsData = [
    {
        id: 1,
        title: "Medicare Formulary Extractor",
        description: "An agentic health-tech extraction pipeline utilizing LangGraph, Playwright, and AWS Bedrock to retrieve Medicare plan data. Routes dynamically between direct API, browser automation, and LLM page parsing.",
        tags: ["LangGraph", "Playwright", "AWS Bedrock", "MCP", "Python"],
        link: "https://github.com/PrabhasMahanti123/formulary_automation",
        category: "AI",
        featured: true,
        gradient: "from-orange-500 via-amber-500 to-yellow-500",
    },
    {
        id: 2,
        title: "MaestroFlow",
        description: "A hybrid hierarchical multi-agent orchestrator utilizing LangGraph and FastAPI. Decomposes user requests into execution plans, driving specialized agents with real-time SSE logs on a responsive web dashboard.",
        tags: ["LangGraph", "FastAPI", "Python", "LangChain"],
        link: "https://github.com/PrabhasMahanti123/MaestroFlow",
        category: "AI",
        featured: true,
        gradient: "from-teal-500 via-emerald-500 to-green-500",
    },
    {
        id: 3,
        title: "MedGPT",
        description: "Conversational AI assistant that analyzes medical symptoms and recommends nearby doctors using advanced NLP and geospatial data.",
        tags: ["Python", "LangChain", "AWS Bedrock", "Streamlit"],
        link: "https://github.com/PrabhasMahanti123/MedGPT",
        category: "AI",
        featured: true,
        gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
    },
    {
        id: 4,
        title: "GovScheme Bot",
        description: "RAG-based chatbot providing instant, accurate information about government schemes in multiple languages.",
        tags: ["Mistral 7B", "Python", "Vector DB"],
        link: "https://github.com/PrabhasMahanti123/mistral_api",
        category: "AI",
        featured: true,
        gradient: "from-pink-500 via-rose-500 to-orange-500",
    }
]

export const experienceData = [
    {
        id: 1,
        title: "Associate Software Engineer - GEN AI",
        company: "Connected Value Health Solutions",
        date: "Jan 2025 - Present",
        description: "Built a React based LLM voice agent for human-like calls to automate bookings, reschedules, cancellations, and info via PostgreSQL. Integrated with AWS services for real-time data processing and analytics.",
        skills: ["AWS", "GEN AI", "Python", "FastAPI"],
    },
    {
        id: 2,
        title: "AI/ML Intern",
        company: "OnFocus Software Pvt Ltd.",
        date: "May 2024 - June 2024",
        description: "Developed PropGPT using LangChain and RAG to streamline property data workflows. Built a dataset of 1,000+ TGRERA-registered properties for accurate real estate information retrieval.",
        skills: ["Python", "LangChain", "OpenAI API", "FastAPI", "RAG"],
    }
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
