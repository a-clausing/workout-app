# Garage Log

A fast, offline workout log built for one-handed use between sets.

- **Log**: add exercises by equipment → exercise → variation. Each exercise pre-fills from what you did last time. Steppers or typing for weight and reps, per-set *To failure* / *Tempo* tags, supersets organized by rounds, an automatic rest timer, and PR badges when you beat your best.
- **Library**: every exercise has its own variations and a primary muscle. Star favorites and drag them into order.
- **History**: past workouts with full set details and **Repeat this workout**. **Progress** shows sets per muscle for the last 7 days and personal records (estimated 1-rep max).

## Your data

Everything is saved on the device in the browser's local storage. Nothing is sent anywhere, and it works with no signal.

Use **History → Progress → Your data → Export backup** now and then. Clearing browser data or switching phones would erase what's stored. **Import backup** restores a file.

## Install on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: Share → **Add to Home Screen**. Android: ⋮ → **Install app**.
3. Open it from the home-screen icon. After the first load it works offline.

## Hosting on GitHub Pages

Settings → Pages → *Build and deployment* → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save. The site appears at `https://<username>.github.io/<repo>/` within a minute or two.

## Making changes

There's no build step: edit the files and push.

| File | What it is |
| --- | --- |
| `index.html` | Page shell, app meta tags, service worker registration |
| `app.js` | The whole app: data, logic, and screens (Preact + htm) |
| `style.css` | Shared styles |
| `sw.js` | Offline cache |
| `manifest.webmanifest`, `icons/` | Home-screen app name and icon |
| `vendor/htm-preact.js` | Preact + htm, bundled so the app needs no internet |

**After changing any file, bump `VERSION` in `sw.js`** (e.g. `garage-log-v2`). Otherwise phones keep serving the old cached copy.

To try it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
