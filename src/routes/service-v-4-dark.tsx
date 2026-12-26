import { createFileRoute } from "@tanstack/react-router";
import { SampleContent, sampleHead } from "@/components/site/Samples";
import { samplePages } from "@/lib/site";

const page = samplePages.find((page) => page.path === "/service-v-4-dark")!;

export const Route = createFileRoute("/service-v-4-dark")({
  staticData: { sitemap: false },
  head: () => sampleHead(page.title),
  component: SampleRoute,
});

function SampleRoute() {
  return <SampleContent page={page} />;
}
