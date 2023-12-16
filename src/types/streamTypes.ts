import { z } from "zod";
import type { Note } from "./commonTypes";
import type { LinkPayload } from "./linkTypes";

export const StreamOptionSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string().optional()
});

export type StreamOption = z.infer<typeof StreamOptionSchema>;

export interface Snippet {
  chunks: string[];
  note: Note;
  sourceUrl: string;
}

export interface Image {
  url: string;
  sourceUrl: string;
  note: Note;
}
interface StreamPayload {
  link?: LinkPayload;
  image?: Image;
  snippet?: Snippet;
  note?: Note;
}
export interface SaveStreamPayload extends StreamPayload {
  title: string;
  op: "POST";
}

export interface UpdateStreamPayload extends StreamPayload {
  streamId: string;
  op: "PUT";
}
