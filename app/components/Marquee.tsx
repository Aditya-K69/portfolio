import { Star } from "./icons";

const items = [
  "AI Engineering",
  "System Design",
  "Self-Hosting",
  "Deployment",
  "Terminal Agents",
  "Local-First",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {items.map((item) => (
              <span className="marquee-item" key={`${group}-${item}`}>
                {item}
                <Star className="marquee-star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
