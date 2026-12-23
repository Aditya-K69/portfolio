"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Seal } from "./icons";
import { CopyEmail } from "./CopyEmail";

const EASE = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const markY = useTransform(scrollYProgress, [0, 1], [0, 84]);

  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const springX = useSpring(glowX, { stiffness: 140, damping: 22, mass: 0.4 });
  const springY = useSpring(glowY, { stiffness: 140, damping: 22, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    glowX.set(event.clientX - rect.left);
    glowY.set(event.clientY - rect.top);
  };

  const lineHidden = { y: reducedMotion ? "0%" : "112%" };
  const lineShow = { y: "0%" };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero shell"
      onPointerMove={handlePointerMove}
    >
      <motion.div
        className="hero-glow"
        aria-hidden="true"
        style={{ x: springX, y: springY }}
      />

      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          style={{ y: reducedMotion ? 0 : copyY }}
        >
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          >
            <span className="status-dot" aria-hidden="true" />
            Aditya Kelkar — AI Engineer
          </motion.p>

          <h1 className="hero-title" aria-label="Aditya Kelkar">
            <span className="hero-line" aria-hidden="true">
              <motion.span
                className="hero-line-inner"
                initial={lineHidden}
                animate={lineShow}
                transition={{ duration: 0.95, delay: 0.12, ease: EASE }}
              >
                Aditya
              </motion.span>
            </span>
            <span className="hero-line hero-line--accent" aria-hidden="true">
              <motion.span
                className="hero-line-inner"
                initial={lineHidden}
                animate={lineShow}
                transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
              >
                Kelkar
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-lede"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE }}
          >
            I build intelligent systems that feel less like demos and more like
            tools you keep around — from the model down to the server it runs
            on.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54, ease: EASE }}
          >
            <a className="button button-gold" href="#work">
              Explore the work
              <svg
                className="icon-arrow"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 3v11M4 9.5l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
            </a>
            <CopyEmail variant="ghost" />
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: reducedMotion ? 0 : markY }}
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
        >
          <div className="hero-frame-wrap">
            <div className="hero-frame">
              <div className="hero-frame-meta hero-frame-meta--top">
                <span>Fig. 01</span>
                <span>Human / Machine</span>
              </div>
              <Seal className="hero-seal" />
              <div className="hero-frame-meta hero-frame-meta--bottom">
                <span>Model → System → Shell</span>
                <span>2026</span>
              </div>
            </div>
            <span className="hero-visual-index" aria-hidden="true">
              01—05
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-foot"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.68, ease: EASE }}
      >
        <span className="scroll-cue">
          <span className="scroll-line" aria-hidden="true">
            <span className="scroll-line-dot" />
          </span>
          Scroll to explore
        </span>
        <span className="hero-disciplines">
          AI Engineering · System Design · Self-Hosting · Deployment
        </span>
      </motion.div>
    </section>
  );
}
