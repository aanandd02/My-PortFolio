import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RotateCcw,
  X,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  Bot,
  Cpu,
  FileText,
  Download,
  Phone,
  Mail,
  Linkedin,
  Github,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import {
  downloadResumePdf,
  getPublicResumeUrl,
  openResumeModal,
  resolvePublicResumeUrl,
} from "@/lib/resume";
import {
  cleanAssistantReply,
  detectAssistantActions,
  fetchPortfolioAssistantReply,
  getFallbackReply,
} from "@/lib/portfolioAssistant";

const QUICK_PROMPTS = [
  { label: "Get Resume PDF", query: "Share Anand Shukla's resume" },
  { label: "Contact & Phone", query: "What is Anand's phone number, email and LinkedIn?" },
  { label: "KFintech Work", query: "Tell me about Anand's Data Engineering work at KFintech" },
  { label: "AI & Data Projects", query: "Walk through Anand's top AI & Data Engineering projects" },
  { label: "Skills & AWS", query: "List Anand's core Data Engineering, AWS & database skills" },
  { label: "LeetCode 2006", query: "Tell me about his LeetCode Knight rating & DSA achievements" },
];

const WELCOME_MESSAGE =
  "Hi! I'm **Anand AI**, Anand Shukla's interactive portfolio assistant. Ask me anything about his Data Engineering work at **KFintech**, **AWS & YugabyteDB** pipelines, **12 projects**, contact info, or request his **Resume PDF** anytime.";

function formatTime(timestamp) {
  if (!timestamp) return "";
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

function renderInlineTokens(text) {
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|https?:\/\/[^\s)]+|(?:github\.com|linkedin\.com|leetcode\.com)\/[^\s),]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+91[-\s]?\d{10})/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index).replace(/\*{2,}/g, ""));
    }
    const token = match[0];

    if (token.startsWith("[") && token.includes("](") && token.endsWith(")")) {
      const splitIdx = token.indexOf("](");
      const label = token.slice(1, splitIdx);
      const href = token.slice(splitIdx + 2, -1);
      parts.push(
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-blue-400/60 dark:decoration-cyan-400/60 underline-offset-2 text-blue-700 dark:text-cyan-300 font-medium hover:opacity-80"
        >
          {label}
        </a>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={match.index} className="font-bold text-slate-950 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={match.index} className="italic font-semibold text-slate-900 dark:text-slate-100">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 font-mono text-[11px] text-blue-700 dark:text-cyan-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.includes("@") && !token.startsWith("http")) {
      parts.push(
        <a
          key={match.index}
          href={`mailto:${token}`}
          className="underline decoration-blue-400/60 dark:decoration-cyan-400/60 underline-offset-2 text-blue-700 dark:text-cyan-300 font-medium hover:opacity-80"
        >
          {token}
        </a>
      );
    } else if (token.startsWith("+91")) {
      parts.push(
        <a
          key={match.index}
          href={`tel:${token.replace(/[-\s]/g, "")}`}
          className="underline decoration-emerald-500/60 underline-offset-2 text-emerald-700 dark:text-emerald-300 font-semibold hover:opacity-80"
        >
          {token}
        </a>
      );
    } else {
      const href = token.startsWith("http") ? token : `https://${token}`;
      parts.push(
        <a
          key={match.index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-blue-400/60 dark:decoration-cyan-400/60 underline-offset-2 text-blue-700 dark:text-cyan-300 hover:opacity-80"
        >
          {token}
        </a>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex).replace(/\*{2,}/g, ""));
  }
  return parts;
}

function FormattedBotMessage({ text }) {
  const lines = String(text || "").split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed || /^[*_-]+$/.test(trimmed)) return <div key={idx} className="h-1" />;

        if (/^#{1,4}\s+/.test(trimmed)) {
          return (
            <div key={idx} className="font-display text-xs sm:text-sm font-bold text-blue-700 dark:text-cyan-300 pt-1">
              {trimmed.replace(/^#{1,4}\s+/, "")}
            </div>
          );
        }

        const isBullet = /^[-*•]\s+/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^[-*•]\s+/, "") : line;

        return (
          <div key={idx} className={isBullet ? "flex items-start gap-2 pl-1" : ""}>
            {isBullet && (
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-cyan-400" />
            )}
            <span>
              {renderInlineTokens(content).map((part, pIdx) => (
                <Fragment key={pIdx}>{part}</Fragment>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function PortfolioChatbot() {
  const [resumeUrl, setResumeUrl] = useState(() => getPublicResumeUrl());
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const replyTimerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      ts: Date.now(),
      text: WELCOME_MESSAGE,
      actions: [],
    },
  ]);

  const openChat = () => {
    setIsOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 180);
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    let active = true;
    resolvePublicResumeUrl().then((url) => {
      if (active) setResumeUrl(url);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onExternalOpen = (e) => {
      openChat();
      const prompt = e?.detail?.prompt;
      if (prompt) {
        window.setTimeout(() => ask(prompt), 220);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) closeChat();
    };
    window.addEventListener("open-anand-ai", onExternalOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-anand-ai", onExternalOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    const prevStyle = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    };

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.position = prevStyle.position;
      document.body.style.top = prevStyle.top;
      document.body.style.left = prevStyle.left;
      document.body.style.right = prevStyle.right;
      document.body.style.width = prevStyle.width;
      document.body.style.overflow = prevStyle.overflow;
      document.body.style.paddingRight = prevStyle.paddingRight;

      const prevScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages.length, isThinking, isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    };
  }, []);

  const resetChat = () => {
    if (replyTimerRef.current) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setInput("");
    setIsThinking(false);
    setMessages([
      {
        role: "bot",
        ts: Date.now(),
        text: WELCOME_MESSAGE,
        actions: [],
      },
    ]);
  };

  const ask = async (question) => {
    const clean = question.trim();
    if (!clean || isThinking) return;

    const userMsg = { role: "user", text: clean, ts: Date.now() };
    const priorHistory = [...messages];
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsThinking(true);

    const delay = 260 + Math.floor(Math.random() * 200);
    replyTimerRef.current = window.setTimeout(async () => {
      try {
        const rawReply = await fetchPortfolioAssistantReply({
          question: clean,
          history: priorHistory,
          resumeUrl,
        });
        const cleaned = cleanAssistantReply(rawReply);
        const actions = detectAssistantActions(clean, rawReply);
        const finalText =
          cleaned ||
          (actions.includes("resume")
            ? "Here is **Anand Shukla's** latest Resume PDF. You can view it directly or download a copy below."
            : getFallbackReply(clean, resumeUrl));

        setMessages((prev) => [
          ...prev,
          { role: "bot", text: finalText, actions, ts: Date.now() + 1 },
        ]);
      } catch (error) {
        const fallback = getFallbackReply(clean, resumeUrl);
        const actions = detectAssistantActions(clean, fallback);
        setMessages((prev) => [
          ...prev,
          { role: "bot", text: fallback, actions, ts: Date.now() + 1 },
        ]);
        console.error("Portfolio assistant failed:", error);
      } finally {
        setIsThinking(false);
        replyTimerRef.current = null;
      }
    }, delay);
  };

  const handleCopy = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleOpenResume = () => {
    closeChat();
    openResumeModal();
  };

  return (
    <>
      {/* Click-away Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-slate-950/60 sm:bg-slate-950/15 touch-none"
            onClick={closeChat}
          />
        )}
      </AnimatePresence>

      {/* VIP Chat Drawer (triggered via Header / Hero / Project AI buttons) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed z-[95] flex flex-col overflow-hidden overscroll-contain bg-white/96 dark:bg-[#070d1c]/96 backdrop-blur-2xl shadow-[0_24px_80px_rgba(15,23,42,0.24)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)]
              inset-x-0 bottom-0 rounded-t-[28px] border-t border-slate-200 dark:border-cyan-400/25 h-[84dvh]
              sm:bottom-6 sm:right-6 sm:left-auto sm:w-[440px] sm:rounded-3xl sm:border sm:border-slate-200 dark:sm:border-cyan-400/30 sm:h-[min(41rem,calc(100dvh-5rem))]"
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-[#0a1224]/90 px-4 sm:px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] shadow-sm">
                  <Bot className="w-5 h-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0a1224]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Anand AI
                    </h3>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[9px] text-emerald-700 dark:text-emerald-300">
                      <Cpu className="w-2.5 h-2.5" />
                      Online
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    Anand Shukla • Personal Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleOpenResume}
                  className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-blue-50 dark:bg-cyan-500/15 border border-blue-200 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-200 text-[11px] font-semibold hover:brightness-95 transition"
                  title="View Resume PDF"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Resume</span>
                </button>
                <button
                  type="button"
                  onClick={resetChat}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                  title="New Chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  title="Close Chat (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              style={{ WebkitOverflowScrolling: "touch" }}
              className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain touch-pan-y px-4 py-4"
            >
              {messages.map((msg, index) => {
                const isUser = msg.role === "user";
                const actions = msg.actions || [];

                return (
                  <div
                    key={`${msg.ts || index}-${index}`}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`group/msg relative max-w-[90%] break-words rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed sm:text-sm ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-semibold shadow-sm"
                          : "rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1326] text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {isUser ? (
                        <div className="whitespace-pre-line">{msg.text}</div>
                      ) : (
                        <FormattedBotMessage text={msg.text} />
                      )}

                      {/* Rich Interactive Resume Attachment Card */}
                      {!isUser && actions.includes("resume") && (
                        <div className="mt-3 rounded-xl border border-blue-200 dark:border-cyan-400/30 bg-white dark:bg-[#070d1c] p-3 shadow-sm">
                          <div className="flex items-center gap-2.5 mb-2.5">
                            <div className="h-8 w-8 rounded-lg bg-blue-500/15 dark:bg-cyan-500/15 border border-blue-500/30 dark:border-cyan-400/30 flex items-center justify-center shrink-0">
                              <FileText className="w-4 h-4 text-blue-600 dark:text-cyan-300" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                Anand_Shukla_Resume.pdf
                              </div>
                              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                                Data Engineer • Python • SQL • AWS
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleOpenResume}
                              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-400 dark:hover:border-cyan-400/60 text-xs font-semibold transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                              <span>View PDF</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => downloadResumePdf(resumeUrl)}
                              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] text-xs font-bold hover:brightness-110 transition"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Rich Interactive Contact Quick Actions */}
                      {!isUser && actions.includes("contact") && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                          <a
                            href={PROFILE.phoneHref}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold"
                          >
                            <Phone className="w-3 h-3" />
                            <span>Call</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyPhone}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold"
                          >
                            {copiedPhone ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedPhone ? "Copied" : "Copy Number"}</span>
                          </button>
                          <a
                            href={PROFILE.emailHref}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 dark:bg-cyan-500/15 border border-blue-200 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-300 text-[11px] font-semibold"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Email</span>
                          </a>
                          <a
                            href={PROFILE.links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold"
                          >
                            <Linkedin className="w-3 h-3 text-blue-600 dark:text-cyan-400" />
                            <span>LinkedIn</span>
                          </a>
                          <a
                            href={PROFILE.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold"
                          >
                            <Github className="w-3 h-3" />
                            <span>GitHub</span>
                          </a>
                        </div>
                      )}

                      <div
                        className={`mt-1.5 flex items-center justify-between gap-3 font-mono text-[10px] ${
                          isUser ? "text-white/75 dark:text-[#04070f]/70" : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        <span>{formatTime(msg.ts)}</span>
                        {!isUser && (
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.text, index)}
                            className="opacity-70 hover:opacity-100 inline-flex items-center gap-1 transition-opacity"
                            title="Copy response"
                          >
                            {copiedIdx === index ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-500" />
                                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isThinking && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1326] px-4 py-2.5">
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 dark:bg-cyan-400" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 dark:bg-cyan-400 [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 dark:bg-cyan-400 [animation-delay:300ms]" />
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Thinking...
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Always-Available Quick Prompts + Input */}
            <div className="shrink-0 border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-[#0a1224]/90 p-3 sm:p-4">
              {/* Persistent Compact Prompt Strip */}
              <div className="mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => ask(item.query)}
                    disabled={isThinking}
                    className="shrink-0 inline-flex items-center gap-1 rounded-full border border-blue-200 dark:border-cyan-400/25 bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] text-blue-700 dark:text-cyan-200 font-medium transition-colors hover:bg-blue-50 dark:hover:bg-cyan-500/15 disabled:opacity-50"
                  >
                    <Sparkles className="w-2.5 h-2.5 text-blue-500 dark:text-cyan-400" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#050816] px-3 py-1.5 focus-within:border-blue-500 dark:focus-within:border-cyan-400/60"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about resume, phone, KFintech, AWS, projects..."
                  className="min-w-0 flex-1 bg-transparent py-1.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                {input.trim() && (
                  <button
                    type="button"
                    onClick={() => setInput("")}
                    aria-label="Clear input"
                    className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isThinking || !input.trim()}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] transition hover:brightness-110 disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Anand Shukla • AI Assistant</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenResume}
                    className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors font-semibold"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadResumePdf(resumeUrl)}
                    className="inline-flex items-center gap-1 text-blue-600 dark:text-cyan-300 hover:underline font-semibold"
                  >
                    <Download className="w-3 h-3" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
