import { createFileRoute } from "@tanstack/react-router";
import { SampleContent, sampleHead } from "@/components/site/Samples";
import { samplePages } from "@/lib/site";

const page = samplePages.find((page) => page.path === "/how-to-bring-fold-to-your-startup-company-with-axtra")!;

export const Route = createFileRoute("/how-to-bring-fold-to-your-startup-company-with-axtra")({
  staticData: { sitemap: false },
  head: () => sampleHead(page.title),
  component: SampleRoute,
});

function SampleRoute() {
  return <SampleContent page={page} />;
}
