import LlmsTxtGenerator from "@/components/LlmsTxtGenerator";

export default function Page() {
  return (
    <main className="wrap wrap--wide">
      <section className="hero">
        <span className="eyebrow">Free tool</span>
        <h1>llms.txt generator</h1>
        <p>
          <strong>llms.txt</strong> is like robots.txt for AI — it tells ChatGPT, Claude, and Perplexity what your
          site is about and which pages matter. Fill in the form, download the file, drop it at your site root.
        </p>
      </section>
      <LlmsTxtGenerator />
    </main>
  );
}
