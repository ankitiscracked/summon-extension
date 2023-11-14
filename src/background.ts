export {};

function groupTabsByGroupName(tabs) {
  return tabs.reduce((acc, tab) => {
    const currGroup = acc[tab.groupTitle] ?? [];
    return { ...acc, [tab.groupTitle]: [...currGroup, tab] };
  });
}

function groupTabsByDomains(tabs) {
  return tabs.reduce((acc, tab) => {
    const currGroup = acc[tab.hostName] ?? [];
    return { ...acc, [tab.hostName]: [...currGroup, tab] };
  });
}

async function createTabGroups(groupedTabs) {
  groupedTabs.forEach((groupedTab) => {
    const createPromises = groupedTab.links.map((tab) =>
      chrome.tabs.create({ url: tab.url })
    );
    Promise.all(createPromises).then((tabs) => {
      chrome.tabs
        .group({ tabIds: tabs.map((tab) => tab.id) })
        .then((tabGroupId) => {
          chrome.tabGroups.update(tabGroupId, {
            title: groupedTab.title ? groupedTab.title : groupedTab.hostname,
            collapsed: true,
            color: groupedTab.color ? groupedTab.color : null
          });
        });
    });
  });
}

async function createMiscTabs(miscLinks) {
  miscLinks.forEach((link) => chrome.tabs.create({ url: link.url }));
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "RESUME_SESSION") {
    try {
      const session = request.session;
      if (session.tabGroups) {
        createTabGroups(session.tabGroups);
      }
      if (session.linkBundles) {
        createTabGroups(session.linkBundles);
      }
      if (session.miscLinks) {
        createMiscTabs(session.miscLinks);
      }

      // chrome.storage.local.set("activeSession", session);
      sendResponse({ status: "SUCCESS" });
    } catch (err) {
      sendResponse({ status: "ERROR" });
    }
  }
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    title: "Save to summon stream",
    contexts: ["image"],
    id: "summon"
  });
});

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId === "summon") {
    const [tab] = await chrome.tabs.query({
      active: true,
      lastFocusedWindow: true
    });

    await chrome.tabs.sendMessage(tab.id, {
      imageUrl: info.srcUrl,
      sourceUrl: tab.url
    });
  }
});
