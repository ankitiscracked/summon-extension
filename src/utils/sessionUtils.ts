import type {
  Link,
  LinkPayload,
  LinkFormData,
  SessionFormData,
  SessionLinkBundle,
  SessionPayload,
  SessionTabGroup,
  Tab
} from "~types";
import {
  getTabGroupsGroupedByIds,
  getTabsGroupedByHostName,
  getTabsGroupedByIds
} from "./tabUtils";

export const getSessionTabGroups = async (formData: SessionFormData) => {
  const tabGroups = await getTabGroupsGroupedByIds();
  const tabsGroupedByIds = await getTabsGroupedByIds();
  const sessionTabGroups: SessionTabGroup[] = formData.checkedTabGroups.map(
    (id) => {
      const tabGroup = tabGroups[id];
      const tabs = tabsGroupedByIds[id];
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
    }
  );
  return sessionTabGroups;
};

export const getSessionLinkBundles = async (formData: SessionFormData) => {
  const tabsByHostName = await getTabsGroupedByHostName();
  const sessionLinkBundles: SessionLinkBundle[] =
    formData.checkedLinkBundles.map((hostname) => {
      const tabs = tabsByHostName[hostname];
      return {
        hostname: hostname as string,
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
      if (formData.checkedLinkBundles) {
        let url = new URL(tab.url);
        return !formData.checkedLinkBundles.includes(url.hostname);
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
  const payload = <SessionPayload>{};
  payload.title = formData.sessionTitle;

  if (formData.sessionNote) payload.note = formData.sessionNote;
  if (formData.sessionTags)
    payload.tags = formData.sessionTags.map((tag) => tag.value);

  if (formData.checkedTabGroups && formData.checkedTabGroups.every(Boolean)) {
    payload.tabGroups = await getSessionTabGroups(formData);
  }

  if (
    formData.checkedLinkBundles &&
    formData.checkedLinkBundles.every(Boolean)
  ) {
    payload.linkBundles = await getSessionLinkBundles(formData);
  }

  if (formData.saveMiscLinks) {
    payload.miscLinks = await getMiscLinks(formData);
  }

  return payload;
};

export const getLinkPayload = async (tab: Tab, formData: LinkFormData) => {
  const payload = <LinkPayload>{};

  payload.title = tab.title;
  payload.url = tab.url;
  if (formData.linkTopic) payload.topic = formData.linkTopic.value;
  if (formData.linkTags)
    payload.tags = formData.linkTags.map((tag) => tag.value);
  if(formData.linkMix) payload.linkMixId = formData.linkMix.id;
  if(formData.linkNote) payload.note = formData.linkNote;

  return payload;
};
