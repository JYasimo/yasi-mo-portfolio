"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const coreSkills = [
  "Machine Learning",
  "Power BI",
  "Python",
  "SQL",
  "Automation",
  "NLP",
  "GitHub",
  "Data Storytelling",
];

const moreTools = [
  "TensorFlow / Keras",
  "Deep Learning (CNN)",
  "Tableau",
  "DAX",
  "Pandas / NumPy",
  "Statistical Modelling",
  "Power Automate",
  "PowerShell",
  "Tabular Editor",
  "Streamlit",
  "A/B Testing",
  "Databricks",
];

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="skills" className="py-28 md:py-36 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="text-xs font-medium tracking-widest uppercase text-blue-600 dark:text-blue-400">
              Skills
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-light text-slate-900 dark:text-slate-50 leading-tight mb-14 text-balance"
          >
            What I work with.
          </motion.h2>

          {/* Core skills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
            {coreSkills.map((skill) => (
              <span
                key={skill}
                className="text-sm font-medium px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 dark:hover:bg-blue-950/40 dark:hover:border-blue-800 dark:hover:text-blue-300 transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </motion.div>

          {/* Expandable more tools */}
          <motion.div variants={itemVariants}>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  key="more-tools"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-wrap gap-2.5 pt-1 pb-6">
                    {moreTools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-medium px-4 py-2 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 font-medium"
            >
              {expanded ? "− Less" : "+ More tools"}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
