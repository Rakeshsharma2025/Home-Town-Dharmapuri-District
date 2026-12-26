# Discover Dharmapuri

[![React](https://img.shields.io/badge/React-UI-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20graphics-black?logo=threedotjs)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-styling-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)](https://web.dev/explore/progressive-web-apps)

## Project Overview

**Discover Dharmapuri** is an interactive 3D tourist guide and installable Progressive Web App (PWA) for Dharmapuri, Tamil Nadu, India. Explore local attractions, plan a day trip, and use the audio guide from desktop or mobile.

## Key Features

- **Immersive 3D experience:** Interactive hero visuals and tilt-enabled destination cards, built with Three.js and React Three Fiber.
- **Dharmapuri destinations:** Discover Hogenakkal Falls, Theerthamalai, Adhiyamankottai, Vathalmalai, Kottai Kovil, Chinnar Dam, Harur, and the Subramanya Siva Memorial.
- **Audio tourist guide:** Listen to destination information using the browser's Web Speech API.
- **Interactive map:** Explore places with an OpenStreetMap map powered by Leaflet.
- **Personal trip planning:** Sign up, log in, continue in guest mode, or log out. Save favorite destinations and build a day-trip itinerary.
- **Installable PWA:** Install the mobile-friendly web app and use its offline-ready experience. Serve the app over HTTPS for installation.
- **Mobile app packaging readiness:** The web app can be packaged for distribution through Google Play using a Trusted Web Activity (TWA) or Capacitor.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React |
| Development and production build | Vite |
| 3D graphics | Three.js, React Three Fiber |
| Styling | Tailwind CSS |
| Maps | Leaflet, OpenStreetMap |
| Audio narration | Web Speech API |
| Installable web app | Progressive Web App (PWA) |
| Android packaging options | Trusted Web Activity (TWA) or Capacitor |

## Local Setup & Installation

You need [Node.js](https://nodejs.org/) and npm installed.

```bash
git clone https://github.com/Rakeshsharma2025/Home-Town-Dharmapuri-District.git
cd Home-Town-Dharmapuri-District
npm install
npm run dev -- --host
```

Open the local URL printed by Vite in your terminal. To create a production build:

```bash
npm run build
```

## Deployment & Mobile App Installation

### Deploy the web app

Deploy the project to a static hosting provider such as [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/), using `npm run build` as the build command and the generated build directory as the publish directory. Configure the deployment to serve the app over **HTTPS**; secure hosting is required for PWA installation and service-worker features.

### Install the PWA

Visit the deployed HTTPS site on a supported mobile browser and choose its **Install app** or **Add to Home Screen** option. The exact prompt and menu labels vary by browser and device. The app's offline experience depends on its configured PWA caching and the content already available on the device.

### Package for Google Play

For a store release, package the deployed HTTPS app with either a TWA or Capacitor. A TWA launches the web app from its verified web origin; Capacitor wraps the web app in a native Android container. Both approaches require Android project configuration, app icons and metadata, signing, and testing. Build and sign the release bundle, then follow the current Google Play Console requirements to publish it. Packaging readiness does not by itself publish an app to Google Play.

## Contributing

Contributions are welcome. Open an issue to discuss a bug or proposed change, then submit a pull request with a focused description of what changed and how it was checked. For code changes, install dependencies and run the available build before submitting.

## License

This project is licensed under the MIT License.
