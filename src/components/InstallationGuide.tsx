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
  const [activeTab, setActiveTab] = useState<'android' | 'desktop_build'>('android');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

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
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black border border-white/10 font-mono text-xs">
            <button
              onClick={() => setActiveTab('android')}
              className={`px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'android'
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Android (.APK) • Available Now</span>
            </button>

            <button
              onClick={() => setActiveTab('desktop_build')}
              className={`px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'desktop_build'
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Laptop className="w-4 h-4" />
              <span>Desktop & Web (In Development)</span>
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
                    Download the latest <strong>.apk</strong> release file from the download button above or GitHub releases.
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

          {activeTab === 'desktop_build' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                  <Laptop className="w-5 h-5 text-white" />
                  Desktop & Native Clients (Roadmap)
                </h3>
                <span className="text-xs font-mono text-neutral-400">Windows, macOS & Linux in progress</span>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-white/10 font-mono text-xs text-neutral-300 space-y-3">
                <p className="text-neutral-300 leading-relaxed">
                  Currently, official precompiled binaries are provided for <strong>Android</strong>. Desktop builds for Windows, macOS, and Linux are actively being developed under our open-source roadmap.
                </p>
                <p className="text-neutral-400">
                  Contributors can build from source using Node.js & Android SDK:
                </p>
                <div className="p-3 bg-black rounded-lg border border-white/15 flex items-center justify-between">
                  <code className="text-white">git clone https://github.com/afritv/mobi-app && cd mobi-app && npm install</code>
                  <button
                    onClick={() => handleCopy('git clone https://github.com/afritv/mobi-app && cd mobi-app && npm install', 'clone-cmd')}
                    className="p-1 rounded text-neutral-400 hover:text-white"
                  >
                    {copiedCmd === 'clone-cmd' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
