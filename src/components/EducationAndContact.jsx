import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EDUCATION, PERSONAL_INFO } from "../data/portfolio";

export default function EducationAndContact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await fetch(PERSONAL_INFO.contactEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="pt-20 pb-10 px-5 sm:px-10 max-w-[1400px] mx-auto space-y-28">
      {/* Education */}
      <div id="education" className="space-y-8">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          (EDUCATION)
        </p>

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0e0e10]">
                  {edu.degree}
                </h3>
                <p className="text-sm text-zinc-500">{edu.institution}</p>
              </div>
              <div className="sm:text-right font-mono text-xs text-zinc-500">
                <span className="text-[#0e0e10] font-medium">{edu.score}</span>
                <span className="mx-2 text-zinc-300">/</span>
                <span>{edu.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div id="contact" className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            (GET IN TOUCH)
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0e0e10]">
            Let&apos;s build something together.
          </h2>
          <div className="space-y-2 font-mono text-xs uppercase tracking-wider text-zinc-600 pt-2">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1 hover:text-[#0e0e10] transition-colors w-fit"
            >
              {PERSONAL_INFO.email} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phoneRaw}`}
              className="flex items-center gap-1 hover:text-[#0e0e10] transition-colors w-fit"
            >
              {PERSONAL_INFO.phone} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-[#0e0e10] placeholder:text-zinc-400 focus:outline-none focus:border-[#0e0e10] transition-colors"
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-[#0e0e10] placeholder:text-zinc-400 focus:outline-none focus:border-[#0e0e10] transition-colors"
            />
          </div>
          <textarea
            rows={4}
            required
            placeholder="Tell me about your project or role..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-[#0e0e10] placeholder:text-zinc-400 focus:outline-none focus:border-[#0e0e10] transition-colors resize-none"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === "sending"}
            className="px-7 py-3.5 rounded-full bg-[#0e0e10] text-white font-mono text-xs uppercase tracking-wider hover:bg-emerald-600 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </motion.button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-xs font-mono text-emerald-600 pt-1">
              <CheckCircle2 className="w-4 h-4" /> Message sent! Thanks for reaching out.
            </p>
          )}
          {status === "error" && (
            <p className="text-xs font-mono text-rose-600 pt-1">
              Something went wrong. Email me at {PERSONAL_INFO.email}.
            </p>
          )}
        </form>
      </div>

      {/* Oversized Editorial Footer */}
      <footer className="pt-12 border-t border-zinc-200 space-y-6">
        <div className="font-display text-[8.5vw] font-bold tracking-[-0.04em] leading-none text-[#0e0e10] select-none">
          POORVIK KUTHYALA
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          <p>© {new Date().getFullYear()} Poorvik Kuthyala</p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </footer>
    </section>
  );
}
