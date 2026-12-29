<p align="center"><b>English</b> | <a href="README.fa.md">فارسی</a></p>

<p align="center">
  <img src="assets/img/subify-logo-dark.png" width="440" alt="Subify (سابیفای) logo">
</p>

<h1 align="center">Subify (سابیفای)</h1>

<p align="center">
  AI subtitle translation, video dubbing and language learning<br>
  for YouTube and the web, on Chrome, Edge, Brave, Opera, Firefox and a Web App.
</p>

<p align="center" dir="rtl">سابیفای؛ مترجم و دوبلور هوشمند زیرنویس ویدیو</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/subify-ai-subtitle-transl/lkddchadfmlncbjhekdjhhddahjafohg"><img alt="Chrome Web Store" src="https://img.shields.io/badge/Chrome_%7C_Edge_%7C_Brave_%7C_Opera-735bf2?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
  <a href="https://addons.mozilla.org/en-US/firefox/addon/subify-lite/"><img alt="Firefox Add-ons" src="https://img.shields.io/badge/Firefox-Add--ons-735bf2?style=for-the-badge&logo=firefoxbrowser&logoColor=white"></a>
  <a href="https://app.sub-ify.site/"><img alt="Web App" src="https://img.shields.io/badge/Web-App-735bf2?style=for-the-badge"></a>
  <a href="https://sub-ify.site/fa/"><img alt="وب‌سایت فارسی" src="https://img.shields.io/badge/Website-FA-735bf2?style=for-the-badge"></a>
  <a href="https://sub-ify.site/"><img alt="Website EN" src="https://img.shields.io/badge/Website-EN-735bf2?style=for-the-badge"></a>
</p>

<p align="center">
  <img src="assets/img/subify-demo.gif" width="664" alt="Subify (سابیفای): Persian bilingual subtitles on a YouTube video">
</p>

## Features

| | What you get |
|---|---|
| 🎬 **Live subtitle translation** | YouTube and web videos, bilingual view, bundled Persian fonts |
| ⚙️ **Two engines** | **Subify Pro** and **Subify Lite**, with cinema-grade V5.2 quality |
| 📄 **SRT / VTT translation** | Online in the Web App, with an automatic film glossary and checkpoint resume; the extension also loads a file onto a video and translates it |
| 🎙️ **AI dubbing** | From subtitles; for videos without them, speech → text → translation → voice (on Firefox, only where the site allows audio capture) |
| 📚 **Language learning** | Tap a word for its meaning in context and IPA, SRS flashcards, sentence grammar |
| 🧠 **Study tools** | Study Pack & Quiz, meeting minutes, Reels/Shorts extraction |
| 🔑 **Your choice of backend** | Subify Server (pay-as-you-go Toman wallet, no required subscription) or your own key: Gemini, OpenRouter, OpenAI, custom API |

## Chromium, Firefox or Web App?

| | [Chrome, Edge, Brave, Opera](https://chromewebstore.google.com/detail/subify-ai-subtitle-transl/lkddchadfmlncbjhekdjhhddahjafohg) | [Firefox](https://addons.mozilla.org/en-US/firefox/addon/subify-lite/) (desktop & Android) | [Web App](https://app.sub-ify.site/) |
|---|:---:|:---:|:---:|
| Subtitles on the video page | ✅ | ✅ | — |
| Full-page translation | ✅ | ✅ | — |
| SRT / VTT file translation | ✅ | ✅ | ✅ |
| Dubbing from subtitles | ✅ | ✅ | ✅ |
| Dubbing without subtitles (speech-to-text) | ✅ | ✅ (site-dependent) | ✅ |

The Firefox extension is listed as **Subify Lite** (the add-on name, not the engine).

## Quick start

1. Install from the [Chrome Web Store](https://chromewebstore.google.com/detail/subify-ai-subtitle-transl/lkddchadfmlncbjhekdjhhddahjafohg) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/subify-lite/), or open the [Web App](https://app.sub-ify.site/).
   - **Chrome, Brave, Opera:** install straight from the Chrome Web Store.
   - **Edge:** first choose “Allow extensions from other stores”.
2. Sign in to use Subify Server, or add your own API key in the settings.
3. Open a video and turn translation on.

## Privacy

The extension sends nothing over the network until you accept the data notice. With your own key, AI requests go to the provider you chose; with Subify Server, they go through Subify. Anonymous usage stats are opt-in. Details: [PRIVACY.md](PRIVACY.md).

<div dir="rtl">

## سابیفای به فارسی

**سابیفای** (سابی‌فای یا سابی فای) افزونهٔ مترجم زیرنویس یوتیوب با هوش مصنوعی است: زیرنویس دوزبانهٔ فارسی، دوبلهٔ ویدیو، ترجمهٔ فایل SRT و VTT و ابزارهای یادگیری زبان، روی کروم، اج، بریو، اوپرا، فایرفاکس و وب‌اپ.

[راهنمای کامل فارسی](README.fa.md) · [وب‌سایت سابیفای](https://sub-ify.site/fa/)

</div>

## Development

Vanilla JavaScript, no build step. The repo root is the Chromium extension (Chrome, Edge, Brave, Opera; Manifest V3); [`firefox/`](firefox/) is the Firefox build.

```bash
git clone https://github.com/mobinbiback/Subify.git
```

- **Chrome / Edge / Brave / Opera:** `chrome://extensions` (or `edge://`, `brave://`, `opera://`) → Developer mode → Load unpacked → repo root
- **Firefox:** `about:debugging` → This Firefox → Load Temporary Add-on → `firefox/manifest.json`

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Support](SUPPORT.md) · [Code of Conduct](.github/CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)

## License

Dual-licensed under [MIT](LICENSE) or [AGPL-3.0](LICENSE-AGPL). [![Validate](https://github.com/mobinbiback/Subify/actions/workflows/validate.yml/badge.svg)](https://github.com/mobinbiback/Subify/actions/workflows/validate.yml)

## Official links

[Website (FA)](https://sub-ify.site/fa/) · [Website (EN)](https://sub-ify.site/) · [Web App](https://app.sub-ify.site/) · [Instagram](https://www.instagram.com/subify.ai/) · [Telegram](https://t.me/Subifyai_bot) · [X](https://x.com/mobinbiback)
