# Discover Dharmapuri — HTTPS Hosting & Google Play Store Deployment Guide

## Why Installing From `http://10.47.210.156:5173/` Fails on Mobile

Modern mobile browsers (**Android Chrome**, **Edge**, and **iOS Safari**) strictly require a **secure origin (HTTPS or `localhost`)** to register a Service Worker and fire the native `beforeinstallprompt` popup.

- ✅ `http://localhost:5173` → Works on your PC (treated as secure)
- ❌ `http://10.47.210.156:5173` → **Blocked on phones** (plain HTTP LAN IP disables Service Workers, offline caching, and the native **Install App** prompt)
- ✅ `https://discover-dharmapuri.vercel.app` (or Netlify) → **Full one-tap mobile app install, offline mode, and Play Store packaging!**

---

## Step 1: Free HTTPS Deployment (Fixes Mobile Download Immediately)

First make sure the production build succeeds locally:

```bash
npm run build
```

This creates a clean, deploy-ready `dist/` folder including:
- `dist/manifest.webmanifest` (with PNG `192x192`, `512x512`, and `maskable` icons)
- `dist/sw.js` (auto-updating Workbox offline Service Worker)
- `dist/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon-180.png`

### Option A: Deploy to Vercel (Recommended — 2 minutes)
1. Push this project to a GitHub repository (or install the CLI: `npm i -g vercel`).
2. Visit [vercel.com](https://vercel.com), click **Add New Project**, and import your repo.
3. Verify build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
5. Open your live `https://*.vercel.app` link on your Android phone (Chrome) or iPhone (Safari):
   - On **Android Chrome**, tap the **Install App** button inside the app to trigger the native install popup immediately!
   - On **iPhone Safari**, tap **Share → Add to Home Screen**.

### Option B: Deploy to Netlify (Drag-and-Drop or Git)
1. Visit [app.netlify.com](https://app.netlify.com).
2. Drag and drop your built `dist/` folder directly onto Netlify Drop — OR connect your GitHub repo (`Build command: npm run build`, `Publish directory: dist`).
3. You immediately get a free `https://*.netlify.app` URL with automatic SSL.

> **SPA Routing Note:** If you later add client-side path routes (beyond query params like `/?tab=guide`), add a `vercel.json` or `public/_redirects` rule (`/* /index.html 200`).

---

## Step 2: Package Into a Signed Android `.aab` for Google Play Store

Google Play Console requires a signed **Android App Bundle (`.aab`)** file. You have two clean paths:

### Path A: PWABuilder / Bubblewrap (TWA — Fastest & Zero Native Code)

A **Trusted Web Activity (TWA)** wraps your live HTTPS PWA inside a genuine Android app with full-screen display and zero browser URL bar.

1. Once deployed to HTTPS, go to [pwabuilder.com](https://www.pwabuilder.com/).
2. Paste your live `https://...` URL and click **Start**.
3. Confirm your **Report Card** shows green checks for Manifest (`192px` & `512px` + `maskable` PNG icons) and Service Worker.
4. Click **Package for Stores → Android → Generate Package**.
5. Fill in your app identity:
   - **Package ID:** `in.dharmapuri.discover` (reverse domain format)
   - **App Name:** `Discover Dharmapuri`
   - **Launcher Name:** `Dharmapuri`
   - **Display Mode:** `standalone`
   - **Signing Key:** Create new keystore (save your `.keystore` file and passwords safely!)
6. Download the `.zip` containing:
   - `app-release-bundle.aab` → Upload directly to **Google Play Console**
   - `assetlinks.json` → Host at `https://<your-domain>/.well-known/assetlinks.json` to remove the Chrome address bar inside the app!

*(Alternatively via CLI using Bubblewrap: `npm i -g @bubblewrap/cli`, then `bubblewrap init --manifest https://<your-domain>/manifest.webmanifest` and `bubblewrap build`.)*

### Path B: Capacitor (Best if You Want Offline-Bundled Web Assets & Native Plugins)

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Discover Dharmapuri" "in.dharmapuri.discover" --web-dir dist
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Inside **Android Studio**:
1. Connect an Android device or emulator to test the app.
2. Go to **Build → Generate Signed Bundle / APK...**
3. Select **Android App Bundle (`.aab`)**.
4. Create/select your upload keystore and build the `release` bundle.

---

## Step 3: Google Play Console Upload Checklist

1. Create a Google Play Developer account ($25 one-time fee).
2. Create a new app: **Discover Dharmapuri**.
3. Upload your signed `.aab` under **Testing → Internal testing** first (recommended) or **Production**.
4. Prepare store assets:
   - App icon: `512 × 512` PNG (use `public/icons/icon-512.png`)
   - Feature graphic: `1024 × 500` PNG
   - At least 2 phone screenshots (Portrait)
5. Complete **App content** forms:
   - **Privacy Policy URL** (note that local demo auth stores data on-device; update if you connect Firebase Auth)
   - **Account deletion info** (required for apps with account creation)
   - **Data safety**, **Content rating**, and **Target audience**
6. Roll out to **Internal testing**, verify on a real Android phone, then promote to **Production**.

---

## Future Upgrade: Swapping Mock Auth to Firebase Auth

All authentication and user trip data live cleanly inside `src/context/AuthContext.tsx`:
- Keep the exported `AuthContextValue` TypeScript interface unchanged.
- Swap `login`, `signup`, and `logout` to Firebase Auth (`signInWithEmailAndPassword`, `createUserWithEmailAndPassword`, `signOut`, `onAuthStateChanged`).
- Swap `readUserData` / `writeUserData` to Firestore (`users/{uid}/tripData`).
- No UI component changes needed!
