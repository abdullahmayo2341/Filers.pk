import { describe, expect, it } from "vitest";
import { contactSchema } from "../lib/contact-schema";

const ok = { fullName: "A", email: "a@b.co", subject: "", message: "Hi", website: "", elapsedMs: 5000 };
describe("contact form validation", () => {
  it("accepts a valid message", () => expect(contactSchema.safeParse(ok).success).toBe(true));
  it("rejects a bad email", () => expect(contactSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false));
  it("rejects an empty message", () => expect(contactSchema.safeParse({ ...ok, message: "  " }).success).toBe(false));
  it("rejects a message over 2000 characters", () =>
    expect(contactSchema.safeParse({ ...ok, message: "x".repeat(2001) }).success).toBe(false));
});
