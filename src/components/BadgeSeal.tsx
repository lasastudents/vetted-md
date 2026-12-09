import type { BadgeTone } from "@/content/types";
import { site } from "@/lib/site";

/*
  Badges are drawn in SVG rather than shipped as images, so a new badge added
  in the CMS gets artwork automatically and stays crisp at any size. Swap for
  designed artwork later by giving the badge an image in Sanity.
*/
const palettes: Record<BadgeTone, { ring: string; fill: string; text: string; accent: string }> = {
  verify: { ring: "#0d7a5f", fill: "#0d7a5f", text: "#ffffff", accent: "#bfe5d6" },
  ink: { ring: "#0f1d2b", fill: "#0f1d2b", text: "#ffffff", accent: "#c7d3df" },
  brass: { ring: "#9a7633", fill: "#b08a3e", text: "#ffffff", accent: "#f6eedb" },
  pet: { ring: "#3d5a80", fill: "#3d5a80", text: "#ffffff", accent: "#d6e2f0" },
};

export function BadgeSeal({
  name,
  tone,
  size = 160,
  idSuffix,
}: {
  name: string;
  tone: BadgeTone;
  size?: number;
  idSuffix: string;
}) {
  const c = palettes[tone] ?? palettes.verify;
  const ringText = `${site.name.toUpperCase()} · ${name.toUpperCase()} · `;
  const pathId = `ring-${idSuffix}`;
  const words = name.split(" ");
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={`${name} badge`}
      className="shrink-0"
    >
      <defs>
        <path id={pathId} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      {/* scalloped outer edge */}
      <g fill={c.ring}>
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * Math.PI * 2;
          return <circle key={i} cx={100 + Math.cos(a) * 92} cy={100 + Math.sin(a) * 92} r={8} />;
        })}
      </g>
      <circle cx="100" cy="100" r="92" fill={c.ring} />
      <circle cx="100" cy="100" r="86" fill={c.fill} stroke={c.accent} strokeWidth="1" strokeOpacity="0.5" />
      <text fill={c.accent} fontSize="11.5" fontWeight="600" letterSpacing="2.2" fontFamily="var(--font-body), sans-serif">
        <textPath href={`#${pathId}`} startOffset="0">
          {ringText.repeat(2).slice(0, 52)}
        </textPath>
      </text>
      <circle cx="100" cy="100" r="58" fill="none" stroke={c.accent} strokeOpacity="0.55" strokeWidth="1" />
      {/* check mark */}
      <path
        d="M86 74 l9 9 l18 -18"
        fill="none"
        stroke={c.text}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="100"
        y={words.length > 1 ? 112 : 120}
        textAnchor="middle"
        fill={c.text}
        fontFamily="var(--font-serif), serif"
        fontSize={words.length > 1 ? 17 : 19}
        fontWeight="600"
      >
        {words.length > 1 ? (
          <>
            <tspan x="100">{words[0]}</tspan>
            <tspan x="100" dy="20">{words.slice(1).join(" ")}</tspan>
          </>
        ) : (
          name
        )}
      </text>
    </svg>
  );
}
