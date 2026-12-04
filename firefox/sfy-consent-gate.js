// Subify privacy gate. Until the user accepts the first-run notice (sfy-consent.js), no http(s) request leaves the extension.
(function (g) {
  const api = g.browser || g.chrome;
  const KEY = "subify_privacy_consent";
  let ok = null;
  const valid = (c) => !!(c && Number(c.v) >= 1);
  async function read() {
    try { const r = await api.storage.local.get(KEY); ok = valid(r && r[KEY]); } catch (_) { ok = false; }
    return ok;
  }
  try { api.storage.onChanged.addListener((c, area) => { if (area === "local" && c[KEY]) ok = valid(c[KEY].newValue); }); } catch (_) {}
  const realFetch = g.fetch.bind(g);
  g.fetch = async function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || String(input);
    if (/^https?:/i.test(url)) {
      if (ok === null) await read();
      if (!ok) {
        const e = new Error("consent_required: open the Subify popup and accept the privacy notice first.");
        e.code = "consent_required";
        throw e;
      }
    }
    return realFetch(input, init);
  };
  g.SubifyConsent = {
    KEY,
    has: () => (ok === null ? read() : Promise.resolve(ok)),
    telemetryAllowed: async () => { try { const r = await api.storage.local.get(KEY); return valid(r[KEY]) && r[KEY].telemetry === true; } catch (_) { return false; } }
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
