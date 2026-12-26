import { createFileRoute } from "@tanstack/react-router";

import { Eyebrow, StatsRow, WorkWithUs } from "@/components/site/Parts";
import { images } from "@/lib/site";

const title = "About Meer Abdulla — VeeZari Films";
const description =
  "Meer Abdulla, film maker of the iconic Telugu film Padamati Sandhya Ragam (1987), is planning its sequel, Maro Sandhya Ragam, through VeeZari Films.";

export const Route = createFileRoute("/about-us")({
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
  component: AboutPage,
});

const storyImages = [
  { src: images.awardOnStage, alt: "Meer Abdulla receiving an award on stage" },
  { src: images.memento, alt: "Memento presented to Meer Abdulla" },
  { src: images.speakingOnStage, alt: "Meer Abdulla speaking on stage" },
  { src: images.eventPhoto, alt: "Meer Abdulla at an event" },
];

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-stage">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>About us</Eyebrow>
            <h1 className="text-5xl leading-[1.05] text-balance uppercase md:text-7xl">
              Meer Abdulla: Film Maker Intro
            </h1>
            <img src={images.award} alt="Award laurel" width={126} height={82} className="mt-12" />
          </div>
          <div className="space-y-6 text-lg">
            <p>
              Meer Abdulla, well-known for his Telugu Film “Padamati Sandhya Ragam” (PSR) is
              planning a sequel: MSR. Pre-production activities have already begun to make the
              movie in multiple languages: Telugu, English, Hindi, Tamil, Malayalam, Kannada and
              Russian — for worldwide release later this year.
            </p>
            <p className="text-muted-foreground">
              PSR, which was shot entirely in the US and released in India in 1987, has become an
              iconic cult film in Tollywood. In addition to becoming a hit at the box-office, it
              received many awards including Filmfare’s “Best Telugu Film of the Year (1987)”
              award, and Nandi awards from AP State Government, India. In addition, it ended up on
              the list of “100 Best Telugu Movies” ever made in the first 100 years of Telugu Film
              Industry!
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-7xl leading-none font-medium text-primary md:text-8xl">
              from
              <br />
              [1987]
            </p>
          </div>
          <div>
            <Eyebrow>Vee Zari Films</Eyebrow>
            <h2 className="text-4xl md:text-6xl">Our story</h2>
            <div className="mt-10 grid gap-8 text-lg text-muted-foreground md:grid-cols-2">
              <div className="space-y-5">
                <p>
                  Meer has degrees from REC Warangal (now NITWA), Post graduation from NITIE (now
                  Indian Institute of Management Mumbai) and another Masters M.S. from the
                  University of Maryland (US). Prior to making PSR, Meer was busy on stage:
                  writing, acting and directing plays and organizing a mega musical US tour of
                  famous singer S.P. Bala Subramanyam.
                </p>
                <p>
                  Having founded and successfully running a Management Consulting company, VeeZari,
                  in the US, Meer is now taking up Film Making full time for worldwide consumption.
                </p>
              </div>
              <div className="space-y-5">
                <p>
                  One key aspect of Meer’s film making DNA is that he would like to introduce new
                  talent behind as well as in front of the camera.
                </p>
                <p className="text-foreground">
                  “I’d like to welcome enthusiastic actors, singers, and others talented in
                  filmography who want a break into films”, said Meer in a press meet held on March
                  11.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {storyImages.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          ))}
        </div>
        <div className="mt-20">
          <StatsRow />
        </div>
      </section>

      <WorkWithUs />
    </>
  );
}
