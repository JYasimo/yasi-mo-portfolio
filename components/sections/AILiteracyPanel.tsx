"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PanelScrollBody from "@/components/ui/PanelScrollBody";
import { cn } from "@/lib/utils";

const tools = [
  "Canvas LMS",
  "GenAI Tools",
  "Prompt Engineering",
  "Curriculum Design",
  "Prototype Testing",
  "Instructional Design",
  "Pecha Kucha",
];

const team = [
  { name: "Dr. Antonette Shibani", role: "Senior Lecturer, TD School — faculty lead" },
  { name: "Shayaan Malik", role: "Learning Designer — course design & development" },
  { name: "Marko Antic", role: "Learning Designer — accessibility & engagement" },
];

const curriculum = [
  "GenAI basics",
  "Prompt engineering",
  "Ethical considerations",
  "Essential AI tools",
  "AI's future in the workplace",
];

const events = [
  {
    name: "ASCILITE Conference 2024",
    venue: "University of Melbourne · December 2024",
    detail:
      "International audience of educators and technologists. Presented as a Pecha Kucha on embedding AI literacy in higher education as student-staff collaborative partners.",
  },
  {
    name: "UTS Learning & Teaching Forum",
    venue: "University of Technology Sydney · November 2024",
    detail: "Showcased outcomes to academic leaders and practitioners across UTS.",
  },
];

const carouselImages = [
  {
    src: "/images/project-ai-literacy-1.jpg",
    caption: "Presenting at ASCILITE Conference 2024, University of Melbourne",
  },
  {
    src: "/images/project-ai-literacy-2.jpg",
    caption: "Project team: Shayaan Malik, Yasi Mo & Dr. Antonette Shibani",
  },
];

export default function AILiteracyPanel({ onClose }: { onClose: () => void }) {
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
              AI Across Disciplines — Embedding GenAI Literacy at UTS
            </h2>
            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-900/50">
              💡 UTS Grant Recipient · Highest Grant Amount Awarded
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

            {/* How It Started */}
            <section>
              <SectionLabel>How It Started</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                In April 2024, I spotted a UTS opportunity to apply for a grant funding
                student-staff partnerships. I pitched the idea of an AI literacy course that would
                empower students from all disciplines — regardless of technical background — with
                practical AI knowledge, prompt engineering skills, ethical frameworks, and a view
                into AI&apos;s future in the workplace. We were awarded the highest possible grant
                amount.
              </p>
            </section>

            <Divider />

            {/* What We Built */}
            <section>
              <SectionLabel>What We Built</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                A fully online, self-paced GenAI literacy course hosted on Canvas, designed to make
                AI concepts accessible and applicable across all university disciplines. The
                curriculum covered:
              </p>
              <ul className="space-y-2.5 mb-4">
                {curriculum.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-teal-500 mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                The course was refined through moderated prototype testing with students,
                incorporating interactive quizzes, videos, and practical resources to ensure it
                worked for learners from any background.
              </p>
            </section>

            <Divider />

            {/* The Team */}
            <section>
              <SectionLabel>The Team</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                Collaborated with:
              </p>
              <ul className="space-y-3 mb-6">
                {team.map((member) => (
                  <li key={member.name} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-teal-500 mt-2" />
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {member.name}
                      </span>{" "}
                      — {member.role}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Image carousel */}
              <ImageCarousel images={carouselImages} />
            </section>

            <Divider />

            {/* Showcased At */}
            <section>
              <SectionLabel>Showcased At</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                The project was presented at two events:
              </p>
              <div className="space-y-5">
                {events.map((event) => (
                  <div
                    key={event.name}
                    className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/50"
                  >
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
                      {event.name}
                    </p>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-medium mb-2">
                      {event.venue}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {event.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <Divider />

            {/* Outcome */}
            <section>
              <SectionLabel>Outcome</SectionLabel>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                This project gave me the opportunity to contribute meaningfully to how the next
                generation of students engages with AI — thoughtfully, ethically, and confidently.
                It was one of the most rewarding experiences of my academic journey.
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

function ImageCarousel({
  images,
}: {
  images: { src: string; caption: string }[];
}) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [timerKey, setTimerKey] = useState(0);
  const touchStartX = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [timerKey, images.length]);

  const navigate = (index: number, dir: number) => {
    if (index === current) return;
    setDirection(dir);
    setCurrent(index);
    setTimerKey((k) => k + 1);
  };

  const prev = () => navigate((current - 1 + images.length) % images.length, -1);
  const next = () => navigate((current + 1) % images.length, 1);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir * 48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -48, opacity: 0 }),
  };

  return (
    <figure
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
      }}
    >
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm bg-slate-50 dark:bg-slate-800">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[current].src}
              alt={images[current].caption}
              fill
              className="object-contain p-1"
              sizes="(max-width: 640px) 100vw, 672px"
            />
          </motion.div>
        </AnimatePresence>

        {/* Prev arrow */}
        <button
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm z-10"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </button>

        {/* Next arrow */}
        <button
          onClick={next}
          aria-label="Next image"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm z-10"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Caption */}
      <figcaption className="mt-2 text-xs text-slate-400 dark:text-slate-500 italic text-center leading-relaxed px-2">
        {images[current].caption}
      </figcaption>

      {/* Dot indicators */}
      <div className="flex justify-center items-center gap-2 mt-3">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => navigate(i, i > current ? 1 : -1)}
            aria-label={`Go to image ${i + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === current
                ? "w-5 bg-teal-500 dark:bg-teal-400"
                : "w-1.5 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500"
            )}
          />
        ))}
      </div>
    </figure>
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

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
