import { useEffect, useRef } from "react";

/**
 * Ambient background: aurora blobs + grid + canvas constellation.
 * The canvas is skipped when the user prefers reduced motion.
 */
export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const COUNT = window.innerWidth < 768 ? 34 : 70;
    const dots = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.4,
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;

        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          d.x += (dx / dist) * 0.5;
          d.y += (dy / dist) * 0.5;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167, 139, 250, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const ddx = d.x - o.x;
          const ddy = d.y - o.y;
          const dd = Math.hypot(ddx, ddy);
          if (dd < 120) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.16 * (1 - dd / 120)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    // reposition dots inside viewport after first sizing
    dots.forEach((d) => {
      d.x = Math.random() * w;
      d.y = Math.random() * h;
    });
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-violet-600/25 blur-[130px] animate-drift" />
      <div
        className="absolute top-1/3 -right-40 h-[38rem] w-[38rem] rounded-full bg-cyan-500/20 blur-[130px] animate-drift"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute -bottom-52 left-1/3 h-[40rem] w-[40rem] rounded-full bg-fuchsia-600/15 blur-[140px] animate-drift"
        style={{ animationDelay: "-12s" }}
      />

      {/* Grid + dot constellation */}
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-50" />

      {/* Grain */}
      <div className="absolute inset-0 noise opacity-[0.035] mix-blend-soft-light" />
    </div>
  );
}
