import { z } from "zod";
import { ExistingOptionSchema, NewOptionSchema } from "./commonTypes";

export interface LinkPayload {
  title?: string;
  url: string;
  topic?: string;
  tags?: string[];
  note?: { chunks: string[] };
}

export const LinkFormSchema = z.object({
  topic: NewOptionSchema.nullable().or(z.undefined()),
  tags: z.array(NewOptionSchema).nullable().or(z.undefined()),
  linkMix: ExistingOptionSchema.nullable().or(z.undefined()),
  stream: ExistingOptionSchema.nullable().or(z.undefined()),
  note: z.string().optional()
});

export interface UpdateLinkMixPayload {
  title?: string;
  description?: string;
  linkIds?: string[];
  link?: LinkPayload;
  released?: boolean;
}

export type LinkFormData = z.infer<typeof LinkFormSchema>;
