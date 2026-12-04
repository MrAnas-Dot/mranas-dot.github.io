import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sparkles, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile menu.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (href) => {
    setOpen(false);
    // wait a tick so the body scroll lock is released before scrolling
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-8 ${
            scrolled ? "py-2.5" : "py-3.5 sm:py-5"
          }`}
        >
          <div
            className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 transition-all duration-500 sm:px-4 sm:py-2.5 ${
              scrolled ? "glass shadow-2xl shadow-black/40" : "bg-transparent"
            }`}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                go("#home");
              }}
              className="group flex min-h-11 items-center gap-2 font-display text-sm font-semibold tracking-tight text-white"
            >
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-ink shadow-lg shadow-violet-500/30">
                <Sparkles size={18} strokeWidth={2.5} />
                <span className="absolute inset-0 -z-10 rounded-xl bg-violet-500/40 blur-md" />
              </span>
              <span className="hidden sm:inline">
                mohamed<span className="text-violet-400">.</span>anas
              </span>
            </a>

            <nav className="hidden items-center gap-0.5 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                  className={`relative flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    active === link.href ? "text-white" : "text-mist hover:text-white"
                  }`}
                >
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg border border-white/10 bg-white/5"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="hidden min-h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex"
              >
                Hire me
              </a>
              <button
                onClick={() => setOpen((v) => !v)}
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                {open ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="h-[2px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink/95 backdrop-blur-2xl md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ delay: 0.05 }}
              className="flex flex-1 flex-col gap-2 overflow-y-auto px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-28"
              onClick={(e) => e.stopPropagation()}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + 0.05 * i }}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}
                  className="flex min-h-[56px] items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 text-base font-medium text-white active:scale-[0.99]"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-violet-400">
                      0{i + 1}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight size={16} className="text-mist" />
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-auto grid grid-cols-2 gap-2 pt-6"
              >
                <a
                  href={profile.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-emerald-500 text-sm font-semibold text-ink active:scale-[0.98]"
                >
                  <MessageCircle size={17} /> WhatsApp
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-ink active:scale-[0.98]"
                >
                  <Mail size={17} /> Email
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
