# Verification and testing

## Executed during preparation
- Node syntax checks for app, content, core, locales and service worker.
- 16 automated tests covering lesson structure, audio references, state validation, legacy migration, storage failure/round trip, filtering, resume, completion gate, practice, rendered language/UI, reset and credits.
- HTTP serving and asset-path checks.
- Real-browser end-to-end test was attempted but the available Chromium executable was missing; cloud browser could not access the workspace local server. Therefore visual layout, actual audio playback, offline service-worker operation and device installation are **not yet verified in a real browser**.

## Run the fast checks
From the project folder:

```bash
npm test
```

No npm package installation is needed. The test suite requires Node.js 18+.

## Optional real-browser smoke test

In terminal 1, start the server:

```bash
python -m http.server 8000
```

In terminal 2, install a test-only browser library locally (the running app has no dependency on it):

```bash
npm install --no-save playwright
npx playwright install chromium
npm run test:browser
```

The optional script opens Chromium, checks all seven lesson completions, information slide resume, search/filter, quiz gate, practice, language switching, audio control, offline reload, large text, reset and phone-width layout. Browser/device speech and audio audibility still require a human listening check.

To save real screenshots for your GitHub README, in PowerShell:

```powershell
$env:SCREENSHOT_DIR="docs/screenshots"
npm run test:browser
```

In Linux/WSL:

```bash
SCREENSHOT_DIR=docs/screenshots npm run test:browser
```

These screenshots are generated on your machine only when the browser test runs. Add them to the README after reviewing them.

If you use a browser other than the bundled Playwright browser, set `CHROMIUM_PATH` to its executable path. Set `APP_URL` if testing a different URL.

## Manual acceptance checklist

| Test | Expected result |
| --- | --- |
| First load | 7 lesson cards, readable dashboard, language selector. |
| Change language | Interface and lesson content change, saved progress stays. |
| Search/filter | Appropriate matching lessons only. |
| Resume | Leave at slide 2; reload; reopen at slide 2. |
| Wrong quiz answer | Retry feedback; Finish disabled. |
| Right quiz answer | Correct feedback; Finish enables; badge once. |
| Repeated lesson | No duplicate completion or badge. |
| Practice | Correct answer updates practice completion once. Wrong answer does not. |
| Settings | Text size changes; reset requires confirmation. |
| Narration | Telugu bundled MP3 starts and stops; changing slide cancels playback. |
| No supported voice | Clear availability message, lesson remains readable. |
| Keyboard | Tab reaches controls; focus is visible; Enter activates; dialog Escape closes. |
| Mobile layout | Test at 390px width and in portrait; no horizontal scrolling or clipped labels. |
| Offline | First load online, wait for service worker cache, reload offline; open a lesson. |
| External links | Official portal loads online in a separate tab. |
| Privacy | No real OTP, PIN, payment or account form; local state only. |

## Offline manual procedure (Chrome/Edge)
1. Open http://localhost:8000 online and wait a few seconds.
2. Open developer tools (F12), then Application → Service Workers. Confirm the worker is active.
3. Open Cache Storage and confirm the application cache contains the local application files and supported audio.
4. Under Network, set Offline, reload and navigate through the lessons. Test a bundled Telugu recording.
5. Restore Online when done.
6. If testing updated code, ensure sw.js has a fresh cache version and the new worker has activated.

## Files checked
All `<script>`, stylesheet, icon and manifest references are repository-relative. All audio keys target shipped files. The user must verify actual runtime voice support on their chosen device.
