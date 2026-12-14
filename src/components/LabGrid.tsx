"use client";

import { useState } from "react";
import type { LabItem } from "@/lib/notion";

const INITIAL = 6;
const INCREMENT = 6;

export function LabGrid({ items, loadMoreLabel }: { items: LabItem[]; loadMoreLabel: string }) {
  const sorted = [...items].sort((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? "")
  );

  const [count, setCount] = useState(INITIAL);
  const visible = sorted.slice(0, count);
  const hasMore = count < sorted.length;

  return (
    <>
      <div className="experiments-list">
        {visible.map((item, idx) => {
          const imageUrl = item.cover?.url;
          const inner = (
            <div className="experiment-item">
              <div className="experiment-thumb">
                {imageUrl
                  ? <img src={imageUrl} alt={item.cover?.alt ?? item.title} />
                  : <div className="experiment-thumb-empty" />
                }
              </div>
              <div className="experiment-body">
                {item.tag && <span className="experiment-tag">{item.tag}</span>}
                <h2 className="experiment-title">{item.title}</h2>
                {item.summary && <p className="experiment-summary">{item.summary}</p>}
              </div>
            </div>
          );

          return (
            <div key={item.id}>
              {item.externalLink ? (
                <a
                  href={item.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experiment-link"
                >
                  {inner}
                </a>
              ) : (
                <div>{inner}</div>
              )}
              {idx < visible.length - 1 && <hr className="experiment-divider" />}
            </div>
          );
        })}
      </div>

      {hasMore && (
        <button className="load-more-btn" onClick={() => setCount((c) => c + INCREMENT)}>
          {loadMoreLabel}
        </button>
      )}
    </>
  );
}
