// Subify first-run data disclosure and consent screen (popup, options and the other extension pages).
(() => {
  "use strict";
  const api = globalThis.browser || globalThis.chrome;
  const KEY = "subify_privacy_consent";
  const POLICY = "https://sub-ify.site/privacy";
  const T = {
    fa: { t: "پیش از شروع: داده‌هایت کجا می‌روند", p: "افزونه تا وقتی موافقت نکنی هیچ درخواستی به اینترنت نمی‌فرستد.",
      l: ["زیرنویس و متن کپشن ویدیو فقط وقتی «ترجمه» یا «دوبله» را بزنی فرستاده می‌شود، و فقط به سرویسی که خودت انتخاب کرده‌ای: generativelanguage.googleapis.com با کلید Gemini خودت، یا sub-ify.site با سرور Subify.",
        "خطوط ترجمه‌شده (متن اصلی و ترجمه، بدون کلید، صدا و اطلاعات حساب) برای کش مشترک ترجمه هم به sub-ify.site فرستاده می‌شود تا دیگران دوباره هزینه نکنند.",
        "کلید API فقط روی همین دستگاه در حافظهٔ محلی مرورگر می‌ماند و جز به سرویس صاحب همان کلید فرستاده نمی‌شود."],
      tel: "ارسال آمار ناشناس روزانهٔ مصرف به sub-ify.site (اختیاری)", pol: "Privacy Policy / حریم خصوصی", ok: "موافقم و ادامه", no: "الان نه", back: "برای استفاده از افزونه باید این اطلاعیه را بپذیری." },
    en: { t: "Before you start: where your data goes", p: "Until you agree, the extension sends no requests to the internet.",
      l: ["Video subtitles and caption text are sent only when you press Translate or Dub, and only to the service you chose: generativelanguage.googleapis.com with your own Gemini key, or sub-ify.site (Subify Server).",
        "Translated lines (original text and translation, never keys, audio or account details) are also added to Subify's shared translation cache on sub-ify.site, so others do not pay for the same video again.",
        "Your API key stays on this device in the browser's local storage and is sent only to the service that issued it."],
      tel: "Send anonymous daily usage counts to sub-ify.site (optional)", pol: "Privacy Policy / حریم خصوصی", ok: "I agree and continue", no: "Not now", back: "You need to accept this notice to use the extension." },
    ar: { t: "قبل أن تبدأ: إلى أين تذهب بياناتك", p: "لا ترسل الإضافة أي طلب إلى الإنترنت قبل موافقتك.",
      l: ["تُرسل ترجمات الفيديو ونصوص التسميات التوضيحية فقط عند الضغط على «ترجمة» أو «دبلجة»، وإلى الخدمة التي اخترتها فقط: generativelanguage.googleapis.com بمفتاح Gemini الخاص بك، أو sub-ify.site (خادم Subify).",
        "تُضاف الأسطر المترجمة (النص الأصلي والترجمة، دون المفاتيح أو الصوت أو بيانات الحساب) أيضاً إلى ذاكرة الترجمة المشتركة في sub-ify.site حتى لا يدفع الآخرون مقابل الفيديو نفسه مرة أخرى.",
        "يبقى مفتاح API على هذا الجهاز في التخزين المحلي للمتصفح ولا يُرسل إلا إلى الخدمة التي أصدرته."],
      tel: "إرسال إحصاءات استخدام يومية مجهولة إلى sub-ify.site (اختياري)", pol: "Privacy Policy / سياسة الخصوصية", ok: "أوافق وأتابع", no: "ليس الآن", back: "يجب قبول هذا الإشعار لاستخدام الإضافة." },
    es: { t: "Antes de empezar: adónde van tus datos", p: "Hasta que aceptes, la extensión no envía ninguna solicitud a internet.",
      l: ["Los subtítulos del vídeo y el texto de los subtítulos solo se envían cuando pulsas Traducir o Doblar, y solo al servicio que elegiste: generativelanguage.googleapis.com con tu propia clave de Gemini, o sub-ify.site (Subify Server).",
        "Las líneas traducidas (texto original y traducción, nunca claves, audio ni datos de cuenta) también se añaden a la caché compartida de traducciones de sub-ify.site, para que otros no paguen otra vez por el mismo vídeo.",
        "Tu clave de API se queda en este dispositivo, en el almacenamiento local del navegador, y solo se envía al servicio que la emitió."],
      tel: "Enviar a sub-ify.site recuentos de uso diarios anónimos (opcional)", pol: "Privacy Policy / Política de privacidad", ok: "Acepto y continúo", no: "Ahora no", back: "Necesitas aceptar este aviso para usar la extensión." },
    tr: { t: "Başlamadan önce: verilerin nereye gidiyor", p: "Sen kabul edene kadar eklenti internete hiçbir istek göndermez.",
      l: ["Videonun altyazıları ve başlık metni yalnızca Çevir veya Dublaj düğmesine bastığında ve yalnızca seçtiğin servise gönderilir: kendi Gemini anahtarınla generativelanguage.googleapis.com ya da sub-ify.site (Subify Server).",
        "Çevrilen satırlar (özgün metin ve çeviri; anahtar, ses ve hesap bilgisi asla) başkaları aynı video için tekrar ödemesin diye sub-ify.site üzerindeki ortak çeviri önbelleğine de eklenir.",
        "API anahtarın bu cihazda, tarayıcının yerel depolamasında kalır ve yalnızca onu veren servise gönderilir."],
      tel: "sub-ify.site'a anonim günlük kullanım sayıları gönder (isteğe bağlı)", pol: "Privacy Policy / Gizlilik Politikası", ok: "Kabul ediyorum, devam et", no: "Şimdi değil", back: "Eklentiyi kullanmak için bu bildirimi kabul etmelisin." },
    fr: { t: "Avant de commencer : où vont vos données", p: "Tant que vous n'avez pas accepté, l'extension n'envoie aucune requête sur internet.",
      l: ["Les sous-titres de la vidéo et le texte des légendes ne sont envoyés que lorsque vous cliquez sur Traduire ou Doubler, et uniquement au service que vous avez choisi : generativelanguage.googleapis.com avec votre propre clé Gemini, ou sub-ify.site (Subify Server).",
        "Les lignes traduites (texte d'origine et traduction, jamais les clés, l'audio ni les données de compte) sont aussi ajoutées au cache de traduction partagé de sub-ify.site, pour que d'autres ne paient pas deux fois la même vidéo.",
        "Votre clé API reste sur cet appareil, dans le stockage local du navigateur, et n'est envoyée qu'au service qui l'a émise."],
      tel: "Envoyer à sub-ify.site des compteurs d'usage quotidiens anonymes (facultatif)", pol: "Privacy Policy / Politique de confidentialité", ok: "J'accepte et je continue", no: "Pas maintenant", back: "Vous devez accepter cet avis pour utiliser l'extension." },
    de: { t: "Bevor es losgeht: wohin deine Daten gehen", p: "Bis du zustimmst, sendet die Erweiterung keine Anfragen ins Internet.",
      l: ["Videountertitel und Untertiteltext werden nur gesendet, wenn du auf Übersetzen oder Synchronisieren klickst, und nur an den Dienst, den du gewählt hast: generativelanguage.googleapis.com mit deinem eigenen Gemini-Schlüssel oder sub-ify.site (Subify Server).",
        "Übersetzte Zeilen (Originaltext und Übersetzung, nie Schlüssel, Audio oder Kontodaten) kommen außerdem in den gemeinsamen Übersetzungscache auf sub-ify.site, damit andere nicht erneut für dasselbe Video zahlen.",
        "Dein API-Schlüssel bleibt auf diesem Gerät im lokalen Speicher des Browsers und wird nur an den Dienst gesendet, der ihn ausgestellt hat."],
      tel: "Anonyme tägliche Nutzungszahlen an sub-ify.site senden (optional)", pol: "Privacy Policy / Datenschutzerklärung", ok: "Zustimmen und weiter", no: "Jetzt nicht", back: "Du musst diesen Hinweis akzeptieren, um die Erweiterung zu nutzen." }
  };
  const lang = () => {
    let l = "";
    try { l = localStorage.getItem("subify_popup_language") || localStorage.getItem("subify_ui_language") || ""; } catch (_) {}
    if (!T[l]) l = /^fa/i.test(navigator.language || "") ? "fa" : "en";
    return l;
  };
  const el = (tag, css, text) => { const n = document.createElement(tag); if (css) n.style.cssText = css; if (text != null) n.textContent = text; return n; };
  function detectTheme() {
    const dt = document.documentElement.dataset.theme;
    if (dt === "light" || dt === "dark") return dt;
    try {
      const s = localStorage.getItem("subify_theme");
      if (s === "light" || s === "dark") return s;
    } catch (_) {}
    return "dark";
  }
  function show(themeHint) {
    const l = lang(), s = T[l], rtl = l === "fa" || l === "ar";
    const isLight = (themeHint || detectTheme()) === "light";
    const bg = isLight ? "#FFFDF5" : "#1F1F26";
    const cardBg = isLight ? "#FFFFFF" : "#2C2C36";
    const ink = isLight ? "#000000" : "#FFFDF5";
    const wrap = el("div",
      `position:fixed;inset:0;z-index:2147483647;background:${bg};display:flex;align-items:center;justify-content:center;overflow:auto;padding:12px;font:500 12.5px/1.6 'VazirUI','Vazirmatn','Inter',system-ui,sans-serif;color:${ink}`
    );
    wrap.dir = rtl ? "rtl" : "ltr";
    wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true"); wrap.setAttribute("aria-label", s.t);
    const card = el("div",
      `max-width:480px;width:100%;background:${cardBg};border:3px solid #000000;border-radius:10px;box-shadow:6px 6px 0 0 #000000;padding:16px;display:grid;gap:10px`
    );
    const badge = el("span",
      "justify-self:start;padding:2px 10px;border:2px solid #000000;border-radius:999px;background:#B8F35B;color:#000000;font-size:11px;font-weight:800;box-shadow:2px 2px 0 0 #000000;transform:rotate(-2deg)",
      "SUBIFY · PRIVACY"
    );
    card.appendChild(badge);
    card.appendChild(el("h2", `margin:0;font-size:16px;font-weight:800;line-height:1.35;color:${ink}`, s.t));
    card.appendChild(el("p", `margin:0;font-size:12px;font-weight:600;opacity:0.78;color:${ink}`, s.p));
    const ul = el("ul", "margin:0;padding:0;list-style:none;display:grid;gap:7px");
    s.l.forEach((x) => {
      const li = el("li", `padding:8px 10px;border:2px solid #000000;border-radius:8px;background:${bg};color:${ink};font-size:11.8px;line-height:1.55`, x);
      ul.appendChild(li);
    });
    card.appendChild(ul);
    const lab = el("label", `display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:2px solid #000000;border-radius:8px;background:${bg};cursor:pointer;font-size:11.8px;font-weight:700;color:${ink}`);
    const cb = el("input"); cb.type = "checkbox"; cb.style.cssText = "margin-top:2px;flex:none;width:16px;height:16px;accent-color:#000000;cursor:pointer";
    lab.appendChild(cb); lab.appendChild(el("span", "", s.tel));
    card.appendChild(lab);
    const link = el("a", "justify-self:start;display:inline-block;padding:3px 9px;border:2px solid #000000;border-radius:7px;background:#5B8CFF;color:#000000;font-size:11.5px;font-weight:800;text-decoration:none;box-shadow:2px 2px 0 0 #000000", s.pol);
    link.href = POLICY; link.target = "_blank"; link.rel = "noopener noreferrer";
    card.appendChild(link);
    const note = el("div", "display:none;padding:7px 10px;border:2px solid #000000;border-radius:8px;background:#FF6B9D;color:#000000;font-size:11.8px;font-weight:800", s.back);
    card.appendChild(note);
    const row = el("div", "display:flex;gap:8px;margin-top:2px");
    const ok = el("button", "flex:1;min-height:40px;padding:0 12px;border:3px solid #000000;border-radius:10px;background:#FFD23F;color:#000000;font:inherit;font-size:12.5px;font-weight:800;box-shadow:4px 4px 0 0 #000000;cursor:pointer;transition:transform 80ms ease,box-shadow 80ms ease", s.ok);
    const no = el("button", `min-height:40px;padding:0 14px;border:3px solid #000000;border-radius:10px;background:${bg};color:${ink};font:inherit;font-size:12.5px;font-weight:800;box-shadow:3px 3px 0 0 #000000;cursor:pointer;transition:transform 80ms ease,box-shadow 80ms ease`, s.no);
    ok.type = no.type = "button";
    const pressFx = (btn, sh) => {
      btn.addEventListener("pointerdown", () => { btn.style.transform = `translate(${sh}px,${sh}px)`; btn.style.boxShadow = "0 0 0 0 #000000"; });
      const reset = () => { btn.style.transform = ""; btn.style.boxShadow = `${sh}px ${sh}px 0 0 #000000`; };
      btn.addEventListener("pointerup", reset); btn.addEventListener("pointerleave", reset);
    };
    pressFx(ok, 4); pressFx(no, 3);
    ok.onclick = async () => {
      try { await api.storage.local.set({ [KEY]: { v: 1, at: Date.now(), telemetry: cb.checked } }); } catch (_) {}
      wrap.remove();
      location.reload();
    };
    no.onclick = () => { note.style.display = "block"; if (/popup\.html/.test(location.pathname)) setTimeout(() => window.close(), 900); };
    row.appendChild(ok); row.appendChild(no); card.appendChild(row);
    wrap.appendChild(card);
    (document.body || document.documentElement).appendChild(wrap);
    ok.focus();
  }
  async function init() {
    let c = null, th = null;
    try {
      const got = await api.storage.local.get([KEY, "subify_theme"]);
      c = got[KEY]; th = got.subify_theme;
    } catch (_) {}
    if (!(c && Number(c.v) >= 1)) show(th);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
