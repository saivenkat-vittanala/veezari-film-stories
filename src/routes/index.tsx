import { createFileRoute } from "@tanstack/react-router";

import { ArrowLink, Eyebrow, StatsRow, VideoGrid, WorkWithUs } from "@/components/site/Parts";
import { homeVideos, images, pressGallery } from "@/lib/site";
import { teluguNote } from "@/lib/telugu-note";

const title = "VeeZari Films — Inviting Aspiring New Talent";
const description =
  "Promoted by Meer Abdulla, VeeZari Films makes romantic comedies with inspiring messages for worldwide distribution, giving opportunity to new film talent.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const audiences = [
  {
    title: "Film Artists & Technicians",
    text: "VeeZari Films aims to launch fresh talent, including actors, singers, and artists, while also showcasing skilled film technicians like cinematographers, music directors, and production crew.",
    image: images.awardOnStage,
    alt: "Meer Abdulla receiving an award on stage",
  },
  {
    title: "Investors",
    text: "Securing financial backing for feature films, to be made by VeeZari Films one every year starting with Maro Sandhya Ragam, sequel to well known Padamati Sandhya Ragam.",
    image: images.speakingOnStage,
    alt: "Meer Abdulla speaking on stage",
  },
  {
    title: "Movie Buffs",
    text: "You can witness our vision to encourage new talent while making low-budget feature films for worldwide consumption with proven professional experts in production, editing, sound design, visual effects, and final cut refinement.",
    image: images.memento,
    alt: "Memento presented to Meer Abdulla",
  },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-stage">
        <img
          src={images.heroBg}
          data-parallax
          alt=""
          fetchPriority="high"
          className="parallax-layer absolute inset-0 size-full object-cover opacity-70"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-16 md:px-8 md:pt-28 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <Eyebrow>Worldwide Entertainment</Eyebrow>
            <h1 className="text-5xl leading-[1.02] text-balance uppercase sm:text-6xl md:text-7xl">
              VeeZari Films invites aspiring <span className="text-primary">new talent</span>
            </h1>
          </div>
          <div className="space-y-5 text-lg text-muted-foreground">
            <p>
              Promoted by <strong className="font-medium text-foreground">Meer Abdulla</strong>,
              VeeZari Film is an innovative company involved in making romantic comedies with
              inspiring messages for worldwide distribution giving opportunity to new aspiring film
              talent.
            </p>
            <p>
              Our core expertise lies in creating and distributing cinematic &amp; other
              entertainment content, with a proven track record of delivering successful projects
              over the past two decades, including the release of popular feature film, Padamati
              Sandhya Ragam (PSR), and several other entertainment events.
            </p>
          </div>
        </div>
        <div className="relative mx-auto flex max-w-7xl items-end justify-between gap-6 border-t border-border px-5 py-10 md:px-8">
          <ArrowLink to="/contact-us">Apply now</ArrowLink>
          <p className="text-right">
            <span className="block text-7xl leading-none font-medium text-primary md:text-9xl">38+</span>
            <span className="text-muted-foreground">Years of excellence</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <h2 className="max-w-4xl text-4xl leading-tight text-balance md:text-6xl">
          What drives us? Creating impactful experiences, always!
        </h2>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr_1fr] lg:items-start">
          <img
            src={images.meerSpb}
            alt="Meer Abdulla with S.P. Balasubrahmanyam and friends"
            width={500}
            height={500}
            loading="lazy"
            className="w-full"
          />
          <div className="space-y-5 text-lg text-muted-foreground">
            <p>
              We have successfully produced and released an iconic feature film:{" "}
              <em>Padamati Sandhya Ragam (PSR),</em> and are currently producing its sequel{" "}
              <em>“Maro Sandhya Ragam (MSR)”.</em>
            </p>
            <p>
              In the realm of Entertainment Events, we successfully completed legendary singer Sri
              S.P. Balasubrahmanyam’s very first USA Tour at 30 venues in 1985.
            </p>
            <p>
              Additionally, we have designed and delivered many stage plays, including “Sri Krishna
              Deva Raya Vijayam” (1984/85), written by Sri Gummaluru Sastry and acted by Meer
              Abdulla in the lead role of Sri Krishna Devaraya.
            </p>
            <div className="pt-4">
              <ArrowLink to="/about-us">Know more</ArrowLink>
            </div>
          </div>
          <img
            src={images.clipSakshi}
            alt="Sakshi news clipping about the Padamati Sandhya Ragam 2 film"
            loading="lazy"
            className="w-full"
          />
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 className="max-w-2xl text-4xl leading-tight md:text-6xl">Why choose VeeZari Films?</h2>
            <ArrowLink to="/contact-us">Apply now</ArrowLink>
          </div>
          <ol className="mt-16 border-t border-border">
            {audiences.map((a, i) => (
              <li
                key={a.title}
                className="grid gap-6 border-b border-border py-10 md:grid-cols-[5rem_1fr_1.4fr_12rem] md:items-center md:gap-10"
              >
                <span className="text-5xl font-medium text-primary">{i + 1}</span>
                <h3 className="text-2xl md:text-3xl">{a.title}</h3>
                <p className="text-lg text-muted-foreground">{a.text}</p>
                <img src={a.image} alt={a.alt} loading="lazy" className="aspect-[4/3] w-full object-cover md:w-48" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-5 pb-24 md:px-8 md:pb-32">
          <blockquote className="border-l-2 border-primary pl-6 md:pl-10">
            <p className="text-3xl leading-snug text-balance md:text-4xl">
              At VeeZari Films, we are all about making entertaining feel good feature films with
              uplifting messages.
            </p>
            <footer lang="te" className="mt-6 font-telugu text-xl text-primary">
              మీ
              <br />
              మీర్ అబ్దుల్లా
            </footer>
          </blockquote>
          <div lang="te" className="mt-14 space-y-6 font-telugu text-lg leading-loose font-normal text-muted-foreground">
            {teluguNote.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <StatsRow />
        <div className="mt-24">
          <Eyebrow>Workflow</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl md:text-6xl">Featured Videos</h2>
            <ArrowLink to="/blogs">All videos</ArrowLink>
          </div>
          <div className="mt-12">
            <VideoGrid ids={homeVideos} />
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <h2 className="text-4xl md:text-6xl">Media Work</h2>
          <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4">
            {pressGallery.map((g) => (
              <a key={g.src} href={g.src} target="_blank" rel="noreferrer" className="mb-4 block break-inside-avoid">
                <img src={g.src} alt={g.alt} loading="lazy" className="w-full transition-opacity hover:opacity-80" />
              </a>
            ))}
          </div>
          <div className="mt-12">
            <ArrowLink to="/about-us">Know more</ArrowLink>
          </div>
        </div>
      </section>

      <WorkWithUs />
    </>
  );
}
