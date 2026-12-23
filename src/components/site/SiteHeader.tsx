import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contact, images, navLinks } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const phone = contact.phones[1];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-stage/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="VeeZari Films home">
          <img src={images.logo} alt="" width={56} height={56} className="size-14" />
          <span className="hidden text-lg font-medium tracking-wide sm:block">VeeZari Films</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="text-sm tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground data-[status=active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {phone ? (
            <a href={phone.href} className="hidden text-right leading-tight xl:block">
              <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                Support center
              </span>
              <span className="text-base font-normal">{phone.display}</span>
            </a>
          ) : null}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="border-border bg-card">
              <SheetHeader>
                <SheetTitle className="text-left">VeeZari Films</SheetTitle>
                <SheetDescription className="text-left">{contact.location}</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col px-4" aria-label="Mobile">
                {navLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 text-2xl font-normal data-[status=active]:text-primary"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
