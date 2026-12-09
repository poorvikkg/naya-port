import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";

const REASONS = ["Freelance project", "Role / Opportunity", "Just saying hi"];

export default function Footer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    reason: REASONS[1],
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await fetch(PERSONAL_INFO.contactEndpoint, {
        method: "POST",
        mode: "no-cors",
        // text/plain is allowed for no-cors requests; keep the JSON payload
        // readable to the Apps Script handler without triggering a preflight.
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify(form),
      });
      setStatus("success");
      setForm({ name: "", email: "", reason: REASONS[1], message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer
      id="contact"
      className="pt-16 pb-10 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-24"
    >
      <div className="border-t border-zinc-300/80 pt-16 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            (CONTACT)
          </p>
          <h2 className="font-display text-5xl sm:text-7xl font-bold tracking-[-0.04em] leading-[0.92] text-[#0a0a0b]">
            OPEN THE
            <br />
            DOOR
          </h2>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-sm text-[#0a0a0b] border-b border-zinc-400 hover:border-[#0a0a0b] pb-0.5 transition-colors"
          >
            {PERSONAL_INFO.email} <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              aria-label="Your name"
              type="text"
              required
              placeholder="NAME"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-white/70 border border-zinc-300 font-mono text-xs text-[#0a0a0b] placeholder:text-zinc-400 focus:outline-none focus:border-[#0a0a0b] transition-colors"
            />
            <input
              aria-label="Your email"
              type="email"
              required
              placeholder="EMAIL"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-white/70 border border-zinc-300 font-mono text-xs text-[#0a0a0b] placeholder:text-zinc-400 focus:outline-none focus:border-[#0a0a0b] transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {REASONS.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={form.reason === r}
                onClick={() => setForm({ ...form, reason: r })}
                className={`px-4 py-2 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                  form.reason === r
                    ? "bg-[#0a0a0b] text-[#f4f1ea]"
                    : "bg-white/70 border border-zinc-300 text-zinc-600 hover:border-[#0a0a0b]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <textarea
            aria-label="Your message"
            rows={4}
            required
            placeholder="MESSAGE"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl bg-white/70 border border-zinc-300 font-mono text-xs text-[#0a0a0b] placeholder:text-zinc-400 focus:outline-none focus:border-[#0a0a0b] transition-colors resize-none"
          />

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={status === "sending"}
            className="px-7 py-3.5 rounded-full bg-[#0a0a0b] text-[#f4f1ea] font-mono text-xs uppercase tracking-wider hover:bg-emerald-600 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {status === "sending" ? "Sending..." : "Send Details"}
          </motion.button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-xs font-mono text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> Sent! I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-xs font-mono text-rose-600">
              Failed to send. Please email {PERSONAL_INFO.email}.
            </p>
          )}
        </form>
      </div>

      <div className="border-t border-zinc-300/80 pt-10 space-y-6">
        <div className="font-display text-[8.5vw] font-bold tracking-[-0.045em] leading-none text-[#0a0a0b] select-none">
          POORVIK KUTHYALA
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          <p>© {new Date().getFullYear()} Poorvik Kuthyala</p>
          <div className="flex items-center gap-6 text-[#0a0a0b]">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="hover:opacity-60">
              GitHub
            </a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="hover:opacity-60">
              LinkedIn
            </a>
            <a href={PERSONAL_INFO.socials.leetcode} target="_blank" rel="noreferrer" className="hover:opacity-60">
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
