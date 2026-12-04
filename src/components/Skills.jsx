import { motion } from "framer-motion";
import { Code2, Database, Plug, Wrench } from "lucide-react";
import Reveal, { Stagger, staggerItem } from "./Reveal";
import { marqueeSkills, skillGroups } from "../data/content";

const icons = [Code2, Database, Plug, Wrench];

function Marquee({ reverse = false }) {
  const items = [...marqueeSkills, ...marqueeSkills];
  return (
    <div className="pause-on-hover relative flex overflow-hidden py-2">
      <div
        className={`flex shrink-0 gap-3 pr-3 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="whitespace-nowrap rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-2 text-sm text-white/80"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-400">
                02 — Skills
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                The <span className="gradient-text">toolkit</span> I ship with.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm text-mist">
              A focused stack for building modern, high-performance products end
              to end.
            </p>
          </Reveal>
        </div>

        {/* Marquee strip */}
        <Reveal delay={0.05} y={16}>
          <div className="marquee-mask mb-10 space-y-1">
            <Marquee />
            <Marquee reverse />
          </div>
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, gi) => {
            const Icon = icons[gi % icons.length];
            return (
              <motion.div
                key={group.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className="border-glow group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6"
              >
                <div
                  className={`mb-5 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-lg shadow-black/30`}
                >
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-mist">
                      <span className="h-1 w-1 rounded-full bg-cyan-400/70" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-white/[0.03] blur-2xl transition-all duration-500 group-hover:bg-white/[0.08]" />
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
