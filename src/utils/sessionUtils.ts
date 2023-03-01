import type {
  Link,
  SessionFormData,
  SessionLinkBundle,
  SessionPayload,
  SessionTabGroup
} from "~types";
import {
  getTabGroupsGroupedByIds,
  getTabsGroupedByHostName,
  getTabsGroupedByIds
} from "./tabUtils";

export const getSessionTabGroups = async (formData: SessionFormData) => {
  const tabGroups = await getTabGroupsGroupedByIds();
  const tabGroupedByIds = await getTabsGroupedByIds();
  const sessionTabGroups: SessionTabGroup[] = formData.tabGroupIds.map((id) => {
    const tabGroup = tabGroups[id];
    const tabs = tabGroupedByIds[id];
    return {
      id: tabGroup.id,
      title: tabGroup.title,
      color: tabGroup.color,
      collapsed: tabGroup.collapsed,
      windowId: tabGroup.windowId,
      links: tabs.map((tab) => ({
        index: tab.index,
        title: tab.title,
        url: tab.url,
        muted: tab.mutedInfo.muted
      }))
    };
  });
  return sessionTabGroups;
};

export const getSessionLinkBundles = async (formData: SessionFormData) => {
  const tabsByHostName = await getTabsGroupedByHostName();
  const sessionLinkBundles: SessionLinkBundle[] =
    formData.linkBundleHostnames.map((hostname) => {
      const tabs = tabsByHostName[hostname];
      return {
        hostname: hostname,
        links: tabs.map((tab) => ({
          index: tab.index,
          title: tab.title,
          url: tab.url,
          muted: tab.mutedInfo.muted
        }))
      };
    });
  return sessionLinkBundles;
};

export const getMiscLinks = async (
  formData: SessionFormData
): Promise<Link[]> => {
  const ungroupedTabs = await chrome.tabs.query({ groupId: -1 });

  const miscLinks = ungroupedTabs
    .filter((tab) => {
      if (formData.linkBundleHostnames) {
        let url = new URL(tab.url);
        return !formData.linkBundleHostnames.includes(url.hostname);
      }
      return true;
    })
    ?.map((tab) => ({
      title: tab.title,
      url: tab.url,
      index: tab.index,
      muted: tab.mutedInfo.muted
    }));

  return miscLinks;
};

export const getSessionPayload = async (formData: SessionFormData) => {
  const paylaod = {} as SessionPayload;
  paylaod.title = formData.sessionTitle;

  if (formData.sessionNote) payload.note = formData.sessionNote;
  if (formData.sessionTags)
    paylaod.tags = formData.sessionTags.map((tag) => tag.value);

  if (formData.tabGroupIds) {
    paylaod.tabGroups = await getSessionTabGroups(formData);
  }

  if (formData.linkBundleHostnames) {
    paylaod.linkBundles = await getSessionLinkBundles(formData);
  }

  if (formData.saveMiscLinks) {
    paylaod.miscLinks = await getMiscLinks(formData);
  }

  return paylaod;
};
