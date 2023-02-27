import type {
  TabGroup,
  TabGroupById,
  TabsByGroupId,
  TabsByHostName
} from "~types";

let tabGroups = [] as TabGroup[];
let tabsGroupedByIds = {} as TabsByGroupId;
let tabGroupsByIds = {} as TabGroupById;
let tabGroupsByHostName = {} as TabsByHostName;

export const getTabGroups = async () => {
  if (!tabGroups) {
    tabGroups = await chrome.tabGroups.query({});
  }
  return tabGroups;
};

export const getTabGroupsGroupedByIds = async () => {
  if (!tabGroupsByIds) {
    const tabGroups = await chrome.tabGroups.query({});
    tabGroupsByIds = tabGroups.reduce((acc, tabGroup) => {
      return { ...acc, [tabGroup.id]: tabGroup };
    }, {});
  }

  return tabGroupsByIds;
};

export const getTabsGroupedByIds = async () => {
  if (!tabsGroupedByIds) {
    const tabs = await chrome.tabs.query({});
    tabsGroupedByIds = tabs.reduce((acc, tab) => {
      const currGroup = acc[tab.groupId] ?? [];
      return { ...acc, [tab.groupId]: [...currGroup, tab] };
    }, {});
  }

  return tabsGroupedByIds;
};

export const getTabsGroupedByHostName = async () => {
  if (!tabGroupsByHostName) {
    const tabs = await chrome.tabs.query({});
    tabGroupsByHostName = tabs.reduce((acc, tab) => {
      const tabUrl = tab.url;
      const url = new URL(tabUrl as string);
      const currGroup = acc[url.hostname] ?? [];

      return { ...acc, [url.hostname]: [...currGroup, tab] };
    }, {});
  }
  return tabGroupsByHostName;
};
