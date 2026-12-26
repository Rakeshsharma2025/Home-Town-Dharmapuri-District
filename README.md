# Discover Dharmapuri — 3D Tourist Guide & Heritage Explorer

> **Land of Heritage, Nature & Culture** (`தகடூர் — தர்மபுரி`, Tamil Nadu, India)

An interactive **3D Hometown Explorer Website & installable Progressive Web App (PWA)** built for **Dharmapuri, Tamil Nadu**. Features a lightweight interactive Three.js 3D terrain hero, 3D tilt-effect guided tour cards with built-in voice narration, an OpenStreetMap/Leaflet attraction map, a day-trip itinerary builder, mock authentication ready for Firebase Auth, and offline PWA support.

---

## Key Features

### 3D Interactive Hero & Tourist Guide Experience
- **Three.js / React Three Fiber Hero:** Interactive stylized globe, orbital Kaveri & saffron rings, wireframe Eastern Ghats terrain, ambient particles, and floating **Tagadur Beacon** compass badge (`12.1211° N, 78.1582° E`), with automatic WebGL / reduced-motion fallback.
- **3D Tilt Tour Cards:** All 8 landmarks feature perspective tilt, real Wikimedia Commons photography with built-in offline SVG fallbacks, **estimated visit duration**, **crowd level badges** (`Low` / `Moderate` / `High`), and one-tap **Google Maps Directions**.
- **Built-in Audio Guide Narration:** Uses the browser's `window.speechSynthesis` API (`en-IN` preferred) so visitors can listen to spoken histories and tips hands-free.
- **Interactive Detail Drawer:** Photo carousel, timing/entry notes, historical significance, activities, local travel tips, visited toggle, and personal trip note editor.

### Featured Dharmapuri Destinations
1. **Hogenakkal Falls** (`ஒகேனக்கல் அருவி`) — *Niagara of India*, Kaveri carbonatite rocks, coracle rides, herbal oil massage & hanging bridge.
2. **Theerthamalai Temple & Hills** (`தீர்த்தமலை கோவில்`) — Ancient hilltop Shiva shrine near Harur & sacred mineral springs.
3. **Adhiyamankottai** (`அதியமான் கோட்டை`) — Sangam-era capital of King Adhiyaman Neduman Anji & Chennaraya Perumal Temple.
4. **Vathalmalai (Vathal Hills)** (`வத்தல்மலை`) — Misty coffee-scented hill station with 24 hairpin bends.
5. **Kottai Kovil (Mallikarjuneswarar)** (`கோட்டை கோவில்`) — Historic fort-quarter Shiva temple with Nolamba/Chola/Vijayanagara stone artistry.
6. **Chinnar Dam & Thoppur Ghat** (`சின்னார் அணை & தொப்பூர் மலை`) — Scenic mountain pass & reservoir vistas.
7. **Muthur & Harur Surroundings** (`முத்தூர் & அரூர்`) — Emerald foothills, mango orchards & serene rural trails.
8. **Subramanya Siva Memorial** (`சுப்பிரமணிய சிவா நினைவிடம்`) — Papparapatti freedom-fighter memorial & archives.

### Day-Trip Itinerary Builder & Cultural Guide
- **My Dharmapuri Trip:** Build a custom timeline with Haversine-estimated drive times between stops, total day duration, reorder/remove controls, and 1-click curated presets (*Classic 1-Day Explorer* and *Hills & Sacred Springs*).
- **History, Culture, Food & Travel:** Sangam-era King Adhiyaman & Avvaiyar (*Nellikkai* legend), Krishnagiri–Dharmapuri mango/tamarind/millet/granite economy, Pongal & Mariamman festivals, Hogenakkal river fish fry, filter kaapi, banana-leaf meals, and road/rail/air connectivity.

### Authentication & Personalization (Play Store Ready)
- Cleanly isolated **`AuthContext.tsx`** (`localStorage` mock auth) ready for drop-in **Firebase Auth + Firestore** migration.
- Supports **Sign Up**, **Log In** (validation, show/hide password), **Continue as Guest**, and **Log Out**.
- Per-user **Saved Favorites**, **Visited Checklist** with progress bar, **Trip Notes**, and **Day-Trip Itinerary**.

### Interactive Map & PWA Mobile App
- **OpenStreetMap + Leaflet Map:** Dark/light adaptive tiles pinning all 8 landmarks with color-coded markers, clickable popups, and fly-to navigation.
- **Mobile-First 5-Tab Navigation:** Sticky bottom bar (`Explore`, `Guide`, `Map`, `Saved`, `Profile`) with safe-area padding for notched phones and a sleek glassmorphic desktop navbar (`>= 1024px`).
- **PWA Install & Offline Support:** Configured with `vite-plugin-pwa`, auto-updating Workbox service worker, runtime caching for images/tiles/fonts, real PNG icons (`192×192`, `512×512`, `maskable 512×512`, `apple-touch-icon 180×180`), and an HTTP-LAN-aware install modal.
- **Theme Support:** Persistent Twilight Dark Mode and Daylight Light Mode.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS 3
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion
- **Maps:** Leaflet, React Leaflet, OpenStreetMap
- **Icons & Audio:** Lucide React, Web Speech API (`speechSynthesis`)
- **PWA:** `vite-plugin-pwa`, Workbox

---

## Getting Started Locally

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local dev server (accessible on mobile over same Wi-Fi)
npm run dev -- --host

# Build production bundle (creates dist/ with manifest & service worker)
npm run build

# Preview production build
npm run preview
```

---

## Deployment & Google Play Store Packaging

- **Netlify:** Ready via [`netlify.toml`](./netlify.toml) and [`public/_redirects`](./public/_redirects).
- **Vercel:** Ready via [`vercel.json`](./vercel.json).
- **Android `.aab` & Play Console Guide:** See [`PLAY_STORE_DEPLOYMENT.md`](./PLAY_STORE_DEPLOYMENT.md) for HTTPS hosting (required for native `beforeinstallprompt` & Service Workers on mobile) and packaging via **PWABuilder / Bubblewrap (TWA)** or **Capacitor**.

---

## Project Structure

```text
discover-dharmapuri/
├── public/
│   ├── icons/                # PNG (192, 512, maskable, apple-touch) & SVG app icons
│   ├── images/               # Offline SVG fallback illustrations
│   ├── favicon.svg
│   └── _redirects            # SPA fallback for Netlify / Cloudflare Pages
├── src/
│   ├── components/           # 3D Hero, Navbar, Guided Cards, Modal, Map, Guide, Profile, Auth, Install
│   ├── context/              # AuthContext.tsx (mock auth + per-user trip data)
│   ├── data/                 # dharmapuri.ts (landmarks, audio scripts, culture, food, reach)
│   ├── hooks/                # useAudioGuide, useInstallPrompt, useLowPower, useTheme
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── netlify.toml
├── vercel.json
├── vite.config.ts
├── tailwind.config.js
└── PLAY_STORE_DEPLOYMENT.md
```

---

## Credits

- Landmark photography via **Wikimedia Commons** (with built-in offline SVG fallbacks).
- Map data by **OpenStreetMap** contributors.
- Crafted with pride for **Dharmapuri, Tamil Nadu (`636 701`)**.
