import type { ContactInput, ContactResult } from "./contact-schema";
import { MIN_FILL_MS } from "./contact-schema";

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function saveContactMessage(
  data: ContactInput,
  meta: { ip: string; userAgent: string },
): Promise<ContactResult> {
  // Bots: pretend success so they learn nothing.
  if (data.website !== "" || data.elapsedMs < MIN_FILL_MS) return { ok: true };
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const sender_hash = await sha256(`filers-contact:${meta.ip}`);
  const { error } = await supabaseAdmin.from("contact_messages").insert({
    full_name: data.fullName,
    email: data.email,
    subject: data.subject,
    message: data.message,
    sender_hash,
    user_agent: meta.userAgent.slice(0, 300),
  });
  if (error) {
    if (error.message.includes("rate_limited")) {
      return { ok: false, error: "Too many messages sent. Please try again later." };
    }
    console.error("contact insert failed", error.code);
    return { ok: false, error: "Your message could not be sent. Please try again later." };
  }
  return { ok: true };
}
