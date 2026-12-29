// Subify 3.0 Interactive Motion, Magnetic Spotlight & Smart UX Controller
(() => {
  "use strict";
  const br = globalThis.browser || globalThis.chrome;

  // 1. Zero-overhead single-node smart tooltip ([data-tip])
  const tip = document.createElement("div");
  tip.className = "sfx-tip";
  tip.setAttribute("role", "tooltip");
  let cur = null;

  const label = (el) => {
    const raw = el.getAttribute("data-tip") || "";
    try { return window.SubifyUI && window.SubifyUI.t ? window.SubifyUI.t(raw) : raw; } catch (_) { return raw; }
  };
  const tipTarget = (e) => (e.target && e.target.closest ? e.target.closest("[data-tip]") : null);
  const place = (el) => {
    const r = el.getBoundingClientRect();
    tip.style.left = "0px";
    tip.style.top = "0px";
    const w = Math.min(tip.offsetWidth, 240);
    const h = tip.offsetHeight;
    const vw = document.documentElement.clientWidth;
    const x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, vw - w - 8));
    let y = r.top - h - 8;
    if (y < 8) y = r.bottom + 8;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  };
  let tipAutoHide = 0;
  const hideTip = () => { clearTimeout(tipAutoHide); cur = null; tip.classList.remove("on"); };
  const showTip = (el) => {
    const text = label(el);
    if (!text) return hideTip();
    cur = el;
    tip.textContent = text;
    tip.setAttribute("dir", document.documentElement.dir || "auto");
    if (!tip.isConnected) document.body.appendChild(tip);
    tip.classList.add("on");
    place(el);
    clearTimeout(tipAutoHide);
    tipAutoHide = setTimeout(hideTip, 2200);
  };
  document.addEventListener("pointerleave", hideTip);
  window.addEventListener("blur", hideTip);
  document.addEventListener("pointerover", (e) => { const el = tipTarget(e); if (el && el !== cur) showTip(el); });
  document.addEventListener("pointerout", (e) => { if (cur && (!e.relatedTarget || !cur.contains(e.relatedTarget))) hideTip(); });
  document.addEventListener("focusin", (e) => { const el = tipTarget(e); if (el) showTip(el); });
  document.addEventListener("focusout", hideTip);
  document.addEventListener("pointerdown", hideTip);
  window.addEventListener("scroll", hideTip, true);

  // 2. rAF Magnetic Spotlight Tracking on Glass Cards & Bento Tiles
  let rafId = 0;
  let lastEv = null;
  const SPOT_SEL = ".card, .tile, .learn-link, .sfy-v3-ctx, .sfy-v3-prof-btn";
  document.addEventListener("pointermove", (e) => {
    lastEv = e;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      const ev = lastEv;
      if (!ev || !ev.target || !ev.target.closest) return;
      const box = ev.target.closest(SPOT_SEL);
      if (!box) return;
      const r = box.getBoundingClientRect();
      box.style.setProperty("--mx", Math.round(ev.clientX - r.left) + "px");
      box.style.setProperty("--my", Math.round(ev.clientY - r.top) + "px");
    });
  }, { passive: true });

  // Helper: brief popup toast
  function flashToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(flashToast._tm);
    flashToast._tm = setTimeout(() => t.classList.remove("show"), 2000);
  }

  async function getActiveTabInfo() {
    try {
      const tabs = await br.tabs.query({ active: true, currentWindow: true });
      return tabs && tabs[0] ? tabs[0] : null;
    } catch (_) { return null; }
  }

  function detectSiteBadge(urlStr) {
    const u = String(urlStr || "");
    if (/youtube\.com|youtu\.be/i.test(u)) return { name: "YouTube", badge: "ویدیو آماده" };
    if (/instagram\.com/i.test(u)) return { name: "Instagram", badge: "ریلز / ویدیو" };
    if (/aparat\.com/i.test(u)) return { name: "آپارات", badge: "ویدیو آماده" };
    if (/udemy\.com/i.test(u)) return { name: "Udemy", badge: "دوره آموزشی" };
    if (/coursera\.org|edx\.org|khanacademy\.org/i.test(u)) return { name: "دوره آموزشی", badge: "آموزشی" };
    if (/twitter\.com|x\.com/i.test(u)) return { name: "X / Twitter", badge: "ویدیو / متن" };
    if (/tiktok\.com/i.test(u)) return { name: "TikTok", badge: "ویدیو کوتاه" };
    if (/meet\.google\.com|zoom\.us|teams\.microsoft/i.test(u)) return { name: "جلسه زنده", badge: "زیرنویس زنده" };
    if (/^https?:\/\//i.test(u)) {
      try { return { name: new URL(u).hostname.replace(/^www\./, ""), badge: "صفحه وب" }; } catch (_) {}
    }
    return { name: "سابیفای استودیو", badge: "آماده" };
  }

  async function initV3Ux() {
    document.body.classList.add("sfy-popup-v3");

    // A. Active Tab Smart Context + 1-Click Web App Studio Handoff
    const tab = await getActiveTabInfo();
    const tabUrl = tab && tab.url ? String(tab.url) : "";
    const siteEl = document.getElementById("sfyV3CtxSite");
    const badgeEl = document.getElementById("sfyV3CtxBadge");
    if (siteEl && badgeEl) {
      const info = detectSiteBadge(tabUrl);
      siteEl.textContent = info.name;
      badgeEl.textContent = info.badge;
    }

    const openWebApp = async () => {
      const t = await getActiveTabInfo();
      const u = t && t.url && /^https?:\/\//i.test(t.url) ? t.url : "";
      if (u && navigator.clipboard && navigator.clipboard.writeText) {
        try { await navigator.clipboard.writeText(u); } catch (_) {}
      }
      const target = u
        ? "https://app.sub-ify.site/?source=extension&url=" + encodeURIComponent(u)
        : "https://app.sub-ify.site/?source=extension";
      try { await br.tabs.create({ url: target }); } catch (_) { window.open(target, "_blank", "noopener"); }
    };
    document.getElementById("sfyV3WebAppBtn")?.addEventListener("click", openWebApp);
    document.getElementById("sfyV3WebAppTile")?.addEventListener("click", openWebApp);

    // B. 5-Style Quick Pill Bar + Vocal Direction Sync
    const stylePills = Array.from(document.querySelectorAll(".sfy-v3-style-pill[data-v3-style]"));
    const vocalChk = document.getElementById("subify-vocal-dir");
    const toneSel = document.getElementById("tab-tone");

    function paintStylePills(activeVal) {
      const norm = window.SubifyStyleDirector ? window.SubifyStyleDirector.normalizeStyle(activeVal) : (activeVal || "movies");
      stylePills.forEach((p) => p.classList.toggle("on", p.getAttribute("data-v3-style") === norm));
    }

    try {
      const { subify_settings = {} } = await br.storage.local.get("subify_settings");
      const curTone = subify_settings.translationTone || "movies";
      paintStylePills(curTone);
      if (vocalChk) vocalChk.checked = subify_settings.vocalDirection !== false;
      const manualChk = document.getElementById('subify-manual-start');
      if (manualChk) {
        manualChk.checked = subify_settings.manualStartPerVideo === true;
        manualChk.addEventListener('change', async () => {
          const { subify_settings: curS = {} } = await br.storage.local.get('subify_settings');
          await br.storage.local.set({ subify_settings: { ...curS, manualStartPerVideo: !!manualChk.checked } });
          flashToast(manualChk.checked ? 'شروع دستی روی هر ویدیو فعال شد ✓ (کنترل کامل مصرف)' : 'ترجمه خودکار ویدیوها فعال شد');
        });
      }
      if (toneSel && Array.from(toneSel.options).some((o) => o.value === curTone)) {
        toneSel.value = curTone;
      }
    } catch (_) {}

    async function applyStyleTone(nextTone, silent) {
      const { subify_settings = {} } = await br.storage.local.get("subify_settings");
      await br.storage.local.set({ subify_settings: { ...subify_settings, translationTone: nextTone } });
      paintStylePills(nextTone);
      if (toneSel && Array.from(toneSel.options).some((o) => o.value === nextTone)) {
        toneSel.value = nextTone;
      }
      const t = await getActiveTabInfo();
      if (t && t.id) {
        br.tabs.sendMessage(t.id, { type: "subify-target-language-changed" }).catch(() => {});
      }
      if (!silent) flashToast("سبک ترجمه و دوبله به‌روزرسانی شد ✓");
    }

    stylePills.forEach((btn) => {
      btn.addEventListener("click", () => applyStyleTone(btn.getAttribute("data-v3-style"), false));
    });
    toneSel?.addEventListener("change", () => paintStylePills(toneSel.value));

    vocalChk?.addEventListener("change", async () => {
      const { subify_settings = {} } = await br.storage.local.get("subify_settings");
      await br.storage.local.set({ subify_settings: { ...subify_settings, vocalDirection: !!vocalChk.checked } });
      flashToast(vocalChk.checked ? "کارگردانی احساس و لحن طبیعی فعال شد ✓" : "کارگردانی لحن غیرفعال شد");
    });

    // C. 1-Click Quick Profiles (Cinema / Study / Language Learning)
    const profBtns = Array.from(document.querySelectorAll(".sfy-v3-prof-btn[data-v3-prof]"));
    const PROFILES_CFG = {
      cinema: { tone: "movies", displayMode: "translation", karaoke: false, label: "پروفایل سینمایی (محاوره‌ای) فعال شد ✓" },
      study:  { tone: "edu",    displayMode: "dual",        karaoke: false, label: "پروفایل آموزشی (حفظ اصطلاحات) فعال شد ✓" },
      lang:   { tone: "podcast",displayMode: "dual",        karaoke: true,  label: "پروفایل زبان‌آموزی (دوزبانه + هایلایت) فعال شد ✓" }
    };
    profBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const key = btn.getAttribute("data-v3-prof");
        const cfg = PROFILES_CFG[key];
        if (!cfg) return;
        profBtns.forEach((b) => b.classList.toggle("on", b === btn));
        const { subify_settings = {} } = await br.storage.local.get("subify_settings");
        await br.storage.local.set({
          subify_settings: {
            ...subify_settings,
            translationTone: cfg.tone,
            displayMode: cfg.displayMode,
            karaokeEnabled: cfg.karaoke,
            vocalDirection: true
          }
        });
        paintStylePills(cfg.tone);
        if (toneSel && Array.from(toneSel.options).some((o) => o.value === cfg.tone)) toneSel.value = cfg.tone;
        const origChk = document.getElementById("subify-tab-original");
        if (origChk) origChk.checked = (cfg.displayMode === "dual");
        const karChk = document.getElementById("subify-tab-karaoke");
        if (karChk) karChk.checked = !!cfg.karaoke;
        if (vocalChk) vocalChk.checked = true;
        const t = await getActiveTabInfo();
        if (t && t.id) br.tabs.sendMessage(t.id, { type: "subify-target-language-changed" }).catch(() => {});
        flashToast(cfg.label);
      });
    });

    // D. Multi-Model Subify Server TTS Selector (/auth/audio.php?action=config)
    const ttsSel = document.getElementById("popup-subify-tts-model");
    const ttsPriceEl = document.getElementById("popup-subify-tts-price");
    if (ttsSel) {
      try {
        const [{ pd_settings = {} }, apiRes] = await Promise.all([
          br.storage.local.get("pd_settings"),
          br.runtime.sendMessage({ type: "subify-api", path: "/auth/audio.php?action=config" }).catch(() => null)
        ]);
        const j = apiRes && apiRes.json && apiRes.json.ok ? apiRes.json : null;
        const models = (j && Array.isArray(j.tts_models) && j.tts_models.length)
          ? j.tts_models.filter(Boolean)
          : ((j && j.tts_model) ? [String(j.tts_model)] : []);
        const prices = (j && j.tts_prices && typeof j.tts_prices === "object") ? j.tts_prices : {};
        const fallback1k = Number((j && (j.tts_toman_1k || j.toman_per_1k_chars)) || 0);
        const savedRaw = String(pd_settings.subifyTtsModel || "");
        const saved = (savedRaw && models.includes(savedRaw)) ? savedRaw : String((j && j.tts_model && models.includes(j.tts_model)) ? j.tts_model : (models[0] || ""));
        if (savedRaw && !models.includes(savedRaw)) {
          await br.storage.local.set({ pd_settings: { ...pd_settings, subifyTtsModel: saved } }).catch(() => {});
        }

        const paintPrice = (mId) => {
          if (!ttsPriceEl) return;
          const p = (mId in prices) ? Number(prices[mId]) : fallback1k;
          if (p === 0 && (mId in prices)) ttsPriceEl.textContent = "رایگان";
          else if (p > 0) ttsPriceEl.textContent = Math.round(p).toLocaleString("fa-IR") + " تومان / ۱K";
          else ttsPriceEl.textContent = "تعرفه سرور";
        };

        ttsSel.replaceChildren();
        if (!models.length) {
          const emptyOpt = document.createElement("option");
          emptyOpt.value = "";
          emptyOpt.textContent = "مدل TTS از پنل مدیریت دریافت نشد";
          ttsSel.appendChild(emptyOpt);
          ttsSel.disabled = true;
          if (ttsPriceEl) ttsPriceEl.textContent = "—";
          return;
        }
        ttsSel.disabled = false;
        Array.from(new Set(models.filter(Boolean))).forEach((mId) => {
          const opt = document.createElement("option");
          opt.value = mId;
          const p = (mId in prices) ? Number(prices[mId]) : fallback1k;
          opt.textContent = p === 0 && (mId in prices)
            ? (mId + " · رایگان")
            : (p > 0 ? (mId + " · " + Math.round(p).toLocaleString("fa-IR") + " ت/۱K") : mId);
          ttsSel.appendChild(opt);
        });
        if (saved && Array.from(ttsSel.options).some((o) => o.value === saved)) {
          ttsSel.value = saved;
        }
        paintPrice(ttsSel.value);

        ttsSel.addEventListener("change", async () => {
          const { pd_settings: curPd = {} } = await br.storage.local.get("pd_settings");
          await br.storage.local.set({ pd_settings: { ...curPd, subifyTtsModel: ttsSel.value } });
          paintPrice(ttsSel.value);
          flashToast("مدل صدای سرور روی " + ttsSel.value + " تنظیم شد ✓");
        });
      } catch (_) {}
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initV3Ux);
  } else {
    initV3Ux();
  }
})();


/* v4.1 Immersive Translate / Voxylio Popup Controller (Sub-views, Simple Mode, Live CTA & Service Picker) */
(function initV41PopupController() {
  const br = globalThis.browser || globalThis.chrome;
  const $ = (id) => document.getElementById(id);

  function showView(viewName) {
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.dataset.panel === viewName);
    });
    const st = $('sfySimpleModeChk');
    if (st && viewName !== 'simple') st.checked = false;
    if (viewName === 'style') {
      document.querySelector('.tab[data-tab="style"]')?.click();
    } else if (viewName === 'account') {
      document.querySelector('.tab[data-tab="account"]')?.click();
    }
  }

  function syncPrimaryCta() {
    const subChk = $('subify-popup-subtitle');
    const cta = $('sfyMainCta');
    const lbl = $('sfyMainCtaLabel');
    if (!subChk || !cta || !lbl) return;
    const on = !!subChk.checked;
    cta.setAttribute('aria-pressed', on ? 'true' : 'false');
    cta.classList.toggle('is-off', !on);
    const t = (s) => (window.SubifyUI && typeof SubifyUI.t === 'function' ? SubifyUI.t(s) : s);
    lbl.textContent = on ? t('زیرنویس فعال است') : t('زیرنویس خاموش');
  }

  function syncManualBtn() {
    const mChk = $('subify-manual-start');
    const mBtn = $('sfyManualIconBtn');
    const mLbl = $('sfyManualPillLabel');
    if (!mChk || !mBtn) return;
    const on = !!mChk.checked;
    mBtn.classList.toggle('is-on', on);
    mBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const t = (s) => (window.SubifyUI && typeof SubifyUI.t === 'function' ? SubifyUI.t(s) : s);
    if (mLbl) mLbl.textContent = on ? t('شروع: دستی ✓') : t('شروع: خودکار');
    mBtn.title = on ? t('شروع دستی روی هر ویدیو: فعال (فقط با کلیک شما)') : t('شروع دستی روی هر ویدیو: خاموش (ترجمه خودکار)');
  }

  async function boot() {
    // Wire main CTA -> toggles #subify-popup-subtitle cleanly
    $('sfyMainCta')?.addEventListener('click', () => {
      const subChk = $('subify-popup-subtitle');
      if (!subChk) return;
      subChk.checked = !subChk.checked;
      subChk.dispatchEvent(new Event('change', { bubbles: true }));
      syncPrimaryCta();
    });
    $('subify-popup-subtitle')?.addEventListener('change', syncPrimaryCta);
    setTimeout(syncPrimaryCta, 120);

    // Wire manual start icon button beside primary CTA
    $('sfyManualIconBtn')?.addEventListener('click', () => {
      const mChk = $('subify-manual-start');
      if (!mChk) return;
      mChk.checked = !mChk.checked;
      mChk.dispatchEvent(new Event('change', { bubbles: true }));
      syncManualBtn();
    });
    $('subify-manual-start')?.addEventListener('change', syncManualBtn);
    setTimeout(syncManualBtn, 160);

    // Wire Service quick selector (Subify Pro / Subify Lite / Personal Key)
    const srvSel = $('sfyQuickService');
    const syncServiceSelect = async () => {
      if (!srvSel) return;
      const { pd_settings = {} } = await br.storage.local.get('pd_settings').catch(() => ({}));
      const prov = pd_settings.subtitleProvider || 'subify';
      const mod = String(pd_settings.subifyModel || 'subify-pro').toLowerCase();
      if (prov === 'subify') {
        srvSel.value = mod === 'subify-lite' ? 'subify-lite' : 'subify-pro';
      } else {
        srvSel.value = prov;
      }
      // Fetch exact typical-movie prices for Pro/Lite directly so labels NEVER stay "..."
      try {
        const r = await br.runtime.sendMessage({ type: 'subify-api', path: '/sfy-translate.php?action=status' }).catch(() => null);
        const tiers = r && r.json && r.json.ok && Array.isArray(r.json.tiers) ? r.json.tiers : [];
        if (tiers.length && window.SubifyAiRoute && SubifyAiRoute.formatShortFilmPrice) {
          const lang = document.documentElement.lang || 'fa';
          tiers.forEach((t) => {
            const id = String(t && t.id || '').toLowerCase();
            const opt = srvSel.querySelector('option[value="' + id + '"]');
            if (opt) {
              const p = SubifyAiRoute.formatShortFilmPrice(t, lang);
              opt.textContent = (id === 'subify-lite' ? 'Subify Lite' : 'Subify Pro') + (p ? ' · ' + p : '');
            }
          });
        }
      } catch (_) {}
    };
    srvSel?.addEventListener('change', async () => {
      const val = srvSel.value;
      const { pd_settings = {} } = await br.storage.local.get('pd_settings').catch(() => ({}));
      if (val === 'subify-pro' || val === 'subify-lite') {
        const next = { ...pd_settings, subtitleProvider: 'subify', subifyModel: val };
        await br.storage.local.set({ pd_settings: next });
        if ($('popup-provider')) $('popup-provider').value = 'subify';
      } else {
        const next = { ...pd_settings, subtitleProvider: val };
        await br.storage.local.set({ pd_settings: next });
        if ($('popup-provider')) {
          $('popup-provider').value = val;
          $('popup-provider').dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    });
    void syncServiceSelect();

    // Wire Simple Mode toggle (Immersive Translate image_6f00ed.jpg)
    $('sfySimpleModeChk')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        if ($('sfySmSub') && $('subify-popup-subtitle')) $('sfySmSub').checked = $('subify-popup-subtitle').checked;
        if ($('sfySmDub') && $('subify-popup-dubbing')) $('sfySmDub').checked = $('subify-popup-dubbing').checked;
        if ($('sfySmManual') && $('subify-manual-start')) $('sfySmManual').checked = $('subify-manual-start').checked;
        if ($('sfySmVocal') && $('subify-vocal-dir')) $('sfySmVocal').checked = $('subify-vocal-dir').checked;
        showView('simple');
      } else {
        showView('main');
      }
    });
    $('sfySimpleSaveBtn')?.addEventListener('click', async () => {
      const applyChk = (srcId, dstId) => {
        const a = $(srcId), b = $(dstId);
        if (a && b && a.checked !== b.checked) {
          b.checked = a.checked;
          b.dispatchEvent(new Event('change', { bubbles: true }));
        }
      };
      applyChk('sfySmSub', 'subify-popup-subtitle');
      applyChk('sfySmDub', 'subify-popup-dubbing');
      applyChk('sfySmManual', 'subify-manual-start');
      applyChk('sfySmVocal', 'subify-vocal-dir');
      syncPrimaryCta();
      syncManualBtn();
      showView('main');
    });

    // Sync Dubbing Sub-view Master Switch <-> Main Dubbing Switch
    const syncDubSubSwitch = () => {
      const a = $('subify-popup-dubbing'), b = $('sfyDubSubSwitch');
      if (a && b) b.checked = !!a.checked;
    };
    $('sfyDubSubSwitch')?.addEventListener('change', (e) => {
      const a = $('subify-popup-dubbing');
      if (!a) return;
      a.checked = !!e.target.checked;
      a.dispatchEvent(new Event('change', { bubbles: true }));
    });
    $('subify-popup-dubbing')?.addEventListener('change', syncDubSubSwitch);
    setTimeout(syncDubSubSwitch, 140);

    // Wire sub-view navigation (Dubbing Controls, Style, More, Back buttons, Onboarding guide)
    $('sfyOpenDubPanel')?.addEventListener('click', () => {
      syncDubSubSwitch();
      if ($('dub-quick')) $('dub-quick').style.display = 'grid';
      showView('dubbing');
    });
    $('sfyOpenStyleView')?.addEventListener('click', () => showView('style'));
    $('sfyOpenMoreView')?.addEventListener('click', () => showView('account'));
    $('sfyOpenGuide')?.addEventListener('click', () => {
      const url = br.runtime.getURL('onboarding.html');
      br.tabs.create({ url }).catch(() => window.open(url, '_blank', 'noopener'));
    });
    document.querySelectorAll('[data-sfy-back="main"]').forEach((b) => {
      b.addEventListener('click', () => showView('main'));
    });

    // Keep dubbing controls button visible when dubbing is enabled
    const syncDubBtn = () => {
      const btn = $('sfyOpenDubPanel');
      if (btn) btn.hidden = false;
    };
    $('subify-popup-dubbing')?.addEventListener('change', syncDubBtn);
    syncDubBtn();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();

