"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects, type Project } from "@/data";
import HousingPanel from "@/components/sections/HousingPanel";
import SkinScreenPanel from "@/components/sections/SkinScreenPanel";
import AILiteracyPanel from "@/components/sections/AILiteracyPanel";
import ReportingAutomationPanel from "@/components/sections/ReportingAutomationPanel";
import PortfolioItselfPanel from "@/components/sections/PortfolioItselfPanel";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const displayOrder = ["skin-cancer", "housing-analytics", "ai-literacy", "reporting-automation"];
const orderedProjects = displayOrder
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => p !== undefined);

const drawerContent: Record<string, string> = {
  "skin-cancer":
    "Award-winning multimodal AI app for early skin cancer detection — built with 6 custom CNNs and a fusion model. 1st Place, iLab Showcase 2024.",
  "housing-analytics":
    "Statistical modelling and EDA applied to Australian community housing data — uncovering patterns that informed strategic decisions.",
  "ai-literacy":
    "A grant-funded GenAI literacy course built for UTS students across all disciplines. Presented at two national conferences.",
  "reporting-automation":
    "An NLP pipeline that automated classification of unstructured operational data — surfacing patterns that manual processes had missed.",
  "portfolio-itself":
    "Yes, this website is also a project. Built end-to-end through conversation with Claude Code. No template. Just iteration.",
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openDrawer, setOpenDrawer] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const portfolioIsOpen = openDrawer === "portfolio-itself";

  const toggleDrawer = (id: string) => {
    setOpenDrawer((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="pt-28 md:pt-36 pb-16 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {/* Section label */}
          <motion.div variants={itemVariants} className="mb-10">
            <span className="text-xs font-medium tracking-widest uppercase text-blue-600 dark:text-blue-400">
              Selected Work
            </span>
          </motion.div>

          {/* Project list */}
          <div className="border-t border-slate-200 dark:border-slate-800">
            {orderedProjects.map((project, i) => {
              const isOpen = openDrawer === project.id;
              return (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  className="border-b border-slate-200 dark:border-slate-800"
                >
                  {/* Row */}
                  <div
                    className="group flex items-center justify-between py-7 md:py-9 gap-6 cursor-pointer"
                    onClick={() => toggleDrawer(project.id)}
                  >
                    <div className="flex items-center gap-5 md:gap-8 min-w-0">
                      <span className="flex-shrink-0 text-xs font-mono text-slate-300 dark:text-slate-600 select-none tabular-nums w-5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-slate-900 dark:text-slate-100 group-hover:translate-x-1.5 transition-transform duration-300 ease-out leading-snug">
                        {project.title}
                      </h3>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                      className="flex-shrink-0 text-slate-400 dark:text-slate-500 text-xl select-none leading-none"
                      aria-hidden="true"
                    >
                      ›
                    </motion.span>
                  </div>

                  {/* Drawer */}
                  <motion.div
                    initial={false}
                    animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/20 pl-10 md:pl-[3.25rem] pr-6 pt-4 pb-6">
                      <p className="text-[0.9rem] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                        {drawerContent[project.id]}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors min-h-[44px] flex items-center"
                      >
                        View Project →
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* ✦ Bonus track — The Portfolio Itself */}
            <motion.div
              variants={itemVariants}
              className="border-b border-slate-200 dark:border-slate-800"
            >
              <div
                className="group flex items-center justify-between py-7 md:py-9 gap-6 cursor-pointer"
                onClick={() => toggleDrawer("portfolio-itself")}
              >
                <div className="flex items-center gap-5 md:gap-8 min-w-0">
                  <span className="flex-shrink-0 text-sm text-blue-600 dark:text-blue-400 select-none w-5 leading-none">
                    ✦
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light italic text-slate-500 dark:text-slate-400 group-hover:translate-x-1.5 transition-transform duration-300 ease-out leading-snug">
                    The Portfolio Itself
                  </h3>
                </div>
                <motion.span
                  animate={{ rotate: portfolioIsOpen ? 90 : 0 }}
                  transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                  className="flex-shrink-0 text-slate-400 dark:text-slate-500 text-xl select-none leading-none"
                  aria-hidden="true"
                >
                  ›
                </motion.span>
              </div>

              <motion.div
                initial={false}
                animate={portfolioIsOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                className="overflow-hidden"
              >
                <div className="border-t border-slate-100 dark:border-slate-800 pl-10 md:pl-[3.25rem] pr-6 pt-4 pb-6">
                  <p className="text-[0.9rem] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {drawerContent["portfolio-itself"]}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(projects.find((p) => p.id === "portfolio-itself") ?? null);
                    }}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors min-h-[44px] flex items-center"
                  >
                    View Project →
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Slide-out panels */}
      <AnimatePresence>
        {selectedProject?.id === "housing-analytics" ? (
          <HousingPanel onClose={() => setSelectedProject(null)} />
        ) : selectedProject?.id === "skin-cancer" ? (
          <SkinScreenPanel onClose={() => setSelectedProject(null)} />
        ) : selectedProject?.id === "ai-literacy" ? (
          <AILiteracyPanel onClose={() => setSelectedProject(null)} />
        ) : selectedProject?.id === "reporting-automation" ? (
          <ReportingAutomationPanel onClose={() => setSelectedProject(null)} />
        ) : selectedProject?.id === "portfolio-itself" ? (
          <PortfolioItselfPanel onClose={() => setSelectedProject(null)} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
