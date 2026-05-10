import { personal } from "@/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800 py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-400 dark:text-slate-500">
          © {year} {personal.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-1">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-slate-100 transition-colors px-3 py-2.5 min-h-[44px] inline-flex items-center"
          >
            LinkedIn
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-slate-100 transition-colors px-3 py-2.5 min-h-[44px] inline-flex items-center"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
