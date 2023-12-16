import { z } from "zod";
import { ExistingOptionSchema, NewOptionSchema } from "./commonTypes";

export interface LinkPayload {
  title?: string;
  url: string;
  topic?: string;
  tags?: string[];
  note?: string;
}

export const LinkFormSchema = z.object({
  topic: NewOptionSchema.optional(),
  tags: z.array(NewOptionSchema).optional(),
  linkMix: ExistingOptionSchema.optional(),
  stream: ExistingOptionSchema.optional(),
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
