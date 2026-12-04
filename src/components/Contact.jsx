import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "../data/content";

const socials = [
  { icon: Github, label: "GitHub", href: profile.socials.github },
  { icon: Linkedin, label: "LinkedIn", href: profile.socials.linkedin },
  { icon: MessageCircle, label: "WhatsApp", href: profile.socials.whatsapp },
  { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
];

export default function Contact() {
  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-600/[0.14] via-white/[0.03] to-cyan-500/[0.1] p-8 text-center sm:p-14">
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violet-500/25 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-cyan-400/20 blur-[100px]" />
            <div className="absolute inset-0 grid-overlay opacity-30" />

            <div className="relative">
              <motion.span
                animate={{ rotate: [0, 12, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, repeatDelay: 2 }}
                className="mb-5 inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/30"
              >
                <Sparkles size={22} />
              </motion.span>

              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                05 — Contact
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Let's build something
                <br />
                <span className="gradient-text">worth shipping.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-mist sm:text-base">
                Have a project, a role, or an idea? I'm available for full-time
                and freelance work in Dubai and remotely.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`mailto:${profile.email}?subject=Hello%20Mohamed`}
                  className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 break-all rounded-2xl bg-white px-5 py-3.5 text-[13px] font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 sm:w-auto sm:px-7 sm:text-sm"
                >
                  <Mail size={16} className="shrink-0" />
                  {profile.email}
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98] sm:w-auto"
                >
                  <Phone size={16} className="shrink-0" />
                  {profile.phone}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-mist transition-colors hover:border-violet-400/40 hover:text-white active:scale-[0.98]"
                  >
                    <Icon size={14} /> {label}
                  </a>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-[11px] text-mist/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} className="text-violet-400" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {profile.availability}
                </span>
                <span>{profile.visaNote}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
