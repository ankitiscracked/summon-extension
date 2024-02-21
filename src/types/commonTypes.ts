import { z } from "zod";

export type Tab = chrome.tabs.Tab;

export type TabGroup = chrome.tabGroups.TabGroup;

export const NewOptionSchema = z.object({
  label: z.string(),
  value: z.string()
});

export type NewOption = z.infer<typeof NewOptionSchema>;

export const ExistingOptionSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string().optional()
});

export type ExistingOption = z.infer<typeof ExistingOptionSchema>;

export const CheckboxValueSchema = z.optional(
  z.union([z.string(), z.number()])
);

export interface TabsByGroupId {
  [groupId: number]: Tab[];
}

export interface TabGroupById {
  [id: number]: TabGroup;
}

export interface TabsByHostName {
  [hostName: string]: Tab[];
}

export interface Note {
  chunks: string[];
}

export interface APIResult {
  successMessage?: string;
  errorMessage?: string;
}

export type OptionItemType = "STREAM" | "TOPIC" | "TAG" | "LINKMIX";

export const NoteSchema = z.object({
  chunks: z.string().array().optional()
});
