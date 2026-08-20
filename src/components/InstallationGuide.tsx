import { useState } from 'react';
import { 
  Smartphone, 
  Laptop, 
  Apple, 
  Terminal, 
  Check, 
  Copy, 
  ShieldCheck, 
  ChevronRight, 
  Info, 
  ExternalLink, 
  Code,
  Sparkles
} from 'lucide-react';
import { PlatformType } from '../types';

export function InstallationGuide({ userPlatform }: { userPlatform: PlatformType }) {
  const [activeTab, setActiveTab] = useState<'android' | 'react_native_build' | 'readme'>('android');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const README_CONTENT = `<div align="center">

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
- **Monochrome AMOLED UI**: True black (#000000) theme optimized for OLED mobile displays.

---

## 📥 Download

Download the latest release APK: [MOBI-v1.0.0-3.apk](https://github.com/beorgsh/MOBI-v1/releases/download/v1.0.0/MOBI-v1.0.0-3.apk)

### 🔐 Cryptographic Checksum (SHA-256)
9760d44effdf5757e5d1cf9f2c7007e0a8ff49b493a23fac0b0b3db55a40bf29  MOBI-v1.0.0-3.apk

---

## 🛠️ Installation Guide (Android)

1. Download **MOBI-v1.0.0-3.apk** from the GitHub Releases section.
2. Tap the file in your notification bar or File Manager.
3. When prompted by Android, toggle "Allow installation from this source".
4. Tap Install and launch MOBI.

---

## 💻 Development & Build

### Prerequisites
- Node.js 18+ & npm
- React Native CLI
- Android SDK (API 34+) & JDK 17

\`\`\`bash
# 1. Clone the repository
git clone https://github.com/beorgsh/MOBI-v1.git
cd MOBI-v1

# 2. Install dependencies
npm install

# 3. Run on connected Android device / emulator
npx react-native run-android

# 4. Generate release APK
cd android && ./gradlew assembleRelease
\`\`\`

---

## 📄 License

This project is open-source software under the GPL-3.0 License.
Created and maintained by @beorgsh.`;

  return (
    <section id="installation" className="py-20 md:py-28 bg-neutral-950 border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 text-xs font-mono text-neutral-300">
            <Terminal className="w-3.5 h-3.5 text-white" />
            <span>DEPLOYMENT & SETUP</span>
            <span className="text-neutral-500">•</span>
            <span className="text-emerald-400 font-bold">ANDROID AVAILABLE NOW</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            ANDROID INSTALLATION GUIDE
          </h2>
          <p className="text-neutral-400 font-mono text-sm sm:text-base">
            Simple 2-minute sideload instructions for Android phones, tablets, and Android TV.
          </p>
        </div>

        {/* Tab Buttons — Active BG Only */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black border border-white/10 font-mono text-xs overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('android')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'android'
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Android (.APK)</span>
            </button>

            <button
              onClick={() => setActiveTab('react_native_build')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'react_native_build'
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>React Native Build</span>
            </button>

            <button
              onClick={() => setActiveTab('readme')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'readme'
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>README.md</span>
            </button>
          </div>
        </div>

        {/* Instructions Content Box */}
        <div className="max-w-4xl mx-auto bg-black border border-white/15 rounded-2xl p-6 sm:p-10">
          
          {activeTab === 'android' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-white" />
                  How to Install MOBI APK on Android
                </h3>
                <span className="text-xs font-mono text-emerald-400 font-bold">Android 7.0+ (ARM64 / ARMv7 / x86)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                <div className="p-5 rounded-xl bg-neutral-950 border border-white/10 space-y-2">
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-black">1</span>
                    Download APK
                  </div>
                  <p className="text-neutral-400 leading-relaxed">
                    Download <strong>MOBI-v1.0.0-3.apk</strong> directly from GitHub Releases or the download section above.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-neutral-950 border border-white/10 space-y-2">
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-black">2</span>
                    Allow Sideloading
                  </div>
                  <p className="text-neutral-400 leading-relaxed">
                    When prompted by Chrome or your File Manager, enable <em>"Install unknown apps"</em> or <em>"Allow from this source"</em>.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-neutral-950 border border-white/10 space-y-2">
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-black">3</span>
                    Launch & Enjoy
                  </div>
                  <p className="text-neutral-400 leading-relaxed">
                    Tap Install. Open MOBI, browse the AniList catalog, and start streaming in crystal-clear 1080p Full HD.
                  </p>
                </div>
              </div>

              {/* Android TV & FireStick Notice */}
              <div className="p-4 rounded-xl bg-neutral-900/60 border border-white/10 flex items-start gap-3 font-mono text-xs text-neutral-300">
                <Info className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <p>
                  <strong>Android TV & Google TV:</strong> Sideload the APK using the <code className="text-white bg-black px-1.5 py-0.5 rounded border border-white/10">Downloader</code> app or transfer via <code className="text-white bg-black px-1.5 py-0.5 rounded border border-white/10">Send Files to TV</code>. Full D-Pad navigation is supported out of the box.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'react_native_build' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                  <Code className="w-5 h-5 text-white" />
                  React Native Development & Build
                </h3>
                <span className="text-xs font-mono text-emerald-400 font-bold">CLI / Gradle</span>
              </div>

              <div className="space-y-4 font-mono text-xs text-neutral-300">
                <p className="text-neutral-400">
                  Prerequisites: Node.js 18+, React Native CLI, Android SDK (API 34+), JDK 17.
                </p>

                <div className="space-y-2">
                  <div className="text-neutral-400 font-bold">1. Clone & Install Dependencies</div>
                  <div className="p-3 bg-neutral-950 rounded-lg border border-white/10 flex items-center justify-between">
                    <code className="text-white">git clone https://github.com/beorgsh/MOBI-v1.git && cd MOBI-v1 && npm install</code>
                    <button
                      onClick={() => handleCopy('git clone https://github.com/beorgsh/MOBI-v1.git && cd MOBI-v1 && npm install', 'clone-cmd')}
                      className="p-1 rounded text-neutral-400 hover:text-white"
                    >
                      {copiedCmd === 'clone-cmd' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-neutral-400 font-bold">2. Run Dev Environment (Android Emulator / Device)</div>
                  <div className="p-3 bg-neutral-950 rounded-lg border border-white/10 flex items-center justify-between">
                    <code className="text-white">npx react-native run-android</code>
                    <button
                      onClick={() => handleCopy('npx react-native run-android', 'run-cmd')}
                      className="p-1 rounded text-neutral-400 hover:text-white"
                    >
                      {copiedCmd === 'run-cmd' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-neutral-400 font-bold">3. Assemble Release APK</div>
                  <div className="p-3 bg-neutral-950 rounded-lg border border-white/10 flex items-center justify-between">
                    <code className="text-white">cd android && ./gradlew assembleRelease</code>
                    <button
                      onClick={() => handleCopy('cd android && ./gradlew assembleRelease', 'build-cmd')}
                      className="p-1 rounded text-neutral-400 hover:text-white"
                    >
                      {copiedCmd === 'build-cmd' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'readme' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-white" />
                  Repository README.md
                </h3>
                <button
                  onClick={() => handleCopy(README_CONTENT, 'readme-copy')}
                  className="px-3 py-1.5 rounded-lg bg-white text-black font-mono text-xs font-bold flex items-center gap-1.5 hover:bg-neutral-200 transition-colors"
                >
                  {copiedCmd === 'readme-copy' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>
              </div>

              <div className="relative">
                <pre className="p-4 rounded-xl bg-neutral-950 border border-white/10 font-mono text-xs text-neutral-300 overflow-x-auto max-h-96 whitespace-pre-wrap leading-relaxed">
                  {README_CONTENT}
                </pre>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
