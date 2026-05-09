"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience, type ExperienceItem } from "@/data";
import { cn } from "@/lib/utils";

const keySkills = [
  "Power BI",
  "Python",
  "SQL",
  "Machine Learning",
  "NLP",
  "Tableau",
  "Power Automate",
  "DAX",
  "Statistical Analysis",
];

// ---------- sub-components (module-level for stable identity) ----------

function EntryNode({
  entry,
  isInView,
  delay,
}: {
  entry: ExperienceItem;
  isInView: boolean;
  delay: number;
}) {
  const isEd = entry.type === "education";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className="flex items-center justify-center"
    >
      {isEd ? (
        <div className="w-3 h-3 rotate-45 border-2 border-slate-400 dark:border-slate-500 bg-slate-50 dark:bg-slate-900" />
      ) : (
        <div
          className={cn(
            "w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-500",
            entry.current && "ring-4 ring-blue-100 dark:ring-blue-900/50"
          )}
        />
      )}
    </motion.div>
  );
}

function EntryContent({
  entry,
  isInView,
  delay,
  align = "left",
}: {
  entry: ExperienceItem;
  isInView: boolean;
  delay: number;
  align?: "left" | "right";
}) {
  const isEd = entry.type === "education";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className={cn(align === "right" && "text-right")}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 mb-0.5",
          align === "right" && "justify-end"
        )}
      >
        <h3
          className={cn(
            "text-base font-semibold leading-snug",
            isEd
              ? "text-slate-500 dark:text-slate-400"
              : "text-slate-900 dark:text-slate-100"
          )}
        >
          {entry.title}
        </h3>
        {entry.current && (
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50 whitespace-nowrap">
            Current
          </span>
        )}
      </div>
      {entry.company && (
        <p
          className={cn(
            "text-sm",
            isEd
              ? "text-slate-400 dark:text-slate-500"
              : "text-slate-500 dark:text-slate-400"
          )}
        >
          {entry.company}
        </p>
      )}
      <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
        {entry.period}
      </p>
      {entry.description && (
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1">
          {entry.description}
        </p>
      )}
      {entry.link && (
        <a
          href={entry.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 hover:underline underline-offset-2 mt-1"
        >
          → {entry.linkText ?? "Read more"}
        </a>
      )}
    </motion.div>
  );
}

function TimelineEntry({
  entry,
  index,
  isInView,
}: {
  entry: ExperienceItem;
  index: number;
  isInView: boolean;
}) {
  const isEd = entry.type === "education";
  const nodeDelay = 0.25 + index * 0.15;
  const contentDelay = nodeDelay + 0.1;

  return (
    <>
      {/* ── Desktop: zigzag (work = right, education = left) ── */}
      <div className="hidden lg:grid grid-cols-[1fr_48px_1fr] items-start gap-x-8">
        {/* Left col — education content only */}
        <div className="flex justify-end">
          {isEd && (
            <div className="max-w-xs">
              <EntryContent
                entry={entry}
                isInView={isInView}
                delay={contentDelay}
                align="right"
              />
            </div>
          )}
        </div>

        {/* Centre col — node */}
        <div className="flex justify-center pt-1.5">
          <EntryNode entry={entry} isInView={isInView} delay={nodeDelay} />
        </div>

        {/* Right col — work content only */}
        <div>
          {!isEd && (
            <div className="max-w-xs">
              <EntryContent
                entry={entry}
                isInView={isInView}
                delay={contentDelay}
                align="left"
              />
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile: all right of line ── */}
      <div className="lg:hidden relative pl-10">
        <div className="absolute left-[7px] top-1.5">
          <EntryNode entry={entry} isInView={isInView} delay={nodeDelay} />
        </div>
        <EntryContent entry={entry} isInView={isInView} delay={contentDelay} />
      </div>
    </>
  );
}

// ---------- main section ----------

export default function Experience() {
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const timelineInView = useInView(timelineRef, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="pt-16 pb-28 md:pb-36 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-16 md:mb-20"
        >
          <div className="mb-4">
            <span className="text-xs font-medium tracking-widest uppercase text-blue-600 dark:text-blue-400">
              Career Path
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-slate-900 dark:text-slate-50 leading-tight">
            The journey.
          </h2>
        </motion.div>

        {/* NOW marker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={timelineInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8 lg:justify-center"
        >
          <div className="relative flex items-center justify-center w-3 h-3">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-600" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Now
          </span>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative mb-8">

          {/* Desktop — centred line */}
          <div className="absolute hidden lg:block inset-y-0 left-1/2 -translate-x-px pointer-events-none">
            <motion.div
              className="w-px h-full bg-gradient-to-b from-blue-400 via-slate-300 to-slate-200 dark:from-blue-600 dark:via-slate-600 dark:to-slate-700"
              style={{ transformOrigin: "top" }}
              initial={{ scaleY: 0 }}
              animate={timelineInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
          </div>

          {/* Mobile — left-edge line */}
          <div className="absolute lg:hidden inset-y-0 left-[15px] pointer-events-none">
            <motion.div
              className="w-px h-full bg-gradient-to-b from-blue-400 via-slate-300 to-slate-200 dark:from-blue-600 dark:via-slate-600 dark:to-slate-700"
              style={{ transformOrigin: "top" }}
              initial={{ scaleY: 0 }}
              animate={timelineInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
          </div>

          <div className="space-y-10 lg:space-y-14">
            {experience.map((entry, i) => (
              <TimelineEntry
                key={i}
                entry={entry}
                index={i}
                isInView={timelineInView}
              />
            ))}
          </div>
        </div>

        {/* START marker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={timelineInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 + experience.length * 0.15 }}
          className="flex items-center gap-3 mb-16 lg:justify-center"
        >
          <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Start
          </span>
        </motion.div>

        {/* Key Skills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={timelineInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 block">
            Key Skills
          </span>
          <div className="flex flex-wrap gap-2">
            {keySkills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
