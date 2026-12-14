/* ====================================================================
   Lab row — full-page row used on /lab. External link → anchor;
   otherwise opens the global lightbox with the cover image.
   ==================================================================== */
"use client";
import type { LabItem } from "@/lib/notion";
import { useLightbox } from "./Lightbox";

export function LabRow({ item }: { item: LabItem }) {
  const { open } = useLightbox();
  const cover = item.cover?.url;
  const isExternal = !!item.externalLink;

  const inner = (
    <>
      <div className="lab-row-thumb">
        {cover && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={cover} alt={item.cover?.alt ?? item.title} />
        )}
        <div className="expand-icon">{isExternal ? "Visit ↗" : "View"}</div>
      </div>
      <div className="lab-row-info">
        {item.tag && <span className="lab-row-tag">{item.tag}</span>}
        <h3 className="lab-row-title">{item.title}</h3>
        {item.summary && <p className="lab-row-sum">{item.summary}</p>}
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a
        className="lab-row"
        href={item.externalLink!}
        target="_blank"
        rel="noopener noreferrer"
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      className="lab-row"
      onClick={() => {
        if (cover) open({ slides: [{ url: cover, alt: item.title }] });
      }}
      style={{ textAlign: "left", background: "transparent", padding: 0, border: 0 }}
      aria-label={`Open ${item.title}`}
    >
      {inner}
    </button>
  );
}
