"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { about, personal } from "@/data";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 md:py-36 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Section label */}
          <motion.div variants={itemVariants} className="mb-12">
            <span className="text-xs font-medium tracking-widest uppercase text-blue-600 dark:text-blue-400">
              About
            </span>
          </motion.div>

          {/* Photo + content grid */}
          <div className="grid md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr_300px] gap-10 lg:gap-14 items-start">
            {/* Photo column */}
            <motion.div variants={itemVariants} className="flex justify-center md:justify-start">
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-full md:h-auto md:aspect-square max-w-[280px]">
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl shadow-slate-200/60 dark:shadow-slate-900/60 ring-1 ring-slate-100 dark:ring-slate-800">
                  <Image
                    src="/images/profile2.jpg"
                    alt={personal.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 224px, (max-width: 1024px) 240px, 280px"
                  />
                </div>
                {/* Decorative accent corner */}
                <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-xl bg-blue-600 -z-10" />
              </div>
            </motion.div>

            {/* Text: headline + body */}
            <div>
              <motion.h2
                variants={itemVariants}
                className="text-3xl sm:text-4xl font-light text-slate-900 dark:text-slate-50 leading-tight mb-8 text-balance"
              >
                {about.headline}
              </motion.h2>

              <div className="space-y-5">
                {about.body.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    variants={itemVariants}
                    className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Stats visible only on md (when no 3rd column) */}
              <div className="lg:hidden mt-10 grid grid-cols-2 gap-4">
                {about.highlights.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="group p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-blue-900/50 transition-colors duration-200"
                  >
                    <span className="block text-2xl font-semibold text-slate-900 dark:text-slate-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 mb-1">
                      {item.value}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats column — visible only on lg+ */}
            <div className="hidden lg:block space-y-5">
              {about.highlights.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-blue-900/50 transition-colors duration-200"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-semibold text-slate-900 dark:text-slate-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                      {item.value}
                    </span>
                    <span className="text-sm text-slate-400 dark:text-slate-500 font-medium">
                      {item.label}
                    </span>
                  </div>
                </motion.div>
              ))}

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
