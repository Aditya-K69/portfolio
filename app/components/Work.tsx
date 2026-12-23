import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";
import { Terminal } from "./Terminal";
import { Arrow } from "./icons";
import { site } from "@/app/lib/site";

const facts = [
  { key: "Distribution", value: "npm package + standalone binary" },
  { key: "Surface", value: "Terminal-native, local-first" },
  { key: "Source", value: "Open source on GitHub" },
];

export function Work() {
  return (
    <section id="work" className="work shell" aria-labelledby="work-title">
      <Reveal>
        <SectionLabel number="02">Selected work</SectionLabel>
      </Reveal>

      <div className="work-intro">
        <Reveal delay={0.06}>
          <h2 id="work-title" className="display-heading">
            <span>One project.</span>
            <span className="accent-italic">Zero filler.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="work-intro-note">
          <p>
            The one I’ve taken all the way from an idea to something
            installable.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.08} y={30}>
        <article className="project-card">
          <header className="project-top">
            <span>01 — Flagship</span>
            <span className="project-top-name">TARS Terminal Agent</span>
            <a
              className="link-inline"
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              View source <Arrow />
            </a>
          </header>

          <div className="project-grid">
            <div className="project-copy">
              <p className="project-kicker">Open source · Agents</p>
              <h3>
                A second brain
                <br />
                <em>in your shell.</em>
              </h3>
              <p className="project-desc">
                TARS is an AI terminal agent for people who would rather build
                than context-switch. Available as a standalone binary and an npm
                package, it meets you wherever your workflow lives.
              </p>

              <dl className="fact-list">
                {facts.map((fact) => (
                  <div className="fact-row" key={fact.key}>
                    <dt>{fact.key}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="project-demo">
              <Terminal />
            </div>
          </div>

          <a
            className="project-bottom"
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>Explore TARS on GitHub</span>
            <Arrow />
          </a>
        </article>
      </Reveal>
    </section>
  );
}
