import { useEffect, useRef, useState } from "react";
import { Sparkles, RotateCcw, X, Send, ArrowUpRight } from "lucide-react";
import { getPublicResumeUrl, resolvePublicResumeUrl } from "@/lib/resume";
import { fetchPortfolioAssistantReply, getFallbackReply } from "@/lib/portfolioAssistant";
import { playOpenSound, playCloseSound, playHoverSound } from "@/lib/sounds";

const STARTER_QUESTIONS = [
  "Summarize Anand's Data Engineering experience",
  "Tell me about KFintech & YugabyteDB work",
  "Walk through his flagship AI & RAG projects",
];

const WELCOME_MESSAGE =
  "Hi! I'm Anand Shukla's AI portfolio assistant. Ask me about his Data Engineering work at KFintech, AWS/SQL pipelines, flagship AI projects, or LeetCode Knight credentials.";

function formatTime(timestamp) {
  if (!timestamp) return "";
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export default function PortfolioChatbot() {
  const [resumeUrl, setResumeUrl] = useState(() => getPublicResumeUrl());
  const listRef = useRef(null);
  const replyTimerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      ts: Date.now(),
      text: WELCOME_MESSAGE,
    },
  ]);

  const toggleChat = () => {
    if (!isOpen) playOpenSound();
    else playCloseSound();
    setIsOpen(!isOpen);
    if (isOpen) resetChat();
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
    if (!isOpen || !listRef.current) return;
    listRef.current.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isOpen]);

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

    const delay = 400 + Math.floor(Math.random() * 300);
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

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 z-[65] bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 sm:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => {
          playCloseSound();
          setIsOpen(false);
        }}
      />

      {/* Floating Launcher */}
      <button
        type="button"
        onMouseEnter={playHoverSound}
        onClick={toggleChat}
        className={`fixed z-[70] flex items-center gap-2.5 rounded-full border border-slate-200 dark:border-cyan-400/30 bg-white/95 dark:bg-[#070d1c]/95 backdrop-blur-xl p-1.5 pr-4 text-left shadow-xl transition-all duration-300 hover:border-blue-400 dark:hover:border-cyan-400/60 hover:-translate-y-0.5
          bottom-5 right-5 sm:bottom-6 sm:right-6
          ${isOpen ? "translate-y-20 opacity-0 pointer-events-none" : "translate-y-0 opacity-100"}
        `}
      >
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] shadow-md">
          <Sparkles className="w-4 h-4" />
        </div>
        <span className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-display font-bold tracking-wide text-slate-900 dark:text-slate-100">
            Ask Anand AI
          </span>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          </span>
        </span>
      </button>

      {/* Chat Drawer */}
      <div
        aria-hidden={!isOpen}
        className={`fixed z-[70] flex flex-col overflow-hidden bg-white/95 dark:bg-[#070d1c]/95 backdrop-blur-2xl shadow-2xl transition-all duration-300 ease-out
          inset-x-0 bottom-0 rounded-t-[28px] border-t border-slate-200 dark:border-cyan-400/25 h-[80dvh] sm:h-auto
          sm:bottom-6 sm:right-6 sm:left-auto sm:w-[400px] sm:rounded-3xl sm:border sm:border-slate-200 dark:sm:border-cyan-400/25 sm:max-h-[min(40rem,calc(100dvh-5rem))]
          ${
            isOpen
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "translate-y-full sm:translate-y-8 sm:scale-[0.95] opacity-0 pointer-events-none"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-[#0a1224]/90 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">Anand AI</h3>
              <p className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                Resume &amp; Architecture Assistant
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
              onClick={() => {
                playCloseSound();
                setIsOpen(false);
              }}
              onMouseEnter={playHoverSound}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="Close Chat"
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
          {messages.map((msg, index) => (
            <div
              key={`${msg.ts || index}-${index}`}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] break-words rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed sm:text-sm ${
                  msg.role === "user"
                    ? "rounded-br-sm bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-semibold"
                    : "rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b1326] text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                <div
                  className={`mt-1 font-mono text-[10px] ${
                    msg.role === "user" ? "text-white/75 dark:text-[#04070f]/70" : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {formatTime(msg.ts)}
                </div>
              </div>
            </div>
          ))}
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
        <div className="border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/90 dark:bg-[#0a1224]/90 p-4">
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
            <div className="mt-2.5 flex justify-end">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
              >
                <span>Open Resume</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
