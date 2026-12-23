"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mePhoto from "@/public/Me.jpg";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = section.querySelectorAll(".statement-line-inner");
      if (lines.length) {
        gsap.from(lines, {
          yPercent: 115,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: {
            trigger: section.querySelector(".statement-display"),
            start: "top 82%",
            once: true,
          },
        });
      }

      const portrait = section.querySelector(".portrait-media");
      const caption = section.querySelector(".portrait-caption");
      if (portrait) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.querySelector(".portrait-card"),
            start: "top 80%",
            once: true,
          },
        });
        tl.from(portrait, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.05,
          ease: "power3.inOut",
        });
        if (caption) {
          tl.from(
            caption,
            { opacity: 0, y: 8, duration: 0.45, ease: "power2.out" },
            "-=0.25",
          );
        }
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="statement shell"
      aria-labelledby="statement-title"
    >
      <SectionLabel number="01">Point of view</SectionLabel>

      <div className="statement-grid">
        <div className="statement-main">
          <h2 id="statement-title" className="statement-display">
            <span className="statement-line">
              <span className="statement-line-inner">Good software</span>
            </span>
            <span className="statement-line">
              <span className="statement-line-inner accent-italic">
                earns its place.
              </span>
            </span>
          </h2>

          <Reveal delay={0.08}>
            <p className="statement-body">
              I care about the seams — where models meet systems, where a clever
              idea meets a deployment that holds, and where a tool becomes part
              of someone’s daily rhythm.
            </p>
            <p className="statement-support">
              My work sits between AI engineering and infrastructure: agentic
              tools, the systems that carry them, and the details that make them
              dependable. I like the parts that are easy to skip — the edge
              cases, the failure modes, the last mile from prototype to
              something you can actually install.
            </p>
            <p className="statement-tag">
              Opinionated · Practical · Built to ship
            </p>
          </Reveal>
        </div>

        <figure className="portrait-card">
          <div className="portrait-media">
            <Image
              src={mePhoto}
              alt="Aditya Kelkar speaking at a podium"
              className="portrait-img"
              sizes="(max-width: 760px) 70vw, 272px"
              placeholder="blur"
            />
          </div>
          <figcaption className="portrait-caption">
            <span>Aditya Kelkar</span>
            <span>AI Engineer</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
