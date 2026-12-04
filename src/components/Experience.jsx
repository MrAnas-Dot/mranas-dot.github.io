import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { experience } from "../data/content";

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.3,
  });

  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-rose-400">
            03 — Experience
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Where I've <span className="gradient-text">built</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-12 max-w-xl text-sm text-mist">
            From 24×7 telecom operations to shipping production storefronts —
            a path built on reliability and attention to detail.
          </p>
        </Reveal>

        <div ref={ref} className="relative">
          {/* static track */}
          <div className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 sm:left-[15px]" />
          {/* animated fill */}
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-violet-500 via-fuchsia-400 to-cyan-400 shadow-[0_0_12px_rgba(139,92,246,0.6)] sm:left-[15px]"
          />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <Reveal key={job.role} delay={i * 0.05} y={34}>
                <div className="relative pl-10 sm:pl-14">
                  {/* node */}
                  <span className="absolute left-0 top-1.5 grid h-6 w-6 place-items-center sm:left-[3px]">
                    <span
                      className={`relative grid h-3.5 w-3.5 place-items-center rounded-full ${
                        job.current
                          ? "bg-cyan-400"
                          : "bg-violet-500/70 ring-4 ring-ink"
                      }`}
                    >
                      {job.current && (
                        <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/70" />
                      )}
                    </span>
                  </span>

                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-sm transition-colors hover:border-white/20 sm:p-6"
                  >
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/[0.06] blur-3xl transition-all group-hover:bg-violet-500/[0.14]" />

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {job.role}
                        </h3>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-violet-300">
                          <Briefcase size={13} /> {job.company}
                          <span className="inline-flex items-center gap-1 text-mist">
                            <MapPin size={12} /> {job.place}
                          </span>
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
                          job.current
                            ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                            : "border-white/10 bg-white/5 text-mist"
                        }`}
                      >
                        {job.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-mist">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
