import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { useState, type ReactNode } from "react";

import { stats } from "@/lib/site";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-sm tracking-[0.3em] text-primary uppercase">{children}</p>
  );
}

export function ArrowLink({
  to,
  children,
}: {
  to: "/" | "/about-us" | "/our-portfolio" | "/blogs" | "/contact-us";
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="motion-link group inline-flex items-center gap-3 border-b border-foreground pb-2 text-lg font-normal transition-colors hover:border-primary hover:text-primary"
    >
      {children}
      <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-border bg-stage">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-5xl leading-[1.05] text-balance uppercase md:text-7xl">{title}</h1>
        {intro ? <p className="mt-8 max-w-2xl text-lg text-muted-foreground">{intro}</p> : null}
      </div>
    </section>
  );
}

export function StatsRow() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse gap-2 bg-background p-8 md:p-10">
          <dt className="text-muted-foreground">{s.label}</dt>
          <dd className="text-6xl font-medium md:text-7xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WorkWithUs() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 text-center md:px-8 md:py-32">
        <Eyebrow>Work with us</Eyebrow>
        <h2 className="mx-auto max-w-3xl text-4xl leading-tight text-balance md:text-6xl">
          We would love to hear more about your project
        </h2>
        <div className="mt-10">
          <ArrowLink to="/contact-us">Let’s talk</ArrowLink>
        </div>
      </div>
    </section>
  );
}

function VideoTile({ id, index }: { id: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  const label = `Featured video ${index + 1}`;
  return (
    <div data-motion-tile className="video-tile relative aspect-video overflow-hidden bg-card">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${label.toLowerCase()}`}
          className="group absolute inset-0 size-full"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="size-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
          />
          <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-110">
            <Play className="size-6 translate-x-0.5 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

export function VideoGrid({ ids }: { ids: readonly string[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {ids.map((id, i) => (
        <VideoTile key={id} id={id} index={i} />
      ))}
    </div>
  );
}
