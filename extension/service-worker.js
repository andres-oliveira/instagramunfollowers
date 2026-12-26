const INSTAGRAM_URL = "https://www.instagram.com/";
const LOGIN_URL = "https://www.instagram.com/accounts/login/";

// Tabs waiting for a page load or a login before the tool can start. Kept in
// session storage because Chrome stops idle service workers.
const pendingKey = tabId => `pending-${tabId}`;

const isInstagram = url => Boolean(url?.startsWith(INSTAGRAM_URL));

// Runs inside the page, so it cannot use anything from this file.
// Only checks that a session exists; no cookie value leaves the page.
function readPageState() {
  if (document.querySelector("main.iu")) {
    return "running";
  }
  // Never replace a login, two-factor or checkpoint page: the user needs it.
  if (/^\/(accounts\/(login|suspended)|challenge|auth_platform|two_factor)(\/|$)/.test(location.pathname)) {
    return "loggedOut";
  }
  return /(?:^|;\s*)ds_user_id=[^;]/.test(document.cookie) ? "ready" : "loggedOut";
}

// Starts the tool unless it is already running: a second copy would wipe a
// scan or an unfollow queue in progress. Returns the page state it found.
async function startTool(tabId) {
  const [{ result: pageState }] = await chrome.scripting.executeScript({
    target: { tabId },
    func: readPageState,
  });
  if (pageState !== "loggedOut") {
    await chrome.storage.session.remove(pendingKey(tabId));
  }
  if (pageState === "ready") {
    await chrome.scripting.executeScript({
      target: { tabId },
      // Same context as the console: the tool reads Instagram's page modules.
      world: "MAIN",
      files: ["dist.js"],
    });
  }
  return pageState;
}

async function waitForInstagram(tabId, url) {
  await chrome.storage.session.set({ [pendingKey(tabId)]: true });
  await chrome.tabs.update(tabId, { url });
}

chrome.action.onClicked.addListener(async tab => {
  try {
    if (!isInstagram(tab.url)) {
      const newTab = await chrome.tabs.create({ url: "about:blank" });
      await waitForInstagram(newTab.id, INSTAGRAM_URL);
      return;
    }
    if (tab.status !== "complete") {
      await chrome.storage.session.set({ [pendingKey(tab.id)]: true });
      return;
    }
    if (await startTool(tab.id) === "loggedOut") {
      // Leave a login or checkpoint page alone, the user may be typing in it.
      const onAuthPage = /^\/(accounts|challenge|auth_platform|two_factor)\//.test(new URL(tab.url).pathname);
      if (onAuthPage) {
        await chrome.storage.session.set({ [pendingKey(tab.id)]: true });
      } else {
        await waitForInstagram(tab.id, LOGIN_URL);
      }
    }
  } catch (error) {
    console.error("Could not open Instagram Unfollowers:", error);
  }
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status !== "complete" || !isInstagram(tab.url)) {
    return;
  }
  try {
    const key = pendingKey(tabId);
    const stored = await chrome.storage.session.get(key);
    if (stored[key]) {
      await startTool(tabId);
    }
  } catch (error) {
    console.error("Could not start Instagram Unfollowers:", error);
  }
});

chrome.tabs.onRemoved.addListener(async tabId => {
  await chrome.storage.session.remove(pendingKey(tabId));
});
