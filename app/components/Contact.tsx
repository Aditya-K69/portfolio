"use client";

import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";
import { CopyEmail } from "./CopyEmail";
import { Arrow, Seal } from "./icons";
import { site } from "@/app/lib/site";

export function Contact() {
  return (
    <section id="contact" className="contact shell" aria-labelledby="contact-title">
      <Reveal>
        <SectionLabel number="04">Your move</SectionLabel>
      </Reveal>

      <div className="contact-grid">
        <div className="contact-copy">
          <Reveal delay={0.06}>
            <h2 id="contact-title" className="contact-heading">
              <span>Have a hard</span>
              <span className="accent-italic">problem?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="contact-lede">
              I’m looking for a team that cares about the details, ships with
              intent, and isn’t afraid to get close to the metal. If that sounds
              like yours, my inbox is open.
            </p>
            <div className="contact-actions">
              <CopyEmail variant="gold" toast />
              <a
                className="button button-ghost"
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow />
              </a>
            </div>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </Reveal>
        </div>

        <Reveal className="contact-visual" delay={0.18} y={20}>
          <Seal className="contact-seal" />
        </Reveal>
      </div>
    </section>
  );
}
