(() => {
const browser = globalThis.browser || globalThis.chrome;
const VERSION = (() => { try { return browser.runtime.getManifest().version; } catch (_) { return "4.4.0"; } })();
const badge = document.getElementById("versionBadge");
if (badge && VERSION) badge.textContent = "v" + VERSION;

const KEY = "subify_whatsnew_seen_version";
async function acknowledge() {
  try { await browser.storage.local.set({ [KEY]: VERSION }); } catch (_) {}
  try {
    const tab = await browser.tabs.getCurrent();
    if (tab?.id) { await browser.tabs.remove(tab.id); return; }
  } catch (_) {}
  window.close();
}
document.getElementById("wnGotIt")?.addEventListener("click", acknowledge);
document.getElementById("gotIt")?.addEventListener("click", acknowledge);
})();
