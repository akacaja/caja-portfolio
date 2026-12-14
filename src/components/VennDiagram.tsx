/* The Venn diagram from about.html, ported verbatim with i18n labels. */
import { dict, type Locale } from "@/lib/i18n";

export function VennDiagram({ locale }: { locale: Locale }) {
  const t = dict[locale].about.work;
  return (
    <svg viewBox="0 0 500 500" className="venn-svg" role="img" aria-label={t.ariaLabel}>
      <defs>
        <clipPath id="venn-c1"><circle cx="185" cy="213" r="130" /></clipPath>
        <clipPath id="venn-c2"><circle cx="315" cy="213" r="130" /></clipPath>
      </defs>
      {/* Triple intersection filled black (C1 ∩ C2 ∩ C3) */}
      <g clipPath="url(#venn-c1)">
        <g clipPath="url(#venn-c2)">
          <circle cx="250" cy="325" r="130" fill="var(--bg-elevated)" />
        </g>
      </g>
      {/* Circle strokes */}
      <circle className="venn-circle" cx="185" cy="213" r="130" />
      <circle className="venn-circle" cx="315" cy="213" r="130" />
      <circle className="venn-circle" cx="250" cy="325" r="130" />

      {/* Outer labels */}
      <text className="venn-label" x="115" y="190" textAnchor="middle">
        <tspan x="115" dy="-0.6em">{t.c1[0]}</tspan>
        <tspan x="115" dy="1.2em">{t.c1[1]}</tspan>
      </text>
      <text className="venn-label" x="385" y="190" textAnchor="middle">
        <tspan x="385" dy="-0.6em">{t.c2[0]}</tspan>
        <tspan x="385" dy="1.2em">{t.c2[1]}</tspan>
      </text>
      <text className="venn-label" x="250" y="418" textAnchor="middle">{t.c3}</text>

      {/* Pair intersections */}
      <text className="venn-intersect" x="250" y="155" textAnchor="middle">
        <tspan x="250" dy="-0.6em">{t.i12[0]}</tspan>
        <tspan x="250" dy="1.2em">{t.i12[1]}</tspan>
      </text>
      <text className="venn-intersect" x="170" y="310" textAnchor="middle">{t.i13}</text>
      <text className="venn-intersect" x="330" y="310" textAnchor="middle">{t.i23}</text>

      {/* Triple intersection text (white on black fill) */}
      <text className="venn-center-text" x="250" y="258" textAnchor="middle">
        <tspan x="250" dy="-0.6em">{t.center[0]}</tspan>
        <tspan x="250" dy="1.2em">{t.center[1]}</tspan>
      </text>
    </svg>
  );
}
