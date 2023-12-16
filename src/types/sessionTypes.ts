import { z } from "zod";
import { CheckboxValueSchema, NewOptionSchema } from "./commonTypes";

export interface SessionLink {
  index?: number;
  title?: string;
  url: string;
  muted?: boolean;
  note?: string;
}

export interface SessionTabGroup {
  id: number;
  title: string;
  color: string;
  collapsed: boolean;
  windowId?: number;
  links: SessionLink[];
}

export interface SessionLinkBundle {
  hostname: string;
  links: SessionLink[];
}

export interface SessionPayload {
  title: string;
  tags?: string[];
  tabGroups?: SessionTabGroup[];
  linkBundles?: SessionLinkBundle[];
  miscLinks?: SessionLink[];
  note?: string;
}

export const sessionFormSchema = z
  .object({
    sessionTitle: z
      .string()
      .min(3, { message: "Session title is required" })
      .max(25),
    sessionTags: z.array(NewOptionSchema).optional(),
    sessionNote: z.string().max(400).optional(),
    saveMiscLinks: z.boolean().optional(),
    checkedTabGroups: z.array(CheckboxValueSchema).optional(),
    checkedLinkBundles: z.array(CheckboxValueSchema).optional()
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
        "Atleast one of the tab groups, link bundles or remaining links is required to save a valid session"
    }
  );

export type SessionFormData = z.infer<typeof sessionFormSchema>;
