import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/Parts";
import { contact } from "@/lib/site";

const title = "Contact VeeZari Films";
const description =
  "Get in touch with Meer Abdulla and VeeZari Films in Hyderabad, India — by phone, email or the contact form.";

export const Route = createFileRoute("/contact-us")({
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
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s get in touch"
        intro="Great! We're excited to hear from you and let's start something special together. Call us for any inquiry."
      />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-3xl md:text-4xl">Don’t be afraid, say hello</h2>
          <dl className="mt-10 space-y-8 text-lg">
            <div>
              <dt className="text-sm tracking-widest text-muted-foreground uppercase">Phone</dt>
              {contact.phones.map((p) => (
                <dd key={p.href} className="mt-2">
                  <a href={p.href} className="transition-colors hover:text-primary">
                    {p.label}: {p.display}
                  </a>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-sm tracking-widest text-muted-foreground uppercase">Email</dt>
              {contact.emails.map((e) => (
                <dd key={e} className="mt-2">
                  <a href={`mailto:${e}`} className="break-all transition-colors hover:text-primary">
                    {e}
                  </a>
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-sm tracking-widest text-muted-foreground uppercase">Location</dt>
              <dd className="mt-2">{contact.location}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
