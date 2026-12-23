import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  message: "I would like to audition.",
};

describe("contact form rules", () => {
  it("accepts a message without a subject", () => {
    expect(contactSchema.parse(valid).subject).toBe("");
  });

  it("requires name, email, phone and message", () => {
    for (const key of ["name", "email", "phone", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
  });

  it("rejects a malformed email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "asha@" }).success).toBe(false);
  });
});
