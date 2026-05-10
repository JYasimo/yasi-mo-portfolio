"use client";

import { motion } from "framer-motion";
import PanelScrollBody from "@/components/ui/PanelScrollBody";

const tools = ["Python", "NLP", "PowerShell", "Power Automate", "Machine Learning", "VM"];

const systemSteps = [
  "NLP-based text classification",
  "Automated preprocessing scripts",
  "Workflow orchestration",
  "Scheduled reporting automation",
];

export default function ReportingAutomationPanel({ onClose }: { onClose: () => void }) {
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
              Automated Operational Reporting System
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700">
              🔒 Enterprise · Confidential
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

            <section>
              <SectionLabel>Overview</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Developed an internal automation workflow for operational reporting using NLP and
                scripting tools to classify unstructured records and improve reporting consistency.
              </p>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            <section>
              <SectionLabel>The System</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                The pipeline combined:
              </p>
              <ul className="space-y-3 mb-5">
                {systemSteps.map((step) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-500 mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">{step}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Designed to integrate into existing enterprise operational processes while reducing
                manual handling.
              </p>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            <section>
              <SectionLabel>Outcome</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                The project improved visibility into recurring operational patterns and supported
                faster, more scalable reporting workflows.
              </p>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            <section>
              <SectionLabel>Tools Used</SectionLabel>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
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
