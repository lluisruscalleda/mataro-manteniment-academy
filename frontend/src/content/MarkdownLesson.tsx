import { Fragment, memo, useEffect, useId, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { mark, useProgress, writeText } from "../progress/store";

type Segment =
  | { kind: "markdown"; text: string }
  | { kind: "fold"; label: string; solution?: boolean; title: string; text: string }
  | { kind: "callout"; tone: "info" | "warning" | "legal"; title: string; text: string };

const blockPattern =
  /:::(hint|solution|model-answer|callout-info|callout-warning|callout-legal)([^\n]*)\n([\s\S]*?):::/g;

function splitLesson(source: string): Segment[] {
  const body = source.replace(/^---[\s\S]*?---\n/, "");
  const segments: Segment[] = [];
  let cursor = 0;
  for (const match of body.matchAll(blockPattern)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      segments.push({ kind: "markdown", text: body.slice(cursor, index) });
    }
    const name = match[1];
    const title = match[2].trim();
    const text = match[3].trim();
    if (name === "hint") segments.push({ kind: "fold", label: title || "Pista", title, text });
    else if (name === "solution") {
      segments.push({ kind: "fold", label: title ? `Solució: ${title}` : "Solució", solution: true, title, text });
    } else if (name === "model-answer") {
      segments.push({ kind: "fold", label: title || "Resposta model", title, text });
    } else if (name === "callout-warning") {
      segments.push({ kind: "callout", tone: "warning", title: title || "Atenció", text });
    } else if (name === "callout-legal") {
      segments.push({ kind: "callout", tone: "legal", title: title || "Rang normatiu", text });
    } else {
      segments.push({ kind: "callout", tone: "info", title: title || "Nota", text });
    }
    cursor = index + match[0].length;
  }
  if (cursor < body.length) segments.push({ kind: "markdown", text: body.slice(cursor) });
  return segments;
}

function MermaidChart({ chart }: { chart: string }) {
  const rawId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void import("mermaid")
      .then((module) => {
        const mermaid = module.default;
        mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "neutral" });
        return mermaid.render(`m${rawId}`, chart);
      })
      .then((result) => {
        if (!cancelled) setSvg(result.svg);
      })
      .catch(() => {
        if (!cancelled) setError("No s'ha pogut dibuixar l'esquema.");
      });
    return () => {
      cancelled = true;
    };
  }, [chart, rawId]);

  if (error) return <p className="text-clay">{error}</p>;
  return <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: svg }} />;
}

function Markdown({ text }: { text: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ className, children }) {
          const value = String(children).replace(/\n$/, "");
          if (className === "language-mermaid") return <MermaidChart chart={value} />;
          return <code className={className}>{children}</code>;
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

const calloutClass = {
  info: "border-pine/30 bg-pine/5",
  warning: "border-clay/40 bg-clay/5",
  legal: "border-ink/20 bg-panel",
};

function Exercise({ id }: { id: string }) {
  const { work, solved } = useProgress();
  return <section className="not-prose font-sans">
    <label>La meva resolució
      <textarea rows={5} className="control" value={work[id] ?? ""} onChange={e => writeText("work", id, e.target.value)} />
    </label>
    <label><input type="checkbox" checked={solved.includes(id)}
      onChange={e => mark("solved", id, e.target.checked)} /> Exercici resolt (autoavaluació)</label>
  </section>;
}

export const MarkdownLesson = memo(function MarkdownLesson({ source, id }: { source: string; id: string }) {
  const segments = splitLesson(source);
  return (
    <div className="lesson-prose prose prose-neutral max-w-none prose-headings:font-sans prose-headings:text-pine-dark prose-a:text-pine">
      {segments.map((segment, index) => {
        if (segment.kind === "markdown") return <Markdown key={index} text={segment.text} />;
        if (segment.kind === "callout") {
          return (
            <aside key={index} className={`my-6 border-l-4 px-4 py-3 ${calloutClass[segment.tone]}`}>
              <p className="mb-2 font-sans text-sm font-semibold uppercase tracking-wide">{segment.title}</p>
              <Markdown text={segment.text} />
            </aside>
          );
        }
        return (
          <Fragment key={index}>
          {segment.solution && <Exercise id={id} />}
          <details className="my-4 border border-line bg-panel px-4 py-2">
            <summary className="cursor-pointer font-sans font-semibold text-pine-dark">{segment.label}</summary>
            <Markdown text={segment.text} />
          </details>
          </Fragment>
        );
      })}
    </div>
  );
});
