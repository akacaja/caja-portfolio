/* ====================================================================
   Notion → React renderer.
   We keep this minimal & predictable: read raw Notion blocks from
   getPageBlocks() and map them to semantic HTML. The case-study
   layout (callouts, outcomes, etc.) is achieved by H2 headings with
   special names; see CONTENT_GUIDE.md.

   This renderer is "good enough" for body copy. For richer fidelity
   (toggles, databases, columns) you can swap in react-notion-x — but
   that brings its own CSS surface and we want the design to stay
   under our globals.css.
   ==================================================================== */
import Image from "next/image";
import { Fragment } from "react";

type Block = any;

function plain(rt: any[] | undefined): string {
  if (!rt) return "";
  return rt.map((r) => r.plain_text).join("");
}

function richText(rt: any[] | undefined) {
  if (!rt) return null;
  return rt.map((r, i) => {
    let node: React.ReactNode = r.plain_text;
    const ann = r.annotations ?? {};
    if (ann.bold) node = <strong key={i}>{node}</strong>;
    if (ann.italic) node = <em key={i}>{node}</em>;
    if (ann.code) node = <code key={i}>{node}</code>;
    if (ann.strikethrough) node = <s key={i}>{node}</s>;
    if (ann.underline) node = <u key={i}>{node}</u>;
    if (r.href) node = <a key={i} href={r.href} target="_blank" rel="noreferrer">{node}</a>;
    return <Fragment key={i}>{node}</Fragment>;
  });
}

function imgUrl(b: Block): { url: string; caption: string } | null {
  if (b.type !== "image") return null;
  const src = b.image.type === "external" ? b.image.external.url : b.image.file?.url;
  if (!src) return null;
  return { url: src, caption: plain(b.image.caption) };
}

export function NotionBlocks({ blocks }: { blocks: Block[] }) {
  // Group consecutive list items so we can wrap them in <ul>/<ol>.
  const out: React.ReactNode[] = [];
  let listBuf: { kind: "ul" | "ol"; items: Block[] } | null = null;
  const flush = () => {
    if (!listBuf) return;
    const Tag = listBuf.kind;
    out.push(
      <Tag key={`l-${out.length}`}>
        {listBuf.items.map((b) => (
          <li key={b.id}>{richText(b[b.type].rich_text)}</li>
        ))}
      </Tag>
    );
    listBuf = null;
  };

  for (const b of blocks) {
    if (b.type === "bulleted_list_item") {
      if (!listBuf || listBuf.kind !== "ul") { flush(); listBuf = { kind: "ul", items: [] }; }
      listBuf.items.push(b);
      continue;
    }
    if (b.type === "numbered_list_item") {
      if (!listBuf || listBuf.kind !== "ol") { flush(); listBuf = { kind: "ol", items: [] }; }
      listBuf.items.push(b);
      continue;
    }
    flush();

    switch (b.type) {
      case "paragraph":
        out.push(<p key={b.id}>{richText(b.paragraph.rich_text)}</p>);
        break;
      case "heading_1":
        out.push(<h2 key={b.id}>{richText(b.heading_1.rich_text)}</h2>);
        break;
      case "heading_2":
        out.push(<h2 key={b.id}>{richText(b.heading_2.rich_text)}</h2>);
        break;
      case "heading_3":
        out.push(<h3 key={b.id}>{richText(b.heading_3.rich_text)}</h3>);
        break;
      case "quote":
        out.push(<blockquote key={b.id}>{richText(b.quote.rich_text)}</blockquote>);
        break;
      case "code":
        out.push(<pre key={b.id}><code>{plain(b.code.rich_text)}</code></pre>);
        break;
      case "divider":
        out.push(<hr key={b.id} />);
        break;
      case "callout":
        // Render as a simple subdued paragraph block to avoid native styling.
        out.push(
          <div key={b.id} style={{ borderLeft: "2px solid var(--ink)", paddingLeft: 16, color: "var(--ink)" }}>
            {richText(b.callout.rich_text)}
          </div>
        );
        break;
      case "image": {
        const m = imgUrl(b);
        if (!m) break;
        out.push(
          <figure key={b.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.url} alt={m.caption} loading="lazy" />
            {m.caption && <figcaption>{m.caption}</figcaption>}
          </figure>
        );
        break;
      }
      default:
        // Unknown / unsupported block — skip silently.
        break;
    }
  }
  flush();
  return <>{out}</>;
}
