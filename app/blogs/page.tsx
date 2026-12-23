import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { Arrow, Star } from "../components/icons";

export const metadata: Metadata = {
  title: "Blogs — Aditya Kelkar",
  description: "Writing from Aditya Kelkar on AI engineering and systems.",
};

const themes = [
  {
    index: "01",
    title: "Agent architecture",
    note: "How terminal agents reason, call tools, and stay useful.",
  },
  {
    index: "02",
    title: "Self-hosting & infrastructure",
    note: "Owning the stack from the first config to the last deploy.",
  },
  {
    index: "03",
    title: "The last mile of deployment",
    note: "Shipping software someone can install, run, and trust.",
  },
];

export default function BlogsPage() {
  return (
    <>
      <SiteNav current="blogs" />

      <main className="blogs-page">
        <section className="blogs-hero shell" aria-labelledby="blogs-title">
          <p className="eyebrow">
            <span className="eyebrow-num">Writing</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            <span>Coming soon</span>
          </p>

          <h1 id="blogs-title" className="blogs-title">
            <span>Notes from</span>
            <span className="accent-italic">the workbench.</span>
          </h1>

          <div className="blogs-grid">
            <p className="blogs-lede">
              Longer-form thoughts on AI engineering, self-hosting, and the
              systems in between — the decisions, the failure modes, and the
              details that make software hold.
            </p>
            <p className="blogs-note">
              The first pieces are being written. In the meantime, the work
              speaks for itself.
            </p>
          </div>

          <div className="blogs-themes" aria-label="Planned topics">
            <span className="blogs-themes-label">Themes in progress</span>
            <ul>
              {themes.map((theme) => (
                <li className="blogs-theme" key={theme.index}>
                  <span className="blogs-theme-index">{theme.index}</span>
                  <span className="blogs-theme-title">{theme.title}</span>
                  <span className="blogs-theme-note">{theme.note}</span>
                  <Star className="blogs-theme-star" />
                </li>
              ))}
            </ul>
          </div>

          <div className="blogs-actions">
            <Link className="button button-gold" href="/">
              Back home
            </Link>
            <Link className="button button-ghost" href="/#contact">
              Get in touch <Arrow />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
