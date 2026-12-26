# DigiSaathi
### Your digital literacy companion

DigiSaathi is a multilingual, beginner-friendly educational web application that helps people learn how to use smartphones, the internet and digital services safely. It is an enhanced version of the original DigiSaathi prototype.

**Languages:** English · हिन्दी · తెలుగు  
**Project type:** Responsive, client-side web application / Progressive Web App (PWA)

## Problem statement
First-time digital learners can find smartphones, online services and internet safety difficult to understand. Many tutorials assume prior experience or are inaccessible in a learner's preferred language. DigiSaathi combines short lessons, narration, interactive knowledge checks and safe practice activities in one easy-to-use interface.

## Features
- Seven learning modules, each with two teaching slides and one interactive quiz, available in three languages.
- Responsive dashboard with search, completion filters and lesson recommendations.
- Resume the last unfinished lesson and save completion badges on the same browser.
- Eleven bundled Telugu narration recordings from the supplied prototype; compatible device voices for other slides.
- Three guided practice scenarios for messaging, fake prizes and PIN/OTP safety.
- Safety guide, official reporting resources and adjustable text size.
- Offline-ready app shell and bundled audio via a service worker after the first successful online cache installation.
- No login, backend database, paid API, or runtime package installation.

## Learning modules

| Module | Learning objective |
| --- | --- |
| Holding Your Phone | Power button and touchscreen basics |
| Internet Basics | Understand Wi-Fi and mobile data |
| Sending a Message | Compose and send messages |
| Searching Safely | Search and verify website addresses |
| Internet Banking | Understand official banking apps and protect PINs and OTPs |
| Spotting Scams | Recognize suspicious messages and upfront-fee requests |
| Govt Services & Help | Find official government services and report suspected financial cyber fraud |

## Quick start

You only need a recent web browser and Python 3 (or VS Code with a local web server extension).

1. Download or clone the repository.
2. Open the project folder in VS Code or a terminal.
3. Run the local development server **from the folder containing `index.html`**:

```bash
python -m http.server 8000
```

If your OS uses `python3` instead:

```bash
python3 -m http.server 8000
```

4. Open [http://localhost:8000](http://localhost:8000) in a browser.
5. Choose a language, open a lesson, answer its quiz, and review your achievements.
6. Stop the server using Ctrl+C.

Opening `index.html` directly can display the app, but localStorage behaviour and service-worker installation on file URLs are browser-dependent. Use a local HTTP server for the full experience.

For complete Windows/WSL setup, Git commands and GitHub publishing, see [START_HERE.md](START_HERE.md).

## Technology stack

| Technology | Purpose |
| --- | --- |
| HTML5 | App shell and accessible markup |
| CSS3 | Responsive layouts and visual design |
| Vanilla JavaScript | Navigation, lessons, quizzes, language changes and practice |
| LocalStorage | Local progress and settings |
| HTML Audio + Web Speech API | Bundled narration and compatible device voice |
| Web App Manifest + Service Worker | Installability metadata and offline asset caching |
| Node.js built-in test runner | Unit and controller-render tests |
| GitHub Pages | Optional static hosting |

## Architecture

```mermaid
flowchart TD
    U[Digital learner] --> UI[Responsive browser interface]
    UI --> CT[Multilingual lessons and UI text]
    UI --> Q[Quiz and practice controller]
    Q --> P[Progress logic]
    P --> LS[(Browser localStorage)]
    LS --> UI
    UI --> AU[Audio / speech synthesis]
    AU --> MP[Bundled MP3 recordings]
    AU --> DV[Compatible device voice]
    UI --> SW[Service worker]
    SW --> CA[(Offline cache)]
```

The project is intentionally client-side, so it can be demonstrated locally and published on a static host without a server or database. The practice feature is scenario-based and deterministic; it is not a machine learning model or a real banking integration.

## Project structure

```text
DigiSaathi/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── content.js
│   ├── locales.js
│   ├── core.js
│   └── app.js
├── assets/
│   ├── audio/              # Eleven supplied Telugu MP3 files
│   └── icons/              # App icons
├── manifest.webmanifest
├── sw.js
├── tests/
│   ├── core.test.cjs
│   ├── render.test.cjs
│   └── browser-smoke.cjs
├── docs/
│   ├── ARCHITECTURE.md
│   └── TESTING.md
├── .github/workflows/tests.yml
├── .gitignore
├── .nojekyll
├── package.json
├── START_HERE.md
├── CHANGELOG.md
└── README.md
```

## Testing

Node.js 18+ is required **only for running tests**. From the project folder:

```bash
npm test
```

This runs the dependency-free core and controller-render tests. The controller tests use mock DOM surfaces; they do not replace real-browser verification.

An optional Playwright smoke test is included. Follow [docs/TESTING.md](docs/TESTING.md) to install the test-only browser dependency, run the smoke test and generate local screenshots if desired.

## Privacy and limitations

- Progress is local to the browser and site origin, not synchronized across devices. Private browsing or blocked storage can prevent persistence.
- This is an educational application. Practice activities do not send any real messages, perform payments, collect PINs/OTPs, or access government records.
- Device voice availability and quality depend on the operating system and browser. Some voices may need internet access. Bundled Telugu recordings work independently of device voices.
- Offline mode is intended to work after a complete first online visit. External websites and online voices still require the internet.
- Content and localizations should be reviewed by native speakers and digital-literacy educators before large-scale public rollout.
- This version is not an AI/ML-powered system; the simple quiz logic is based on predefined answers.
- A real-browser run was not completed in the project-preparation environment. Complete the browser checklist before publishing.

## Official references

- [National Cyber Crime Reporting Portal](https://cybercrime.gov.in/)
- [Official financial fraud helpline information](https://cybercrime.gov.in/Webform/Crime_NodalGrivanceList.aspx)
- [National Portal of India](https://www.india.gov.in/)
- [GitHub Pages publishing configuration](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Credits

Original project team listed in the supplied prototype:

- Sowmya
- Jyothika
- Thanisha
- Aravindh

The enhanced project preserves the seven original lesson topics and team credits. Three original Telugu recordings were excluded because their narration no longer matched revised safety text.

No open-source license has been assigned: confirm the team's rights to publish the lesson content and audio, and agree on an appropriate license before public distribution.
