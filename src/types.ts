import { z } from "zod";

type MediaType = "IMAGE" | "VIDEO" | "AUDIO";
export interface LinkPayload {
  title: string;
  url: string;
  topic?: string;
  tags?: string[];
  linkMixId?: string;
  note?: string;
}

export interface Link {
  index?: number;
  title?: string;
  url: string;
  muted?: boolean;
  note?: string;
  mediaType?: MediaType;
}

export interface SessionTabGroup {
  id: number;
  title: string;
  color: string;
  collapsed: boolean;
  windowId?: number;
  links: Link[];
}

export interface SessionLinkBundle {
  hostname: string;
  links: Link[];
}

export interface SessionPayload {
  title: string;
  tags?: string[];
  note?: string;
  tabGroups?: SessionTabGroup[];
  linkBundles?: SessionLinkBundle[];
  miscLinks?: Link[];
}

export interface LinkBundle {}

export type Tab = chrome.tabs.Tab;

export type TabGroup = chrome.tabGroups.TabGroup;

export interface APIResult {
  successMessage?: string;
  errorMessage?: string;
}

type Tag = { label: string; value: string };

const TagSchema = z.object({
  label: z.string(),
  value: z.string()
});

const TopicSchema = z.object({
  label: z.string(),
  value: z.string()
});

const LinkMixSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string()
});

export type LinkMix = z.infer<typeof LinkMixSchema>;

const StreamSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string().optional()
});

export type SelectStream = z.infer<typeof StreamSchema>;

export const LinkFormSchema = z.object({
  linkTopic: TopicSchema.optional(),
  linkMix: LinkMixSchema.optional(),
  stream: StreamSchema.optional(),
  linkTags: z
    .array(TopicSchema)
    .max(5, { message: "Upto 5 tags are allowed" })
    .optional(),
  linkNote: z.string().optional()
});

export type LinkFormData = z.infer<typeof LinkFormSchema>;

const CheckboxValue = z.optional(z.union([z.string(), z.number()]));
export const sessionFormSchema = z
  .object({
    sessionTitle: z
      .string()
      .min(3, { message: "Session title is required" })
      .max(25),
    sessionTags: z
      .array(TagSchema)
      .max(5, { message: "Upto 5 tags are allowed" })
      .optional(),
    sessionNote: z.string().max(400).optional(),
    saveMiscLinks: z.boolean().optional(),
    checkedTabGroups: z.array(CheckboxValue).optional(),
    checkedLinkBundles: z.array(CheckboxValue).optional()
  })
  .refine(
    (data) => {
      return (
        !!data.saveMiscLinks ||
        (data.checkedTabGroups !== undefined &&
          data.checkedTabGroups.every(Boolean)) ||
        (data.checkedLinkBundles !== undefined &&
          data.checkedLinkBundles.every(Boolean))
      );
    },
    {
      path: ["saveMiscLinks"],
      message:
        "Atleast one of the tab groups, link bundles or remaining links is required for a valid session"
    }
  );

export type SessionFormData = z.infer<typeof sessionFormSchema>;

export interface TabsByGroupId {
  [groupId: number]: Tab[];
}

export interface TabGroupById {
  [id: number]: TabGroup;
}

export interface TabsByHostName {
  [hostName: string]: Tab[];
}
