type IconProps = {
  className?: string;
};

export function Arrow({
  diagonal = true,
  className = "",
}: IconProps & { diagonal?: boolean }) {
  return (
    <svg
      className={`icon-arrow ${className}`}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M3.5 14.5 14.5 3.5M6 3.5h8.5V12" : "M2.5 9h13M10.5 4 15.5 9l-5 5"}
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function Star({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 0c.45 3.65 2.35 5.55 6 6-3.65.45-5.55 2.35-6 6-.45-3.65-2.35-5.55-6-6 3.65-.45 5.55-2.35 6-6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CopyIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="5.25"
        y="5.25"
        width="8.5"
        height="8.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M10.75 2.25h-8.5v8.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function CheckIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m3 8.5 3.1 3L13 4.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Compass({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function Seal({ className = "" }: IconProps) {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const major = i % 5 === 0;
    return (
      <line
        key={i}
        className={major ? "seal-tick seal-tick--major" : "seal-tick"}
        x1="160"
        y1={major ? 9 : 12}
        x2="160"
        y2={major ? 20 : 17}
        transform={`rotate(${i * 6} 160 160)`}
      />
    );
  });

  return (
    <svg
      className={`seal ${className}`}
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
    >
      <g className="seal-ticks">{ticks}</g>
      <circle
        cx="160"
        cy="160"
        r="136"
        stroke="currentColor"
        strokeOpacity=".28"
      />
      <circle
        cx="160"
        cy="160"
        r="118"
        stroke="currentColor"
        strokeOpacity=".32"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />
      <g className="seal-orbits">
        <ellipse
          cx="160"
          cy="160"
          rx="132"
          ry="42"
          stroke="currentColor"
          strokeOpacity=".4"
          transform="rotate(42 160 160)"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="132"
          ry="42"
          stroke="currentColor"
          strokeOpacity=".4"
          transform="rotate(-42 160 160)"
        />
        <circle
          cx="160"
          cy="118"
          r="3.2"
          fill="currentColor"
          transform="rotate(42 160 160)"
        />
        <circle
          cx="160"
          cy="202"
          r="2.6"
          fill="currentColor"
          fillOpacity=".7"
          transform="rotate(-42 160 160)"
        />
      </g>
      <circle
        cx="160"
        cy="160"
        r="86"
        stroke="currentColor"
        strokeOpacity=".2"
      />
      <path
        d="M160 26v268M26 160h268"
        stroke="currentColor"
        strokeOpacity=".12"
      />
      <path
        d="M160 144l14 16-14 16-14-16 14-16Z"
        stroke="currentColor"
        strokeOpacity=".8"
      />
      <circle cx="160" cy="160" r="3" fill="currentColor" />
    </svg>
  );
}
