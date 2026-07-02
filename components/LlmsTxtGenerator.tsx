"use client";
import { useMemo, useState } from "react";

type Link = { title: string; url: string; desc: string };
type Section = { title: string; links: Link[] };

const EMPTY_LINK: Link = { title: "", url: "", desc: "" };

export default function LlmsTxtGenerator() {
  const [name, setName] = useState("");
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");
  const [sections, setSections] = useState<Section[]>([
    { title: "Docs", links: [{ ...EMPTY_LINK }] },
  ]);
  const [copied, setCopied] = useState(false);

  const setSection = (i: number, patch: Partial<Section>) =>
    setSections((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const setLink = (i: number, k: number, patch: Partial<Link>) =>
    setSections((s) => s.map((x, j) => (j === i ? { ...x, links: x.links.map((l, m) => (m === k ? { ...l, ...patch } : l)) } : x)));

  const out = useMemo(() => {
    let txt = `# ${name || "Your Site"}\n`;
    if (summary) txt += `\n> ${summary}\n`;
    if (details) txt += `\n${details}\n`;
    for (const s of sections) {
      const links = s.links.filter((l) => l.url);
      if (!s.title || links.length === 0) continue;
      txt += `\n## ${s.title}\n\n`;
      for (const l of links) txt += `- [${l.title || l.url}](${l.url})${l.desc ? `: ${l.desc}` : ""}\n`;
    }
    return txt;
  }, [name, summary, details, sections]);

  async function copy() {
    try { await navigator.clipboard.writeText(out); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  }

  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/plain" }));
    a.download = "llms.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="ogtool">
      <div className="ogtool__form">
        <div className="field"><label>Site name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Acme Inc" />
        </div>
        <div className="field"><label>One-line summary <span className="opt">(what your site is)</span></label>
          <input value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Acme makes rocket-powered widgets for e-commerce teams." />
        </div>
        <div className="field"><label>Extra context <span className="opt">(optional — a short paragraph)</span></label>
          <textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Anything an AI should know when reading your site…" />
        </div>

        {sections.map((s, i) => (
          <div key={i} className="llms__section">
            <div className="field"><label>Section title</label>
              <input value={s.title} onChange={(e) => setSection(i, { title: e.target.value })} placeholder="Docs / Products / Blog…" />
            </div>
            {s.links.map((l, k) => (
              <div key={k} className="llms__link">
                <input value={l.title} onChange={(e) => setLink(i, k, { title: e.target.value })} placeholder="Page title" />
                <input value={l.url} onChange={(e) => setLink(i, k, { url: e.target.value })} placeholder="https://…" />
                <input value={l.desc} onChange={(e) => setLink(i, k, { desc: e.target.value })} placeholder="Short description (optional)" />
              </div>
            ))}
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn btn--ghost" onClick={() => setSection(i, { links: [...s.links, { ...EMPTY_LINK }] })}>+ Link</button>
              {sections.length > 1 && (
                <button type="button" className="btn btn--ghost" onClick={() => setSections((x) => x.filter((_, j) => j !== i))}>Remove section</button>
              )}
            </div>
          </div>
        ))}
        <button type="button" className="btn btn--ghost" onClick={() => setSections((s) => [...s, { title: "", links: [{ ...EMPTY_LINK }] }])}>
          + Add section
        </button>
      </div>

      <div className="ogtool__preview">
        <div className="llms__out">
          <pre>{out}</pre>
        </div>
        <div className="ogtool__actions" style={{ marginTop: 14 }}>
          <button type="button" className="btn btn--primary" onClick={download}>Download llms.txt</button>
          <button type="button" className="btn btn--ghost" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
        </div>
        <p className="ogtool__hint">Upload it to your site root as <code>/llms.txt</code> — like robots.txt, but for AI assistants.</p>
      </div>
    </div>
  );
}
