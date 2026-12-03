import {
  PROFILE,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  FLAGSHIP_PROJECTS,
  ARCHIVE_PROJECTS,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";

const DEFAULT_RESUME_FALLBACK =
  "Here is **Anand Shukla's** latest Resume (Data Engineer — Python, SQL, AWS, YugabyteDB). You can view or download the PDF directly using the buttons below.";

const OUT_OF_SCOPE_REPLY =
  "I am Anand Shukla's portfolio assistant. I can share any details about Anand — his phone number, email, location, experience, skills, education, all 12 projects, LeetCode Knight (2006) achievements, or resume.";

function buildPortfolioContext() {
  const expText = EXPERIENCE_DATA.map(
    (e, i) =>
      `${i + 1}. ${e.company} — ${e.role} (${e.period}, ${e.location})\n   Stack: ${e.stack.join(", ")}\n   ${e.highlights.map((h) => `- ${h}`).join("\n   ")}`
  ).join("\n");

  const eduText = EDUCATION_DATA.map(
    (ed) =>
      `- ${ed.degree} | ${ed.institution} (${ed.period}, ${ed.location})${
        ed.coursework ? ` | Coursework: ${ed.coursework.join(", ")}` : ""
      }${ed.description ? ` | ${ed.description}` : ""}`
  ).join("\n");

  const flagshipText = FLAGSHIP_PROJECTS.map(
    (p, i) =>
      `${i + 1}. ${p.title} (${p.githubLink})\n   Tech: ${p.tech.join(", ")}\n   ${p.highlights.map((h) => `- ${h}`).join("\n   ")}`
  ).join("\n");

  const shippedText = ARCHIVE_PROJECTS.map(
    (p, i) =>
      `${i + 4}. ${p.title} (${p.date}) | Tech: ${p.tech.join(", ")}${
        p.githubLink ? ` | GitHub: ${p.githubLink}` : ""
      }${p.liveLink ? ` | Live: ${p.liveLink}` : ""}\n   - ${p.description}`
  ).join("\n");

  const achText = ACHIEVEMENTS_DATA.map(
    (a) => `- ${a.title} (${a.metric}, ${a.subMetric}): ${a.description} [${a.link}]`
  ).join("\n");

  return `You are Anand AI, the official portfolio assistant for ${PROFILE.name}.

STRICT ANSWERING RULES:
1. Answer the EXACT question asked, directly and accurately, using ONLY the verified facts below.
2. If the user asks for a specific detail (for example: "anand ka number do", "email", "location", "college", "school", "LeetCode rating", or a specific project), give THAT exact requested information directly first in 1-2 crisp lines without dumping unrelated paragraphs.
3. If the user asks for full details ("sab batao", "all projects", "full profile", "summary"), provide all relevant verified details clearly using concise bullet points.
4. Understand English, Hindi, and Hinglish seamlessly (e.g., "anand ka number do", "resume lake do mujhe", "uske projects batao", "kahan kaam karta hai") and reply in natural, polite English or Hinglish matching the user's style.
5. When asked for Resume or CV, provide a crisp 1-2 line response confirming the resume is attached below for preview and PDF download (the UI automatically renders an interactive View & Download Resume card below your reply, so do NOT output raw file paths like "/Anand_Shukla_Resume.pdf").
6. Never invent, extrapolate, or guess ANY fact, metric, percentage, latency, or company outcome (such as ">30%" or undocumented numbers) not explicitly stated below.
7. Format responses cleanly using only "**bold**" labels and "- " bullet points (never single "*italic*" asterisks or trailing stray "*").
8. If a question is completely unrelated to Anand Shukla (e.g., general trivia, math homework, weather), politely reply: "${OUT_OF_SCOPE_REPLY}"

=== VERIFIED PROFILE DATA ===
Name: ${PROFILE.name}
Headline: ${PROFILE.headline}
Current Role: Data Engineer at KFintech (Sep 2026 – Present)
Location / Address: ${PROFILE.location}
Phone / Mobile Number: ${PROFILE.phone}
Email: ${PROFILE.email}
LinkedIn: ${PROFILE.links.linkedin}
GitHub: ${PROFILE.links.github}
LeetCode: ${PROFILE.links.leetcode}

Professional Summary:
${PROFILE.summary}

Experience:
${expText}

Education:
${eduText}

Technical Skills:
- Programming: Python, SQL, Java, JavaScript
- Data Engineering: Data Pipeline Validation, Data Quality Checks, Source-to-Target Validation, Data Reconciliation, Python Scripting, SQL Queries, ETL Pipelines
- Databases & Search: YugabyteDB, PostgreSQL, MySQL, MongoDB, DynamoDB, Redis, Elasticsearch, Qdrant
- AWS / DevOps: S3, SQS, Lambda, EC2, API Gateway, CloudWatch, Docker, Git, GitHub, Postman
- Frameworks & AI: FastAPI, LangChain, LangGraph, LlamaIndex, Hugging Face Transformers

Flagship AI & Data Projects (3):
${flagshipText}

Shipped Full-Stack, Automation & Backend Projects (9):
${shippedText}

Achievements:
${achText}
`;
}

const OUT_OF_SCOPE_TOPICS = [
  "weather",
  "cricket",
  "movie",
  "recipe",
  "joke",
  "bitcoin",
  "crypto",
  "president",
  "capital of",
  "solve x",
];

export function isPortfolioQuestion(question) {
  const normalized = question.trim().toLowerCase();
  if (!normalized) return false;
  // Only block obvious non-portfolio trivia if it doesn't mention Anand
  const mentionsAnand =
    normalized.includes("anand") ||
    normalized.includes("aanand") ||
    normalized.includes("shukla");
  if (mentionsAnand) return true;
  return !OUT_OF_SCOPE_TOPICS.some((topic) => normalized.includes(topic));
}

export function detectAssistantActions(question = "", reply = "") {
  const q = String(question || "").toLowerCase();
  const r = String(reply || "").toLowerCase();
  const actions = [];

  if (
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("biodata") ||
    r.includes("anand_shukla_resume") ||
    (r.includes("resume") && (r.includes("download") || r.includes("view") || r.includes("attached")))
  ) {
    actions.push("resume");
  }

  if (
    q.includes("contact") ||
    q.includes("number") ||
    q.includes("phone") ||
    q.includes("mobile") ||
    q.includes("call") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("reach") ||
    q.includes("connect") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    actions.push("contact");
  }

  return actions;
}

export function cleanAssistantReply(reply = "") {
  return String(reply || "")
    .replace(/\*\*\/Anand_Shukla_Resume\.pdf\*\*/gi, "")
    .replace(/\/?Anand_Shukla_Resume\.pdf/gi, "")
    .replace(/^\s*\*\s*$/gm, "")
    .replace(/\s+\*\s*$/gm, "")
    .replace(/:\s*$/gm, ".")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function getFallbackReply(input) {
  const text = input.toLowerCase();

  // Direct single-field queries first (phone / number / email / location / links)
  if (
    text.includes("number") ||
    text.includes("phone") ||
    text.includes("mobile") ||
    text.includes("call") ||
    text.includes("whatsapp") ||
    text.includes("no.")
  ) {
    return `Anand Shukla's phone number is **${PROFILE.phone}**.`;
  }

  if (text.includes("email") || text.includes("mail") || text.includes("gmail")) {
    return `Anand Shukla's email address is **${PROFILE.email}**.`;
  }

  if (
    text.includes("location") ||
    text.includes("address") ||
    text.includes("where") ||
    text.includes("kahan") ||
    text.includes("city") ||
    text.includes("hyderabad") ||
    text.includes("mirzapur")
  ) {
    return `Anand Shukla is currently based in **${PROFILE.location}**.`;
  }

  if (text.includes("linkedin")) {
    return `Anand Shukla's LinkedIn profile: ${PROFILE.links.linkedin}`;
  }

  if (text.includes("github") && !text.includes("project")) {
    return `Anand Shukla's GitHub profile: ${PROFILE.links.github}`;
  }

  if (text.includes("leetcode") || text.includes("knight") || text.includes("2006") || text.includes("rating") || text.includes("dsa")) {
    return `Anand Shukla is a **LeetCode Knight** with a **2006** contest rating (**Top 2.44%** globally) and **400+ DSA problems** solved.\nProfile: ${PROFILE.links.leetcode}`;
  }

  if (text.includes("contact") || text.includes("reach") || text.includes("connect")) {
    return [
      `**${PROFILE.name} — Contact Details:**`,
      `- **Phone:** ${PROFILE.phone}`,
      `- **Email:** ${PROFILE.email}`,
      `- **Location:** ${PROFILE.location}`,
      `- **LinkedIn:** ${PROFILE.links.linkedin}`,
      `- **GitHub:** ${PROFILE.links.github}`,
      `- **LeetCode:** ${PROFILE.links.leetcode}`,
    ].join("\n");
  }

  if (
    text.includes("resume") ||
    text.includes("cv") ||
    text.includes("biodata")
  ) {
    return DEFAULT_RESUME_FALLBACK;
  }

  if (text.includes("school") || text.includes("10th") || text.includes("12th") || text.includes("class x") || text.includes("class xii")) {
    return [
      "**School Education:**",
      "- **Class XII (2022):** SMT D Singh, Doorwani Nagar, Naini, Prayagraj, Uttar Pradesh (Science Stream)",
      "- **Class X (2020):** SMT D Singh, Doorwani Nagar, Naini, Prayagraj, Uttar Pradesh",
    ].join("\n");
  }

  if (text.includes("college") || text.includes("education") || text.includes("degree") || text.includes("iiit") || text.includes("btech") || text.includes("b.tech")) {
    return [
      "**Education:**",
      "- **B.Tech in ECE (Nov 2022 – Jun 2026):** Indian Institute of Information Technology (IIIT), Nagpur — Coursework: DBMS, DSA, Operating Systems, Computer Networks",
      "- **Class XII (2022) & Class X (2020):** SMT D Singh, Doorwani Nagar, Naini, Prayagraj, Uttar Pradesh",
    ].join("\n");
  }

  if (text.includes("kfintech") || text.includes("yugabyte") || text.includes("current")) {
    return "At **KFintech** (Sep 2026 – Present), Anand works as a **Data Engineer**, writing Python scripts and SQL queries to validate end-to-end data pipelines across AWS-hosted datasets and **YugabyteDB**, performing source-to-target & record-level checks and investigating data mismatches.";
  }

  if (text.includes("synup") || text.includes("brandx") || text.includes("experience") || text.includes("intern") || text.includes("work") || text.includes("job")) {
    return [
      "**Experience:**",
      "- **KFintech — Data Engineer** (Sep 2026 – Present): Python & SQL pipeline validation across AWS datasets and YugabyteDB.",
      "- **Synup — SDE Intern** (Jan 2026 – Apr 2026, Bengaluru): Serverless event-driven fan-out pipeline with AWS Lambda, MySQL, Elasticsearch; resolved concurrency race condition with transaction-safe MySQL updates.",
      "- **BrandX — SDE Intern** (Oct 2025 – Jan 2026, Noida): High-concurrency booking system with Node.js, MongoDB atomic slot allocation, and compound indexes.",
    ].join("\n");
  }

  if (text.includes("ordersync")) {
    return "**OrderSync Backend API** (github.com/aanandd02/ordersync-Backend): Async FastAPI & PostgreSQL order/transaction system with SQLAlchemy 2.0, optimistic locking, idempotent transactions, SQL Window Functions, and Raw SQL CTE reporting.";
  }

  if (text.includes("multimodal") || text.includes("ocr") || text.includes("document")) {
    return "**Multimodal Document Intelligence** (github.com/aanandd02/multimodal-doc-intelligence): Python, FastAPI, OCR, Vision LLM, OpenCV, AWS S3, SQS, Lambda — extracts structured JSON from invoices with validation, confidence scoring, and failure handling.";
  }

  if (text.includes("rag") || text.includes("langgraph") || text.includes("qdrant") || text.includes("celery")) {
    return "**Enterprise RAG and Agent Platform** (github.com/aanandd02/enterprise-agentic-rag): Python, FastAPI, LangGraph, Qdrant, PostgreSQL, Redis, Celery, Docker — async PDF/DOCX ingestion, hybrid search, reranking, citation-grounded answers, and multi-tool PostgreSQL agent.";
  }

  if (text.includes("code intelligence") || text.includes("tree-sitter") || text.includes("review agent")) {
    return "**AI Code Intelligence and Review Agent** (github.com/aanandd02/ai-code-intelligence): Python, FastAPI, React, Qdrant, Tree-sitter, Docker — AST-level code chunking & semantic retrieval for context-aware code explanations and patch suggestions.";
  }

  if (text.includes("project") || text.includes("portfolio")) {
    return [
      "**Anand's 12 Projects:**",
      "- **Flagship AI & Data:** Multimodal Document Intelligence, Enterprise RAG and Agent Platform, AI Code Intelligence and Review Agent",
      "- **Shipped Full-Stack & Backend:** OrderSync Backend API (FastAPI + PostgreSQL), SikhoFlow, AI HR Email Automation, Shree Vishwanath Roadways (SVR), CodeSavant-AI, ReserveMate, Anubhav Billing, MealStack, Hotel Booking API",
    ].join("\n");
  }

  if (text.includes("skill") || text.includes("tech") || text.includes("stack") || text.includes("database") || text.includes("aws")) {
    return [
      "**Technical Skills:**",
      "- **Programming:** Python, SQL, Java, JavaScript",
      "- **Data Engineering:** Data Pipeline Validation, Data Quality Checks, Source-to-Target Validation, Data Reconciliation",
      "- **Databases:** YugabyteDB, PostgreSQL, MySQL, MongoDB, DynamoDB, Redis, Elasticsearch, Qdrant",
      "- **AWS / DevOps:** S3, SQS, Lambda, EC2, API Gateway, CloudWatch, Docker, Git, GitHub, Postman",
      "- **Frameworks & AI:** FastAPI, LangChain, LangGraph, LlamaIndex, Hugging Face Transformers",
    ].join("\n");
  }

  if (
    text.includes("anand") ||
    text.includes("summary") ||
    text.includes("profile") ||
    text.includes("about") ||
    text.includes("everything") ||
    text.includes("sab") ||
    text.includes("all") ||
    text.includes("hi") ||
    text.includes("hello") ||
    text.includes("hey")
  ) {
    return [
      `**${PROFILE.name}** — ${PROFILE.headline}`,
      `- **Current Role:** Data Engineer at KFintech (Sep 2026 – Present) | Previously SDE Intern at Synup & BrandX`,
      `- **Education:** B.Tech ECE, IIIT Nagpur (2022–2026)`,
      `- **Achievements:** LeetCode Knight (2006 rating, Top 2.44%, 400+ solved)`,
      `- **Contact:** ${PROFILE.phone} | ${PROFILE.email} | ${PROFILE.location}`,
      "Ask me anything specific — phone number, email, any project, experience, or skills!",
    ].join("\n");
  }

  if (!isPortfolioQuestion(text)) {
    return OUT_OF_SCOPE_REPLY;
  }

  return `Ask me anything about **Anand Shukla** — phone number (${PROFILE.phone}), email (${PROFILE.email}), KFintech/Synup/BrandX experience, all 12 projects, skills, education, or LeetCode Knight (2006) achievements.`;
}

const DEFAULT_MODEL = "openai/gpt-oss-120b";
const FALLBACK_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

function resolveModel(configuredModel) {
  const clean = (configuredModel || "").trim();
  if (!clean || clean === "llama-3.3-70b-versatile") {
    return DEFAULT_MODEL;
  }
  return clean;
}

export async function fetchPortfolioAssistantReply({ question, history = [], resumeUrl = "" }) {
  if (!isPortfolioQuestion(question)) {
    return OUT_OF_SCOPE_REPLY;
  }

  const proxyUrl = (import.meta.env.VITE_GROQ_PROXY_URL || "").trim();
  const apiKey = (import.meta.env.VITE_GROQ_API_KEY || "").trim();
  const model = resolveModel(import.meta.env.VITE_GROQ_MODEL);

  // Only include prior turns (excluding the current question to avoid duplicates)
  const recentMessages = history.slice(-6).map((message) => ({
    role: message.role === "bot" ? "assistant" : "user",
    content: message.text,
  }));

  const payloadMessages = [
    {
      role: "system",
      content: `${buildPortfolioContext()}\nDirect Resume URL: ${resumeUrl || "/Anand_Shukla_Resume.pdf"}`,
    },
    ...recentMessages,
    {
      role: "user",
      content: question,
    },
  ];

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
    return cleanAssistantReply(text || getFallbackReply(question, resumeUrl));
  }

  if (!apiKey) {
    return getFallbackReply(question, resumeUrl);
  }

  const candidates = Array.from(new Set([model, ...FALLBACK_MODELS]));
  for (const candidate of candidates) {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: candidate,
        temperature: 0.2,
        max_tokens: 700,
        messages: payloadMessages,
      }),
    });

    if (response.status === 404) {
      continue;
    }

    if (!response.ok) {
      throw new Error(`Groq request failed with status ${response.status}`);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (text) return cleanAssistantReply(text);
  }

  return getFallbackReply(question, resumeUrl);
}
