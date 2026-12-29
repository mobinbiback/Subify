(function (root) {
  "use strict";

  var LANG_NAMES = {
    fa: "Persian (Farsi)", en: "English", ar: "Arabic", tr: "Turkish",
    es: "Spanish", de: "German", fr: "French", pt: "Portuguese",
    ru: "Russian", hi: "Hindi", zh: "Chinese", ja: "Japanese", ko: "Korean", it: "Italian"
  };

  var LANG_BCP47 = {
    fa: "fa-IR", en: "en-US", ar: "ar-XA", tr: "tr-TR",
    es: "es-ES", de: "de-DE", fr: "fr-FR", pt: "pt-BR",
    ru: "ru-RU", hi: "hi-IN", zh: "zh-CN", ja: "ja-JP", ko: "ko-KR", it: "it-IT"
  };

  var LANG_NATIVE_LOCK = {
    fa: "زبان خروجی اجباری: فقط و فقط فارسی (fa-IR). کل ترجمه و صدا باید به زبان فارسی طبیعی باشد و هرگز به فرانسوی، عربی، انگلیسی یا زبان دیگری صحبت نکن.",
    en: "MANDATORY OUTPUT LANGUAGE: English (en-US) ONLY.",
    ar: "لغة الإخراج الإجبارية: العربية (ar-XA) فقط.",
    tr: "ZORUNLU ÇIKIŞ DİLİ: Yalnızca Türkçe (tr-TR).",
    es: "IDIOMA DE SALIDA OBLIGATORIO: Español (es-ES) SOLAMENTE.",
    fr: "LANGUE DE SORTIE OBLIGATOIRE : Français (fr-FR) UNIQUEMENT.",
    de: "VERPFLICHTENDE AUSGABESPRACHE: Nur Deutsch (de-DE)."
  };

  var PROFILES = {
    movies: {
      id: "movies",
      scene: "cinema",
      serverTone: "expressive",
      faRules:
        "STYLE (Movies & Series — Cinematic Colloquial Persian):\n" +
        "- Translate into 100% natural, vivid, spoken conversational Persian (محاوره‌ای روان مثل دوبله حرفه‌ای: می‌خوای، نمی‌شه، ببین، بذار، چطوره، واقعا؟).\n" +
        "- STRICTLY FORBIDDEN: stiff, bookish, or robotic phrasing (NEVER write «می‌باشد»، «خواهد بود»، «می‌گردد»، «زیرا که»، «به جهت»، «اقدام به»).\n" +
        "- Preserve emotional punch, slang, humor, tension, warmth, and natural spoken cadence for subtitles and dubbing.",
      enRules:
        "STYLE (Movies & Series): Use vivid, natural spoken dialogue with authentic emotional punch and concise subtitle rhythm. Never sound stiff or textbook-like.",
      ttsDir:
        "Perform like a top cinema dubbing voice actor: emotionally alive, natural spoken cadence, authentic pauses and breath.",
      s2sDir:
        "Act as an elite film & series dubbing actor. Translate into natural, vivid spoken colloquial language (never stiff or bookish), mirroring every emotional shift, warmth, urgency, and pause of the speaker."
    },
    podcast: {
      id: "podcast",
      scene: "podcast",
      serverTone: "warm",
      faRules:
        "STYLE (YouTube, Reels & Podcasts — Modern Conversational Persian):\n" +
        "- Use friendly, modern, energetic spoken Persian (لحن صمیمی، امروزی و پرانرژی مثل یک مجری یا یوتیوبر حرفه‌ای).\n" +
        "- Avoid dry, formal, or literary expressions; keep lines punchy and conversational.",
      enRules:
        "STYLE (YouTube & Podcast): Use warm, modern, engaging conversational phrasing with punchy pacing and friendly energy.",
      ttsDir:
        "Speak like a charismatic podcast host or YouTuber: warm, lively, crisp articulation, friendly conversational rhythm.",
      s2sDir:
        "Act as a charismatic podcast & YouTube dubbing voice. Translate into lively, friendly spoken language (never formal or robotic), keeping the exact energy and humor of the speaker."
    },
    doc: {
      id: "doc",
      scene: "documentary",
      serverTone: "narrator",
      faRules:
        "STYLE (Documentary & Narration — Captivating Persian Narrator):\n" +
        "- Use fluent, dignified, resonant Persian narration (لحن راوی مستندهای حرفه‌ای: خوش‌آهنگ، پرصلابت و گوش‌نواز، نه خشک و اداری).\n" +
        "- Maintain smooth storytelling cadence suited for voice-over narration.",
      enRules:
        "STYLE (Documentary): Use smooth, authoritative, captivating storytelling narration with clear cadence.",
      ttsDir:
        "Deliver like a master documentary narrator: calm authority, rich resonance, deliberate pacing, clear pauses at punctuation.",
      s2sDir:
        "Act as a master documentary narrator. Translate with captivating, dignified, fluent storytelling flow, matching the dramatic pacing of the original."
    },
    edu: {
      id: "edu",
      scene: "education",
      serverTone: "clear",
      faRules:
        "STYLE (Educational & Technical — Articulate Instructor Persian):\n" +
        "- Use clear, approachable, articulate Persian like a skilled instructor (روان و دقیق مثل مدرس مسلط، نه کتابی خشک و نه بیش از حد کوچه‌بازاری).\n" +
        "- Keep essential technical, programming, scientific, or domain terms accurate.",
      enRules:
        "STYLE (Educational & Technical): Use clear, articulate, approachable instructor phrasing while keeping essential technical terminology accurate.",
      ttsDir:
        "Speak like an engaging, clear instructor: crisp clarity, encouraging tone, clean emphasis on key concepts.",
      s2sDir:
        "Act as an articulate, engaging instructor. Translate clearly and naturally while preserving accurate technical terminology."
    },
    general: {
      id: "general",
      scene: "general",
      serverTone: "natural",
      faRules:
        "STYLE (General — Clean Natural Persian):\n" +
        "- Use clean, smooth, natural everyday Persian (سلیس، طبیعی و خوش‌خوان؛ بدون لحن خشک ماشینی یا ترجمه تحت‌اللفظی).",
      enRules:
        "STYLE (General): Use clean, smooth, natural everyday language without literal stiffness.",
      ttsDir:
        "Read clearly and naturally with warm human intonation, smooth phrasing, and natural pauses.",
      s2sDir:
        "Translate smoothly and naturally into everyday spoken language with warm human intonation."
    }
  };

  function normalizeStyle(tone) {
    var t = String(tone || "").trim().toLowerCase();
    if (PROFILES[t]) return t;
    if (t === "friendly" || t === "slang") return "movies";
    if (t === "academic") return "edu";
    if (t === "formal") return "doc";
    return "movies";
  }

  function getProfile(tone) {
    return PROFILES[normalizeStyle(tone)] || PROFILES.movies;
  }

  function buildStyleRules(tone, targetLang, vocalDir) {
    var raw = String(tone || "auto").trim().toLowerCase();
    if (raw === "formal") {
      return "Override the speaker's natural register: render every line in polite, respectful, fluent formal language without robotic stiffness.\n";
    }
    if (raw === "academic") {
      return "Render every line in precise, articulate academic language with accurate disciplinary terminology and zero slang.\n";
    }
    var prof = getProfile(raw === "auto" ? "movies" : raw);
    var code = String(targetLang || "fa").split("-")[0].toLowerCase();
    var rules = (code === "fa") ? prof.faRules : prof.enRules;
    if (vocalDir !== false && code === "fa") {
      rules += "\n- Keep spoken rhythm natural so the line sounds authentic both as a subtitle and when read aloud by AI dubbing.";
    }
    return rules + "\n";
  }

  function polishPersianForSpeech(text, enabled) {
    var s = String(text || "").replace(/\s+/g, " ").trim();
    if (!s || enabled === false) return s;
    if (!/[\u0600-\u06FF]/.test(s)) return s;
    s = s
      .replace(/\s*[-–—]\s*/g, "، ")
      .replace(/\s+([،؛؟!.,])/g, "$1")
      .replace(/([،؛؟!])([^\s»"'\])])/g, "$1 $2")
      .replace(/\.{2,}/g, "… ")
      .replace(/\s+/g, " ")
      .trim();
    var pairs = [
      [/(^|[\s،؛(«])می\s+شه(?=[\s،؛؟!.»)]|$)/g, "$1می‌شه"],
      [/(^|[\s،؛(«])نمی\s+شه(?=[\s،؛؟!.»)]|$)/g, "$1نمی‌شه"],
      [/(^|[\s،؛(«])می\s+خوام(?=[\s،؛؟!.»)]|$)/g, "$1می‌خوام"],
      [/(^|[\s،؛(«])می\s+خوای(?=[\s،؛؟!.»)]|$)/g, "$1می‌خوای"],
      [/(^|[\s،؛(«])می\s+دونی(?=[\s،؛؟!.»)]|$)/g, "$1می‌دونی"],
      [/(^|[\s،؛(«])نمی\s+دونم(?=[\s،؛؟!.»)]|$)/g, "$1نمی‌دونم"],
      [/(^|[\s،؛(«])به\s+نظرم(?=[\s،؛؟!.»)]|$)/g, "$1به‌نظرم"],
      [/(^|[\s،؛(«])در\s+واقع(?=[\s،؛؟!.»)]|$)/g, "$1در واقع،"]
    ];
    for (var i = 0; i < pairs.length; i++) s = s.replace(pairs[i][0], pairs[i][1]);
    return s;
  }

  function buildTtsPrompt(text, tone, gender, targetLang, vocalDir) {
    var code = String(targetLang || "fa").split("-")[0].toLowerCase();
    var targetName = LANG_NAMES[code] || "Persian (Farsi)";
    var prof = getProfile(tone);
    var spoken = (code === "fa") ? polishPersianForSpeech(text, vocalDir !== false) : String(text || "").trim();
    var voiceCue = gender === "female"
      ? "Deliver with a natural, expressive female dubbing voice."
      : "Deliver with a natural, expressive male dubbing voice.";
    var lines = [
      "Voice Direction: " + prof.ttsDir,
      voiceCue
    ];
    if (code === "fa" && vocalDir !== false) {
      lines.push("Persian Delivery: Use native Iranian Persian prosody — accurate kasreh-ye ezafeh (کسره اضافه), accurate short vowels (فتحه/کسره/ضمه), natural non-bookish flow, and subtle pauses at commas and ellipses.");
    }
    lines.push("Speak ONLY the exact " + targetName + " line below with no intro or commentary:\n" + spoken);
    return lines.join("\n");
  }

  function buildLiveSystemPrompt(tone, targetLang, vocalDir) {
    var code = String(targetLang || "fa").split("-")[0].toLowerCase();
    var targetName = LANG_NAMES[code] || "Persian (Farsi)";
    var bcp = LANG_BCP47[code] || "fa-IR";
    var prof = getProfile(tone);
    var out = [
      "STRICT MANDATORY OUTPUT LANGUAGE: " + targetName + " (" + bcp + ") ONLY. Translate ALL incoming speech exclusively into " + targetName + ". NEVER switch to French, Spanish, Arabic, English, or any other language.",
      LANG_NATIVE_LOCK[code] || "",
      prof.s2sDir
    ];
    if (code === "fa") {
      out.push(
        "PERSIAN DELIVERY RULES:",
        "- Speak natural, authentic Iranian Persian (never robotic or bookish like «می‌باشد» or «خواهد بود» unless Documentary).",
        "- Pronounce Persian kasreh-ye ezafeh and vowel stresses naturally like a native dubbing actor.",
        "- Output ONLY the spoken Persian translation with zero intro or extra commentary."
      );
    }
    if (vocalDir !== false) {
      out.push("Preserve the speaker's exact emotional tone (warmth, excitement, surprise, seriousness, humor, urgency), cadence, and pauses.");
    }
    return out.filter(Boolean).join("\n");
  }

  function getServerStyleMeta(tone) {
    var prof = getProfile(tone);
    return { tone: prof.serverTone, scene: prof.scene };
  }

  function parseTimestamp(str) {
    var m = String(str || "").trim().match(/(?:(\d{1,2}):)?(\d{2}):(\d{2})[,.](\d{3})/);
    if (!m) return 0;
    return (Number(m[1] || 0) * 3600) + (Number(m[2] || 0) * 60) + Number(m[3]) + (Number(m[4]) / 1000);
  }

  function parseSubtitleFile(raw) {
    var txt = String(raw || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var blocks = txt.split(/\n{2,}/);
    var cues = [];
    for (var i = 0; i < blocks.length; i++) {
      var lines = blocks[i].split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
      if (!lines.length) continue;
      if (/^(WEBVTT|NOTE|STYLE|REGION|Kind:|Language:)/i.test(lines[0])) continue;
      var tIdx = -1;
      for (var j = 0; j < lines.length; j++) {
        if (lines[j].indexOf("-->") !== -1) { tIdx = j; break; }
      }
      if (tIdx === -1) continue;
      var parts = lines[tIdx].split("-->");
      var start = parseTimestamp(parts[0]);
      var endRaw = String(parts[1] || "").trim().split(/\s+/)[0];
      var end = parseTimestamp(endRaw);
      var body = lines.slice(tIdx + 1).join(" ")
        .replace(/<[^>]+>/g, "")
        .replace(/\{\\[^}]+\}/g, "")
        .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ").trim();
      if (!body) continue;
      if (end <= start) end = start + 2.2;
      cues.push({
        id: "custom-" + i + "-" + Math.round(start * 1000),
        start: start,
        end: end,
        text: body
      });
    }
    return cues;
  }

  function isMostlyPersian(text) {
    var s = String(text || "").replace(/[^a-zA-Z\u0600-\u06FF]/g, "");
    if (!s.length) return false;
    return ((s.match(/[\u0600-\u06FF]/g) || []).length / s.length) > 0.55;
  }

  root.SubifyStyleDirector = {
    PROFILES: PROFILES,
    LANG_BCP47: LANG_BCP47,
    normalizeStyle: normalizeStyle,
    getProfile: getProfile,
    buildStyleRules: buildStyleRules,
    polishPersianForSpeech: polishPersianForSpeech,
    buildTtsPrompt: buildTtsPrompt,
    buildLiveSystemPrompt: buildLiveSystemPrompt,
    getServerStyleMeta: getServerStyleMeta,
    parseSubtitleFile: parseSubtitleFile,
    isMostlyPersian: isMostlyPersian
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
