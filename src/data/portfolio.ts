import { withBasePath } from "@/lib/assetPath";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "AI & RAG" | "Analytics & ML";
  year: string;
  tags: string[];
  summary: string;
  metric?: { value: string; label: string };
  whatItIs: string;
  whatIDid: string;
  whatIAchieved: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  subtitle: string;
  location: string;
  period: string;
  responsibilities: string;
  contributions: string;
  keyLearning: string;
  metrics: { value: string; label: string }[];
}

export interface Publication {
  id: string;
  title: string;
  authors?: string;
  type: "Book" | "Book Chapter" | "Journal Article" | "Conference Paper";
  venue: string;
  year: string;
  doi?: string;
  citation: string;
  note?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Siddharth Rana",
  initials: "SR",
  editionTitle: "Collected Works, Systems & Inquiry",
  editionMeta: "First Digital Edition · 2026",
  tagline: "AI / Machine Learning · Data Analytics · Operations & Research",
  location: "Noida, India",
  email: "thinker.siddharth@gmail.com",
  phone: "+91-9871221469",
  linkedin: "https://www.linkedin.com/in/siddharth-rana-b32ab3268/",
  github: "https://github.com/is-siddharth",
  cvPath: withBasePath("/Siddharth-Rana-CV-2026.pdf"),
  portfolioPdfPath: withBasePath("/Siddharth-Rana-Portfolio-2026.pdf"),
  heroSummary:
    "A book of engineering, analytical systems, operational discipline, and scientific authorship — turn the pages to read through each chapter.",
  aboutParagraphs: [
    "I am a Computer Science and Engineering graduate (B.Tech., 2025) working at the intersection of AI/Machine Learning, Data Analytics, and Technical Operations. I enjoy turning messy datasets and ambiguous problems into structured, decision-ready systems.",
    "Beyond building Python, SQL, Power BI, and RAG applications, I spent over a year at SciAstra coordinating 20+ stakeholders across academic publishing, standardizing LaTeX workflows, and producing 100+ scientific illustrations and technical diagrams.",
    "I am also a published author and researcher — driven by a passion for astrophysics, cosmology, quantum computing, and theoretical physics — with a book, an Elsevier book chapter, and peer-reviewed papers.",
  ],
  quickMetrics: [
    { value: "20,000+", label: "Records analyzed" },
    { value: "88.5%", label: "Model accuracy" },
    { value: "5", label: "Published works" },
    { value: "100+", label: "Scientific diagrams" },
  ],
  education: {
    degree: "Bachelor of Technology (B.Tech.) in Computer Science and Engineering",
    institution: "Dronacharya Group of Institutions",
    affiliation: "Affiliated to Dr. A.P.J. Abdul Kalam Technical University",
    period: "2021 – 2025",
  },
  interests: [
    "AI & Machine Learning",
    "Generative AI & LLMs",
    "AI-Assisted Problem Solving",
    "Intelligent Systems Design",
    "Workflow Optimization",
    "Astrophysics & Cosmology",
    "Automation & Process Improvement",
    "Systems Thinking",
    "Research",
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "ai-data-analysis-platform",
    title: "AI-Powered Data Analysis & Insight Generation Platform",
    subtitle: "Interactive Data Analytics Application",
    category: "AI & RAG",
    year: "2026",
    tags: ["Python", "Streamlit", "Pandas", "LLM", "RAG", "Data Visualization"],
    summary:
      "Profiles uploaded datasets, detects anomalies and missing values, suggests analytical questions, and pairs dynamic charts with AI-assisted interpretations.",
    metric: { value: "End-to-End", label: "Automated profiling & QA" },
    whatItIs:
      "An AI-powered data analytics application built to help users investigate raw datasets quickly through guided exploration, profiling, and natural-language interpretation.",
    whatIDid:
      "Developed the Streamlit workflow for dataset profiling, missing-value and duplicate detection, anomaly identification, dynamic KPI generation, and interactive analysis selection. Integrated data-cleaning capabilities alongside LLM/RAG-powered interpretations.",
    whatIAchieved:
      "Delivered a structured analytical experience that surfaces patterns, dynamic charts, and decision-support insights directly inside the app rather than exporting a static standalone dashboard file.",
    highlights: [
      "Automated dataset profiling for missing values, duplicates, and potential anomalies",
      "Guided workflow that suggests relevant analytical questions based on uploaded data",
      "Interactive chart, KPI, and AI-assisted interpretation views",
      "Built-in data-cleaning utilities to support deeper investigation",
    ],
  },
  {
    id: "ai-health-assistant",
    title: "AI Health Assistant & Diet Recommendation System",
    subtitle: "AI-Powered Health and Nutrition Application",
    category: "AI & RAG",
    year: "2026",
    tags: ["Python", "Streamlit", "FAISS", "RAG", "Hugging Face", "LLM API"],
    summary:
      "Combines BMI, BMR, and TDEE calculations with a personalized one-day diet planner and a FAISS-backed RAG nutrition chatbot.",
    metric: { value: "RAG + FAISS", label: "Context-grounded chatbot" },
    whatItIs:
      "An AI-powered health and nutrition assistant unifying quantitative metabolic calculations, personalized meal planning, and retrieval-augmented conversational guidance.",
    whatIDid:
      "Implemented BMI, BMR, and TDEE calculators and a one-day diet recommendation workflow tailored to user goals, dietary preferences, and allergies. Built the RAG pipeline using a nutrition knowledge base, FAISS vector retrieval, Hugging Face tooling, and an LLM API.",
    whatIAchieved:
      "Created a functional Streamlit application that retrieves verified nutrition context before generating responses, blending user-specific metrics with grounded dietary guidance.",
    highlights: [
      "Metabolic calculators for BMI, BMR, and TDEE tied directly to meal goals",
      "One-day diet recommendation workflow factoring in preferences and allergies",
      "FAISS-indexed nutrition knowledge base for semantic context retrieval",
      "LLM-powered chatbot delivering context-aware nutrition answers",
    ],
  },
  {
    id: "workforce-layoff-risk",
    title: "AI Workforce Layoff Risk Analytics & Prediction System",
    subtitle: "End-to-End Data Analytics & Machine Learning Project",
    category: "Analytics & ML",
    year: "2026",
    tags: [
      "Python",
      "PostgreSQL",
      "Power BI",
      "Excel",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
    ],
    summary:
      "Analyzes 20,000+ employee records across PostgreSQL, Power BI, and Python to uncover layoff-risk patterns and predict risk with 88.5% accuracy.",
    metric: { value: "88.5%", label: "Random Forest accuracy" },
    whatItIs:
      "An end-to-end workforce analytics and decision-support system designed to evaluate employee records, identify layoff risk factors, and inform proactive HR interventions. Presented as the capstone project for DUCAT Institute's AI, Data Analytics & ML Program.",
    whatIDid:
      "Built the data pipeline in PostgreSQL and SQL to analyze 20,000+ workforce records, created an executive Power BI dashboard to visualize trends, and trained a Random Forest classification model in Python using Pandas and Scikit-learn.",
    whatIAchieved:
      "Delivered a complete SQL-to-ML analytics workflow with the Random Forest model reporting 88.5% prediction accuracy alongside an interactive BI reporting layer.",
    highlights: [
      "Analyzed 20,000+ workforce records using SQL (PostgreSQL) and Python",
      "Built interactive Power BI dashboards tracking risk drivers and trends",
      "Trained and evaluated a Random Forest model achieving 88.5% accuracy",
      "Selected as the capstone project at DUCAT Institute",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Content Operations Executive",
    company: "SciAstra",
    subtitle: "Science Education and Research Platform | Academic Content Operations",
    location: "On-site",
    period: "October 2024 – March 2026",
    responsibilities:
      "Managed academic content production across textbooks, mock books, online test series, question banks, DPPs, practice sheets, presentations, and partner learning resources — coordinating deliverables, timelines, and multiple concurrent publishing initiatives.",
    contributions:
      "Coordinated 20+ stakeholders across subject matter experts, faculty, operations, support, and production teams. Standardized LaTeX-based documentation and publishing workflows, and created 100+ scientific illustrations and technical diagrams.",
    keyLearning:
      "Developed practical experience in cross-functional coordination, workflow standardization, technical documentation, team training, deadline-driven operations, and resolving production issues while adapting to changing priorities.",
    metrics: [
      { value: "20+", label: "Stakeholders coordinated" },
      { value: "100+", label: "Scientific illustrations" },
      { value: "18 mo", label: "Academic operations" },
    ],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "pub-book-2024",
    title: "How to Explain Time Travel to Your Grandkids?",
    authors: "Siddharth Rana",
    type: "Book",
    venue: "Double9 Books Publishing",
    year: "2024",
    note: "Introduces time as the fourth dimension, forward time travel, and the physics restricting backward travel in accessible language for readers of all ages.",
    citation:
      "Rana, S. (2024). How to Explain Time Travel to Your Grandkids?. Double9 Books Publishing.",
  },
  {
    id: "pub-procedia-2025",
    title:
      "Shaping the Future with Quantum Computing: An Exploration of its Emerging Field and Revolutionary Potential",
    authors:
      "Siddharth Rana, Hari Mohan Rai, Khuramov Latif Yokubboevich, Dilmurod Mardonov",
    type: "Journal Article",
    venue: "Procedia Computer Science (Elsevier)",
    year: "2025",
    doi: "10.1016/j.procs.2025.04.036",
    citation:
      "Rana, S., Rai, H. M., Yokubboevich, K. L., & Mardonov, D. (2025). Shaping the Future with Quantum Computing: An Exploration of its Emerging Field and Revolutionary Potential. Procedia Computer Science (Elsevier). DOI: 10.1016/j.procs.2025.04.036",
  },
  {
    id: "pub-ieee-2024",
    title:
      "Harnessing Quantum Entanglement for Enhancing the Integrity of Quantum Cryptography",
    authors: "Hari Mohan Rai, Siddharth Rana, Saule Amanzholova",
    type: "Conference Paper",
    venue:
      "2024 IEEE 2nd International Conference on Innovations in High Speed Communication and Signal Processing (IHCSP)",
    year: "2024",
    doi: "10.1109/IHCSP63227.2024.10960259",
    citation:
      "Rai, H. M., Rana, S., & Amanzholova, S. (2024). Harnessing Quantum Entanglement for Enhancing the Integrity of Quantum Cryptography. 2024 IEEE 2nd International Conference on Innovations in High Speed Communication and Signal Processing (IHCSP). DOI: 10.1109/IHCSP63227.2024.10960259",
  },
  {
    id: "pub-elsevier-chapter",
    title: "Optimizing Theoretical Foundations and Implications of Time Travel",
    authors: "Siddharth Rana",
    type: "Book Chapter",
    venue:
      "Elsevier · Optimization Tools and Techniques for Enhanced Computational Efficiency",
    year: "2024",
    doi: "10.4018/979-8-3693-6885-5.ch008",
    citation:
      "Rana, S. Optimizing Theoretical Foundations and Implications of Time Travel. Optimization Tools and Techniques for Enhanced Computational Efficiency, Elsevier. DOI: 10.4018/979-8-3693-6885-5.ch008",
  },
  {
    id: "pub-neuroquantology-2022",
    title: "The True Side of Time Travel",
    authors: "Siddharth Rana",
    type: "Journal Article",
    venue: "NeuroQuantology",
    year: "2022",
    doi: "10.14704/nq.2022.20.7.NQ33233",
    citation:
      "Rana, S. (2022). The True Side of Time Travel. NeuroQuantology, 20(7). DOI: 10.14704/nq.2022.20.7.NQ33233",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "SQL", "Java"],
  },
  {
    title: "Generative AI & Machine Learning",
    skills: [
      "LLM APIs",
      "Retrieval-Augmented Generation (RAG)",
      "FAISS",
      "Hugging Face",
      "Scikit-learn",
      "Random Forest",
    ],
  },
  {
    title: "Data Analysis & Visualization",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis",
      "Data Cleaning",
      "Anomaly Detection",
    ],
  },
  {
    title: "Databases & Business Intelligence",
    skills: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Power BI",
      "Microsoft Excel",
      "Dashboard Development",
      "Data Reporting",
    ],
  },
  {
    title: "Application Dev & Publishing",
    skills: ["Streamlit", "LaTeX", "Mathcha", "Git", "GitHub"],
  },
  {
    title: "Operations & Leadership",
    skills: [
      "Process Improvement",
      "Workflow Standardization",
      "Project Coordination",
      "Cross-functional Collaboration",
      "Technical Documentation",
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "AI, Data Analytics & Machine Learning Program",
    issuer: "DUCAT Institute",
    period: "2026 – Present",
    highlights: [
      "Hands-on training across Python, SQL, PostgreSQL, Advanced Excel, Power BI, Git, GitHub, and machine learning.",
      "Developing end-to-end analytics solutions spanning data cleaning, exploratory analysis, BI dashboards, and predictive models.",
      "Presented the Workforce Layoff Risk Analytics & Prediction System as the program's capstone project.",
    ],
  },
  {
    title: "Personality Development Program (PDP), Aptitude & Reasoning",
    issuer: "DUCAT Institute",
    period: "2026 – Present",
    highlights: [
      "Strengthening professional communication, presentation, interpersonal, and workplace readiness skills.",
      "Practicing quantitative aptitude, logical reasoning, and structured problem-solving alongside technical coursework.",
    ],
  },
];

export interface BookChapterMeta {
  id: string;
  folio: string;
  label: string;
  title: string;
  subtitle: string;
}

export const RECRUITER_CHAPTERS: BookChapterMeta[] = [
  {
    id: "cover",
    folio: "i",
    label: "Cover",
    title: "Siddharth Rana",
    subtitle: "Technical Edition · AI, ML & Analytics",
  },
  {
    id: "contents",
    folio: "ii",
    label: "Contents",
    title: "Table of Contents",
    subtitle: "A recruiter's index to projects, papers & experience",
  },
  {
    id: "projects",
    folio: "01",
    label: "Chapter I",
    title: "Selected Works",
    subtitle: "Applied AI, RAG & analytics systems",
  },
  {
    id: "experience",
    folio: "02",
    label: "Chapter II",
    title: "Field Notes",
    subtitle: "Academic content operations at SciAstra",
  },
  {
    id: "bibliography",
    folio: "03",
    label: "Chapter III",
    title: "Technical Papers",
    subtitle: "IEEE, Elsevier & peer-reviewed research",
  },
  {
    id: "craft",
    folio: "04",
    label: "Chapter IV",
    title: "Craft & Toolkit",
    subtitle: "Color-coded stack & ongoing certifications",
  },
  {
    id: "colophon",
    folio: "05",
    label: "Colophon",
    title: "Correspondence",
    subtitle: "Contact, links & downloadable CV",
  },
];

export const READER_CHAPTERS: BookChapterMeta[] = [
  {
    id: "cover",
    folio: "i",
    label: "Cover",
    title: "Siddharth Rana",
    subtitle: "Reader's Edition · Ideas, Books & Story",
  },
  {
    id: "contents",
    folio: "ii",
    label: "Contents",
    title: "Table of Contents",
    subtitle: "Stories, philosophies & live notebook",
  },
  {
    id: "origin",
    folio: "01",
    label: "Chapter I",
    title: "How It Started",
    subtitle: "Origin story, curiosity & turning points",
  },
  {
    id: "philosophy",
    folio: "02",
    label: "Chapter II",
    title: "Philosophies",
    subtitle: "Ideas & principles I keep returning to",
  },
  {
    id: "currently",
    folio: "03",
    label: "Chapter III",
    title: "Currently",
    subtitle: "Book #2: Almost Real & what's on my desk",
  },
  {
    id: "journal",
    folio: "04",
    label: "Chapter IV",
    title: "The Journal",
    subtitle: "Live essays, hypotheses, stories & visuals",
  },
  {
    id: "bibliography",
    folio: "05",
    label: "Chapter V",
    title: "Published Library",
    subtitle: "All 5 books, chapters & research works",
  },
  {
    id: "colophon",
    folio: "06",
    label: "Colophon",
    title: "Write a Letter",
    subtitle: "Correspondence, links & printable editions",
  },
];

export const BOOK_CHAPTERS: BookChapterMeta[] = RECRUITER_CHAPTERS;
