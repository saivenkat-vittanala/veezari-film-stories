import { createFileRoute } from "@tanstack/react-router";
import { SampleContent, sampleHead } from "@/components/site/Samples";
import { samplePages } from "@/lib/site";

const page = samplePages.find((page) => page.path === "/portfolio-details")!;

export const Route = createFileRoute("/portfolio-details")({
  staticData: { sitemap: false },
  head: () => sampleHead(page.title),
  component: SampleRoute,
});

function SampleRoute() {
  return <SampleContent page={page} />;
}
