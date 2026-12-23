import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, phone, subject, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, phone, subject, message });
    if (error) {
      console.error("contact submission not stored", error.message);
      return { ok: false };
    }
    if (website) return { ok: true }; // a bot: stored, not emailed
    await notifyOwner(
      {
        subject: "New message from the VeeZari Films contact form",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject || "-"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true };
  });
