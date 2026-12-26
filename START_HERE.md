# DigiSaathi: from setup to GitHub

This guide assumes you downloaded the project ZIP and use Windows, VS Code, PowerShell or WSL.

## 1. Extract the project

1. Right-click the ZIP and choose **Extract All**.
2. Open the extracted `DigiSaathi` folder (the one directly containing `index.html`).
3. Keep the complete folder together. Do not upload only the HTML or only the ZIP.
4. In VS Code, use **File → Open Folder** and select that folder.
5. Open **Terminal → New Terminal**.

Check the files:

```powershell
dir
```

You should see `index.html`, `README.md`, `assets`, `css`, `js`, and other files.

## 2. Check the software

Required to run:
- A modern Chrome, Edge, Firefox or other compatible browser.
- Python 3, or a web server such as the VS Code Live Server extension.

Required to upload by terminal:
- Git and a GitHub account.

Optional for testing:
- Node.js 18 or newer.

Check installed versions using:

```powershell
python --version
git --version
node --version
npm --version
```

If Python is not found on Windows, try `py --version`. On WSL, try `python3 --version`.

Official installation websites:
- Python: https://www.python.org/downloads/
- Git: https://git-scm.com/downloads
- VS Code: https://code.visualstudio.com/
- Node.js: https://nodejs.org/

You do **not** need TensorFlow, Flask, a Python virtual environment, npm install, API keys, or a database for this version.

## 3. Run the application

In PowerShell inside the extracted folder:

```powershell
python -m http.server 8000
```

Alternative for Windows Python launcher:

```powershell
py -m http.server 8000
```

WSL/Linux alternative:

```bash
python3 -m http.server 8000
```

Keep the terminal running. Open **http://localhost:8000** in your browser.

If port 8000 is busy, use 8080 and open http://localhost:8080.

You should see the DigiSaathi learning dashboard, language selector, seven lesson cards and a left navigation on desktop. A smaller screen uses a compact navigation strip.

## 4. Test your project

1. Select English, Hindi, then Telugu.
2. Open the first lesson. Click **Next**, then answer the quiz incorrectly. Verify Finish stays disabled.
3. Answer correctly and finish. Check the badge and progress percentage.
4. Open another lesson, leave after slide two, refresh, and reopen it; verify the saved position.
5. Try all three Practice activities and check results.
6. In Settings, toggle Large text and check readability.
7. Search for “bank” in English and try Completed / To do filters.
8. In Telugu, try narration in the first two phone lessons. Some other slides require a compatible device voice.
9. Check the offline test in docs/TESTING.md.
10. Resize the browser to a phone width to check visual layout.
11. In Settings, try reset; cancel first, then confirm only with test progress.

If Node.js is installed, open a second terminal:

```powershell
npm test
```

The included core and controller tests use only built-in Node features.

## 5. Create a GitHub repository

1. Sign into [GitHub](https://github.com).
2. Click **New repository** or visit https://github.com/new.
3. Suggested repository name: `DigiSaathi`
4. Suggested description: `Multilingual digital literacy companion with quizzes, narration, practice and offline learning.`
5. Choose public or private visibility. Before making it public, confirm the team agrees to publish the content, names and original audio; decide on a license together.
6. For the easiest first push, leave the initialize-with-README, gitignore and license options unchecked. The local project already contains a README and gitignore.
7. Click **Create repository** and copy its HTTPS repository URL.

## 6. Upload from the terminal

Run these from the folder containing index.html, not the parent folder.

```bash
git init
git add .
git status
git commit -m "Initial release of DigiSaathi digital literacy companion"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/DigiSaathi.git
git remote -v
git push -u origin main
```

Replace YOUR_USERNAME with the exact username in your copied repository URL. Use your browser's GitHub authentication prompt or Git credential manager if asked. Never put passwords or access tokens inside source files or commands saved in the repository.

If Git says “Author identity unknown”, configure your chosen Git commit identity:

```bash
git config user.name "YOUR NAME"
git config user.email "YOUR GITHUB COMMIT EMAIL"
git commit -m "Initial release of DigiSaathi digital literacy companion"
```

Use your GitHub-provided no-reply email if you prefer not to expose your personal email in public commits.

If a remote called origin already exists, inspect it first with `git remote -v`. Only if it points to the wrong repository, set the correct URL using `git remote set-url origin YOUR_REPOSITORY_URL`.

If the remote already has unrelated commits, do not force push. Create a fresh empty repository, or clone and merge the files carefully.

## 7. Verify upload

Refresh the GitHub repository page. You should see index.html, README.md, css/, js/, assets/ and other files directly at the repository root.

In the terminal:

```bash
git status
git rev-parse HEAD
git ls-remote origin refs/heads/main
```

The HEAD commit and remote main commit should match after a successful push.

## 8. Publish a live demo using GitHub Pages

For a public repo on GitHub Free (or when your plan supports the chosen private repository):

1. Open your repository on GitHub.
2. Open **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**.
4. Choose branch `main` and folder `/(root)`.
5. Save and wait for deployment.
6. Open the published site link displayed in Pages settings.

A typical project Pages URL is:

```text
https://YOUR_USERNAME.github.io/DigiSaathi/
```

The actual URL is the one GitHub displays. This static project uses relative asset URLs so it can run under a repository subpath. No separate backend hosting is required.

For later updates, edit files, bump the service worker cache version when assets change, and push:

```bash
git add .
git commit -m "Improve learning features"
git push
```

## 9. Troubleshooting

| Problem | What to do |
| --- | --- |
| Directory listing instead of app | Stop server and start it inside the folder containing index.html. |
| Port 8000 unavailable | Start server on 8080 instead. |
| No Hindi/Telugu voice | Use the bundled Telugu recordings where available; install a compatible device voice or read the lesson. |
| Progress not saving | Allow browser site storage and use the same browser and origin. |
| Offline mode not working | Open once online from localhost or HTTPS and wait for caching. Check docs/TESTING.md. |
| Git authentication error | Verify copied repository URL and use Git Credential Manager or GitHub-supported sign-in. |
| Pages shows 404 | Ensure Pages uses main, /(root), index.html is at root, and deployment finished. |
| Old assets after a push | Bump CACHE_VERSION in sw.js; reload and allow the new worker to activate. |

## 10. Before sharing

- Verify all sections in a real browser on your laptop and phone.
- Have Hindi/Telugu content reviewed by fluent speakers.
- Confirm you have team permission to publish the lesson content and voice recordings.
- Check GitHub repository visibility and add a license only once agreed.
- Add actual screenshot images to the README after testing (see docs/TESTING.md).
- Use the real deployed URL in your portfolio/resume after it works.
