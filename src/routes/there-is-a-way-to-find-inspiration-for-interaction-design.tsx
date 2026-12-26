import { createFileRoute } from "@tanstack/react-router";
import { SampleContent, sampleHead } from "@/components/site/Samples";
import { samplePages } from "@/lib/site";

const page = samplePages.find((page) => page.path === "/there-is-a-way-to-find-inspiration-for-interaction-design")!;

export const Route = createFileRoute("/there-is-a-way-to-find-inspiration-for-interaction-design")({
  staticData: { sitemap: false },
  head: () => sampleHead(page.title),
  component: SampleRoute,
});

function SampleRoute() {
  return <SampleContent page={page} />;
}
