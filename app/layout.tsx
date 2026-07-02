import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free llms.txt Generator — Make Your Site AI-Readable",
  description:
    "Generate a spec-compliant llms.txt file for your website free. Help ChatGPT, Claude, and other AI assistants understand and cite your site correctly.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <a href="https://avvio.agency" className="top__brand">Avvio</a>
          <a href="https://github.com/avvio-agency/llms-txt-generator" className="top__gh">GitHub</a>
        </header>
        {children}
        <footer className="bottom">
          <span>
            Free &amp; open source by <a href="https://avvio.agency">Avvio Agency</a> · also available at{" "}
            <a href="https://avvio.agency/tools/llms-txt-generator">avvio.agency/tools</a>
          </span>
        </footer>
      </body>
    </html>
  );
}
