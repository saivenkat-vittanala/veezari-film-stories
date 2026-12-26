import { createFileRoute } from "@tanstack/react-router";

import { PageHero, VideoGrid, WorkWithUs } from "@/components/site/Parts";
import { allVideos } from "@/lib/site";

const title = "Featured Videos — VeeZari Films";
const description =
  "Watch featured videos from VeeZari Films and film maker Meer Abdulla: interviews, press meets and events.";

export const Route = createFileRoute("/blogs")({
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
  component: VideosPage,
});

function VideosPage() {
  return (
    <>
      <PageHero eyebrow="Workflow" title="Featured Videos" />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <VideoGrid ids={allVideos} />
      </section>
      <WorkWithUs />
    </>
  );
}
