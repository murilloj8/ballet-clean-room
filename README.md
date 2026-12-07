# Ballet Room Studio — Complete Starter Package

A responsive, ballet-inspired housekeeping motivation app for preteen users, designed for iPhone and iPad. It is a static Progressive Web App (PWA), so it can be hosted on GitHub Pages and added to the iOS Home Screen.

## What is included

### Child experience
- Warm classic-meets-modern ballet visual design, responsive for iPhone and iPad.
- Original vector ballerina illustration and matching app icon.
- Five starter ballet stages with small, action-oriented cleaning tasks.
- Touch-friendly task checkboxes and animated progress.
- Daily progress, stars, ribbons, and daily-completion trophies.
- Digital keepsake wardrobe with unlockable items purchased using earned stars.
- Optional large countdown timer with start, pause, reset, chime, and full-screen mode.

### Parent Studio
- Parent PIN gate; set a PIN on first entry.
- Multiple child profiles on the same browser/device.
- Customizable child/profile names.
- Add, edit, delete, and reorder stages.
- Add, edit, and delete tasks.
- Configure timer, gentle chime, default duration, and routine days.
- Seven-day progress report.
- Export and import JSON backups.
- Delete all locally stored app data.

### Technical
- Local-first data storage.
- PWA manifest and offline service worker.
- No accounts, analytics, advertisements, tracking, or cloud upload.
- Unit tests for core task/reward/history/backup behavior.

## Important scope notes

- **Cloud sync is not included.** It requires explicit product approval and a separately selected provider, security design, cost review, and privacy review. Current data stays in the browser's local storage on the device.
- The parent PIN is a local convenience barrier, not strong security. It is hashed with SHA-256 but the app runs entirely on the client; someone with technical access to the device/browser could bypass it. Do not store sensitive information.
- The timer sound is generated locally with the Web Audio API and only plays if enabled by the parent and selected in the timer.
- The ballerina illustration is an original inline vector illustration, not a frame-by-frame animated character. Subtle CSS motion is used. More character poses and outfit art can be added later.
- Schedules are stored as preferences. This version does not send reminders or notifications.
- The weekly report summarizes the last seven calendar days. Historical data remains local until deleted or browser storage is cleared.

## Run locally

1. Download and extract the ZIP.
2. Open a terminal in the extracted project folder.
3. If Node.js 18 or newer is installed, run:
   ```bash
   npm test
   ```
4. For a local web preview, run a simple static server, for example:
   ```bash
   npx serve .
   ```
   Then open the local address shown by the server. A web server is recommended because service workers do not work from a `file://` URL.

## Publish with GitHub Pages — no coding required

1. Create/sign in to a GitHub account at https://github.com/.
2. Create a repository named `ballet-room-studio`.
3. For a public GitHub Pages site on a free personal account, set the repository to **Public**. Do not upload private child information or backup JSON files.
4. Choose **Add file → Upload files**.
5. Extract this ZIP on your computer and upload the contents of the `ballet-room-studio-complete` folder, preserving the `assets` and `tests` folders. You do not need to upload `node_modules` (there is none).
6. Commit the files to the `main` branch.
7. Open **Settings → Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select branch `main` and folder `/ (root)`, then save.
10. Wait for GitHub Pages to publish. Open the Pages URL shown in repository settings.
11. On iPhone/iPad, open the URL in Safari, tap **Share → Add to Home Screen**.

Official GitHub Pages documentation: https://docs.github.com/en/pages

## First-use setup

1. Open the app.
2. Tap **Parent Studio**. On first use, no PIN is set, so the parent settings open.
3. Set a 4–8 digit PIN and save.
4. Set the child's display name.
5. Edit stages/tasks to match the child's actual room and routines.
6. Configure routine days and the timer.
7. Use **Export backup** periodically. Keep the JSON backup in a parent-controlled location.
8. On a new device, open Parent Studio and use **Import backup** to restore a backup.

## iPhone/iPad notes

- The app is responsive and intended for mobile Safari.
- To install the PWA shortcut, use Safari's Share menu and Add to Home Screen.
- Offline caching begins after the first successful online visit.
- Browser storage can be cleared by iOS or the user. Export backups regularly.
- Multiple profiles are local to the same browser installation; they are not separate secure accounts.

## Child safety and housekeeping guidance

- Keep tasks age-appropriate and use parent supervision for vacuuming, cleaning products, lifting, or other potentially unsafe tasks.
- Use encouragement and effort-based rewards. Avoid shaming, punitive streaks, or treating speed as the goal.
- Avoid entering a child's full legal name, school, address, photos, or other sensitive personal information.

## Project files

- `index.html` — app shell and original vector ballerina.
- `styles.css` — responsive design and visual styling.
- `app.js` — interface, parent settings, timer, rewards, reports, backup.
- `core.js` — state model and testable application logic.
- `manifest.webmanifest` — PWA metadata.
- `sw.js` — offline cache.
- `assets/icon.svg` — original app icon.
- `tests/core.test.mjs` — automated core tests.
- `AI_MASTER_PROMPT.md` — prompt for a future AI coding assistant.

## Test checklist

- [ ] App loads on iPhone Safari and iPad Safari.
- [ ] Parent can set a PIN and re-enter Parent Studio.
- [ ] Parent can create a second profile and switch profiles.
- [ ] Parent can rename, add, edit, delete, and reorder stages/tasks.
- [ ] Child can check off tasks and see progress update.
- [ ] Completing all tasks in a stage earns a ribbon.
- [ ] Completing all daily tasks earns a trophy.
- [ ] Timer starts, pauses, resets, and can enter full-screen mode.
- [ ] Optional chime works after being enabled.
- [ ] Wardrobe items unlock when enough stars are available.
- [ ] Export and import restore the profiles and progress.
- [ ] App loads after a first visit while offline.
- [ ] Browser storage is not cleared without a current backup.

## Privacy statement

Ballet Room Studio is designed to keep child data on the device. This release does not transmit profile names, tasks, or progress to a server. Do not add cloud sync, analytics, advertising, or third-party tracking without explicit parent approval and a privacy review.
