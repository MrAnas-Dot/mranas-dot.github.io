import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "../data/content";

function TiltCard({ project, index }) {
  const ref = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group relative h-full"
    >
      <div className="border-glow relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03]">
        {/* Visual header */}
        <div className="relative h-40 overflow-hidden sm:h-44">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-80 transition-transform duration-700 group-hover:scale-110`}
          />
          <div className="absolute inset-0 grid-overlay opacity-40" />
          <div className="absolute inset-0 noise opacity-[0.06]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent" />

          <span className="absolute right-5 top-4 font-mono text-xs text-white/70">
            0{index + 1}
          </span>

          <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between">
            <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              {project.metric}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all group-hover:bg-white group-hover:text-ink">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-300/80">
            {project.subtitle}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/70"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            target={project.link.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start rounded-lg py-2 text-sm font-medium text-white/80 transition-colors hover:text-cyan-300 active:scale-[0.98]"
          >
            {project.linkLabel || "View project"}
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-violet-400">
                04 — Selected Work
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Things I've <span className="gradient-text">shipped</span>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-mist">
              <Sparkles size={13} className="text-cyan-300" />
              Production & personal projects
            </span>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.06} y={30}>
              <TiltCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
