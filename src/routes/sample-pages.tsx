import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/Parts";
import { SampleDirectory, sampleHead } from "@/components/site/Samples";

export const Route = createFileRoute("/sample-pages")({
  staticData: { sitemap: false },
  head: () => sampleHead("Sample Pages"),
  component: SamplePages,
});

function SamplePages() {
  return <>
    <PageHero eyebrow="From the original backup" title="Sample Pages" intro="Browse the original template pages, sample posts and project details. Their placeholder text has been kept for reference and does not describe current VeeZari Films services, team members or job openings." />
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <SampleDirectory />
    </div>
  </>;
}