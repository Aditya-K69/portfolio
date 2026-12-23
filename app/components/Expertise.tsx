import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./Reveal";
import { Star } from "./icons";

const disciplines = [
  {
    index: "01",
    title: "AI Engineering",
    description:
      "Agentic systems, tool-using workflows, and local-first intelligence that earns a place in the terminal.",
  },
  {
    index: "02",
    title: "System Design",
    description:
      "Boundaries, interfaces, and failure modes thought through before the first line is written.",
  },
  {
    index: "03",
    title: "Self-Hosting",
    description:
      "Services and infrastructure deployed on your own terms — from configuration down to the metal.",
  },
  {
    index: "04",
    title: "Deployment",
    description:
      "From working prototype to an npm package or standalone binary someone can install and run.",
  },
];

const rowDelays = [0, 0.05, 0.09, 0.12];

export function Expertise() {
  return (
    <section
      id="expertise"
      className="expertise shell"
      aria-labelledby="expertise-title"
    >
      <Reveal>
        <SectionLabel number="03">The toolkit</SectionLabel>
      </Reveal>

      <div className="expertise-intro">
        <Reveal delay={0.06}>
          <h2 id="expertise-title" className="display-heading display-heading--sm">
            <span>From the model</span>
            <span className="accent-italic">to the metal.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="expertise-note">
          <p>Four disciplines I bring to a hard problem.</p>
        </Reveal>
      </div>

      <div className="capability-list">
        {disciplines.map((item, index) => (
          <Reveal
            key={item.index}
            delay={rowDelays[index] ?? 0}
            y={22}
            amount={0.3}
          >
            <article className="capability-row">
              <span className="capability-index">{item.index}</span>
              <h3 className="capability-title">{item.title}</h3>
              <p className="capability-desc">{item.description}</p>
              <span className="capability-star" aria-hidden="true">
                <Star />
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
