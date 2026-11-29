import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    // Public contact intake: only validated fields can be inserted. Never expose messages.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert(data);
    if (error) return { success: false as const };
    return { success: true as const };
  });