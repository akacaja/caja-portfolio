/* Tiny helper: render a 3-part array as <span><em><span> so the
   middle word renders in the muted italic style defined by the CSS. */
export function SplitTitle({ parts }: { parts: readonly string[] }) {
  return (
    <>
      {parts.map((p, i) =>
        i === 1 ? <em key={i}>{p}</em> : <span key={i}>{p}</span>
      )}
    </>
  );
}
