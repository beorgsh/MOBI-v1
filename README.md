<div align="center">

# MOBI

### Ultra-Fast • Minimalist • 1080p 60fps Anime Streaming Client for Android (React Native)

[![Latest Release](https://img.shields.io/github/v/release/beorgsh/MOBI-v1?style=flat-square&color=white&label=Release)](https://github.com/beorgsh/MOBI-v1/releases)
[![License](https://img.shields.io/badge/license-GPL--3.0-white?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Android%207.0%2B%20(React%20Native)-white?style=flat-square)](https://github.com/beorgsh/MOBI-v1/releases)
[![AniList](https://img.shields.io/badge/sync-AniList%20API-blue?style=flat-square)](https://anilist.co)

</div>

---

## ⚡ Highlights

- **React Native Powered**: Native Android performance with zero latency and smooth touch gestures.
- **1080p Full HD Video Engine**: Hardware-accelerated AV1 and HEVC decoding for crisp 60fps playback.
- **Zero Ads & Zero Telemetry**: Clean client-side architecture without trackers or background telemetry.
- **Real-Time AniList Integration**: Direct GraphQL synchronization for episode progress, ratings, and catalog search.
- **Offline Batch Downloads**: Cache episodes directly to your local storage with soft subtitles and multi-track audio.
- **Monochrome AMOLED UI**: True black (`#000000`) theme optimized for OLED mobile displays.

---

## 📥 Download

Download the latest release APK: [**MOBI-v1.0.0-3.apk**](https://github.com/beorgsh/MOBI-v1/releases/download/v1.0.0/MOBI-v1.0.0-3.apk)

### 🔐 Cryptographic Checksum (SHA-256)
```text
9760d44effdf5757e5d1cf9f2c7007e0a8ff49b493a23fac0b0b3db55a40bf29  MOBI-v1.0.0-3.apk
```

---

## 🛠️ Installation Guide (Android)

1. Download **`MOBI-v1.0.0-3.apk`** from the [GitHub Releases](https://github.com/beorgsh/MOBI-v1/releases/tag/v1.0.0) section.
2. Tap the file in your notification bar or File Manager.
3. When prompted by Android, toggle **"Allow installation from this source"**.
4. Tap **Install** and launch **MOBI**.

---

## 💻 Development & Build

### Prerequisites
- Node.js 18+ & npm
- React Native CLI
- Android SDK (API 34+) & JDK 17

```bash
# 1. Clone the repository
git clone https://github.com/beorgsh/MOBI-v1.git
cd MOBI-v1

# 2. Install dependencies
npm install

# 3. Run on connected Android device / emulator
npx react-native run-android

# 4. Generate release APK
cd android && ./gradlew assembleRelease
```

---

## 📄 License

This project is open-source software under the [GPL-3.0 License](LICENSE).  
Created and maintained by [@beorgsh](https://github.com/beorgsh).
