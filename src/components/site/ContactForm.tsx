import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";

const fieldClass =
  "h-14 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-primary focus-visible:ring-0";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
      } else {
        toast.error("There was an error trying to send your message. Please try again later.");
      }
    },
    onError: () => {
      toast.error("There was an error trying to send your message. Please try again later.");
    },
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (sent) {
    return (
      <div role="status" className="border border-primary p-8">
        <h2 className="text-2xl">Thank you for your message. It has been sent.</h2>
      </div>
    );
  }

  const err = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-2 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => {
        if (Object.keys(errors).length > 0) setErrors({});
      }}
      noValidate className="grid gap-8 sm:grid-cols-2">
      <div>
        <Label htmlFor="name" className="text-muted-foreground">Name *</Label>
        <Input id="name" name="name" autoComplete="name" maxLength={100} className={fieldClass} aria-invalid={!!errors["name"]} />
        {err("name")}
      </div>
      <div>
        <Label htmlFor="email" className="text-muted-foreground">Email *</Label>
        <Input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={fieldClass} aria-invalid={!!errors["email"]} />
        {err("email")}
      </div>
      <div>
        <Label htmlFor="phone" className="text-muted-foreground">Phone *</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className={fieldClass} aria-invalid={!!errors["phone"]} />
        {err("phone")}
      </div>
      <div>
        <Label htmlFor="subject" className="text-muted-foreground">Subject</Label>
        <Input id="subject" name="subject" maxLength={200} className={fieldClass} />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="message" className="text-muted-foreground">Message *</Label>
        <Textarea id="message" name="message" rows={5} maxLength={5000} className={`${fieldClass} h-auto py-3`} aria-invalid={!!errors["message"]} />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-normal text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {mutation.isPending ? "Sending…" : "Send message"}
          <ArrowUpRight className="size-5" />
        </button>
      </div>
    </form>
  );
}
