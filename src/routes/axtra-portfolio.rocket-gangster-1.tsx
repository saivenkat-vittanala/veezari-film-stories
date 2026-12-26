import { createFileRoute } from "@tanstack/react-router";
import { SampleContent, sampleHead } from "@/components/site/Samples";
import { samplePages } from "@/lib/site";

const page = samplePages.find((page) => page.path === "/axtra-portfolio/rocket-gangster-1")!;

export const Route = createFileRoute("/axtra-portfolio/rocket-gangster-1")({
  staticData: { sitemap: false },
  head: () => sampleHead(page.title),
  component: SampleRoute,
});

function SampleRoute() {
  return <SampleContent page={page} />;
}
