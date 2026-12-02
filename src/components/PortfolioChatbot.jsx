import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  RotateCcw,
  X,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  Bot,
  Cpu,
} from "lucide-react";
import { getPublicResumeUrl, resolvePublicResumeUrl } from "@/lib/resume";
import { fetchPortfolioAssistantReply, getFallbackReply } from "@/lib/portfolioAssistant";
import { playOpenSound, playCloseSound, playHoverSound } from "@/lib/sounds";

const STARTER_QUESTIONS = [
  "Summarize Anand's Data Engineering experience",
  "Tell me about KFintech & YugabyteDB work",
  "Walk through his flagship AI & RAG projects",
  "What is his LeetCode Knight rating & DSA background?",
];

const WELCOME_MESSAGE =
  "Hi! I'm **Anand AI**, Anand Shukla's portfolio assistant. Ask me about his Data Engineering work at **KFintech**, AWS & **YugabyteDB** pipelines, his 12 projects, or **LeetCode Knight (2006)** credentials.";

function formatTime(timestamp) {
  if (!timestamp) return "";
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

function renderInlineTokens(text) {
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+|(?:github\.com|linkedin\.com|leetcode\.com)\/[^\s),]+)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={match.index} className="font-bold text-slate-950 dark:text-white">
          {token.slice(2, -2)}
        </strong>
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
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function FormattedBotMessage({ text }) {
  const lines = String(text || "").split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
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
  const [messages, setMessages] = useState([
    {
      role: "bot",
      ts: Date.now(),
      text: WELCOME_MESSAGE,
    },
  ]);

  const hasGroqKey = Boolean(import.meta.env.VITE_GROQ_API_KEY);

  const openChat = () => {
    playOpenSound();
    setIsOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 180);
  };

  const closeChat = () => {
    playCloseSound();
    setIsOpen(false);
  };

  const toggleChat = () => {
    if (!isOpen) openChat();
    else closeChat();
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
    if (!isOpen || !listRef.current) return;
    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isThinking, isOpen]);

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
      },
    ]);
  };

  const ask = async (question) => {
    const clean = question.trim();
    if (!clean || isThinking) return;

    const userMsg = { role: "user", text: clean, ts: Date.now() };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsThinking(true);

    const delay = 320 + Math.floor(Math.random() * 240);
    replyTimerRef.current = window.setTimeout(async () => {
      try {
        const reply = await fetchPortfolioAssistantReply({
          question: clean,
          messages: nextMessages,
          resumeUrl,
        });
        setMessages((prev) => [...prev, { role: "bot", text: reply, ts: Date.now() + 1 }]);
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          { role: "bot", text: getFallbackReply(clean, resumeUrl), ts: Date.now() + 1 },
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

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-slate-950/60 backdrop-blur-sm sm:hidden"
            onClick={closeChat}
          />
        )}
      </AnimatePresence>

      {/* Floating Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.92 }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onMouseEnter={playHoverSound}
            onClick={toggleChat}
            className="fixed z-[90] bottom-5 right-5 sm:bottom-6 sm:right-6 group rounded-full p-[1.5px] bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 dark:from-cyan-400 dark:via-blue-500 dark:to-emerald-400 shadow-[0_12px_36px_rgba(37,99,235,0.28)] dark:shadow-[0_12px_36px_rgba(34,211,238,0.28)]"
          >
            <div className="flex items-center gap-2.5 rounded-full bg-white/95 dark:bg-[#070d1c]/95 backdrop-blur-xl p-1.5 pr-4">
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-display font-bold text-slate-900 dark:text-slate-100">
                  <span>Ask Anand AI</span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  </span>
                </span>
                <span className="block font-mono text-[9px] text-slate-500 dark:text-slate-400">
                  Llama 3.3 • Instant Q&amp;A
                </span>
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* VIP Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed z-[95] flex flex-col overflow-hidden bg-white/96 dark:bg-[#070d1c]/96 backdrop-blur-2xl shadow-[0_24px_80px_rgba(15,23,42,0.24)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)]
              inset-x-0 bottom-0 rounded-t-[28px] border-t border-slate-200 dark:border-cyan-400/25 h-[82dvh] sm:h-auto
              sm:bottom-6 sm:right-6 sm:left-auto sm:w-[420px] sm:rounded-3xl sm:border sm:border-slate-200 dark:sm:border-cyan-400/30 sm:max-h-[min(41rem,calc(100dvh-5rem))]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-[#0a1224]/90 px-4 sm:px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Anand AI
                    </h3>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-[9px] text-emerald-700 dark:text-emerald-300">
                      <Cpu className="w-2.5 h-2.5" />
                      {hasGroqKey ? "Groq 70B" : "Instant"}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    Portfolio, Pipelines &amp; Resume Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={resetChat}
                  onMouseEnter={playHoverSound}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                  title="Reset Chat"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  onMouseEnter={playHoverSound}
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
              className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
            >
              {messages.map((msg, index) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={`${msg.ts || index}-${index}`}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`group/msg relative max-w-[88%] break-words rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed sm:text-sm ${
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
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1326] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 dark:bg-cyan-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 dark:bg-cyan-400 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-600 dark:bg-cyan-400 [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input & Quick Prompts */}
            <div className="border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-[#0a1224]/90 p-3.5 sm:p-4">
              {messages.length <= 1 && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {STARTER_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => ask(question)}
                      disabled={isThinking}
                      className="rounded-lg border border-blue-200 dark:border-cyan-400/25 bg-blue-50 dark:bg-cyan-500/10 px-2.5 py-1.5 text-left text-[11px] text-blue-700 dark:text-cyan-200 font-medium transition-colors hover:bg-blue-100 dark:hover:bg-cyan-500/20 disabled:opacity-50"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#04070f] p-1.5 pl-3 focus-within:border-blue-500 dark:focus-within:border-cyan-400/50 transition-colors"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about pipelines, AWS, projects..."
                  className="min-w-0 flex-1 bg-transparent py-1.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  disabled={isThinking || !input.trim()}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] transition hover:brightness-110 disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              {resumeUrl && (
                <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Powered by Groq Llama 3.3</span>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                  >
                    <span>Open Resume PDF</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
