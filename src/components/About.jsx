import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Code2, Plane, Terminal } from "lucide-react";
import Reveal from "./Reveal";
import { about, education, certification, profile, stats } from "../data/content";

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const duration = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {value % 1 !== 0 ? n.toFixed(1) : Math.round(n)}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-violet-400">
            01 — About
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {about.heading.split("operator's")[0]}
                <span className="gradient-text">operator's mindset.</span>
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.08}>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-mist">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {about.highlights.map((h, i) => (
                <Reveal key={h} delay={0.2 + i * 0.06}>
                  <div className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5 text-sm text-white/85">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-gradient-to-br from-violet-500/30 to-cyan-400/20 text-cyan-300">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {h}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right column: profile + stat grid + cards */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.07}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition-colors hover:border-violet-400/30">
                    <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-violet-500/10 blur-2xl transition-all group-hover:bg-violet-500/25" />
                    <div className="font-display text-3xl font-bold text-white">
                      <Counter value={s.value} suffix={s.suffix} />
                    </div>
                    <p className="mt-1 text-xs leading-snug text-mist">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.35}>
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-violet-600/[0.12] to-cyan-500/[0.06] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Terminal size={14} /> Currently
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Building e-commerce experiences in Dubai and open to{" "}
                  <span className="text-white">full-time roles</span> or{" "}
                  <span className="text-white">freelance projects</span>.
                </p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-mist">
                  <Plane size={12} /> {profile.visaNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.42}>
              <div className="grid gap-3">
                <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                    <Code2 size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{education.degree}</p>
                    <p className="text-xs text-mist">
                      {education.school} · {education.year}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-500/15 text-cyan-300">
                    <Terminal size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{certification.title}</p>
                    <p className="text-xs text-mist">
                      {certification.issuer} · {certification.year}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
