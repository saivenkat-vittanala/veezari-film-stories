import { Link } from "@tanstack/react-router";

import { contact, images, navLinks } from "@/lib/site";

export function SiteFooter() {
  const mainEmail = contact.emails[0];
  return (
    <footer className="border-t border-border bg-stage">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <img src={images.logo} alt="VeeZari Films" width={96} height={96} loading="lazy" className="size-24" />
          <p className="mt-6 max-w-md text-muted-foreground">
            Meer Abdulla, Film Maker, well known for his iconic film ‘Padamati Sandhya Ragam’ (PSR)
            is planning a sequel titled: “Maro Sandhya Ragam (MSR)” through VeeZari Films banner.
          </p>
        </div>
        <div>
          <h2 className="text-lg">Information</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/sample-pages" className="transition-colors hover:text-primary">
                Sample pages
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg">Contact Us</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            <li className="text-foreground">{contact.person}</li>
            {mainEmail ? (
              <li>
                <a href={`mailto:${mainEmail}`} className="break-all transition-colors hover:text-primary">
                  {mainEmail}
                </a>
              </li>
            ) : null}
            {contact.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="transition-colors hover:text-primary">
                  {p.label}: {p.display}
                </a>
              </li>
            ))}
            <li>{contact.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-muted-foreground md:px-8">
          © {new Date().getFullYear()} VeeZari Films. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
