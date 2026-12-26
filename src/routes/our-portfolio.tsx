import { createFileRoute } from "@tanstack/react-router";

import { PageHero, WorkWithUs } from "@/components/site/Parts";
import { projects } from "@/lib/site";

const title = "Portfolio — VeeZari Films projects";
const description =
  "Feature work from VeeZari Films: Padamati Sandhya Ragam, Maro Sandhya Ragam, Ramayan, Vishwam Vande and Vedam Naadam.";

export const Route = createFileRoute("/our-portfolio")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Feature work" />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <ol className="border-t border-border">
          {projects.map((p, i) => (
            <li
              key={p.title}
              className="grid gap-4 border-b border-border py-10 md:grid-cols-[6rem_1fr_1fr] md:items-baseline md:gap-10"
            >
              <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-4xl uppercase md:text-5xl">{p.title}</h2>
                {p.short !== p.title ? <p className="mt-2 tracking-[0.3em] text-primary">{p.short}</p> : null}
              </div>
              {p.note ? <p className="text-lg text-muted-foreground">{p.note}</p> : null}
            </li>
          ))}
        </ol>
      </section>
      <WorkWithUs />
    </>
  );
}
