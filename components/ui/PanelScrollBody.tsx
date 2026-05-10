"use client";

import { useState, useCallback } from "react";

export default function PanelScrollBody({ children }: { children: React.ReactNode }) {
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const hintVisible = scrollTop < 50;
  const gradientVisible = scrollTop < 16;

  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Scroll container */}
      <div
        className="h-full overflow-y-auto"
        onScroll={handleScroll}
        style={{ WebkitOverflowScrolling: "touch" }}
      >

        {/* "scroll to explore" hint */}
        <div
          className="flex justify-center py-2 transition-opacity duration-300"
          style={{ opacity: hintVisible ? 1 : 0 }}
          aria-hidden="true"
        >
          <span className="text-xs text-slate-400 dark:text-slate-500 italic tracking-wide">
            scroll to explore ↓
          </span>
        </div>

        {children}
      </div>

      {/* Bottom fade gradient + bouncing arrow */}
      <div
        className="absolute bottom-0 inset-x-0 pointer-events-none transition-opacity duration-500"
        style={{ opacity: gradientVisible ? 1 : 0 }}
        aria-hidden="true"
      >
        <div className="h-12 bg-gradient-to-t from-white dark:from-slate-900 to-transparent" />
        <div className="absolute inset-x-0 bottom-2 flex justify-center">
          <span className="text-sm text-slate-400 dark:text-slate-500 animate-bounce select-none">
            ↓
          </span>
        </div>
      </div>
    </div>
  );
}
