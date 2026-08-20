import { useState } from 'react';
import { 
  Download, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Terminal, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Layers, 
  ExternalLink,
  ChevronRight,
  Tv,
  CheckCircle2,
  FileCode2,
  Eye,
  Sliders,
  Flame,
  Smartphone
} from 'lucide-react';
import { GitHubRelease, GitHubAsset, PlatformType, CategorizedAsset } from '../types';
import { categorizeAsset, formatBytes } from '../services/github';

interface HeroSectionProps {
  release: GitHubRelease | null;
  primaryAsset: CategorizedAsset | null;
  userPlatform: PlatformType;
  onDownloadAsset: (asset: GitHubAsset, name: string) => void;
  onOpenRepoModal: () => void;
  currentRepo: string;
}

export function HeroSection({
  release,
  primaryAsset,
  userPlatform,
  onDownloadAsset,
  onOpenRepoModal,
  currentRepo,
}: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeAudio, setActiveAudio] = useState<'JPN (FLAC)' | 'ENG (DUB)'>('JPN (FLAC)');
  const [activeSub, setActiveSub] = useState<'EN' | 'JA' | 'ES' | 'OFF'>('EN');

  const versionTag = release?.tag_name || 'v2.8.4';
  const totalDownloads = release?.assets.reduce((acc, a) => acc + (a.download_count || 0), 0) || 124800;

  const handleMainDownload = () => {
    if (primaryAsset) {
      onDownloadAsset(primaryAsset.asset, primaryAsset.asset.name);
    } else if (release?.assets && release.assets.length > 0) {
      onDownloadAsset(release.assets[0], release.assets[0].name);
    } else {
      window.open(`https://github.com/${currentRepo}/releases`, '_blank');
    }
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden border-b border-white/10 bg-black">
      
      {/* Background Geometric Grid & Ambient Flare */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-white/10 to-transparent blur-[120px] pointer-events-none rounded-full" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Minimalist Tag */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-900 text-xs font-mono text-neutral-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-white">ANDROID RELEASE AVAILABLE</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-300">1080P 60FPS AV1 MASTER</span>
          </div>

          <button
            onClick={onOpenRepoModal}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-950 text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer border border-white/10 hover:border-white/30"
          >
            <span className="text-neutral-500">Source:</span>
            <span className="text-neutral-300 underline underline-offset-2">{currentRepo}</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Hero Title & Subtext */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] text-white">
            ANIME STREAMING, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-500">
              STRIPPED TO PERFECTION.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-neutral-400 font-normal leading-relaxed">
            MOBI is an ultra-fast, minimalist streaming client for anime purists. 
            Native 1080p 60fps Full HD hardware acceleration, real-time AniList sync, and zero ads or trackers.
          </p>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            
            {/* Direct Android Download Button */}
            <button
              id="hero-primary-download-btn"
              onClick={handleMainDownload}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-black font-mono font-bold text-sm sm:text-base flex items-center justify-center gap-3 hover:bg-neutral-200 active:scale-98 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] cursor-pointer group"
            >
              <Smartphone className="w-5 h-5 stroke-[2.5] text-black transition-transform group-hover:scale-110" />
              <span>DOWNLOAD FOR ANDROID (.APK)</span>
              <span className="text-xs px-2 py-0.5 rounded bg-black text-white font-mono font-medium">
                {versionTag}
              </span>
            </button>

            {/* View Release Details Button */}
            <a
              id="hero-view-releases-link"
              href="#download"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl border border-white/20 bg-neutral-950/80 hover:bg-neutral-900 hover:border-white/40 text-neutral-200 font-mono text-sm sm:text-base flex items-center justify-center gap-2 transition-all"
            >
              <Layers className="w-4 h-4 text-neutral-400" />
              <span>Android APK & Changelog</span>
            </a>
          </div>

          {/* Platform Status Indicator */}
          <div className="pt-1 text-center">
            <span className="inline-block text-[11px] font-mono text-neutral-400">
              <span className="text-emerald-400 font-bold">● Android (Available Now)</span> • Desktop (Windows, macOS, Linux) in active development
            </span>
          </div>

          {/* Micro Specs Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-neutral-300" />
              <span>100% VirusTotal Clean</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-neutral-300" />
              <span>1080p FHD Master • 60 FPS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-neutral-300" />
              <span>{totalDownloads.toLocaleString()} Verified Downloads</span>
            </div>
          </div>
        </div>

        {/* Interactive B&W App Interface Mockup */}
        <div className="mt-14 md:mt-20 relative max-w-5xl mx-auto">
          
          {/* Outer Frame Box */}
          <div className="rounded-2xl border border-white/15 bg-neutral-950/90 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden">
            
            {/* App Window Header Bar */}
            <div className="h-10 px-4 bg-neutral-900/90 border-b border-white/10 flex items-center justify-between font-mono text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neutral-700 border border-white/10" />
                <div className="w-3 h-3 rounded-full bg-neutral-700 border border-white/10" />
                <div className="w-3 h-3 rounded-full bg-neutral-700 border border-white/10" />
                <span className="ml-3 text-neutral-300 hidden sm:inline">MOBI Player — Jujutsu Kaisen: Shibuya Incident (EP 17)</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-black border border-white/15 text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  1080P FHD • 60 FPS • 18.4 Mbps
                </span>
              </div>
            </div>

            {/* Player Viewport Screen */}
            <div className="relative aspect-video sm:aspect-[21/9] bg-black flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none">
              
              {/* Background Monochrome Anime Art Atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&auto=format&fit=crop&q=80" 
                alt="Anime Scene"
                className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-75 scale-105 transition-transform duration-700"
              />

              {/* Top Controls Overlay */}
              <div className="relative z-20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-white text-lg sm:text-2xl drop-shadow-md">
                    JUJUTSU KAISEN
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-white text-black font-semibold">
                    S2 E17
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Subtitle Selector — Active BG Only */}
                  <div className="flex rounded-lg bg-black/80 p-0.5 font-mono text-[10px]">
                    {(['EN', 'JA', 'ES', 'OFF'] as const).map((sub) => (
                      <button
                        key={sub}
                        onClick={() => setActiveSub(sub)}
                        className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
                          activeSub === sub ? 'bg-white text-black font-bold shadow-sm' : 'text-neutral-400 hover:text-white bg-transparent'
                        }`}
                      >
                        SUB: {sub}
                      </button>
                    ))}
                  </div>

                  {/* Audio Track — Active BG Only */}
                  <button
                    onClick={() => setActiveAudio(activeAudio === 'JPN (FLAC)' ? 'ENG (DUB)' : 'JPN (FLAC)')}
                    className="px-2.5 py-1 rounded-lg bg-black/80 text-xs font-mono text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{activeAudio}</span>
                  </button>
                </div>
              </div>

              {/* Center Playback Indicator */}
              <div className="relative z-20 flex items-center justify-center my-auto">
                <button
                  id="hero-mock-player-toggle"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_25px_rgba(255,255,255,0.4)] cursor-pointer"
                  aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  )}
                </button>
              </div>

              {/* Bottom Scrubber & Info Overlay */}
              <div className="relative z-20 space-y-2">
                
                {/* Simulated Subtitles */}
                {activeSub !== 'OFF' && (
                  <div className="text-center py-2">
                    <span className="inline-block px-3 py-1 rounded bg-black/80 text-white font-mono text-xs sm:text-sm tracking-wide border border-white/10 shadow-lg">
                      {activeSub === 'JA' 
                        ? '領域展開 — 伏魔御廚子 (Domain Expansion: Malevolent Shrine)' 
                        : '“Are you the strongest because you are Satoru Gojo, or are you Satoru Gojo because you are the strongest?”'}
                    </span>
                  </div>
                )}

                {/* Progress Bar */}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-neutral-400">18:42</span>
                  <div className="relative flex-1 h-1.5 rounded-full bg-white/20 cursor-pointer overflow-hidden group">
                    <div className="absolute top-0 left-0 bottom-0 w-[74%] bg-white rounded-full transition-all group-hover:h-2" />
                    <div className="absolute top-0 left-0 bottom-0 w-[88%] bg-white/30 rounded-full" />
                  </div>
                  <span className="font-mono text-xs text-neutral-400">23:50</span>
                </div>

                {/* Controls Footer */}
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pt-1">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-white">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      AniList Live Synced
                    </span>
                    <span className="hidden sm:inline text-neutral-500">|</span>
                    <span className="hidden sm:inline">Speed: 1.0x</span>
                  </div>

                  {/* 1080p Quality Lock Badge */}
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-white text-black font-bold text-[11px] font-mono shadow-sm">
                      1080P MASTER
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono hidden sm:inline">60 FPS Lossless</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Frame Label Underneath */}
          <div className="mt-3 flex items-center justify-between px-2 text-[11px] font-mono text-neutral-500">
            <span>FIGURE 1.0 — MOBI ANDROID PLAYER UI</span>
            <span>1080P FULL HD • HARDWARE ACCELERATED</span>
          </div>

        </div>

      </div>

    </section>
  );
}
