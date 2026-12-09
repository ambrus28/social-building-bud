import Link from "next/link";
import type { ReactNode } from "react";
import type { BlogBlock } from "@/data/blog";

/** A bekezdésekben a [szöveg](/cím) formát linkké alakítja: belső címre Link, külsőre új lapon nyíló a. */
function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(
      href.startsWith("/") ? (
        <Link key={m.index} href={href} className="font-medium text-pin-blue underline underline-offset-2 hover:text-cta">
          {label}
        </Link>
      ) : (
        <a key={m.index} href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-pin-blue underline underline-offset-2 hover:text-cta">
          {label}
        </a>
      ),
    );
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function BlogBody({
  blocks,
  locale = "hu",
}: {
  blocks: BlogBlock[];
  locale?: "hu" | "en";
}) {
  const sourceLabel = locale === "en" ? "Source" : "Forrás";
  return (
    <div className="space-y-5 text-base leading-relaxed text-ink/90">
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return <p key={i}>{renderInline(block.text)}</p>;
        }
        if (block.type === "h2") {
          return (
            <h2
              key={i}
              style={{ fontFamily: "var(--font-display)" }}
              className="!mt-10 text-xl tracking-tight text-ink"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-cta">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "clublist") {
          return (
            <ol key={i} className="space-y-3">
              {block.items.map((item, idx) => (
                <li key={item.name} className="flex gap-3 rounded-xl bg-accent-soft/60 p-4 ring-1 ring-inset ring-pin-blue/10">
                  <span
                    style={{ fontFamily: "var(--font-display)" }}
                    className="shrink-0 text-2xl text-cta"
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:text-pin-blue"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.name}
                    </a>
                    <p className="mt-1 text-sm text-ink/75">{item.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === "citation") {
          return (
            <p
              key={i}
              className="flex items-start gap-2 rounded-xl bg-accent-soft/60 px-4 py-3 text-sm text-ink/75 ring-1 ring-inset ring-pin-blue/10"
            >
              <span aria-hidden="true">🔗</span>
              <span>
                {sourceLabel}:{" "}
                <a
                  href={block.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-pin-blue underline"
                >
                  {block.text}
                </a>
              </span>
            </p>
          );
        }
        if (block.type === "table") {
          return (
            <div key={i} className="overflow-x-auto rounded-xl ring-1 ring-inset ring-pin-blue/10">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="bg-accent-soft/80">
                    {block.headers.map((h) => (
                      <th
                        key={h}
                        style={{ fontFamily: "var(--font-display)" }}
                        className="px-4 py-3 text-left text-xs text-ink"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, ridx) => (
                    <tr key={ridx} className={ridx % 2 === 0 ? "bg-paper" : "bg-accent-soft/30"}>
                      {row.map((cell, cidx) => (
                        <td key={cidx} className="px-4 py-3 align-top text-ink/80">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        // faq
        return (
          <div key={i} className="space-y-4 pt-2">
            {block.items.map((item) => (
              <div key={item.q}>
                <h3 className="font-semibold text-ink">{item.q}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{item.a}</p>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
