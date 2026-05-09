"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PanelScrollBody from "@/components/ui/PanelScrollBody";

const tools = [
  "SQL Server",
  "Python",
  "Scikit-learn",
  "Regression Modelling",
  "EDA",
  "Pearson Correlation",
  "RMSE Benchmarking",
  "Feature Engineering",
];

const steps = [
  {
    title: "Understand the data",
    desc: "Reviewed the data dictionary to map structure, definitions, and variable relationships",
  },
  {
    title: "Data Integration",
    desc: "Merged two datasets on shared columns",
  },
  {
    title: "Feature Engineering",
    desc: "Built comparable features analysable at the organisational level",
  },
  {
    title: "Exploratory Data Analysis (EDA)",
    desc: "Ran scatter plots between each feature and the target variables to identify strong linear correlations",
  },
  {
    title: "Feature Selection for ML",
    desc: "Iterated over feature subsets to evaluate model performance",
  },
  {
    title: "Identify Significant Features",
    desc: "Used ML results to surface features that influence targets individually and in combination",
  },
];

export default function HousingPanel({ onClose }: { onClose: () => void }) {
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
            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />
              Confidential · Anonymised Case Study
            </span>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug max-w-sm">
              Housing Sector Analytics — Statistical Modelling &amp; Insights
            </h2>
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

            {/* Overview */}
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              During my internship with a not-for-profit housing industry body, I applied data
              science techniques to uncover meaningful patterns in community housing data —
              supporting evidence-based decision-making across the sector.
            </p>

            <Divider />

            {/* The Approach */}
            <section>
              <SectionLabel>The Approach</SectionLabel>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                The project followed a structured, six-step analytical workflow:
              </p>
              <ol className="space-y-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {step.title}
                      </span>{" "}
                      — {step.desc}
                    </p>
                  </li>
                ))}
              </ol>
              <ProjectImage
                src="/images/internship-workflow.jpg"
                alt="6-step analytical workflow"
                caption="6-step analytical workflow used throughout the internship"
              />
            </section>

            <Divider />

            {/* Statistical Analysis */}
            <section>
              <SectionLabel>Statistical Analysis</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                EDA was conducted using p-values, scatter plots with trendlines, and Pearson
                correlation coefficients to uncover one-to-one feature-target relationships.
                Features with p-values below 0.05 and strong Pearson correlation were flagged as
                statistically significant.
              </p>
              <ProjectImage
                src="/images/internship-scatter.jpg"
                alt="Scatter plot with trendline and Pearson correlation"
                caption="Sample scatter plot with trendline and Pearson correlation (feature and target names withheld for confidentiality)"
              />
            </section>

            <Divider />

            {/* Model Results */}
            <section>
              <SectionLabel>Model Results</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
                A baseline model was established using RMSE as a benchmark. A feature selection
                loop then iterated through feature combinations to identify those that consistently
                beat the baseline. The charts below show how frequently each feature contributed to
                a better-than-baseline model, and how often each appeared as statistically
                significant (p-value &lt; 0.05).
              </p>
              <ProjectImage
                src="/images/internship-bar1.jpg"
                alt="Feature usage count in models with RMSE below baseline"
                caption="Feature usage count in models with RMSE below baseline (feature names withheld for confidentiality)"
              />
              <ProjectImage
                src="/images/internship-bar2.jpg"
                alt="Significant feature count by p-value"
                caption="Significant feature count by p-value < 0.05 (feature names withheld for confidentiality)"
              />
            </section>

            <Divider />

            {/* Feature Interaction */}
            <section>
              <SectionLabel>Feature Interaction Analysis</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                One feature initially showed limited standalone importance, but gained significance
                when combined with others — revealing interaction effects between variables. By
                isolating these features and running a focused model, multicollinearity was reduced
                and the combined impact confirmed.
              </p>
              <ProjectImage
                src="/images/internship-table.jpg"
                alt="Feature coefficients and p-values table"
                caption="Coefficients and p-values for a combination of features with collective significance (feature and target names withheld for confidentiality)"
              />
            </section>

            <Divider />

            {/* Outcome */}
            <section>
              <SectionLabel>Outcome</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                The internship provided a unique opportunity to bridge theoretical knowledge with
                real-world application in the housing sector. Key analytical findings were delivered
                through three formal stakeholder presentations, contributing to CHIA NSW&apos;s
                data-driven strategy. Specific details remain confidential.
              </p>
            </section>

            <Divider />

            {/* Tools */}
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

function Divider() {
  return <hr className="border-slate-100 dark:border-slate-800" />;
}

function ProjectImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="mt-6">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm bg-slate-50 dark:bg-slate-800">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain p-1"
          sizes="(max-width: 640px) 100vw, 672px"
        />
      </div>
      <figcaption className="mt-2 text-xs text-slate-400 dark:text-slate-500 italic text-center leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
