import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Download,
  ExternalLink,
  FileText,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import {
  downloadResumePdf,
  getPublicResumeUrl,
  resolvePublicResumeUrl,
} from "@/lib/resume";

const RESUME_PREVIEW_IMAGE = "/Anand_Shukla_Resume_preview.png";

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(() => getPublicResumeUrl());
  const [pdfBlobUrl, setPdfBlobUrl] = useState("");
  const [pdfStatus, setPdfStatus] = useState("idle"); // idle | loading | ready | error
  const [isMobileOrTouch, setIsMobileOrTouch] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      const mobileOrTouch = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      setIsMobileOrTouch(mobileOrTouch);
      setIsOpen(true);
    };

    const handleSync = () => {
      resolvePublicResumeUrl().then(setResumeUrl);
    };

    window.addEventListener("open-resume-modal", handleOpen);
    window.addEventListener("resume-updated", handleSync);
    return () => {
      window.removeEventListener("open-resume-modal", handleOpen);
      window.removeEventListener("resume-updated", handleSync);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isMobileOrTouch) return undefined;
    let cancelled = false;
    let createdObjectUrl = "";

    setPdfStatus("loading");
    fetch(resumeUrl, { cache: "no-store" })
      .then(async (res) => {
        const contentType = res.headers.get("content-type") || "";
        if (!res.ok || !contentType.toLowerCase().includes("pdf")) {
          throw new Error("PDF unavailable");
        }
        const blob = await res.blob();
        if (cancelled) return;
        createdObjectUrl = URL.createObjectURL(blob);
        setPdfBlobUrl(createdObjectUrl);
        setPdfStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setPdfBlobUrl("");
          setPdfStatus("error");
        }
      });

    return () => {
      cancelled = true;
      if (createdObjectUrl) {
        URL.revokeObjectURL(createdObjectUrl);
      }
    };
  }, [isOpen, isMobileOrTouch, resumeUrl]);

  const activePdfSrc = pdfBlobUrl || resumeUrl;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/75 p-2 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90dvh] sm:h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-cyan-400/25 bg-white dark:bg-[#070c1a] shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 px-3.5 py-3 sm:px-5 bg-slate-50/90 dark:bg-[#091124]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 dark:bg-cyan-500/15 border border-blue-500/30 dark:border-cyan-400/30 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-cyan-300" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    Anand_Shukla_Resume.pdf
                  </h3>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {PROFILE.headline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <a
                  href={activePdfSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1329] text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-cyan-400/60 text-xs font-semibold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => downloadResumePdf(resumeUrl)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-emerald-400 text-white dark:text-[#04070f] text-xs font-bold hover:brightness-110 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close resume viewer"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF Content */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden bg-slate-100 dark:bg-[#050816]">
              {isMobileOrTouch || pdfStatus === "error" ? (
                <MobilePdfPreview
                  resumeUrl={resumeUrl}
                  onDownload={() => downloadResumePdf(resumeUrl)}
                />
              ) : (
                <>
                  {pdfStatus === "loading" && (
                    <div className="flex-1 grid place-items-center text-xs font-mono text-slate-500 dark:text-slate-400">
                      Loading Anand_Shukla_Resume.pdf...
                    </div>
                  )}

                  {pdfStatus === "ready" && pdfBlobUrl && (
                    <iframe
                      title="Anand Shukla Resume PDF"
                      src={`${pdfBlobUrl}#view=FitH`}
                      className="flex-1 w-full h-full border-0 bg-white"
                    />
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MobilePdfPreview({ resumeUrl, onDownload }) {
  const [zoom, setZoom] = useState(1);
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-xs text-slate-600 dark:text-slate-300">
          PDF preview load nahi ho paya. Direct PDF open ya download karein.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold"
          >
            Open PDF
          </a>
          <button
            type="button"
            onClick={onDownload}
            className="px-4 py-2 rounded-xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-[#04070f] text-xs font-bold"
          >
            Download PDF
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-slate-200/80 dark:bg-[#050816]">
      <div className="shrink-0 flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#091124] text-[11px] font-mono text-slate-600 dark:text-slate-300">
        <span>Page 1 / 1</span>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
            aria-label="Zoom out PDF"
            className="p-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="w-11 text-center font-semibold">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
            aria-label="Zoom in PDF"
            className="p-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-auto overscroll-contain p-2.5 sm:p-5">
        <div
          className="mx-auto bg-white shadow-[0_12px_32px_rgba(15,23,42,0.18)] rounded-md overflow-hidden border border-slate-200"
          style={{ width: `${Math.round(zoom * 100)}%`, maxWidth: zoom === 1 ? "860px" : "none" }}
        >
          <img
            src={RESUME_PREVIEW_IMAGE}
            alt="Anand Shukla Resume"
            onError={() => setImgError(true)}
            className="w-full h-auto block select-none"
          />
        </div>
      </div>
    </div>
  );
}
