const DEFAULT_RESUME_FALLBACK = "Resume is available on request along with project walkthrough highlights.";

const PORTFOLIO_SCOPE_KEYWORDS = [
  "hi",
  "hello",
  "hey",
  "namaste",
  "help",
  "tell",
  "what",
  "which",
  "how",
  "who",
  "anand",
  "shukla",
  "he",
  "his",
  "him",
  "your",
  "you",
  "profile",
  "summary",
  "about",
  "experience",
  "kfintech",
  "yugabytedb",
  "yugabyte",
  "intern",
  "internship",
  "synup",
  "brandx",
  "project",
  "projects",
  "ordersync",
  "sikhoflow",
  "svr",
  "codesavant",
  "reservemate",
  "anubhav",
  "mealstack",
  "hotel",
  "skill",
  "skills",
  "data",
  "pipeline",
  "reconciliation",
  "validation",
  "quality",
  "backend",
  "api",
  "sql",
  "python",
  "fastapi",
  "rag",
  "agent",
  "langgraph",
  "langchain",
  "llamaindex",
  "qdrant",
  "celery",
  "redis",
  "tree-sitter",
  "ocr",
  "vision",
  "multimodal",
  "resume",
  "cv",
  "college",
  "education",
  "degree",
  "b.tech",
  "btech",
  "iiit",
  "nagpur",
  "contact",
  "email",
  "phone",
  "linkedin",
  "github",
  "leetcode",
  "knight",
  "2006",
  "aws",
  "lambda",
  "sqs",
  "s3",
  "mysql",
  "postgresql",
  "mongodb",
  "dynamodb",
  "elasticsearch",
  "docker",
  "hire",
  "fit",
  "achievement",
  "portfolio",
  "everything",
  "all",
];

const OUT_OF_SCOPE_REPLY =
  "I can only help with questions about Anand Shukla, his Data Engineering experience, projects, technical skills, LeetCode achievements, resume, or contact details.";

const portfolioContext = `
Candidate name: Anand Shukla
Role focus: Data Engineer (Python • SQL • AWS • YugabyteDB) & AI/Backend Systems Engineer.
Tone rule: Reply in clear, natural, professional English. Be concise, specific, and recruiter-ready.
Scope rule: Answer only questions about Anand Shukla's profile, experience, education, skills, achievements, and projects. If entirely outside scope, reply with: "${OUT_OF_SCOPE_REPLY}"
Evidence rule: Do not invent details. Use only the verified resume facts below.

Professional Summary:
- Data Engineer with hands-on experience in Python, SQL and AWS, currently validating data pipelines across AWS-hosted datasets and YugabyteDB.
- Experienced in writing data-quality scripts, performing source-to-target checks, investigating data mismatches, and developing backend services and cloud-based processing workflows.

Experience:
1. KFintech — Data Engineer (Sep 2026 – Present, India):
   - Write Python scripts and SQL queries to validate end-to-end data pipelines and check data accuracy across AWS-hosted datasets and YugabyteDB.
   - Perform source-to-target and record-level checks, compare processed data across systems, and investigate mismatches during pipeline validation.
2. Synup — SDE Intern (Jan 2026 – Apr 2026, Bengaluru, Karnataka, India):
   - Built a serverless, event-driven fan-out pipeline using AWS Lambda, MySQL and Elasticsearch to process application events across services.
   - Resolved a concurrency-related race condition by implementing transaction-safe MySQL updates to maintain consistency across distributed workflows.
3. BrandX — SDE Intern (Oct 2025 – Jan 2026, Noida, India):
   - Developed a booking system using Node.js and MongoDB with atomic slot allocation and reservation workflows for concurrent booking requests.
   - Improved database query patterns and introduced compound indexes to support efficient API responses under peak traffic.

Flagship Projects:
1. Multimodal Document Intelligence (github.com/aanandd02/multimodal-doc-intelligence):
   - Tech: Python, FastAPI, OCR, Vision LLM, OpenCV, AWS S3, SQS, Lambda.
   - Built an invoice and business-document processing pipeline combining OCR and vision-language models to extract structured JSON data.
   - Designed asynchronous S3, SQS and Lambda workflows with validation, confidence scoring and failure handling for document-processing tasks.
2. Enterprise RAG and Agent Platform (github.com/aanandd02/enterprise-agentic-rag):
   - Tech: Python, FastAPI, LangGraph, Qdrant, PostgreSQL, Redis, Celery, Docker.
   - Built PDF/DOCX ingestion and retrieval workflows using parsing, semantic chunking, embeddings, hybrid search, reranking and citation-grounded answers.
   - Implemented asynchronous ingestion with Redis and Celery, plus a multi-tool agent supporting knowledge retrieval and PostgreSQL tools.
3. AI Code Intelligence and Review Agent (github.com/aanandd02/ai-code-intelligence):
   - Tech: Python, FastAPI, React, Qdrant, Tree-sitter, Docker.
   - Developed a repository-aware coding assistant that indexes source code for semantic search and generates context-aware explanations and reviews.
   - Used Tree-sitter-based code chunking and vector retrieval to provide relevant repository context for code analysis and patch suggestions.

Additional Shipped Projects in Portfolio:
- OrderSync Backend API (github.com/aanandd02/ordersync-Backend): Async FastAPI & PostgreSQL order/transaction service with optimistic locking, idempotent transactions, SQL Window Functions & Raw SQL CTE reporting.
- SikhoFlow (sikhoflow.com, github.com/aanandd02/SikhoFlow): AI-powered educational infrastructure with personalized tutoring & automated assessments.
- AI HR Email Automation (github.com/aanandd02/Ai-emails-automation): Node.js + Groq SDK + Google Sheets + Nodemailer outreach pipeline.
- Shree Vishwanath Roadways (SVR) (svr-1skj.onrender.com): React 19 + Framer Motion logistics website.
- CodeSavant-AI (codesavant-ai.onrender.com): AI code review platform with Auth0, Node.js, and Groq API.
- ReserveMate (reservemate-frontend.onrender.com): Full-stack reservation app on React, Node.js, AWS DynamoDB & Lambda.
- Anubhav Billing (anubhav-billing.onrender.com): Pharmacy billing & inventory system (React, Node.js, MongoDB).
- MealStack (github.com/Aanandshukla02/MealStack): Secure food ordering backend with JWT auth and RBAC.
- Hotel Booking API (github.com/Aanandshukla02/Node_Hotels): REST API backend with Mongoose validation and role filtering.

Technical Skills:
- Programming: Python, SQL, Java, JavaScript
- Data Engineering: Data Pipeline Validation, Data Quality Checks, Source-to-Target Validation, Data Reconciliation, Python Scripting, SQL Queries
- Databases: YugabyteDB, PostgreSQL, MySQL, MongoDB, DynamoDB, Redis, Elasticsearch, Qdrant
- AWS / DevOps: S3, SQS, Lambda, EC2, API Gateway, CloudWatch, Docker, Git, GitHub, Postman
- Frameworks: FastAPI, LangChain, LangGraph, LlamaIndex, Hugging Face Transformers

Education:
- Indian Institute of Information Technology Nagpur — B.Tech in Electronics and Communication Engineering (Nov 2022 – Jun 2026, Nagpur, Maharashtra).
- Coursework: Database Management Systems, Data Structures and Algorithms, Operating Systems, Computer Networks.
- Senior School Certificate (Class XII, 2022) & Secondary School Certificate (Class X, 2020) — SMT D Singh, Doorwani Nagar, Naini, Prayagraj, Uttar Pradesh.

Achievements:
- LeetCode Knight with a contest rating of 2006; ranked in the top 2.44% globally and solved 400+ problems across DSA (leetcode.com/u/aanandd02).
- Built and deployed backend applications using Node.js, MongoDB, MySQL and AWS, applying API design and database fundamentals.

Contact:
- Location: Mirzapur, Uttar Pradesh, India
- Email: aanandd9076@gmail.com
- Phone: +91-9076823328
- LinkedIn: linkedin.com/in/aanandd02
- GitHub: github.com/aanandd02
- LeetCode: leetcode.com/u/aanandd02
`;

export function isPortfolioQuestion(question) {
  const normalized = question.toLowerCase();
  if (normalized.length > 3 && (normalized.includes("everything") || normalized.includes("all "))) {
    return true;
  }
  return PORTFOLIO_SCOPE_KEYWORDS.some((keyword) => normalized.includes(keyword));
}

export function getFallbackReply(input, resumeUrl = "") {
  const text = input.toLowerCase();

  if (text.includes("kfintech") || text.includes("current") || text.includes("yugabyte")) {
    return "At KFintech (Sep 2026 – Present), Anand works as a Data Engineer validating end-to-end data pipelines across AWS-hosted datasets and YugabyteDB using Python scripts and SQL queries, performing source-to-target and record-level checks and investigating data mismatches.";
  }

  if (text.includes("synup") || text.includes("brandx") || text.includes("experience") || text.includes("intern")) {
    return "Anand is currently a Data Engineer at KFintech (Sep 2026 – Present). Previously, he interned as an SDE at Synup (Jan–Apr 2026), building an AWS Lambda/MySQL/Elasticsearch event-driven fan-out pipeline and fixing a concurrency race condition, and at BrandX (Oct 2025–Jan 2026), engineering atomic MongoDB booking workflows with compound indexes.";
  }

  if (text.includes("multimodal") || text.includes("ocr") || text.includes("document")) {
    return "Multimodal Document Intelligence (Python, FastAPI, OCR, Vision LLM, OpenCV, AWS S3, SQS, Lambda) extracts structured JSON from invoices and business documents using asynchronous S3/SQS/Lambda workflows with confidence scoring and failure handling.";
  }

  if (text.includes("rag") || text.includes("langgraph") || text.includes("qdrant") || text.includes("celery")) {
    return "Enterprise RAG and Agent Platform (Python, FastAPI, LangGraph, Qdrant, PostgreSQL, Redis, Celery, Docker) handles async PDF/DOCX ingestion, semantic chunking, hybrid search, reranking, citation-grounded answers, and a multi-tool agent with PostgreSQL integration.";
  }

  if (text.includes("code intelligence") || text.includes("tree-sitter") || text.includes("review agent")) {
    return "AI Code Intelligence and Review Agent (Python, FastAPI, React, Qdrant, Tree-sitter, Docker) indexes repositories using Tree-sitter AST chunking and vector search to generate context-aware explanations, code reviews, and patch suggestions.";
  }

  if (text.includes("project") || text.includes("portfolio")) {
    return "Anand's 3 flagship projects are: 1) Multimodal Document Intelligence (OCR + Vision LLM on AWS S3/SQS/Lambda), 2) Enterprise RAG and Agent Platform (LangGraph, Qdrant, PostgreSQL, Redis, Celery), and 3) AI Code Intelligence and Review Agent (Tree-sitter, FastAPI, React, Qdrant).";
  }

  if (text.includes("leetcode") || text.includes("knight") || text.includes("2006") || text.includes("achievement")) {
    return "Anand is a LeetCode Knight with a contest rating of 2006 (Top 2.44% globally) and has solved 400+ DSA problems (leetcode.com/u/aanandd02).";
  }

  if (text.includes("skill") || text.includes("tech stack") || text.includes("database") || text.includes("aws")) {
    return "Anand's stack spans Python, SQL, Java, JavaScript; Data Pipeline Validation & Reconciliation; YugabyteDB, PostgreSQL, MySQL, MongoDB, DynamoDB, Redis, Elasticsearch, Qdrant; AWS (S3, SQS, Lambda, EC2, API Gateway, CloudWatch), Docker; and FastAPI, LangChain, LangGraph, LlamaIndex.";
  }

  if (text.includes("summary") || text.includes("profile") || text.includes("about") || text.includes("everything")) {
    return "Anand Shukla is a Data Engineer at KFintech with hands-on experience in Python, SQL, AWS, and YugabyteDB. He has interned at Synup and BrandX, built 3 flagship AI/Data systems, and holds a LeetCode Knight badge (2006 rating, Top 2.44% globally).";
  }

  if (text.includes("resume") || text.includes("cv")) {
    return resumeUrl ? `You can view Anand's resume here: ${resumeUrl}` : DEFAULT_RESUME_FALLBACK;
  }

  if (text.includes("college") || text.includes("education") || text.includes("degree") || text.includes("iiit")) {
    return "Anand holds a B.Tech in Electronics and Communication Engineering from IIIT Nagpur (Nov 2022 – Jun 2026), with coursework in DBMS, DSA, Operating Systems, and Computer Networks.";
  }

  if (text.includes("contact") || text.includes("email") || text.includes("phone") || text.includes("reach")) {
    return "You can reach Anand Shukla at aanandd9076@gmail.com, +91-9076823328, LinkedIn (linkedin.com/in/aanandd02), GitHub (github.com/aanandd02), or LeetCode (leetcode.com/u/aanandd02).";
  }

  if (!isPortfolioQuestion(text)) {
    return OUT_OF_SCOPE_REPLY;
  }

  return "You can ask about Anand's Data Engineering work at KFintech, his Synup/BrandX internships, flagship AI/RAG projects, LeetCode Knight (2006) rating, skills, or contact details.";
}

export async function fetchPortfolioAssistantReply({ question, messages = [], resumeUrl = "" }) {
  if (!isPortfolioQuestion(question)) {
    return OUT_OF_SCOPE_REPLY;
  }

  const proxyUrl = (import.meta.env.VITE_GROQ_PROXY_URL || "").trim();
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  const model = import.meta.env.VITE_GROQ_MODEL || "llama-3.3-70b-versatile";

  const recentMessages = messages.slice(-6).map((message) => ({
    role: message.role === "bot" ? "assistant" : "user",
    content: message.text,
  }));

  const payloadMessages = [
    {
      role: "system",
      content: `${portfolioContext}\nResume URL: ${resumeUrl || "Not currently set."}`,
    },
    ...recentMessages,
    {
      role: "user",
      content: question,
    },
  ];

  // Prefer secure server-side proxy when configured (keeps Groq key hidden from client bundle)
  if (proxyUrl) {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages: payloadMessages }),
    });
    if (!response.ok) {
      throw new Error(`Proxy request failed with status ${response.status}`);
    }
    const data = await response.json();
    const text = data?.reply?.trim() || data?.choices?.[0]?.message?.content?.trim();
    return text || getFallbackReply(question, resumeUrl);
  }

  if (!apiKey) {
    return getFallbackReply(question, resumeUrl);
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: 650,
      messages: payloadMessages,
    }),
  });

  if (!response.ok) {
    throw new Error(`Groq request failed with status ${response.status}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim();

  return text || getFallbackReply(question, resumeUrl);
}
