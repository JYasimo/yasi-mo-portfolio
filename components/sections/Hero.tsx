"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { personal } from "@/data";
import ParticleCanvas from "@/components/ui/ParticleCanvas";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-slate-950">
      {/* Particle network background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ParticleCanvas />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(to right, currentColor 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-20 sm:pt-24 pb-16 sm:pb-20 w-full">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 sm:gap-12 lg:gap-20">
          {/* Left: text content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="flex-1 min-w-0"
          >
            {/* Location badge */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                {personal.location}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl font-light text-slate-900 dark:text-slate-50 tracking-tight leading-none mb-4"
            >
              {personal.name.split(" ")[0]}
              <br />
              <span className="font-semibold">{personal.name.split(" ")[1]}</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-lg sm:text-xl text-blue-600 dark:text-blue-400 font-medium tracking-wide mt-6 mb-6"
            >
              {personal.title}
            </motion.p>

            {/* Tagline — two lines */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="max-w-xl mb-8 sm:mb-12"
            >
              <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-1.5">
                I started as an engineer. Then data stole my heart.
              </p>
              <p className="text-base sm:text-lg text-slate-400 dark:text-slate-500 font-light leading-relaxed">
                Turns out the hardest problems need both.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <button
                onClick={() => scrollTo("#projects")}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 w-full sm:w-auto bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium rounded-full hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-all duration-200"
              >
                View Projects
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 w-full sm:w-auto border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-full hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-all duration-200"
              >
                Get in Touch
              </button>
            </motion.div>
          </motion.div>

          {/* Right: profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex-shrink-0 flex justify-center lg:justify-end"
          >
            <div className="relative w-40 h-40 sm:w-64 sm:h-64 lg:w-80 lg:h-80">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-blue-100 dark:border-blue-900/50 scale-110" />
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-950/60 dark:to-indigo-950/60 blur-2xl scale-110 opacity-70" />
              {/* Photo */}
              <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-white dark:ring-slate-900 shadow-2xl shadow-blue-100/50 dark:shadow-blue-950/30">
                <Image
                  src="/images/profile.jpg"
                  alt={personal.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 320px"
                />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}
