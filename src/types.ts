export interface LinkPayload {
  title: string;
  url: string;
  topic?: string;
  tag?: string;
  note?: string;
}

export interface Link {
  index: number;
  title: string;
  url: string;
  muted?: boolean;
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
  tag?: string;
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

export interface SessionFormData {
  sessionTitle: string;
  sessionTag?: string;
  sessionNote?: string;
  saveMiscLinks: boolean;
  tabGroupIds?: number[];
  linkBundleHostnames?: string[];
}

export interface TabsByGroupId {
  [groupId: number]: Tab[];
}

export interface TabGroupById {
  [id: number]: TabGroup;
}

export interface TabsByHostName {
  [hostName: string]: Tab[];
}
