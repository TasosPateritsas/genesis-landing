"use client";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { fill } from "@/lib/fill";

type Block = { type: "p"; text: string } | { type: "list"; items: string[] };

/** Splits copy into paragraphs and bullet lists: blank lines separate blocks, lines starting with "- " are list items. */
function legalBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  for (const line of body.split("\n")) {
    const text = line.trim();
    if (!text) continue;
    if (text.startsWith("- ")) {
      const last = blocks[blocks.length - 1];
      if (last?.type === "list") last.items.push(text.slice(2));
      else blocks.push({ type: "list", items: [text.slice(2)] });
    } else {
      blocks.push({ type: "p", text });
    }
  }
  return blocks;
}

export function LegalPage({ kind }: { kind: "privacy" | "cookies" }) {
  const { t } = useLocale();
  const page = t.legal[kind];
  const values = { name: site.name, email: site.email };

  return (
    <>
      <Header />
      <main id="main" className="legal-page">
        <article className="wrap-content legal-inner">
          <p className="home-section-eyebrow">{site.name}</p>
          <h1 className="legal-title">{page.title}</h1>
          <p className="legal-updated">{t.legal.updated}</p>
          {page.sections.map((section) => (
            <section key={section.heading} className="legal-section">
              <h2>{section.heading}</h2>
              {legalBlocks(fill(section.body, values)).map((block, index) =>
                block.type === "list" ? (
                  <ul key={index}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={index}>{block.text}</p>
                ),
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
