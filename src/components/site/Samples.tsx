import { Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/Parts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { sampleImages, sampleLinks, type SamplePage } from "@/lib/site";

export function sampleHead(name: string) {
  const title = `${name} — Template Sample — VeeZari Films`;
  const description = `Original ${name} template sample from the VeeZari Films website backup. Placeholder content, not current business information.`;
  return { meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, follow" },
  ] };
}

export function SampleDirectory({ group }: { group?: string }) {
  const groups = [...new Set(sampleLinks.map((link) => link.group))].filter((name) => !group || name === group);
  return <div className="space-y-12">
    {groups.map((name) => <section key={name}>
      <h2 className="mb-6 text-2xl md:text-3xl">{name}</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sampleLinks.filter((link) => link.group === name).map((link) => <li key={link.to}>
          <Link to={link.to} className="flex h-full items-center justify-between gap-4 border border-border bg-card p-6 text-lg transition-colors hover:border-primary hover:text-primary">
            <span>{link.label}</span><span aria-hidden="true">↗</span>
          </Link>
        </li>)}
      </ul>
    </section>)}
  </div>;
}

export function SampleContent({ page }: { page: SamplePage }) {
  return <>
    <PageHero eyebrow="Original template sample" title={page.title} intro="Preserved from the website backup. This page contains original placeholder text, not current VeeZari Films services, vacancies, team information or offers. Sample application and enquiry forms are not active." />
    <section className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
      <Link to="/sample-pages" className="text-primary underline underline-offset-4">All sample pages</Link>
      <div className="mt-12 space-y-6">
        {page.blocks.map((block, index) => block.kind === "image" ? <img
          key={index} src={sampleImages[block.id]} alt={`Original ${page.title} sample image`}
          width={block.width} height={block.height} loading="lazy"
          className="mx-auto h-auto max-h-[36rem] max-w-full object-contain"
        /> : block.kind === "heading" ? <h2 key={index} className="pt-8 text-3xl leading-tight md:text-4xl">{block.text}</h2>
          : <p key={index} className="text-lg leading-relaxed text-muted-foreground">{block.text}</p>)}
      </div>
      {page.faqs.length > 0 ? <Accordion type="multiple" className="mt-12">
        {page.faqs.map((faq, index) => <AccordionItem value={`question-${index}`} key={index}>
          <AccordionTrigger className="text-xl">{faq.question}</AccordionTrigger>
          <AccordionContent className="text-lg leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
        </AccordionItem>)}
      </Accordion> : null}
    </section>
    <section className="border-t border-border bg-stage">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <SampleDirectory group={page.path === "/blog" ? "Sample posts" : page.path === "/projects" || page.path === "/portfolio-dark" ? "Project details" : page.group} />
      </div>
    </section>
  </>;
}