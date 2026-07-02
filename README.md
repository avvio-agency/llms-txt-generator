# llms.txt Generator

Free, open-source generator for [llms.txt](https://llmstxt.org) — the emerging standard
that tells AI assistants (ChatGPT, Claude, Perplexity) what your website is about and
which pages matter.

**Live demo → [avvio.agency/tools/llms-txt-generator](https://avvio.agency/tools/llms-txt-generator)**

## What it does

Fill in a form — site name, one-line summary, context, and sections of annotated links —
and get a spec-compliant `llms.txt` with a live preview. Copy it or download it, then
upload to your site root so it's reachable at `yoursite.com/llms.txt`.

```markdown
# Your Site
> One-line summary of what your site is.

Extra context for AI assistants.

## Docs
- [Getting started](https://yoursite.com/docs/start): Install and first steps
```

## Why bother?

A growing share of discovery happens inside AI assistants instead of search results.
llms.txt is a low-effort, high-leverage way to make sure they describe and cite your
site correctly — like robots.txt, but for understanding instead of access control.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

Next.js (App Router) · React 19 · TypeScript · no runtime dependencies beyond React.

## License

[MIT](LICENSE) — built by [Avvio Agency](https://avvio.agency), a web development studio.
Want a website that ships details like this? [Talk to us](https://avvio.agency/#contact).
