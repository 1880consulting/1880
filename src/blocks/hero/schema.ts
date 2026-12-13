import { z } from "zod";
import { defineBlock } from "@/cms/content/types";
import { linkSchema } from "../shared";

/** Dark full-screen cover: a small label, the headline, a subhead and one button. */
export const heroSchema = z.object({
  type: z.literal("hero"),
  eyebrow: z.string().max(80).optional().meta({
    title: "Small label",
    description:
      "Optional. Set small and gray above the headline, e.g. what 1880 does. Kept quiet so it never competes with the headline.",
  }),
  title: z.string().min(1).max(120).meta({ title: "Headline" }),
  subtitle: z.string().max(300).optional().meta({ title: "Subhead", multiline: true }),
  button: linkSchema.optional().meta({ title: "Button" }),
});

export type HeroBlock = z.infer<typeof heroSchema>;

export const heroBlock = defineBlock({
  type: "hero",
  label: "Hero",
  description: "Dark cover with a big headline, a subhead and a button. Use once, at the top.",
  schema: heroSchema,
  defaults: { title: "A headline that says what 1880 does." },
});
