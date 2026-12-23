"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const githubUrl = "https://github.com/Aditya-K69/TARS-terminal-agent/";
const email = "adityakelkar1209@gmail.com";

function Arrow({ diagonal = true }: { diagonal?: boolean }) {
  return (
    <svg className="icon-arrow" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d={diagonal ? "M3 15 15 3M6 3h9v9" : "M2 9h13M10 4l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 240" aria-hidden="true">
      <circle
        cx="120"
        cy="120"
        r="93"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse
        cx="120"
        cy="120"
        rx="93"
        ry="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(42 120 120)"
      />
      <ellipse
        cx="120"
        cy="120"
        rx="93"
        ry="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(-42 120 120)"
      />
      <circle cx="120" cy="120" r="7" fill="currentColor" />
      <path
        d="M120 18v204M18 120h204"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".45"
      />
    </svg>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-rule" />
      <span>{children}</span>
    </div>
  );
}

function Terminal({ tab }: { tab: "overview" | "install" }) {
  return (
    <div className="terminal" aria-live="polite">
      <div className="terminal-bar">
        <span className="terminal-lights">
          <i />
          <i />
          <i />
        </span>
        <span>TARS / LOCAL SESSION</span>
        <span>ONLINE</span>
      </div>
      <div className="terminal-body">
        <p>
          <span className="terminal-gold">aditya@studio</span>:
          <span className="terminal-olive">~</span>$ tars
        </p>
        <p className="terminal-dim">TARS // TERMINAL AGENT INITIALIZED</p>
        <p className="terminal-dim">--------------------------------</p>
        <AnimatePresence mode="wait">
          {tab === "overview" ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <p>
                <span className="terminal-olive">OK</span> connected to your
                workspace
              </p>
              <p>
                <span className="terminal-olive">OK</span> tools discovered: 12
              </p>
              <p>
                <span className="terminal-olive">OK</span> model ready: local /
                remote
              </p>
              <p className="terminal-gap">Ask me to build, debug, or deploy.</p>
              <p>
                <span className="terminal-gold">tars</span>{" "}
                <span className="terminal-cursor">_</span>
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="install"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <p className="terminal-dim">{"// INSTALL GLOBALLY"}</p>
              <p>
                <span className="terminal-gold">$</span> npm i -g
                tars-terminal-agent
              </p>
              <p className="terminal-dim">
                {"// OR USE THE STANDALONE BINARY"}
              </p>
              <p>
                <span className="terminal-gold">$</span> tars --help
              </p>
              <p className="terminal-gap">
                <span className="terminal-olive">READY</span> your terminal,
                upgraded.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState<"overview" | "install">("overview");
  const [copied, setCopied] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -90]);
  const markY = useTransform(scrollYProgress, [0, 0.35], [0, 120]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      { reduceMotion: "(prefers-reduced-motion: reduce)" },
      ({ conditions }) => {
        if (conditions?.reduceMotion) return;

        const intro = gsap.timeline({
          defaults: { duration: 0.72, ease: "power3.out" },
        });

        intro
          .from(".nav", { y: -22, autoAlpha: 0 })
          .from(
            ".hero-copy > *",
            { y: 32, autoAlpha: 0, stagger: 0.1 },
            "-=0.35",
          )
          .from(
            ".hero-visual",
            { autoAlpha: 0, duration: 1 },
            "-=0.55",
          )
          .from(".hero-foot", { y: 18, autoAlpha: 0 }, "-=0.55");

        gsap.to(".visual-frame", {
          y: -10,
          rotation: 1,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.from(".capability-grid", {
          y: 28,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".capability-grid",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.utils.toArray<HTMLElement>(".section-label").forEach((label) => {
          gsap.from(label.querySelector(".section-rule"), {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: label,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          });
        });
      },
      pageRef,
    );

    return () => media.revert();
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main ref={pageRef}>
        <nav className="nav shell">
          <a className="brand" href="#top" aria-label="Aditya Kelkar home">
            <span>AK</span>
          </a>
          <div className="nav-links">
            <a href="#work">WORK</a>
            <Link href="/blogs">BLOGS</Link>
            <a href="#contact">CONTACT</a>
          </div>
        </nav>

        <section id="top" className="hero shell">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              style={{ y: reducedMotion ? 0 : heroY }}
            >
              <h1>
                ADITYA
                <br />
                <i>KELKAR</i>
              </h1>
              <p className="hero-lede">
                I build intelligent systems that feel less like demos and more
                like tools you keep around.
              </p>
              <div className="hero-actions">
                <motion.a
                  href="#work"
                  className="button button-gold"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                >
                  EXPLORE THE WORK <Arrow />
                </motion.a>
                <motion.button
                  className="button button-ghost"
                  onClick={copyEmail}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {copied ? "EMAIL COPIED" : "COPY EMAIL"}
                </motion.button>
              </div>
            </motion.div>
            <motion.div
              className="hero-visual"
              style={{ y: reducedMotion ? 0 : markY }}
            >
              <div className="visual-frame">
                <Mark className="hero-mark" />
                <div className="visual-caption">
                  <span>FIG. 01</span>
                  <span>HUMAN / MACHINE</span>
                </div>
              </div>
              <span className="visual-index">01—04</span>
            </motion.div>
          </div>
          <div className="hero-foot">
            <span>AI ENGINEERING / SYSTEMS / SELF HOSTING</span>
            <span>SCROLL TO DISCOVER</span>
          </div>
        </section>

        <section className="statement shell">
          <Reveal>
            <SectionLabel number="01">A POINT OF VIEW</SectionLabel>
          </Reveal>
          <Reveal className="statement-grid" delay={0.08}>
            <h2>
              GOOD SOFTWARE
              <br />
              <em>EARNS ITS PLACE.</em>
            </h2>
            <div>
              <p>
                I’m interested in the seams: where models meet systems, where a
                clever idea meets a reliable deployment, where a tool becomes
                part of someone’s daily rhythm.
              </p>
              <p className="small-copy">
                Opinionated, practical, built to ship.
              </p>
            </div>
          </Reveal>
        </section>

        <section id="work" className="work shell">
          <Reveal>
            <SectionLabel number="02">SELECTED WORK</SectionLabel>
          </Reveal>
          <Reveal className="work-intro" delay={0.08}>
            <h2>
              ONE PROJECT.
              <br />
              <em>ZERO FILLER.</em>
            </h2>
            <p>The thing I’ve taken all the way to the edge.</p>
          </Reveal>
          <Reveal className="project-card" delay={0.12}>
            <div className="project-top">
              <span>01 / OPEN SOURCE</span>
              <span>TARS TERMINAL AGENT</span>
              <a href={githubUrl} target="_blank" rel="noreferrer">
                VIEW SOURCE <Arrow />
              </a>
            </div>
            <div className="project-grid">
              <div className="project-copy">
                <p className="project-kicker">TARS TERMINAL AGENT</p>
                <h3>
                  A second brain
                  <br />
                  <em>in your shell.</em>
                </h3>
                <p>
                  TARS is an AI terminal agent for people who would rather build
                  than context-switch. Available as a standalone binary and an
                  npm package, it meets you wherever your workflow lives.
                </p>
                <div className="tech-list">
                  <span>AGENTS</span>
                  <span>TERMINAL</span>
                  <span>LOCAL-FIRST</span>
                </div>
              </div>
              <div className="project-demo">
                <div className="terminal-tabs">
                  <button
                    className={tab === "overview" ? "active" : ""}
                    onClick={() => setTab("overview")}
                  >
                    OVERVIEW
                  </button>
                  <button
                    className={tab === "install" ? "active" : ""}
                    onClick={() => setTab("install")}
                  >
                    INSTALL
                  </button>
                </div>
                <Terminal tab={tab} />
              </div>
            </div>
            <a
              className="project-bottom"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>EXPLORE TARS ON GITHUB</span>
              <Arrow />
            </a>
          </Reveal>
        </section>

        <section className="capabilities shell">
          <Reveal>
            <SectionLabel number="03">THE TOOLKIT</SectionLabel>
          </Reveal>
          <div className="capability-grid">
            {[
              "AI ENGINEERING",
              "SYSTEM DESIGN",
              "SELF HOSTING",
              "DEPLOYMENT",
            ].map((item, index) => (
              <motion.div
                className="capability"
                key={item}
                whileHover={{
                  y: -8,
                  backgroundColor: "#b98a52",
                  color: "#171311",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <span>0{index + 1}</span>
                <h3>{item}</h3>
                <Arrow />
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact shell">
          <Reveal>
            <SectionLabel number="04">YOUR MOVE</SectionLabel>
          </Reveal>
          <div className="contact-grid">
            <Reveal delay={0.08}>
              <h2>
                HAVE A HARD
                <br />
                <em>PROBLEM?</em>
              </h2>
              <p>
                I’m looking for a team that cares about the details, ships with
                intent, and isn’t afraid to get close to the metal.
              </p>
              <div className="contact-links">
                <a href={`mailto:${email}`}>
                  {email} <Arrow />
                </a>
                <a href={githubUrl} target="_blank" rel="noreferrer">
                  GITHUB <Arrow />
                </a>
              </div>
            </Reveal>
            <motion.div
              className="contact-mark"
              animate={reducedMotion ? {} : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            >
              <Mark />
            </motion.div>
          </div>
        </section>
        <footer className="footer shell">
          <a href="#top">
            BACK TO TOP <Arrow diagonal={false} />
          </a>
        </footer>
      </main>
    </MotionConfig>
  );
}
