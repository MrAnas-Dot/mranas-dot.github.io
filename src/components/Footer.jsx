import { ArrowUp } from "lucide-react";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-mist/70">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind
          & Framer Motion.
        </p>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[11px] text-mist/80 sm:inline">
            Dubai, UAE · {new Date().getFullYear()}
          </span>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs text-mist transition-colors hover:text-white active:scale-[0.98]"
          >
            Back to top
            <ArrowUp
              size={13}
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
