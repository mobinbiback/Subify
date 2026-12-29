# Subify & Subify Lite: Privacy Policy

*Effective Date: December 4, 2026*

Subify ("Subify" for Chrome, Edge, Brave and Opera, and "Subify Lite" for Firefox, together with `sub-ify.site` and `app.sub-ify.site`) is committed to protecting your privacy and complying with the Chrome Web Store User Data Policy and Mozilla Add-on Policies.

## 1. Data We Process & Purpose

- **Subtitle & Caption Text:** When you actively trigger subtitle translation or video dubbing on a page, caption segments from the active video are transmitted solely to perform translation and speech synthesis.
- **Translation & TTS Endpoints:** Depending on your selected engine, text is sent either directly to Google Gemini (`generativelanguage.googleapis.com`) using your personal API key, or to Subify's servers (`sub-ify.site`).
- **Shared Translation Cache:** To reduce latency and API quota consumption, translated subtitle pairs (source line and translated line, without personal identifiers) may be cached on `sub-ify.site`.
- **Optional Daily Usage Statistics (Opt-In):** Daily aggregated usage counts are disabled by default and are transmitted only if you explicitly enable the optional usage-statistics toggle in the consent screen or settings.
- **Account Session (`cookies`):** When signed in to `sub-ify.site`, session cookies are read strictly to authenticate your account balance and subscription tier.
- **Dictionary Lookups:** When you ask for the meaning of an English word, only that single word (never the surrounding subtitle text) is sent to the third-party dictionary service `api.dictionaryapi.dev`.
- **Account & Vocabulary Sync (Signed-in Users):** If you sign in to `sub-ify.site`, your account name and email returned by the server, and your saved vocabulary flashcards with their review data, are synchronized with `sub-ify.site`. This sync is optional and happens only while you are signed in.

## 2. Local Storage of API Keys & Preferences

- Personal API keys (such as `subify_gemini_api_key`), language choices, and audio ducking/speed preferences are stored locally in your browser (`chrome.storage.local` / `browser.storage.local`) and are never sold or shared with third-party advertisers or data brokers.

## 3. User Control & Consent

- No network requests are made by the extension until you review and accept the First-Run Data Disclosure screen. You may revoke permissions or uninstall the extension at any time via your browser's extension settings.

## 4. Contact

- Website & Privacy Inquiries: <https://sub-ify.site/privacy>
