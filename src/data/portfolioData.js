import codeSavantImg from "@/assets/images/CodeSavant-AI.jpg";
import reserveMateImg from "@/assets/images/Reservemate.jpg";
import mealStackImg from "@/assets/images/MealStack.jpg";
import hotelApiImg from "@/assets/images/Hotel Booking API.jpg";
import svrImg from "@/assets/images/SVR.jpg";
import mailautoImg from "@/assets/images/ai-email-automation-banner.jpg";
import anubhavMedicalImg from "@/assets/images/AnubhavMedical.jpg";
import sikhoFlowImg from "@/assets/images/sikhoflow.jpg";

export const PROFILE = {
  name: "Anand Shukla",
  firstName: "Anand",
  headline: "DATA ENGINEER | PYTHON • SQL • AWS",
  roles: [
    "Data Engineer @ KFintech",
    "Python • SQL • AWS Specialist",
    "AWS Pipelines & YugabyteDB",
    "AI & RAG Systems Builder",
  ],
  location: "Hyderabad, Telangana, India",
  phone: "+91-9076823328",
  phoneHref: "tel:+919076823328",
  email: "aanandd9076@gmail.com",
  emailHref: "mailto:aanandd9076@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/aanandd02/",
    github: "https://github.com/aanandd02",
    leetcode: "https://leetcode.com/u/aanandd02/",
  },
  summary:
    "Data Engineer with hands-on experience in Python, SQL and AWS, currently validating data pipelines across AWS-hosted datasets and YugabyteDB. Experienced in writing data-quality scripts, performing source-to-target checks, investigating data mismatches, and developing backend services and cloud-based processing workflows.",
  heroStats: [
    {
      label: "Current Role",
      value: "KFintech",
      sub: "Data Engineer",
      accent: "cyan",
    },
    {
      label: "LeetCode Knight",
      value: "2006",
      sub: "Top 2.44% Globally",
      accent: "amber",
    },
    {
      label: "DSA Mastery",
      value: "400+",
      sub: "Problems Solved",
      accent: "emerald",
    },
    {
      label: "Core Stack",
      value: "AWS • SQL",
      sub: "Python & YugabyteDB",
      accent: "sky",
    },
  ],
};

export const EXPERIENCE_DATA = [
  {
    role: "Data Engineer",
    company: "KFintech",
    period: "Sep 2026 – Present",
    location: "Hyderabad, Telangana, India",
    badge: "Current",
    accent: "cyan",
    stack: ["Python", "SQL", "AWS Datasets", "YugabyteDB", "Data Quality", "Reconciliation"],
    highlights: [
      "Write Python scripts and SQL queries to validate end-to-end data pipelines and check data accuracy across AWS-hosted datasets and YugabyteDB.",
      "Perform source-to-target and record-level checks, compare processed data across systems, and investigate mismatches during pipeline validation.",
    ],
  },
  {
    role: "SDE Intern",
    company: "Synup",
    period: "Jan 2026 – Apr 2026",
    location: "Bengaluru, Karnataka, India",
    badge: "Internship",
    accent: "emerald",
    stack: ["AWS Lambda", "MySQL", "Elasticsearch", "Event-Driven", "Transactions"],
    highlights: [
      "Built a serverless, event-driven fan-out pipeline using AWS Lambda, MySQL and Elasticsearch to process application events across services.",
      "Resolved a concurrency-related race condition by implementing transaction-safe MySQL updates to maintain consistency across distributed workflows.",
    ],
  },
  {
    role: "SDE Intern",
    company: "BrandX",
    period: "Oct 2025 – Jan 2026",
    location: "Noida, India",
    badge: "Internship",
    accent: "amber",
    stack: ["Node.js", "MongoDB", "Atomic Workflows", "Compound Indexes", "REST APIs"],
    highlights: [
      "Developed a booking system using Node.js and MongoDB with atomic slot allocation and reservation workflows for concurrent booking requests.",
      "Improved database query patterns and introduced compound indexes to support efficient API responses under peak traffic.",
    ],
  },
];

export const EDUCATION_DATA = [
  {
    institution: "Indian Institute of Information Technology Nagpur",
    degree: "Bachelor of Technology in Electronics and Communication Engineering",
    period: "Nov 2022 – Jun 2026",
    location: "Nagpur, Maharashtra",
    badge: "B.Tech • Class of 2026",
    coursework: [
      "Database Management Systems",
      "Data Structures and Algorithms",
      "Operating Systems",
      "Computer Networks",
    ],
    wide: true,
  },
  {
    institution: "SMT D Singh, Doorwani Nagar, Naini, Prayagraj, Uttar Pradesh",
    degree: "Senior School Certificate (Class XII)",
    period: "2022",
    location: "Prayagraj, UP",
    badge: "Science Stream",
    description: "Completed Class 12th in Science Stream with Mathematics, Physics & Chemistry.",
  },
  {
    institution: "SMT D Singh, Doorwani Nagar, Naini, Prayagraj, Uttar Pradesh",
    degree: "Secondary School Certificate (Class X)",
    period: "2020",
    location: "Prayagraj, UP",
    badge: "High School",
    description: "Completed Class 10th with strong academic and analytical foundation.",
  },
];

export const FLAGSHIP_PROJECTS = [
  {
    id: "multimodal-doc-intelligence",
    title: "Multimodal Document Intelligence",
    category: "Document AI & Serverless",
    tag: "OCR + Vision LLM",
    accent: "cyan",
    githubLink: "https://github.com/aanandd02/multimodal-doc-intelligence",
    liveLink: "",
    tech: ["Python", "FastAPI", "OCR", "Vision LLM", "OpenCV", "AWS S3", "SQS", "Lambda"],
    pipelineSteps: ["S3", "SQS", "Lambda + OCR", "Vision LLM", "JSON"],
    description:
      "Invoice and business-document pipeline combining OCR and vision-language models to extract schema-validated JSON.",
    problem:
      "Unstructured PDFs and scanned invoices vary wildly in layout, causing brittle regex/OCR-only extractors to drop line items or misread totals. Built an async event-driven pipeline combining OpenCV preprocessing, OCR, and Vision LLM verification with confidence scoring.",
    sampleOutput: `{
  "document_id": "inv_2026_0984",
  "vendor": "Acme Cloud Infrastructure",
  "total_amount": 48250.00,
  "confidence_score": 0.97,
  "validation_status": "PASSED"
}`,
    highlights: [
      "Built an invoice and business-document processing pipeline combining OCR and vision-language models to extract structured JSON data.",
      "Designed asynchronous S3, SQS and Lambda workflows with validation, confidence scoring and failure handling for document-processing tasks.",
    ],
  },
  {
    id: "enterprise-agentic-rag",
    title: "Enterprise RAG and Agent Platform",
    category: "Agentic AI & Hybrid Search",
    tag: "LangGraph + Qdrant",
    accent: "emerald",
    githubLink: "https://github.com/aanandd02/enterprise-agentic-rag",
    liveLink: "",
    tech: ["Python", "FastAPI", "LangGraph", "Qdrant", "PostgreSQL", "Redis", "Celery", "Docker"],
    pipelineSteps: ["Parse", "Chunk", "Celery + Redis", "Qdrant Rerank", "Agent"],
    description:
      "PDF/DOCX ingestion and retrieval platform with hybrid search, reranking, citation-grounded answers, and PostgreSQL tools.",
    problem:
      "Standard vector-only RAG struggles on exact identifiers and multi-step analytical queries. Combined semantic chunking, Qdrant hybrid search + reranking, async Redis/Celery document ingestion, and a LangGraph agent equipped with PostgreSQL query tools.",
    sampleOutput: `{
  "answer": "Q3 reconciliation variance dropped by 42% after batch checksums [doc_14#p3].",
  "tools_invoked": ["qdrant_hybrid_search", "postgres_sql_query"],
  "citations": ["compliance_playbook.pdf (p.3)"]
}`,
    highlights: [
      "Built PDF/DOCX ingestion and retrieval workflows using parsing, semantic chunking, embeddings, hybrid search, reranking and citation-grounded answers.",
      "Implemented asynchronous ingestion with Redis and Celery, plus a multi-tool agent supporting knowledge retrieval and PostgreSQL tools.",
    ],
  },
  {
    id: "ai-code-intelligence",
    title: "AI Code Intelligence and Review Agent",
    category: "Developer Tooling & AST",
    tag: "Tree-sitter + RAG",
    accent: "amber",
    githubLink: "https://github.com/aanandd02/ai-code-intelligence",
    liveLink: "",
    tech: ["Python", "FastAPI", "React", "Qdrant", "Tree-sitter", "Docker"],
    pipelineSteps: ["Repo", "Tree-sitter AST", "Qdrant", "Search", "Review"],
    description:
      "Repository-aware coding assistant using Tree-sitter chunking and vector retrieval for context-aware code reviews and patches.",
    problem:
      "Naive line-based code splitting breaks functions and classes mid-logic, degrading LLM code review accuracy. Used Tree-sitter AST parsing to index coherent syntactic units into Qdrant for repository-aware explanations and patch suggestions.",
    sampleOutput: `{
  "target_symbol": "reconcile_partition()",
  "risk": "Missing transaction rollback on partial batch write",
  "suggested_patch": "Wrap upsert loop inside async with session.begin():"
}`,
    highlights: [
      "Developed a repository-aware coding assistant that indexes source code for semantic search and generates context-aware explanations and reviews.",
      "Used Tree-sitter-based code chunking and vector retrieval to provide relevant repository context for code analysis and patch suggestions.",
    ],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: "OrderSync Backend API",
    description:
      "Async FastAPI & PostgreSQL order/transaction system with optimistic locking, idempotent transactions, SQL Window Functions, and Raw SQL CTE reporting.",
    image: null,
    badge: "FastAPI • PostgreSQL",
    color: "#22d3ee",
    githubLink: "https://github.com/aanandd02/ordersync-Backend",
    liveLink: "",
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy 2.0", "asyncpg"],
    date: "2026",
  },
  {
    title: "SikhoFlow",
    description:
      "AI-powered infrastructure for modern educational institutions featuring personalized tutoring, automated assessments, and administrative workflows.",
    image: sikhoFlowImg,
    color: "#22d3ee",
    githubLink: "https://github.com/aanandd02/SikhoFlow",
    liveLink: "https://sikhoflow.com",
    tech: ["AI/LLMs", "Modern Frontend", "Cloud Infrastructure"],
    date: "2026",
  },
  {
    title: "AI HR Email Automation",
    description:
      "Automates personalized HR outreach emails using Google Sheets contacts, Groq-based subject/body generation, Gmail delivery, and duplicate prevention.",
    image: mailautoImg,
    color: "#34d399",
    githubLink: "https://github.com/aanandd02/Ai-emails-automation",
    liveLink: "",
    tech: ["Node.js (ESM)", "Groq SDK", "Google Sheets API", "Nodemailer"],
    date: "Nov 2025",
  },
  {
    title: "Shree Vishwanath Roadways (SVR)",
    description:
      "Single-page logistics website with hero video, fleet gallery lightbox, testimonial carousel, contact + maps, WhatsApp/Quote actions, and PWA caching.",
    image: svrImg,
    color: "#fbbf24",
    githubLink: "https://github.com/aanandd02/SVR",
    liveLink: "https://svr-1skj.onrender.com",
    tech: ["React 19", "Vite 7", "Framer Motion", "Tailwind CSS"],
    date: "Oct 2025",
  },
  {
    title: "CodeSavant-AI",
    description:
      "AI-powered code review app where users submit code by language and get structured feedback for mistakes, improvements, and corrected code via Groq API.",
    image: codeSavantImg,
    color: "#38bdf8",
    githubLink: "https://github.com/aanandd02/CodeSavant-AI",
    liveLink: "https://codesavant-ai.onrender.com",
    tech: ["React 19", "Auth0", "Node.js", "Express", "Groq API"],
    date: "Jan 2025 – Feb 2025",
  },
  {
    title: "ReserveMate",
    description:
      "Full-stack restaurant reservation app with React frontend and Express API, validated booking flow, success UX, and AWS DynamoDB + Lambda storage.",
    image: reserveMateImg,
    color: "#34d399",
    githubLink: "https://github.com/aanandd02/ReserveMate",
    liveLink: "https://reservemate-frontend.onrender.com",
    tech: ["React 18", "Node.js", "Express", "AWS DynamoDB", "AWS Lambda"],
    date: "Nov 2024 – Jan 2025",
  },
  {
    title: "Anubhav Billing",
    description:
      "Billing and pharmacy management platform focused on streamlined invoice handling, stock tracking, and day-to-day medical store operations.",
    image: anubhavMedicalImg,
    color: "#f87171",
    githubLink: "https://github.com/aanandd02/Anubhav-Billing",
    liveLink: "https://anubhav-billing.onrender.com/",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    date: "2025",
  },
  {
    title: "MealStack",
    description:
      "Secure backend service featuring JWT authentication, role-based access control, and order-management endpoints for food ordering workflows.",
    image: mealStackImg,
    color: "#60a5fa",
    githubLink: "https://github.com/Aanandshukla02/MealStack",
    liveLink: "",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT Auth"],
    date: "Mar 2025 – Apr 2025",
  },
  {
    title: "Hotel Booking API",
    description:
      "RESTful API backend for hotel room and reservation management with strict Mongoose schema validation and role-based filtering.",
    image: hotelApiImg,
    color: "#fbbf24",
    githubLink: "https://github.com/Aanandshukla02/Node_Hotels",
    liveLink: "",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
    date: "May 2025 – Jun 2025",
  },
];

export const ACHIEVEMENTS_DATA = [
  {
    title: "LeetCode Knight — Rating 2006",
    metric: "Top 2.44%",
    subMetric: "400+ DSA Problems Solved",
    description:
      "Achieved LeetCode Knight badge with a peak contest rating of 2006, ranking in the top 2.44% globally across algorithmic contests with 400+ problems solved.",
    link: "https://leetcode.com/u/aanandd02/",
    linkLabel: "View LeetCode Profile",
    accent: "amber",
  },
  {
    title: "Production Backend & Cloud Systems",
    metric: "AWS + DBs",
    subMetric: "End-to-End Delivery",
    description:
      "Built and deployed backend applications using Node.js, MongoDB, MySQL and AWS, applying resilient API design, transactional consistency, and database indexing fundamentals.",
    link: "https://github.com/aanandd02",
    linkLabel: "Explore GitHub Repos",
    accent: "cyan",
  },
];
