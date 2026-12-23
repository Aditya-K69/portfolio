"use client";

import Link from "next/link";
import { motion, useScroll } from "motion/react";
import { Compass } from "./icons";

export function SiteNav({ current = "home" }: { current?: "home" | "blogs" }) {
  const { scrollYProgress } = useScroll();
  const isHome = current === "home";
  const resumeHref = "/AdityaKelkar-1.pdf";

  return (
    <header className="site-header">
      <nav className="site-nav shell" aria-label="Primary">
        <Link href="/" className="brand" aria-label="Aditya Kelkar — home">
          <Compass className="brand-glyph" />
          <span className="brand-name">Aditya Kelkar</span>
        </Link>

        <div className="nav-links">
          {isHome ? (
            <>
              <a className="nav-link" href="#work">
                Work
              </a>
              <a className="nav-link" href="#expertise">
                Expertise
              </a>
              <Link className="nav-link" href="/blogs">
                Blogs
              </Link>
              <a className="nav-link" href="#contact">
                Contact
              </a>
              <a
                className="button button-gold nav-resume"
                href={resumeHref}
                download="AdityaKelkar-Resume.pdf"
                aria-label="Download resume"
              >
                Resume
              </a>
            </>
          ) : (
            <>
              <Link className="nav-link" href="/">
                Home
              </Link>
              <Link className="nav-link" href="/#work">
                Work
              </Link>
              <span className="nav-link nav-link--current" aria-current="page">
                Blogs
              </span>
              <Link className="nav-link" href="/#contact">
                Contact
              </Link>
              <a
                className="button button-gold nav-resume"
                href={resumeHref}
                download="AdityaKelkar-Resume.pdf"
                aria-label="Download resume"
              >
                Resume
              </a>
            </>
          )}
        </div>
      </nav>
      <motion.span
        className="scroll-progress"
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}
