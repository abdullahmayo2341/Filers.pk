import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { contactSchema } from "./contact-schema";
import { saveContactMessage } from "./contact.server";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) =>
    saveContactMessage(data, {
      ip: getRequestHeader("cf-connecting-ip") ?? getRequestIP({ xForwardedFor: true }) ?? "unknown",
      userAgent: getRequestHeader("user-agent") ?? "",
    }),
  );
