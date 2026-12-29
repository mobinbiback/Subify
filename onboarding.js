(function () {
  "use strict";
  const br = globalThis.browser || globalThis.chrome;
  const TOTAL = 4;
  let step = 1;
  let uiLang = "fa";

  const PACK = {
    fa: {
      dir: "rtl", brand: "سابیفای", themeBtn: "تغییر تم", skip: "رد شدن ✕",
      marquee: ["★ زیرنویس دوزبانه یوتیوب", "★ دوبله صوتی هوش مصنوعی", "★ گفتار به متن ← دوبله", "★ دیکشنری تک‌کلمه + گرامر", "★ جزوه و آزمون ۴گزینه‌ای", "★ ترجمه صفحه وب"],
      stepFmt: (s) => `مرحله ${s} از ${TOTAL}`,
      prev: "مرحله قبل", next: "مرحله بعد ←", finish: "پایان و بستن",
      s1TitleA: "زبان و موتور", s1TitleB: "را انتخاب کن",
      s1Desc: "تنظیمات همین لحظه ذخیره می‌شود و هر زمان از پاپ‌آپ یا صفحه تنظیمات قابل تغییر است.",
      targetLabel: "زبان مقصد ترجمه", engineLabel: "موتور ترجمه",
      engSrvTitle: "Subify Server (پیشنهادی · بدون کلید)",
      engSrvDesc: "بدون نیاز به VPN و کلید API؛ دو مدل Subify Pro و Subify Lite با پرداخت دقیق به‌اندازه مصرف.",
      engByokTitle: "کلید شخصی API (BYOK)",
      engByokDesc: "اتصال مستقیم با کلید شخصی Gemini، OpenRouter، OpenAI یا سرویس سفارشی شما.",
      s2TitleA: "زیرنویس دوزبانه +", s2TitleHl: "دیکشنری لمسی",
      s2Desc: "روی یکی از کلمه‌های انگلیسی زیر کلیک کن تا ببینی دیکشنری تک‌کلمه چطور حین تماشا معنی و تلفظ را نشان می‌دهد.",
      demoBar: "YouTube · پیش‌نمایش تعاملی سابیفای", dualBtn: "دوزبانه", singleBtn: "فقط ترجمه",
      demoTrans: "تداوم همیشه از شدتِ مقطعی قوی‌تره",
      wordPrompt: "روی یک کلمه انگلیسی بزن تا معنی و تلفظش را ببینی",
      dict: { Consistency: "تداوم، پیوستگی · /kənˈsɪs.tən.si/", beats: "غلبه می‌کند · /biːts/", intensity: "شدت، فشار زیاد · /ɪnˈten.sə.ti/", every: "هر · /ˈev.ri/", single: "تک‌تک · /ˈsɪŋ.ɡəl/", time: "بار، دفعه · /taɪm/" },
      s3TitleHl: "دوبله هوشمند", s3TitleB: "و گفتار به متن",
      s3Desc: "هنگام پخش صدای دوبله، صدای اصلی ویدیو نرم کم می‌شود تا موسیقی پس‌زمینه باقی بماند. اگر ویدیو زیرنویس نداشت، سابیفای صدا را مستقیم به متن و سپس دوبله تبدیل می‌کند.",
      dubVoiceBar: "صدای دوبله", origVoiceBar: "صدای اصلی ویدیو",
      manualTitle: "شروع دستی روی هر ویدیو (صرفه‌جویی اعتبار)",
      manualDesc: "اگر روشن باشد، تا زمانی که خودت نزنی ویدیوهای جدید خودکار ترجمه نمی‌شوند.",
      s4TitleA: "همه‌چیز", s4TitleHl: "آماده است!",
      s4Desc: "آیکون سابیفای را در نوار بالای مرورگر پین (Pin) کن تا همیشه با یک کلیک در دسترس باشد.",
      f1T: "ترجمه صفحه وب", f1D: "کل متن سایت‌های خارجی را با یک کلیک دوزبانه یا ترجمه‌شده بخوان.",
      f2T: "مرکز یادگیری و مرور لغت", f2D: "لغت‌های ذخیره‌شده، گرامر، نقش‌آفرینی و تمرین تلفظ یک‌جا.",
      f3T: "جزوه و آزمون هوشمند", f3D: "خلاصه سرفصل‌بندی‌شده، واژگان کلیدی و آزمون ۴گزینه‌ای از ویدیو.",
      f4T: "وب‌اپ سابیفای (SRT و موبایل)", f4D: "ترجمه فایل زیرنویس SRT/VTT و دوبله آنلاین بدون نصب روی موبایل.",
      btnYt: "شروع روی یوتیوب", btnWeb: "باز کردن وب‌اپ", btnOpt: "تنظیمات کامل"
    },
    en: {
      dir: "ltr", brand: "Subify", themeBtn: "Theme", skip: "Skip ✕",
      marquee: ["★ Bilingual YouTube Subtitles", "★ AI Voice Dubbing", "★ Speech-to-Text → Dub", "★ 1-Click Word Dictionary", "★ AI Study Pack & Quiz", "★ Web Page Translation"],
      stepFmt: (s) => `Step ${s} of ${TOTAL}`,
      prev: "Back", next: "Next Step →", finish: "Finish & Close",
      s1TitleA: "Choose your", s1TitleB: "language & engine",
      s1Desc: "Your choices save instantly and can be changed anytime from the popup or settings.",
      targetLabel: "Target Translation Language", engineLabel: "Translation Engine",
      engSrvTitle: "Subify Server (Recommended · Zero Setup)",
      engSrvDesc: "No API key needed; choose Subify Pro or Subify Lite with transparent pay-as-you-go billing.",
      engByokTitle: "Personal API Key (BYOK)",
      engByokDesc: "Connect your own Gemini, OpenRouter, OpenAI, or Custom OpenAI-compatible API key.",
      s2TitleA: "Bilingual Subtitles +", s2TitleHl: "Tap Dictionary",
      s2Desc: "Click any English word below to preview how 1-click definitions and pronunciation work while watching.",
      demoBar: "YouTube · Interactive Subify Preview", dualBtn: "Bilingual", singleBtn: "Translation only",
      demoTrans: "Consistency always outperforms short bursts of intensity.",
      wordPrompt: "Click any word above to see its meaning & IPA",
      dict: { Consistency: "Steady adherence · /kənˈsɪs.tən.si/", beats: "Outperforms, defeats · /biːts/", intensity: "High force or effort · /ɪnˈten.sə.ti/", every: "Each and all · /ˈev.ri/", single: "One individual · /ˈsɪŋ.ɡəl/", time: "Occasion, instance · /taɪm/" },
      s3TitleHl: "AI Voice Dubbing", s3TitleB: "& Speech-to-Text",
      s3Desc: "Subify smoothly ducks the original video audio while speaking the translation. For videos without captions, one click converts speech to text and dubs automatically.",
      dubVoiceBar: "AI Dubbed Voice", origVoiceBar: "Original Audio",
      manualTitle: "Manual start per video (save balance)",
      manualDesc: "When enabled, new videos will not auto-translate until you click Start.",
      s4TitleA: "You're all", s4TitleHl: "set to go!",
      s4Desc: "Pin the Subify icon to your browser toolbar so it is always one click away.",
      f1T: "Web Page Translation", f1D: "Read any foreign article side-by-side or fully translated in one click.",
      f2T: "Learning Center & SRS", f2D: "Saved words, grammar explanations, roleplay, and pronunciation practice.",
      f3T: "AI Study Pack & Quiz", f3D: "Timestamped study notes, key terms, and interactive 4-option quizzes.",
      f4T: "Subify Web App (SRT & Mobile)", f4D: "Translate SRT/VTT files and dub videos online with no install.",
      btnYt: "Try on YouTube", btnWeb: "Open Web App", btnOpt: "Full Settings"
    },
    ar: {
      dir: "rtl", brand: "سوبيفاي", themeBtn: "المظهر", skip: "تخطي ✕",
      marquee: ["★ ترجمة يوتيوب ثنائية اللغة", "★ دبلجة صوتية بالذكاء الاصطناعي", "★ تحويل الكلام لنص ← دبلجة", "★ قاموس فوري بضغطة", "★ ملخص واختبار ذكي", "★ ترجمة صفحات الويب"],
      stepFmt: (s) => `الخطوة ${s} من ${TOTAL}`,
      prev: "السابق", next: "التالي ←", finish: "إنهاء وإغلاق",
      s1TitleA: "اختر لغة ومحرك", s1TitleB: "الخاص بك",
      s1Desc: "تُحفظ الإعدادات فوراً ويمكن تغييرها في أي وقت من الإضافة أو الإعدادات.",
      targetLabel: "لغة الترجمة المستهدفة", engineLabel: "محرك الترجمة",
      engSrvTitle: "Subify Server (موصى به · بدون مفتاح)",
      engSrvDesc: "بدون مفتاح API؛ استخدم Subify Pro أو Subify Lite بالدفع حسب الاستخدام الفعلي.",
      engByokTitle: "مفتاح API شخصي (BYOK)",
      engByokDesc: "ربط مباشر بمفتاح Gemini أو OpenRouter أو OpenAI أو مزود مخصص.",
      s2TitleA: "ترجمة ثنائية +", s2TitleHl: "قاموس فوري",
      s2Desc: "اضغط على أي كلمة إنجليزية أدناه لتجربة القاموس الفوري والنطق أثناء المشاهدة.",
      demoBar: "YouTube · معاينة تفاعلية لسوبيفاي", dualBtn: "ثنائي اللغة", singleBtn: "الترجمة فقط",
      demoTrans: "الاستمرارية تتفوق دائماً على الحماس المؤقت",
      wordPrompt: "اضغط على أي كلمة أعلاه لعرض معناها ونطقها",
      dict: { Consistency: "الاستمرارية، الثبات · /kənˈsɪs.tən.si/", beats: "يتغلب على · /biːts/", intensity: "الشدة، الحدة · /ɪnˈten.sə.ti/", every: "كل · /ˈev.ri/", single: "واحد، مفرد · /ˈsɪŋ.ɡəl/", time: "مرة، وقت · /taɪm/" },
      s3TitleHl: "الدبلجة الذكية", s3TitleB: "وتحويل الكلام لنص",
      s3Desc: "يخفض سوبيفاي صوت الفيديو الأصلي بنعومة أثناء نطق الترجمة. وإذا لم تتوفر ترجمة للفيديو، يحوّل الصوت إلى نص ثم يدبلجه تلقائياً.",
      dubVoiceBar: "صوت الدبلجة", origVoiceBar: "الصوت الأصلي",
      manualTitle: "بدء يدوي لكل فيديو (توفير الرصيد)",
      manualDesc: "عند التفعيل، لن تبدأ الترجمة تلقائياً في الفيديوهات الجديدة إلا عند الضغط.",
      s4TitleA: "كل شيء", s4TitleHl: "جاهز الآن!",
      s4Desc: "ثبّت أيقونة سوبيفاي في شريط المتصفح لتكون بضغطة واحدة دائماً.",
      f1T: "ترجمة صفحات الويب", f1D: "اقرأ المقالات الأجنبية بلغتين أو مترجمة بالكامل بضغطة واحدة.",
      f2T: "مركز التعلم والمفردات", f2D: "الكلمات المحفوظة، القواعد، لعب الأدوار وتدريب النطق في مكان واحد.",
      f3T: "ملخص واختبار ذكي", f3D: "ملخص مقسم بالتوقيت ومفردات واختبار تفاعلي من الفيديو.",
      f4T: "تطبيق الويب (SRT والجوال)", f4D: "ترجمة ملفات SRT/VTT ودبلجة الفيديو أونلاين بدون تثبيت.",
      btnYt: "ابدأ على يوتيوب", btnWeb: "افتح تطبيق الويب", btnOpt: "الإعدادات الكاملة"
    },
    tr: {
      dir: "ltr", brand: "Subify", themeBtn: "Tema", skip: "Atla ✕",
      marquee: ["★ Çift Dilli YouTube Altyazısı", "★ AI Sesli Dublaj", "★ Sesten Metne → Dublaj", "★ Tek Tıkla Sözlük", "★ Özet ve Test", "★ Web Sayfası Çevirisi"],
      stepFmt: (s) => `Adım ${s} / ${TOTAL}`,
      prev: "Geri", next: "İleri →", finish: "Bitir ve Kapat",
      s1TitleA: "Dil ve motorunu", s1TitleB: "seç",
      s1Desc: "Ayarların anında kaydedilir ve istediğin zaman değiştirilebilir.",
      targetLabel: "Hedef Çeviri Dili", engineLabel: "Çeviri Motoru",
      engSrvTitle: "Subify Server (Önerilen · Anahtarsız)", engSrvDesc: "API anahtarı gerekmez; Subify Pro veya Lite ile kullandığın kadar öde.",
      engByokTitle: "Kişisel API Anahtarı (BYOK)", engByokDesc: "Kendi Gemini, OpenRouter, OpenAI veya özel API anahtarını bağla.",
      s2TitleA: "Çift Dilli Altyazı +", s2TitleHl: "Sözlük", s2Desc: "Anlam ve telaffuzu görmek için aşağıdaki bir kelimeye tıkla.",
      demoBar: "YouTube · Subify Etkileşimli Önizleme", dualBtn: "Çift Dil", singleBtn: "Sadece Çeviri",
      demoTrans: "İstikrar her zaman geçici yoğunluğu yener.",
      wordPrompt: "Anlamı görmek için bir kelimeye tıkla",
      dict: { Consistency: "İstikrar · /kənˈsɪs.tən.si/", beats: "Yener · /biːts/", intensity: "Yoğunluk · /ɪnˈten.sə.ti/", every: "Her · /ˈev.ri/", single: "Tek · /ˈsɪŋ.ɡəl/", time: "Sefer · /taɪm/" },
      s3TitleHl: "AI Dublaj", s3TitleB: "ve Sesten Metne", s3Desc: "Dublaj çalarken orijinal ses yumuşakça kısılır. Altyazısız videolarda ses önce metne sonra dublaja çevrilir.",
      dubVoiceBar: "Dublaj Sesi", origVoiceBar: "Orijinal Ses",
      manualTitle: "Video başına manuel başlatma", manualDesc: "Açıkken yeni videolar sen tıklamadan otomatik çevrilmez.",
      s4TitleA: "Her şey", s4TitleHl: "hazır!", s4Desc: "Subify simgesini tarayıcı çubuğuna sabitle.",
      f1T: "Web Sayfası Çevirisi", f1D: "Yabancı sayfaları tek tıkla çevir.",
      f2T: "Öğrenme Merkezi", f2D: "Kayıtlı kelimeler, gramer ve telaffuz pratiği.",
      f3T: "Özet ve Test", f3D: "Zaman damgalı notlar ve 4 şıklı test.",
      f4T: "Subify Web App", f4D: "SRT/VTT çevirisi ve mobil kullanım.",
      btnYt: "YouTube'da Başla", btnWeb: "Web App'i Aç", btnOpt: "Tam Ayarlar"
    },
    es: {
      dir: "ltr", brand: "Subify", themeBtn: "Tema", skip: "Omitir ✕",
      marquee: ["★ Subtítulos Bilingües", "★ Doblaje IA", "★ Voz a Texto → Doblaje", "★ Diccionario 1-Clic", "★ Resumen y Quiz", "★ Traducción Web"],
      stepFmt: (s) => `Paso ${s} de ${TOTAL}`,
      prev: "Atrás", next: "Siguiente →", finish: "Finalizar",
      s1TitleA: "Elige tu idioma y motor", s1TitleB: "",
      s1Desc: "Tus ajustes se guardan al instante y puedes cambiarlos cuando quieras.",
      targetLabel: "Idioma de destino", engineLabel: "Motor de traducción",
      engSrvTitle: "Subify Server (Recomendado · Sin clave)", engSrvDesc: "Sin clave API; Subify Pro o Lite con pago por uso real.",
      engByokTitle: "Clave API personal (BYOK)", engByokDesc: "Conecta tu clave de Gemini, OpenRouter, OpenAI o API personalizada.",
      s2TitleA: "Subtítulos bilingües +", s2TitleHl: "Diccionario", s2Desc: "Haz clic en una palabra en inglés para ver su definición al instante.",
      demoBar: "YouTube · Vista previa interactiva", dualBtn: "Bilingüe", singleBtn: "Solo traducción",
      demoTrans: "La constancia siempre vence a la intensidad.",
      wordPrompt: "Pulsa una palabra para ver su significado",
      dict: { Consistency: "Constancia · /kənˈsɪs.tən.si/", beats: "Vence · /biːts/", intensity: "Intensidad · /ɪnˈten.sə.ti/", every: "Cada · /ˈev.ri/", single: "Único · /ˈsɪŋ.ɡəl/", time: "Vez · /taɪm/" },
      s3TitleHl: "Doblaje IA", s3TitleB: "y Voz a Texto", s3Desc: "Subify reduce suavemente el audio original al reproducir el doblaje y transcribe videos sin subtítulos.",
      dubVoiceBar: "Voz doblada", origVoiceBar: "Audio original",
      manualTitle: "Inicio manual por video", manualDesc: "Evita la traducción automática hasta que tú pulses iniciar.",
      s4TitleA: "¡Todo está", s4TitleHl: "listo!", s4Desc: "Fija el icono de Subify en la barra de tu navegador.",
      f1T: "Traducción web", f1D: "Lee páginas extranjeras en un clic.",
      f2T: "Centro de aprendizaje", f2D: "Vocabulario guardado, gramática y pronunciación.",
      f3T: "Resumen y Quiz IA", f3D: "Apuntes con marca de tiempo y test interactivo.",
      f4T: "Subify Web App", f4D: "Traduce archivos SRT/VTT en móvil o escritorio.",
      btnYt: "Abrir YouTube", btnWeb: "Abrir Web App", btnOpt: "Ajustes completos"
    },
    fr: {
      dir: "ltr", brand: "Subify", themeBtn: "Thème", skip: "Passer ✕",
      marquee: ["★ Sous-titres Bilingues", "★ Doublage IA", "★ Voix → Texte → Doublage", "★ Dictionnaire 1-Clic", "★ Résumé & Quiz", "★ Traduction Web"],
      stepFmt: (s) => `Étape ${s} sur ${TOTAL}`,
      prev: "Retour", next: "Suivant →", finish: "Terminer",
      s1TitleA: "Choisissez votre langue", s1TitleB: "et moteur",
      s1Desc: "Vos réglages sont enregistrés immédiatement.",
      targetLabel: "Langue cible", engineLabel: "Moteur de traduction",
      engSrvTitle: "Subify Server (Recommandé · Sans clé)", engSrvDesc: "Aucune clé API requise ; Subify Pro ou Lite à l'usage.",
      engByokTitle: "Clé API personnelle (BYOK)", engByokDesc: "Utilisez votre clé Gemini, OpenRouter, OpenAI ou personnalisée.",
      s2TitleA: "Sous-titres bilingues +", s2TitleHl: "Dictionnaire", s2Desc: "Cliquez sur un mot anglais ci-dessous pour voir sa définition.",
      demoBar: "YouTube · Aperçu interactif", dualBtn: "Bilingue", singleBtn: "Traduction seule",
      demoTrans: "La régularité bat toujours l'intensité.",
      wordPrompt: "Cliquez sur un mot pour voir son sens",
      dict: { Consistency: "Régularité · /kənˈsɪs.tən.si/", beats: "Bat, surpasse · /biːts/", intensity: "Intensité · /ɪnˈten.sə.ti/", every: "Chaque · /ˈev.ri/", single: "Seul · /ˈsɪŋ.ɡəl/", time: "Fois · /taɪm/" },
      s3TitleHl: "Doublage IA", s3TitleB: "et Voix vers Texte", s3Desc: "Subify baisse doucement le son original pendant le doublage et transcrit les vidéos sans sous-titres.",
      dubVoiceBar: "Voix doublée", origVoiceBar: "Audio original",
      manualTitle: "Démarrage manuel par vidéo", manualDesc: "Aucune traduction automatique tant que vous ne cliquez pas.",
      s4TitleA: "Tout est", s4TitleHl: "prêt !", s4Desc: "Épinglez l'icône Subify dans la barre du navigateur.",
      f1T: "Traduction Web", f1D: "Traduisez toute page web en un clic.",
      f2T: "Centre d'apprentissage", f2D: "Mots sauvegardés, grammaire et prononciation.",
      f3T: "Résumé & Quiz IA", f3D: "Notes horodatées et quiz interactif.",
      f4T: "Subify Web App", f4D: "Traduisez vos fichiers SRT/VTT sans installation.",
      btnYt: "Essayer sur YouTube", btnWeb: "Ouvrir la Web App", btnOpt: "Paramètres complets"
    },
    de: {
      dir: "ltr", brand: "Subify", themeBtn: "Design", skip: "Überspringen ✕",
      marquee: ["★ Zweisprachige Untertitel", "★ KI-Synchronisation", "★ Sprache → Text → Dub", "★ 1-Klick-Wörterbuch", "★ Lernpaket & Quiz", "★ Webseiten-Übersetzung"],
      stepFmt: (s) => `Schritt ${s} von ${TOTAL}`,
      prev: "Zurück", next: "Weiter →", finish: "Fertig",
      s1TitleA: "Sprache & Engine", s1TitleB: "wählen",
      s1Desc: "Deine Auswahl wird sofort gespeichert.",
      targetLabel: "Zielsprache", engineLabel: "Übersetzungs-Engine",
      engSrvTitle: "Subify Server (Empfohlen · Ohne Key)", engSrvDesc: "Kein API-Key nötig; Subify Pro oder Lite nach Verbrauch.",
      engByokTitle: "Eigener API-Key (BYOK)", engByokDesc: "Verbinde deinen eigenen Gemini-, OpenRouter- oder OpenAI-Key.",
      s2TitleA: "Zweisprachige Untertitel +", s2TitleHl: "Wörterbuch", s2Desc: "Klicke unten auf ein Wort, um Bedeutung und Aussprache zu testen.",
      demoBar: "YouTube · Interaktive Vorschau", dualBtn: "Zweisprachig", singleBtn: "Nur Übersetzung",
      demoTrans: "Beständigkeit schlägt immer kurzfristige Intensität.",
      wordPrompt: "Klicke auf ein Wort für Bedeutung & IPA",
      dict: { Consistency: "Beständigkeit · /kənˈsɪs.tən.si/", beats: "Schlägt · /biːts/", intensity: "Intensität · /ɪnˈten.sə.ti/", every: "Jedes · /ˈev.ri/", single: "Einzelne · /ˈsɪŋ.ɡəl/", time: "Mal · /taɪm/" },
      s3TitleHl: "KI-Synchronisation", s3TitleB: "& Sprache-zu-Text", s3Desc: "Subify senkt den Originalton sanft ab und transkribiert Videos ohne Untertitel automatisch.",
      dubVoiceBar: "Synchronstimme", origVoiceBar: "Originalton",
      manualTitle: "Manueller Start pro Video", manualDesc: "Neue Videos werden erst übersetzt, wenn du auf Start klickst.",
      s4TitleA: "Alles ist", s4TitleHl: "startklar!", s4Desc: "Hefte das Subify-Symbol an die Symbolleiste deines Browsers an.",
      f1T: "Webseiten-Übersetzung", f1D: "Lies fremdsprachige Seiten mit einem Klick.",
      f2T: "Lernzentrum & SRS", f2D: "Gespeicherte Wörter, Grammatik und Aussprache.",
      f3T: "KI-Lernpaket & Quiz", f3D: "Notizen mit Zeitstempeln und Quiz.",
      f4T: "Subify Web App", f4D: "SRT/VTT-Dateien online und mobil übersetzen.",
      btnYt: "Auf YouTube starten", btnWeb: "Web App öffnen", btnOpt: "Alle Einstellungen"
    }
  };

  const steps = Array.from(document.querySelectorAll(".ob-step"));
  const fill = document.getElementById("obProgFill");
  const prevBtn = document.getElementById("obPrev");
  const nextBtn = document.getElementById("obNextBtn");
  const uiSel = document.getElementById("obUiLang");

  function P() { return PACK[uiLang] || PACK.en; }

  function applyLang(code) {
    uiLang = PACK[code] ? code : "en";
    const d = P();
    document.documentElement.lang = uiLang;
    document.documentElement.dir = d.dir;
    document.title = d.brand + " · " + (uiLang === "fa" ? "راهنمای تعاملی" : "Onboarding");
    if (uiSel) uiSel.value = uiLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (d[k] !== undefined) el.textContent = d[k];
    });
    const mq = document.getElementById("obMarqueeTrack");
    if (mq) {
      const items = d.marquee.concat(d.marquee);
      mq.innerHTML = items.map((x) => "<span>" + x + "</span>").join("");
    }
    const dt = document.getElementById("obDemoTrans");
    if (dt) dt.textContent = d.demoTrans;
    const wp = document.getElementById("obWordPrompt");
    if (wp) wp.textContent = d.wordPrompt;
    const wm = document.getElementById("obWordMeaning");
    if (wm) wm.textContent = "";
    renderStep();
  }

  function renderStep() {
    const d = P();
    steps.forEach((s) => { s.hidden = Number(s.dataset.step) !== step; });
    if (fill) fill.style.width = Math.round((step / TOTAL) * 100) + "%";
    const pill = document.getElementById("obStepPill");
    if (pill) pill.textContent = d.stepFmt(step);
    if (prevBtn) prevBtn.hidden = step <= 1;
    if (nextBtn) nextBtn.textContent = step >= TOTAL ? d.finish : d.next;
  }

  uiSel?.addEventListener("change", () => {
    const nextL = uiSel.value;
    applyLang(nextL);
    br.storage.local.set({ subify_ui_language: nextL }).catch(() => {});
  });

  prevBtn?.addEventListener("click", () => { if (step > 1) { step--; renderStep(); } });
  nextBtn?.addEventListener("click", () => {
    if (step < TOTAL) { step++; renderStep(); }
    else { br.storage.local.set({ subify_onboarding_done: true }).catch(() => {}); window.close(); }
  });
  document.getElementById("obSkipAll")?.addEventListener("click", () => {
    br.storage.local.set({ subify_onboarding_done: true }).catch(() => {});
    window.close();
  });

  const applyTheme = (t) => { document.documentElement.dataset.theme = t; };
  br.storage.local.get(["subify_theme", "subify_ui_language"]).then((r) => {
    applyTheme(r.subify_theme === "light" ? "light" : "dark");
    const detected = (r.subify_ui_language && PACK[r.subify_ui_language]) ? r.subify_ui_language : ((navigator.language || "fa").slice(0, 2).toLowerCase());
    applyLang(PACK[detected] ? detected : "fa");
  }).catch(() => { applyTheme("dark"); applyLang("fa"); });

  document.getElementById("obThemeBtn")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    br.storage.local.set({ subify_theme: next }).catch(() => {});
  });

  // Step 1
  const langBtns = Array.from(document.querySelectorAll("#obLangGrid [data-tlang]"));
  langBtns.forEach((b) => {
    b.addEventListener("click", async () => {
      const val = b.dataset.tlang;
      langBtns.forEach((x) => x.classList.toggle("on", x === b));
      const { subify_settings = {} } = await br.storage.local.get("subify_settings").catch(() => ({}));
      await br.storage.local.set({ subify_settings: { ...subify_settings, targetLanguage: val } }).catch(() => {});
    });
  });
  const engBtns = Array.from(document.querySelectorAll("[data-eng]"));
  engBtns.forEach((b) => {
    b.addEventListener("click", async () => {
      const val = b.dataset.eng;
      engBtns.forEach((x) => x.classList.toggle("on", x === b));
      const { pd_settings = {} } = await br.storage.local.get("pd_settings").catch(() => ({}));
      await br.storage.local.set({ pd_settings: { ...pd_settings, subtitleProvider: val } }).catch(() => {});
    });
  });

  // Step 2
  const wordBtns = Array.from(document.querySelectorAll("#obDemoOrig button[data-word]"));
  wordBtns.forEach((b) => {
    b.addEventListener("click", () => {
      wordBtns.forEach((x) => x.classList.toggle("active", x === b));
      const w = b.dataset.word;
      const wp = document.getElementById("obWordPrompt");
      const wm = document.getElementById("obWordMeaning");
      if (wp) wp.textContent = w;
      if (wm) wm.textContent = (P().dict && P().dict[w]) || "";
    });
  });
  const modeDual = document.getElementById("obModeDual");
  const modeSingle = document.getElementById("obModeSingle");
  const demoOrig = document.getElementById("obDemoOrig");
  modeDual?.addEventListener("click", () => {
    if (demoOrig) demoOrig.hidden = false;
    modeDual.classList.add("on"); modeSingle.classList.remove("on");
  });
  modeSingle?.addEventListener("click", () => {
    if (demoOrig) demoOrig.hidden = true;
    modeSingle.classList.add("on"); modeDual.classList.remove("on");
  });

  // Step 3
  const manualChk = document.getElementById("obManualStart");
  br.storage.local.get("subify_settings").then(({ subify_settings = {} }) => {
    if (manualChk) manualChk.checked = subify_settings.manualStartPerVideo === true;
  }).catch(() => {});
  manualChk?.addEventListener("change", async () => {
    const { subify_settings = {} } = await br.storage.local.get("subify_settings").catch(() => ({}));
    await br.storage.local.set({ subify_settings: { ...subify_settings, manualStartPerVideo: !!manualChk.checked } }).catch(() => {});
  });
})();
