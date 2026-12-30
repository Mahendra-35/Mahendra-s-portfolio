import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema } from "./contact-schema";

/** Stores a contact form message, then emails the project's owner about it. */
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { name, email, message, trap } = data;
    const id = crypto.randomUUID();

    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, message });

    if (error) {
      console.error("Contact submission not stored:", error.message);
      return { ok: false, id: null };
    }

    // Spam submissions are stored but not emailed.
    if (trap) {
      return { ok: true, id };
    }

    try {
      const result = await notifyOwner(
        {
          subject: "New message from your portfolio contact form",
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
          replyTo: email,
        },
        {
          apiKey: process.env["LOVABLE_API_KEY"],
          idempotencyKey: `contact-${id}`,
        },
      );

      console.log("Owner notification:", JSON.stringify(result));

      return { ok: true, id };
    } catch (error) {
      console.error("Owner email notification failed:", error);
      return { ok: false, id };
    }
  });