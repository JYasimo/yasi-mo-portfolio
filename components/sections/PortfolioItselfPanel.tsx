"use client";

import { motion } from "framer-motion";
import PanelScrollBody from "@/components/ui/PanelScrollBody";

const stack = ["Claude Code", "Next.js", "Tailwind CSS", "Framer Motion", "Vercel"];

export default function PortfolioItselfPanel({ onClose }: { onClose: () => void }) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Slide-out panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-0 right-0 h-full w-full sm:max-w-xl md:max-w-2xl bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col"
      >
        {/* Sticky header */}
        <div className="flex-shrink-0 px-6 py-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug max-w-sm mb-2.5">
              The Portfolio Itself
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/50">
              ✦ Built with Claude Code
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-slate-100 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-all"
            aria-label="Close panel"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <PanelScrollBody>
          <div className="px-6 py-8 space-y-8">

            <section className="space-y-5">
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Yep, this portfolio is also one of my projects. Built entirely using Claude Code —
                no templates, no drag-and-drop, no &ldquo;just use a WordPress theme.&rdquo; Just me,
                an AI coding assistant, and a vision for what I wanted this to look and feel like.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                I figured — if I&apos;m going to talk about working with AI, I should probably
                actually work with AI. So I did. Every section, every animation, every panel
                you&apos;ve clicked through was built through conversation. Describe what you want,
                see what you get, iterate until it clicks.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Honestly? It felt natural. Not that different from how I approach any problem —
                you rarely get it right the first time. You just keep refining until it actually
                says what you meant.
              </p>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            <section>
              <SectionLabel>Stack</SectionLabel>
              <div className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            <section>
              <a
                href="https://github.com/JYasimo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
              >
                → View on GitHub
              </a>
            </section>

            <div className="h-6" />
          </div>
        </PanelScrollBody>
      </motion.div>
    </>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-4">
      {children}
    </span>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
