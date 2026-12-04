import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { profile, roles } from "../data/content";

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-flex items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 18, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -18, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-text font-display"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
      <span className="ml-1 inline-block h-[1.1em] w-[3px] animate-blink rounded-full bg-cyan-300 align-middle" />
    </span>
  );
}

function Socials() {
  const items = [
    { icon: Github, href: profile.socials.github, label: "GitHub" },
    { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
    { icon: MessageCircle, href: profile.socials.whatsapp, label: "WhatsApp" },
    { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
  ];
  return (
    <div className="flex items-center gap-3">
      {items.map(({ icon: Icon, href, label }) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={label}
          whileHover={{ y: -3 }}
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-mist transition-colors hover:border-violet-400/40 hover:text-white"
        >
          <Icon size={18} />
        </motion.a>
      ))}
    </div>
  );
}

function TechBadge({ children, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute z-20 ${className}`}
    >
      <div className="animate-float" style={{ animationDelay: `${delay * 2}s` }}>
        <div className="glass rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-xl shadow-black/40 sm:px-3 sm:text-xs">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function CodeCard() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      {/* Orbit rings */}
      <div className="absolute left-1/2 top-1/2 -z-10 hidden h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] sm:block" />
      <div className="absolute left-1/2 top-1/2 -z-10 hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] sm:block" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/30 blur-[90px] sm:h-64 sm:w-64" />

      <TechBadge className="-left-1 top-6 sm:-left-4 sm:top-10" delay={0.5}>
        ⚛ React
      </TechBadge>
      <TechBadge className="-right-1 top-20 sm:-right-3 sm:top-24" delay={0.75}>
        ▲ Next.js
      </TechBadge>
      <TechBadge className="-left-1 bottom-20 sm:-left-2 sm:bottom-24" delay={1}>
        TS TypeScript
      </TechBadge>
      <TechBadge className="-right-1 bottom-6 sm:-right-4 sm:bottom-10" delay={1.2}>
        ⚡ Supabase
      </TechBadge>

      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 12, rotateY: -10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative overflow-hidden rounded-3xl p-1 shadow-2xl shadow-black/50"
      >
        <div className="rounded-[1.35rem] bg-[#0a0c14]/90 p-3 sm:p-4">
          {/* window bar */}
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-300/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-mist/70">developer.js</span>
          </div>

          <pre className="overflow-hidden font-mono text-[11px] leading-6 sm:text-[13.5px] sm:leading-7">
            <code>
              <span className="text-fuchsia-400">const</span>{" "}
              <span className="text-cyan-300">developer</span>{" "}
              <span className="text-mist">=</span> <span className="text-mist">{"{"}</span>
              {"\n"}  <span className="text-violet-300">name</span>
              <span className="text-mist">:</span>{" "}
              <span className="text-emerald-300">'Mohamed Anas'</span>
              <span className="text-mist">,</span>
              {"\n"}  <span className="text-violet-300">based</span>
              <span className="text-mist">:</span>{" "}
              <span className="text-emerald-300">'Dubai, UAE'</span>
              <span className="text-mist">,</span>
              {"\n"}  <span className="text-violet-300">stack</span>
              <span className="text-mist">:</span>{" "}
              <span className="text-mist">[</span>
              <span className="text-emerald-300">'React'</span>
              <span className="text-mist">,</span>{" "}
              <span className="text-emerald-300">'Next.js'</span>
              <span className="text-mist">,</span>{" "}
              <span className="text-emerald-300">'TS'</span>
              <span className="text-mist">],</span>
              {"\n"}  <span className="text-violet-300">focus</span>
              <span className="text-mist">:</span>{" "}
              <span className="text-emerald-300">'e-commerce'</span>
              <span className="text-mist">,</span>
              {"\n"}  <span className="text-violet-300">shipsFast</span>
              <span className="text-mist">:</span>{" "}
              <span className="text-amber-300">true</span>
              <span className="text-mist">,</span>
              {"\n"}  <span className="text-violet-300">available</span>
              <span className="text-mist">:</span>{" "}
              <span className="text-amber-300">true</span>
              <span className="text-mist">,</span>
              {"\n"}
              <span className="text-mist">{"}"}</span>
              <span className="ml-1 inline-block h-[1.1em] w-[7px] translate-y-[2px] animate-blink bg-violet-400/80" />
            </code>
          </pre>
        </div>

        {/* shimmer */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent" />
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pb-16"
    >
      <motion.div
        style={{ y, opacity }}
        className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-mist sm:px-4 sm:text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability} · Dubai
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="mb-2 font-mono text-sm text-mist"
          >
            <span className="text-violet-400">&gt;</span> hello world, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="title-glow font-display text-[2.7rem] font-extrabold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Mohamed
            <br />
            <span className="gradient-text">Anas</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6 }}
            className="mt-5 font-display text-xl font-semibold text-white/90 sm:text-2xl"
          >
            <RoleRotator />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.6 }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base"
          >
            I turn ideas into fast, animated web products — from e-commerce
            storefronts to AI interfaces. Built with React, Next.js and
            TypeScript, with an operator's eye for reliability.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              View Projects
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={profile.resume}
              download
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98] sm:w-auto"
            >
              <Download size={17} />
              Download CV
            </a>

            <div className="hidden sm:block">
              <Socials />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-mist/80"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-violet-400" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5 break-all">
              <Mail size={13} className="shrink-0 text-cyan-400" /> {profile.email}
            </span>
          </motion.div>

          <div className="mt-6 sm:hidden">
            <Socials />
          </div>
        </div>

        <div className="relative">
          <CodeCard />
        </div>
      </motion.div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-4 left-1/2 hidden min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-1 rounded-lg px-4 py-2 text-[11px] uppercase tracking-widest text-mist/70 hover:text-white lg:flex"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
