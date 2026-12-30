# Garage Log

A fast, offline workout log built for one-handed use between sets.

- **Log**: add exercises by equipment → exercise → variation. Each exercise pre-fills from what you did last time. Steppers or typing for weight and reps, per-set *To failure* / *Tempo* tags, supersets organized by rounds, an automatic rest timer, and PR badges when you beat your best.
- **Programs**: save a workout you repeat (exercises, sets, reps, supersets) and start it from an empty Log in one tap, or drop it into a workout from **+ Add Exercise**. Weights fill in from the last time you did each exercise. Build one in **Library → Programs**, or open a past workout and tap **Save as program**.
- **Library**: every exercise has its own variations and a primary muscle. Star favorites and drag them into order.
- **History**: past workouts with full set details and **Repeat this workout**. **Progress** shows sets per muscle for the last 7 days, a trend chart for any exercise (best estimated 1-rep max or heaviest load each session), and personal records.

## Your data

Everything is saved on the device in the browser's local storage. Nothing is sent anywhere, and it works with no signal.

Use **History → Progress → Your data → Export backup** now and then. Clearing browser data or switching phones would erase what's stored. **Import backup** restores a file. **Export workouts (CSV)** downloads every past workout, one row per set, for a spreadsheet.

## Install on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: Share → **Add to Home Screen**. Android: ⋮ → **Install app**.
3. Open it from the home-screen icon. After the first load it works offline.

## Hosting on GitHub Pages

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

After that, every push to `main` runs `.github/workflows/deploy.yml`. It stamps a new version (date + commit id) into the app and publishes it to `https://<username>.github.io/<repo>/`.

## Updates

Installed copies check for a new version when opened, when brought back to the foreground, and every 30 minutes.

- **If the app is open when an update lands:** an *Update found* notice asks you to close and reopen when you're ready. There's also a *Restart now* button. Your workout is saved either way.
- **The next time it opens on the new version:** an *App updated* notice confirms you're on the latest version.

The current version is shown at the bottom of **History → Progress → Your data**.

## Making changes

There's no build step: edit the files and push. Versioning is automatic.

| File | What it is |
| --- | --- |
| `index.html` | Page shell and app meta tags |
| `app.js` | The whole app: data, logic, screens, update notices (Preact + htm) |
| `style.css` | Shared styles |
| `sw.js` | Offline cache and update handling |
| `manifest.webmanifest`, `icons/` | Home-screen app name and icon |
| `vendor/htm-preact.js` | Preact + htm, bundled so the app needs no internet |
| `.github/workflows/deploy.yml` | Version stamp + GitHub Pages deploy |

To try it locally: `python3 -m http.server` in this folder, then open http://localhost:8000. Locally the version shows as `dev`.
