# BargainBuddy

A mobile-first bargaining assistant website with a Node API and a Flutter Android starter.

## What is included
- Responsive landing page inspired by the supplied clean product-site reference (no juice tin or fruit branding).
- Pastel Orchid Pink `#E8B5D2`, Deep Eggplant Violet `#351641`, Signal Orange `#FF6A24` palette.
- Animated opening scene with a separate human and robot arriving and a handshake-style reveal, followed by the BargainBuddy wordmark.
- Short synthesized startup chime is not autoplayed. Browsers block sound until a user gesture; the Sound control is included in the UI. The intro animation itself works without sound.
- Bargaining setup: product, asking price, optional ideal price, adjustable requested discount (0–80%, default 30%, plus/minus), bargaining style and five languages.
- Seller speech capture using browser SpeechRecognition where supported, plus editable text input as a fallback.
- Suggested reply and browser text-to-speech playback.
- Budget tracker demo.
- Express API with optional OpenAI-compatible generation via environment variable; without a key it uses basic language templates.
- Flutter Android starter folder.

## Run the website and API
Requires Node.js 20+ and npm.

1. Extract this ZIP.
2. Open a terminal in the extracted `BargainBuddy` folder.
3. Install root tooling: `npm install`.
4. Install app dependencies: `npm run install:all`.
5. Copy `server/.env.example` to `server/.env` (optional) and add your API key if you have one.
6. Start both services: `npm run dev`.
7. Open the Vite URL printed in the terminal (usually `http://localhost:5173`). The API runs on port 4000.

Alternatively, start them separately with `npm --prefix server run dev` and `npm --prefix web run dev`.

## AI configuration
Copy `.env.example` to `server/.env` and set `OPENAI_API_KEY`. The server uses `OPENAI_MODEL` (default `gpt-4o-mini`). Keep API keys on the server; never put them in frontend source code. If no key is configured or the API call fails, the server returns a simple fallback phrase. AI output is a suggestion, not a guaranteed discount or a completed transaction.

## Voice limitations
Speech recognition depends on browser/device support, microphone permission and network conditions. Chrome on supported devices is recommended. The UI also allows typing the seller's response. This prototype does not guarantee uninterrupted, always-on listening. Browser speech synthesis availability and voice quality vary by device.

## Android
`android/` contains a Flutter starter. It is not a compiled APK. Install Flutter and Android Studio, then run:

```bash
cd android
flutter pub get
flutter run
```

To build an APK later:

```bash
flutter build apk --release
```

The Android starter is a native shell with the BargainBuddy branding; the complete interactive experience currently lives in the web app. A production Android release still needs native voice/API integration, device testing, signing and privacy review.

## Important prototype boundaries
- The budget tracker is informational only. It does not connect to merchants, payment gateways or lock real payments.
- The price target is calculated from the user's requested discount; it is not live market research and does not guarantee the seller will accept.
- No purchase, payment or final agreement is made automatically.

## Update notes (December 2026)
- Added three explicit user-controlled outcomes: Stop Negotiation, Accept the Deal, and Reject the Deal. These update the conversation state only; they do not make payments or contact a seller.
- Added a premium CSS-rendered 3D-style robot mascot to the website hero and a set of distinct fallback bargaining approaches that rotate across turns.
- The API now attempts to extract a seller price stated using numeric digits (for example, `₹1,000`, `Rs 1500`) and returns the detected seller offer separately from the buyer's target. When the detected offer is at or below the target, the fallback response recommends that the buyer consider accepting it.
- The API prompt now explicitly instructs the configured AI model not to confuse seller offers with the buyer's target and to vary its phrasing.
- Speech recognition attempts to restart if the browser ends a continuous recognition session unexpectedly. Browser/device support and permissions still apply.

## Important limitations of this update
- Price extraction currently recognizes numeric prices, not every spoken number form or every language's number words. Always check the displayed seller offer before acting.
- Automatic speech recognition restart depends on browser behavior; this is not guaranteed uninterrupted listening.
- The 3D robot is a CSS-rendered visual, not a photorealistic 3D model. No external 3D asset or audio file was added. The existing synthesized chime is browser-generated and may require a user gesture due to autoplay restrictions.
- The OpenAI-backed negotiation behavior requires `OPENAI_API_KEY`. Without it, the server uses rotating language templates and basic numeric price extraction.
- Android remains a Flutter starter shell, not a fully integrated Android build.
