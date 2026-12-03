import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Download,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  Trophy,
  Briefcase,
  GraduationCap,
  FolderGit2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  PROFILE,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  FLAGSHIP_PROJECTS,
  ACHIEVEMENTS_DATA,
} from "@/data/portfolioData";
import {
  downloadResumePdf,
  getPublicResumeUrl,
  resolvePublicResumeUrl,
} from "@/lib/resume";

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(() => getPublicResumeUrl());
  const [pdfBlobUrl, setPdfBlobUrl] = useState("");
  const [pdfBytes, setPdfBytes] = useState(null);
  const [pdfStatus, setPdfStatus] = useState("idle"); // idle | loading | ready | error
  const [viewMode, setViewMode] = useState("pdf"); // pdf | sheet
  const [useCanvasPdf, setUseCanvasPdf] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      const mobileOrTouch =
        window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      setUseCanvasPdf(mobileOrTouch);
      setViewMode("pdf");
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
    if (!isOpen) return undefined;
    let cancelled = false;
    let createdObjectUrl = "";

    setPdfStatus("loading");
    fetch(resumeUrl, { cache: "no-store" })
      .then(async (res) => {
        const contentType = res.headers.get("content-type") || "";
        if (!res.ok || !contentType.toLowerCase().includes("pdf")) {
          throw new Error("PDF unavailable");
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;
        const bytes = new Uint8Array(buffer);
        const blob = new Blob([bytes], { type: "application/pdf" });
        createdObjectUrl = URL.createObjectURL(blob);
        setPdfBytes(bytes);
        setPdfBlobUrl(createdObjectUrl);
        setPdfStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setPdfBytes(null);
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
  }, [isOpen, resumeUrl]);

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-cyan-400/25 bg-white dark:bg-[#070c1a] shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 px-3.5 py-3 sm:px-5 bg-slate-50/90 dark:bg-[#091124]">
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

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {/* Switch View Mode */}
                <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#050816] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("sheet")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                      viewMode === "sheet"
                        ? "bg-blue-600 dark:bg-cyan-400 text-white dark:text-[#04070f]"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Resume View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                      viewMode === "pdf"
                        ? "bg-blue-600 dark:bg-cyan-400 text-white dark:text-[#04070f]"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <FileText className="w-3 h-3" />
                    <span>PDF</span>
                  </button>
                </div>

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

            {/* Body */}
            <div className="flex-1 min-h-0 overflow-hidden bg-slate-100 dark:bg-[#050816]">
              {viewMode === "pdf" ? (
                <div className="relative h-full w-full flex flex-col">
                  {pdfStatus === "loading" && (
                    <div className="flex-1 grid place-items-center text-xs font-mono text-slate-500 dark:text-slate-400">
                      Loading Anand_Shukla_Resume.pdf...
                    </div>
                  )}

                  {pdfStatus === "ready" && (
                    useCanvasPdf && pdfBytes ? (
                      <PdfCanvasViewer
                        pdfBytes={pdfBytes}
                        onFallback={() => setViewMode("sheet")}
                      />
                    ) : pdfBlobUrl ? (
                      <iframe
                        title="Anand Shukla Resume PDF"
                        src={`${pdfBlobUrl}#view=FitH`}
                        className="w-full h-full border-0 bg-white"
                      />
                    ) : null
                  )}

                  {pdfStatus === "error" && (
                    <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-center">
                      <p className="text-sm text-slate-700 dark:text-slate-300 max-w-md">
                        Inline PDF preview is blocked by this browser. Use{" "}
                        <span className="font-semibold">Resume View</span> above, or open/download the PDF directly.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setViewMode("sheet")}
                          className="px-4 py-2 rounded-xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-[#04070f] text-xs font-bold"
                        >
                          Switch to Resume View
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadResumePdf(resumeUrl)}
                          className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold"
                        >
                          Download PDF
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#080f22] px-4 py-2 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Tappable links ke liye &ldquo;Resume View&rdquo; ya save karne ke liye &ldquo;Download&rdquo; use karein.</span>
                    <button
                      type="button"
                      onClick={() => setViewMode("sheet")}
                      className="font-semibold text-blue-600 dark:text-cyan-300 hover:underline shrink-0"
                    >
                      Interactive View &rarr;
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full overflow-y-auto p-3 sm:p-6">
                  <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#091024] p-5 sm:p-8 shadow-sm space-y-6">
                    {/* Resume Header */}
                    <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        {PROFILE.name}
                      </h2>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-blue-600 dark:text-cyan-300 mt-1">
                        {PROFILE.headline}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                          {PROFILE.location}
                        </span>
                        <a href={PROFILE.phoneHref} className="inline-flex items-center gap-1 hover:underline">
                          <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          {PROFILE.phone}
                        </a>
                        <a href={PROFILE.emailHref} className="inline-flex items-center gap-1 hover:underline">
                          <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                          {PROFILE.email}
                        </a>
                        <a
                          href={PROFILE.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-700 dark:text-cyan-300 hover:underline"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          LinkedIn
                        </a>
                        <a
                          href={PROFILE.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-700 dark:text-cyan-300 hover:underline"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                        <a
                          href={PROFILE.links.leetcode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 hover:underline"
                        >
                          <Trophy className="w-3.5 h-3.5" />
                          LeetCode (2006)
                        </a>
                      </div>
                    </div>

                    {/* Summary */}
                    <section>
                      <h4 className="font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-cyan-300 font-bold mb-2">
                        Professional Summary
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {PROFILE.summary}
                      </p>
                    </section>

                    {/* Experience */}
                    <section>
                      <h4 className="font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-cyan-300 font-bold mb-3 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        Experience
                      </h4>
                      <div className="space-y-4">
                        {EXPERIENCE_DATA.map((exp) => (
                          <div
                            key={`${exp.company}-${exp.period}`}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#060b18] p-3.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-1">
                              <div className="font-bold text-sm text-slate-900 dark:text-white">
                                {exp.role} &bull; {exp.company}
                              </div>
                              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {exp.period}
                              </div>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                              {exp.location}
                            </div>
                            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                              {exp.highlights.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Flagship Projects */}
                    <section>
                      <h4 className="font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-cyan-300 font-bold mb-3 flex items-center gap-1.5">
                        <FolderGit2 className="w-3.5 h-3.5" />
                        Key Projects
                      </h4>
                      <div className="space-y-3">
                        {FLAGSHIP_PROJECTS.map((proj) => (
                          <div
                            key={proj.id}
                            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#060b18] p-3.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="font-bold text-sm text-slate-900 dark:text-white">
                                {proj.title}
                              </span>
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-500/10 dark:bg-cyan-500/15 text-blue-700 dark:text-cyan-300">
                                {proj.tag}
                              </span>
                            </div>
                            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4 mb-2">
                              {proj.highlights.map((h) => (
                                <li key={h}>{h}</li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1.5">
                              {proj.tech.map((t) => (
                                <span
                                  key={t}
                                  className="px-2 py-0.5 rounded bg-white dark:bg-[#0b1328] border border-slate-200 dark:border-slate-700/70 font-mono text-[10px] text-slate-700 dark:text-slate-300"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Education & Achievements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <section>
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-cyan-300 font-bold mb-2.5 flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5" />
                          Education
                        </h4>
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#060b18] p-3.5 space-y-2">
                          {EDUCATION_DATA.slice(0, 1).map((edu) => (
                            <div key={edu.institution}>
                              <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                                {edu.institution}
                              </div>
                              <div className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">
                                {edu.degree}
                              </div>
                              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                                {edu.period} &bull; {edu.location}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section>
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-cyan-300 font-bold mb-2.5 flex items-center gap-1.5">
                          <Trophy className="w-3.5 h-3.5" />
                          Achievements
                        </h4>
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#060b18] p-3.5 space-y-2">
                          {ACHIEVEMENTS_DATA.map((ach) => (
                            <div key={ach.title} className="text-xs text-slate-700 dark:text-slate-300">
                              <span className="font-bold text-slate-900 dark:text-white">
                                {ach.title}
                              </span>{" "}
                              — {ach.subMetric} ({ach.metric})
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PdfCanvasViewer({ pdfBytes, onFallback }) {
  const containerRef = useRef(null);
  const pagesHostRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [renderError, setRenderError] = useState(false);
  const [rendering, setRendering] = useState(true);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let pdfDoc = null;

    async function renderPdf() {
      const container = containerRef.current;
      const host = pagesHostRef.current;
      if (!container || !host || !pdfBytes) return;

      setRendering(true);
      setRenderError(false);

      try {
        const [pdfjs, workerModule] = await Promise.all([
          import("pdfjs-dist/build/pdf.mjs"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
        ]);

        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
        const loadingTask = pdfjs.getDocument({ data: pdfBytes.slice(0) });
        pdfDoc = await loadingTask.promise;
        if (cancelled) {
          pdfDoc.destroy();
          return;
        }

        setNumPages(pdfDoc.numPages);
        host.innerHTML = "";

        const availableWidth = Math.max(container.clientWidth - 20, 280);
        const dpr = Math.min(window.devicePixelRatio || 2, 3);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) break;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = (availableWidth / baseViewport.width) * zoom;
          const viewport = page.getViewport({ scale: fitScale });

          const wrapper = document.createElement("div");
          wrapper.className =
            "mx-auto bg-white shadow-[0_12px_32px_rgba(15,23,42,0.18)] rounded-md overflow-hidden border border-slate-200";
          wrapper.style.width = `${Math.floor(viewport.width)}px`;

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.style.display = "block";

          wrapper.appendChild(canvas);
          host.appendChild(wrapper);

          const ctx = canvas.getContext("2d");
          if (!ctx) continue;

          await page.render({
            canvasContext: ctx,
            viewport,
            transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
          }).promise;
        }

        if (!cancelled) setRendering(false);
      } catch {
        if (!cancelled) {
          setRendering(false);
          setRenderError(true);
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      if (pdfDoc) {
        pdfDoc.destroy().catch(() => {});
      }
    };
  }, [pdfBytes, zoom]);

  if (renderError) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-xs text-slate-600 dark:text-slate-300">
          PDF preview load nahi ho paya. Interactive Resume View kholein.
        </p>
        <button
          type="button"
          onClick={onFallback}
          className="px-4 py-2 rounded-xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-[#04070f] text-xs font-bold"
        >
          Open Resume View
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex-1 min-h-0 flex flex-col bg-slate-200/80 dark:bg-[#050816]">
      {/* Mobile Zoom Strip */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#091124] text-[11px] font-mono text-slate-600 dark:text-slate-300">
        <span>{numPages ? `Page ${numPages}/${numPages}` : "Rendering PDF..."}</span>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out PDF"
            className="p-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="w-11 text-center font-semibold">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in PDF"
            className="p-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Paper Sheet Host */}
      <div ref={containerRef} className="flex-1 min-h-0 overflow-auto p-2.5 sm:p-5">
        {rendering && (
          <div className="py-8 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
            Rendering Anand_Shukla_Resume.pdf...
          </div>
        )}
        <div ref={pagesHostRef} className="space-y-4" />
      </div>
    </div>
  );
}
