import { motion } from "framer-motion";
import { ArrowUpRight, FileDown } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";

const PUBLIC_PATH = import.meta.env.BASE_URL;

const LINKS = [
  {
    num: "01",
    name: "Resume / CV",
    handle: "resume.pdf",
    tag: "Download PDF",
    href: `${PUBLIC_PATH}resume.pdf`,
    download: "Poorvik_Kuthyala_Resume.pdf",
    isResume: true,
  },
  {
    num: "02",
    name: "GitHub",
    handle: "@poorvikkg",
    tag: "Open Source & Code",
    href: PERSONAL_INFO.socials.github,
  },
  {
    num: "03",
    name: "LinkedIn",
    handle: "in/poorvik-kuthyala",
    tag: "Experience & Posts",
    href: PERSONAL_INFO.socials.linkedin,
  },
  {
    num: "04",
    name: "LeetCode",
    handle: "@Poorvikkg",
    tag: "2129 Guardian · 2029+ Solved",
    href: PERSONAL_INFO.socials.leetcode,
  },
  {
    num: "05",
    name: "GeeksforGeeks",
    handle: "@poorvikkg",
    tag: "#1 Institute Rank",
    href: PERSONAL_INFO.socials.gfg,
  },
  {
    num: "06",
    name: "WhatsApp",
    handle: PERSONAL_INFO.phone,
    tag: "Direct Chat",
    href: `https://wa.me/${PERSONAL_INFO.phoneRaw.replace("+", "")}`,
  },
  {
    num: "07",
    name: "Email",
    handle: PERSONAL_INFO.email,
    tag: "Send Mail",
    href: `mailto:${PERSONAL_INFO.email}`,
  },
];

export default function LinksSection() {
  return (
    <section
      id="links"
      className="py-20 sm:py-24 px-5 sm:px-10 max-w-[1440px] mx-auto space-y-10"
    >
      {/* Editorial Header */}
      <div className="border-b border-zinc-300/80 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            (PROFILES &amp; RESUME)
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0a0a0b] mt-2">
            Find me{" "}
            <span className="font-serif italic font-medium lowercase text-emerald-700">
              everywhere.
            </span>
          </h2>
        </div>

        {/* Highlighted Resume Quick Pill */}
        <motion.a
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          href={`${PUBLIC_PATH}resume.pdf`}
          download="Poorvik_Kuthyala_Resume.pdf"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0a0a0b] text-[#f4f1ea] font-mono text-xs uppercase tracking-wider hover:bg-emerald-700 transition-colors w-fit"
        >
          <FileDown className="w-4 h-4 text-emerald-400" />
          Download Resume
        </motion.a>
      </div>

      {/* Animated Sweep-Fill Link Rows */}
      <div className="divide-y divide-zinc-300/80 border-b border-zinc-300/80">
        {LINKS.map((item, idx) => (
          <motion.a
            key={item.num}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            download={item.download}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden py-6 sm:py-8 px-4 -mx-4 grid grid-cols-12 items-center gap-4 cursor-pointer"
          >
            {/* Bottom-up Ink Curtain Sweep on Hover */}
            <div
              className={`pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                item.isResume ? "bg-emerald-950" : "bg-[#0a0a0b]"
              }`}
            />

            {/* Index + Name */}
            <div className="relative z-10 col-span-7 sm:col-span-5 flex items-baseline gap-4 sm:gap-6">
              <span className="font-mono text-xs text-zinc-400 group-hover:text-emerald-400 transition-colors">
                {item.num}
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#0a0a0b] group-hover:text-[#f4f1ea] group-hover:translate-x-2 transition-all duration-300">
                {item.name}
              </h3>
            </div>

            {/* Handle */}
            <div className="relative z-10 hidden sm:block sm:col-span-4 font-mono text-xs text-zinc-500 group-hover:text-zinc-300 transition-colors truncate">
              {item.handle}
            </div>

            {/* Tag + Rotating Arrow */}
            <div className="relative z-10 col-span-5 sm:col-span-3 flex items-center justify-end gap-3">
              <span className="hidden md:inline font-mono text-[11px] uppercase tracking-wider text-zinc-500 group-hover:text-emerald-300 transition-colors">
                {item.tag}
              </span>
              <span className="w-9 h-9 rounded-full border border-zinc-300 group-hover:border-emerald-400 group-hover:bg-emerald-400 group-hover:text-zinc-950 flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                {item.isResume ? (
                  <FileDown className="w-4 h-4" />
                ) : (
                  <ArrowUpRight className="w-4 h-4" />
                )}
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
