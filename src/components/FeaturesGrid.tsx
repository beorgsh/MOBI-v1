import { useState } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  DownloadCloud, 
  RefreshCw, 
  Sliders, 
  Moon, 
  Cpu, 
  Lock, 
  Radio, 
  Code2, 
  Sparkles,
  WifiOff,
  Check
} from 'lucide-react';

const FEATURE_CATEGORIES = ['ALL ARCHITECTURE', 'PLAYBACK & 1080P', 'PRIVACY & SYNC', 'MOBILE VAULT'] as const;
type FeatureCategory = typeof FEATURE_CATEGORIES[number];

const FEATURES = [
  {
    category: 'PLAYBACK & 1080P',
    icon: <Cpu className="w-6 h-6 text-white" />,
    tag: '1080P MASTER',
    title: '1080p Full HD Hardware Decoding',
    description: 'Tuned AV1 & HEVC hardware decoder consuming 45% less battery while rendering crystal-clear 1080p 60fps Full HD master anime streams with zero framedrops.',
  },
  {
    category: 'PRIVACY & SYNC',
    icon: <ShieldCheck className="w-6 h-6 text-white" />,
    tag: 'PRIVACY FIRST',
    title: 'Zero Ads, Zero Telemetry',
    description: 'No tracker scripts, no third-party analytics, no injected banner ads, no login paywalls. 100% open source under GPL-3.0.',
  },
  {
    category: 'MOBILE VAULT',
    icon: <WifiOff className="w-6 h-6 text-white" />,
    tag: 'OFFLINE VAULT',
    title: '1080p Offline Downloads',
    description: 'Cache full 1080p anime seasons with dual audio channels (Japanese FLAC / English Dub) and soft subtitles to watch anywhere without internet.',
  },
  {
    category: 'PRIVACY & SYNC',
    icon: <RefreshCw className="w-6 h-6 text-white" />,
    tag: 'ANILIST SYNC',
    title: 'Real-Time AniList Integration',
    description: 'Live bi-directional AniList & MyAnimeList tracking. Episode progress, ratings, and library status update instantly as you finish watching.',
  },
  {
    category: 'MOBILE VAULT',
    icon: <Moon className="w-6 h-6 text-white" />,
    tag: 'OLED BLACKOUT',
    title: 'AMOLED Monochromatic Theme',
    description: 'Designed in true black (#000000) specifically for OLED Android mobile displays, saving battery and eliminating eye strain in dark environments.',
  },
  {
    category: 'PLAYBACK & 1080P',
    icon: <Sliders className="w-6 h-6 text-white" />,
    tag: 'CUSTOMIZABLE',
    title: 'Custom Scrapers & Sources',
    description: 'Extensible community provider architecture. Add custom scrapers, torrent streaming engines, and subtitle providers with ease.',
  },
];

export function FeaturesGrid() {
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>('ALL ARCHITECTURE');

  const filteredFeatures = activeCategory === 'ALL ARCHITECTURE'
    ? FEATURES
    : FEATURES.filter(f => f.category === activeCategory);

  return (
    <section id="features" className="py-20 md:py-32 bg-black border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 text-xs font-mono text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>ENGINEERED ARCHITECTURE</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            BUILT FOR SPEED. <br />
            REFINED FOR ENTHUSIASTS.
          </h2>
          <p className="text-neutral-400 font-mono text-sm sm:text-base">
            Every layer in MOBI is optimized for zero latency, pure 1080p playback, and visual purity.
          </p>
        </div>

        {/* Feature Category Header Bar — Active Background Only Style */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-950 border border-white/10 w-fit mb-10 font-mono text-xs">
          {FEATURE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-bold shadow-sm'
                    : 'text-neutral-400 hover:text-white bg-transparent'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatures.map((feat, idx) => (
            <div
              key={feat.title}
              className="p-8 rounded-2xl bg-neutral-950 border border-white/10 hover:border-white/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-black border border-white/15 group-hover:scale-105 transition-transform">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 rounded bg-black text-neutral-400 border border-white/10">
                    {feat.tag}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-neutral-100">
                  {feat.title}
                </h3>

                <p className="text-sm text-neutral-400 font-sans leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="pt-8 flex items-center justify-between text-xs font-mono text-neutral-600 group-hover:text-neutral-400 transition-colors">
                <span>0{idx + 1} // ARCH</span>
                <span>STATUS: OPERATIONAL</span>
              </div>
            </div>
          ))}
        </div>

        {/* Monochromatic Comparison Table */}
        <div className="mt-16 rounded-2xl bg-neutral-950 border border-white/15 p-6 sm:p-8">
          <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
            <h3 className="font-display font-bold text-2xl text-white">
              HOW MOBI COMPARES
            </h3>
            <p className="text-xs font-mono text-neutral-400">
              MOBI vs Standard Commercial Anime Platforms & Browser Scrapers
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs text-neutral-300">
              <thead>
                <tr className="border-b border-white/15 text-neutral-400 uppercase">
                  <th className="py-3 px-4">Capability</th>
                  <th className="py-3 px-4 text-white font-bold bg-neutral-900/60 rounded-t-lg">MOBI App (Android)</th>
                  <th className="py-3 px-4">Browser Anime Sites</th>
                  <th className="py-3 px-4">Commercial Streaming Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Intrusive Ads & Popups</td>
                  <td className="py-3.5 px-4 text-white font-bold bg-neutral-900/40">0 (Zero)</td>
                  <td className="py-3.5 px-4 text-neutral-400">Heavy Popunders / Redirects</td>
                  <td className="py-3.5 px-4 text-neutral-400">Unskippable Video Ads</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Hardware AV1 Decoding</td>
                  <td className="py-3.5 px-4 text-white font-bold bg-neutral-900/40">✓ Native 1080p 60fps Master</td>
                  <td className="py-3.5 px-4 text-neutral-400">✗ Browser Limited (CPU heavy)</td>
                  <td className="py-3.5 px-4 text-neutral-400">Limited (DRM restricted)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Offline Vault Downloads</td>
                  <td className="py-3.5 px-4 text-white font-bold bg-neutral-900/40">✓ Unlimited 1080p Batch</td>
                  <td className="py-3.5 px-4 text-neutral-400">✗ None</td>
                  <td className="py-3.5 px-4 text-neutral-400">Tier Restricted (Expires)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">Open Source License</td>
                  <td className="py-3.5 px-4 text-white font-bold bg-neutral-900/40">✓ GPL-3.0 on GitHub</td>
                  <td className="py-3.5 px-4 text-neutral-400">✗ Closed</td>
                  <td className="py-3.5 px-4 text-neutral-400">✗ Proprietary</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-white">AniList / MAL Auto-Scrobble</td>
                  <td className="py-3.5 px-4 text-white font-bold bg-neutral-900/40">✓ Bi-directional Instant</td>
                  <td className="py-3.5 px-4 text-neutral-400">✗ Manual entry only</td>
                  <td className="py-3.5 px-4 text-neutral-400">✗ Isolated ecosystem</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
