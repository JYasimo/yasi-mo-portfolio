"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PanelScrollBody from "@/components/ui/PanelScrollBody";

const tools = [
  "Python",
  "TensorFlow",
  "Keras",
  "CNN",
  "Multimodal Fusion",
  "Image Preprocessing",
  "ISIC Database",
  "Scikit-learn",
];

const stages = [
  {
    title: "Preprocessing",
    desc: "Removes hair, crops and centres the lesion to standardise image inputs",
  },
  {
    title: "Model Predictions",
    desc: "Six custom Convolutional Neural Networks (CNNs) analyse the image and generate individual predictions",
  },
  {
    title: "Final Verdict",
    desc: "A secondary fusion model combines CNN outputs with tabular patient metadata to deliver a comprehensive classification",
  },
];

const team = [
  { name: "Agustin Ferrari", role: "Model Architectures" },
  { name: "Nathan Collins", role: "Applications, Integration & Design" },
  { name: "Ronik Karki", role: "Image Pre-processing" },
  { name: "William Feng", role: "Mentor — Project guidance and direction" },
];

const awardCriteria = [
  "Innovation & Creativity",
  "Data Analysis & Methodology",
  "Impact & Relevance",
  "Presentation Quality",
  "Teamwork & Collaboration",
];

export default function SkinScreenPanel({ onClose }: { onClose: () => void }) {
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
              Sun Screen App — Deep Learning for Early Skin Cancer Detection
            </h2>
            {/* Award badge */}
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50">
              🏆 1st Place · MDSi Innovation Lab Showcase 2024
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

            {/* The Problem */}
            <section>
              <SectionLabel>The Problem</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Skin cancer is one of the fastest-growing health challenges worldwide. Yet access
                to timely dermatological care remains out of reach for rural and underserved
                communities — often resulting in delayed diagnoses and worse outcomes. We built
                Sun Screen to help close that gap.
              </p>
            </section>

            <Divider />

            {/* Our Solution */}
            <section>
              <SectionLabel>Our Solution</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                The Sun Screen app is an end-to-end multimodal AI application for skin lesion
                analysis. It was designed to be accessible, non-discriminating, and compatible
                with budget smartphones — putting early detection in the hands of people who
                need it most.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                The app works in three stages:
              </p>
              <ol className="space-y-4 mb-4">
                {stages.map((stage, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/40 text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {stage.title}
                      </span>{" "}
                      — {stage.desc}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic">
                As non-medical professionals, we designed the app with safety as a top priority —
                always advising users to confirm results with a medical professional.
              </p>
              <ProjectImage
                src="/images/skinscreen-app.jpg"
                alt="Sun Screen app interface and feature breakdown"
                caption="Sun Screen app — complete feature breakdown and iOS interface"
              />
            </section>

            <Divider />

            {/* Behind the Technology */}
            <section>
              <SectionLabel>Behind the Technology</SectionLabel>
              <ProjectImage
                src="/images/skinscreen-method.jpg"
                alt="Project objective, cohorts, dataset sources and multi-CNN fusion approach"
                caption="Project objective, target cohorts, dataset sources, and the multi-CNN fusion approach"
              />
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-4">
                The model was trained on the ISIC Database, using both benign-tagged and
                malignant-tagged dermoscopic images alongside metadata attributes. Target cohorts
                included rural areas, underserved communities, and those with genetic
                predispositions — groups where dermatology accessibility gaps are most acute.
              </p>
            </section>

            <Divider />

            {/* The Team */}
            <section>
              <SectionLabel>The Team</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                This was a true team effort. I led the Training &amp; Evaluation pipeline,
                working alongside:
              </p>
              <ul className="space-y-3 mb-2">
                {team.map((member) => (
                  <li key={member.name} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {member.name}
                      </span>{" "}
                      — {member.role}
                    </p>
                  </li>
                ))}
              </ul>
              <ProjectImage
                src="/images/skinscreen-team.jpg"
                alt="The Sun Screen team at UTS"
                caption="The Sun Screen team — MDSi, University of Technology Sydney"
              />
            </section>

            <Divider />

            {/* Recognition */}
            <section>
              <SectionLabel>Recognition</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                This project marked the capstone of my Master&apos;s in Data Science at UTS.
                Winning First Prize at the iLab Showcase was a proud moment — a testament to
                the months of research, iteration, and collaboration our team invested.
              </p>
              <ProjectImage
                src="/images/skinscreen-certificate.jpg"
                alt="UTS 1st Place certificate — MDSi Innovation Lab Showcase 2024"
                caption="UTS Transdisciplinary School — 1st Place, MDSi Innovation Lab Showcase 2024"
              />
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-4 mb-4">
                The award recognised excellence across five criteria:
              </p>
              <ul className="space-y-2">
                {awardCriteria.map((criterion) => (
                  <li key={criterion} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 flex items-center justify-center">
                      <span className="text-amber-500 text-xs">✓</span>
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">{criterion}</span>
                  </li>
                ))}
              </ul>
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
