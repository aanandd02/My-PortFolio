import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Phone,
  MapPin,
  Mail,
  Linkedin,
  Github,
  Trophy,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { PROFILE } from "@/data/portfolioData";
import { useToast } from "@/context/ToastContext";

export default function Contact() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const validateForm = () => {
    const temp = {};
    if (!formData.name.trim()) temp.name = "Name is required";
    if (!formData.email.trim()) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) temp.email = "Invalid email";
    if (!formData.subject.trim()) temp.subject = "Subject is required";
    if (!formData.message.trim()) temp.message = "Message is required";
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleCopy = async (e, value, label) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      showToast(`${label} copied to clipboard!`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast(`Could not copy ${label}`, "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm() || submitting) return;

    setSubmitting(true);
    const form = new FormData();
    form.append("access_key", "f94db06b-b8c1-42b1-b610-48429b0adf32");
    Object.entries(formData).forEach(([k, v]) => form.append(k, v));

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (res.ok) {
        const msg = "Message sent successfully! I will respond shortly.";
        setStatus(msg);
        showToast("Message sent to Anand!");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      } else {
        setStatus(data.message || "Error sending message");
        showToast("Error sending message", "error");
      }
    } catch {
      setStatus("Something went wrong. Please try emailing directly.");
      showToast("Network error sending message", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: PROFILE.email,
      link: PROFILE.emailHref,
      copyable: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: PROFILE.phone,
      link: PROFILE.phoneHref,
      copyable: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: PROFILE.location,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/aanandd02",
      link: PROFILE.links.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/aanandd02",
      link: PROFILE.links.github,
    },
    {
      icon: Trophy,
      label: "LeetCode",
      value: "leetcode.com/u/aanandd02",
      link: PROFILE.links.leetcode,
    },
  ];

  return (
    <section className="relative pt-14 pb-10 md:pt-16 md:pb-12 px-4 sm:px-6 overflow-hidden w-full">
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase tracking-[0.2em] mb-1.5">
            07 / Get In Touch
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Build{" "}
            <span className="gradient-text">Something Impactful</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-xl text-sm">
            Open to discussions around Data Engineering, distributed pipelines, AWS cloud architecture, and AI systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Details Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
          >
            {contactItems.map((c) => {
              const Icon = c.icon;
              const isCopied = copiedKey === c.label;
              const inner = (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-xl bg-blue-500/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25 flex items-center justify-center text-blue-600 dark:text-cyan-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {c.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {c.value}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {c.copyable && (
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, c.value, c.label)}
                        title={`Copy ${c.label}`}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                    {c.link && (
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors" />
                    )}
                  </div>
                </div>
              );

              return c.link ? (
                <a
                  key={c.label}
                  href={c.link}
                  target={c.link.startsWith("http") ? "_blank" : undefined}
                  rel={c.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block"
                >
                  <SpotlightCard className="p-3.5" enableTilt={false}>
                    {inner}
                  </SpotlightCard>
                </a>
              ) : (
                <SpotlightCard key={c.label} className="p-3.5" enableTilt={false}>
                  {inner}
                </SpotlightCard>
              );
            })}
          </motion.div>

          {/* Direct Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-5 sm:p-7" enableTilt={false}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["name", "email"].map((field) => (
                    <div key={field}>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                        {field}
                      </label>
                      <input
                        type={field === "email" ? "email" : "text"}
                        placeholder={field === "email" ? "you@company.com" : "Your name"}
                        value={formData[field]}
                        onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-400/60 outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm transition-colors"
                      />
                      {errors[field] && (
                        <p className="text-rose-500 dark:text-rose-400 text-xs mt-1 font-medium">{errors[field]}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Data Engineering opportunity / Project collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-400/60 outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm transition-colors"
                  />
                  {errors.subject && (
                    <p className="text-rose-500 dark:text-rose-400 text-xs mt-1 font-medium">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Tell me about the role, data stack, or project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070d1c] border border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-cyan-400/60 outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="text-rose-500 dark:text-rose-400 text-xs mt-1 font-medium">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 dark:from-cyan-400 dark:via-teal-400 dark:to-emerald-400 text-white dark:text-[#04070f] font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md disabled:opacity-60"
                >
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {status && (
                <p
                  className={`mt-4 text-center text-sm font-semibold ${
                    status.includes("successfully") ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500 dark:text-rose-400"
                  }`}
                >
                  {status}
                </p>
              )}
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="text-slate-600 dark:text-slate-400">
            DATA ENGINEER • PYTHON • SQL • AWS • YUGABYTEDB
          </p>
        </footer>
      </div>
    </section>
  );
}
