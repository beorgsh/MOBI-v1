import { useState, useEffect, type FormEvent } from 'react';
import { 
  Play, 
  Tv, 
  Sparkles, 
  Sliders, 
  Film, 
  Volume2, 
  Bookmark, 
  DownloadCloud, 
  Eye, 
  Check, 
  Layers, 
  Zap,
  Flame,
  Star,
  Clock,
  Compass,
  ExternalLink,
  Search,
  RefreshCw,
  TrendingUp,
  Award
} from 'lucide-react';
import { fetchAniListAnime, AniListMedia, FALLBACK_ANILIST_DATA } from '../services/anilist';

type FilterTab = 'TRENDING' | 'POPULAR' | 'TOP_RATED';

export function AppPreviewSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('TRENDING');
  const [searchQuery, setSearchQuery] = useState('');
  const [animeList, setAnimeList] = useState<AniListMedia[]>(FALLBACK_ANILIST_DATA);
  const [selectedAnime, setSelectedAnime] = useState<AniListMedia>(FALLBACK_ANILIST_DATA[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLiveFromAniList, setIsLiveFromAniList] = useState(true);
  const [isSimulatingStream, setIsSimulatingStream] = useState(false);
  const [downloadedMock, setDownloadedMock] = useState(false);

  const loadAniList = async (tab: FilterTab, search?: string) => {
    setIsLoading(true);
    let sort = ['TRENDING_DESC', 'POPULARITY_DESC'];
    if (tab === 'POPULAR') {
      sort = ['POPULARITY_DESC'];
    } else if (tab === 'TOP_RATED') {
      sort = ['SCORE_DESC'];
    }

    const res = await fetchAniListAnime({
      sort,
      search: search?.trim(),
      perPage: 10,
    });

    if (res.media.length > 0) {
      setAnimeList(res.media);
      setSelectedAnime(res.media[0]);
      setIsLiveFromAniList(!res.isFallback);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadAniList(activeTab);
  }, [activeTab]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      loadAniList(activeTab, searchQuery);
    } else {
      loadAniList(activeTab);
    }
  };

  const currentTitle = selectedAnime.title.english || selectedAnime.title.romaji || 'Anime Title';
  const currentJpTitle = selectedAnime.title.native || selectedAnime.title.romaji || '';
  const currentCover = selectedAnime.coverImage?.extraLarge || selectedAnime.coverImage?.large || '';
  const currentBanner = selectedAnime.bannerImage || currentCover;
  const currentScore = selectedAnime.averageScore ? `${selectedAnime.averageScore}%` : 'N/A';
  const currentEpisodes = selectedAnime.episodes ? `${selectedAnime.episodes} Episodes` : 'Ongoing Series';
  const currentYear = selectedAnime.seasonYear || 2024;

  return (
    <section id="preview" className="py-20 md:py-32 bg-black border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-900 text-xs font-mono text-neutral-300">
            <Tv className="w-3.5 h-3.5 text-white" />
            <span>MOBI CLIENT INTERFACE</span>
            <span className="text-neutral-500">•</span>
            <span className="text-white font-semibold">POWERED BY ANILIST API</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            REAL-TIME ANILIST CATALOG.
          </h2>
          <p className="text-neutral-400 font-mono text-sm sm:text-base">
            Live metadata, synchronized scores, and zero-compression 1080p stream player.
          </p>
        </div>

        {/* AniList Category Header Controls — Active BG Only */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Active BG only Filter Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-950 border border-white/10 font-mono text-xs w-full md:w-auto">
            <button
              onClick={() => {
                setActiveTab('TRENDING');
                setSearchQuery('');
              }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'TRENDING' && !searchQuery
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>TRENDING NOW</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('POPULAR');
                setSearchQuery('');
              }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'POPULAR' && !searchQuery
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>POPULAR</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('TOP_RATED');
                setSearchQuery('');
              }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'TOP_RATED' && !searchQuery
                  ? 'bg-white text-black font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white bg-transparent'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>TOP RATED</span>
            </button>
          </div>

          {/* AniList Live Search Box */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-80">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AniList anime..."
                className="w-full pl-9 pr-3 py-2 bg-neutral-950 border border-white/15 rounded-xl font-mono text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-white"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-3.5 py-2 bg-white text-black rounded-xl font-mono text-xs font-bold hover:bg-neutral-200 transition-colors cursor-pointer shrink-0"
            >
              {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Search'}
            </button>
          </form>

        </div>

        {/* Interactive App Screen Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Anime Selector Sidebar with Live AniList Data */}
          <div className="lg:col-span-4 space-y-3 font-mono">
            <div className="flex items-center justify-between text-xs text-neutral-500 uppercase tracking-widest px-2 pb-1">
              <span>// AniList Queue ({animeList.length})</span>
              {isLiveFromAniList && (
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live API
                </span>
              )}
            </div>

            <div className="max-h-[560px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              {animeList.map((item) => {
                const isSelected = selectedAnime.id === item.id;
                const title = item.title.english || item.title.romaji || 'Anime';
                const cover = item.coverImage?.large || item.coverImage?.extraLarge || '';
                const score = item.averageScore ? `${item.averageScore}%` : 'N/A';

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedAnime(item);
                      setIsSimulatingStream(false);
                      setDownloadedMock(false);
                    }}
                    className={`w-full p-3 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                      isSelected 
                        ? 'bg-neutral-900 border-white text-white shadow-lg' 
                        : 'bg-neutral-950 border-white/10 text-neutral-400 hover:border-white/30 hover:text-neutral-200'
                    }`}
                  >
                    <div className="w-11 h-14 rounded bg-neutral-800 shrink-0 overflow-hidden relative border border-white/10">
                      <img 
                        src={cover} 
                        alt={title}
                        className="w-full h-full object-cover grayscale contrast-125"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 border border-white/10">
                          {item.seasonYear || '2024'}
                        </span>
                        <span className="text-[11px] font-bold text-white flex items-center gap-1">
                          <Star className="w-3 h-3 fill-white text-white" />
                          {score}
                        </span>
                      </div>

                      <h4 className="font-bold text-xs truncate text-white">
                        {title}
                      </h4>
                      <p className="text-[11px] text-neutral-500 truncate">
                        {item.genres?.slice(0, 2).join(' • ') || 'Anime'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Gesture Quick Sheet */}
            <div className="mt-4 p-4 rounded-xl bg-neutral-950 border border-white/10 space-y-2 text-xs">
              <div className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                Player Touch Gestures (Android)
              </div>
              <div className="space-y-1.5 text-neutral-400 text-[11px]">
                <div className="flex justify-between">
                  <span>Swipe Left Screen:</span>
                  <span className="text-white">Brightness (0-100%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Swipe Right Screen:</span>
                  <span className="text-white">Volume Boost (0-200%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Double Tap Edge:</span>
                  <span className="text-white">Seek 10s / 30s</span>
                </div>
                <div className="flex justify-between">
                  <span>Pinch / Spread:</span>
                  <span className="text-white">Stretch to 21:9 Aspect</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Active Detail View & Interactive 1080p Player View */}
          <div className="lg:col-span-8 rounded-2xl bg-neutral-950 border border-white/15 overflow-hidden flex flex-col shadow-2xl">
            
            {/* Header Status Bar */}
            <div className="h-10 px-4 bg-black border-b border-white/10 flex items-center justify-between font-mono text-xs text-neutral-400">
              <div className="flex items-center gap-2 truncate max-w-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-white font-bold truncate">{currentJpTitle || currentTitle}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-neutral-400 text-[11px] hidden sm:inline">Stream: AV1 CDN</span>
                <span className="px-2 py-0.5 rounded bg-white text-black font-bold text-[10px]">
                  1080P FHD MASTER • 60 FPS
                </span>
              </div>
            </div>

            {/* Main Stage */}
            <div className="relative aspect-video bg-black flex flex-col justify-end p-6 overflow-hidden">
              <img 
                src={currentBanner} 
                alt={currentTitle}
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-75 scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

              {/* Stage Content */}
              <div className="relative z-10 space-y-3 max-w-xl">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/60">
                    AniList Score: {currentScore}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/80 border border-white/20 text-neutral-200">
                    {currentEpisodes}
                  </span>
                  {selectedAnime.genres?.slice(0, 3).map((g) => (
                    <span 
                      key={g}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/80 border border-white/20 text-neutral-300"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                <h3 className="font-display font-black text-2xl sm:text-4xl text-white drop-shadow-lg leading-tight">
                  {currentTitle}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 font-sans line-clamp-3 drop-shadow leading-relaxed">
                  {selectedAnime.description}
                </p>

                {/* Player Action Bar */}
                <div className="pt-3 flex flex-wrap items-center gap-3 font-mono">
                  <button
                    onClick={() => setIsSimulatingStream(!isSimulatingStream)}
                    className="px-5 py-2.5 rounded-xl bg-white text-black font-bold text-xs flex items-center gap-2 hover:bg-neutral-200 transition-all cursor-pointer shadow-md"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isSimulatingStream ? 'PAUSE 1080P STREAM' : 'STREAM 1080P FULL HD'}</span>
                  </button>

                  <button
                    onClick={() => setDownloadedMock(!downloadedMock)}
                    className={`px-4 py-2.5 rounded-xl border text-xs flex items-center gap-2 transition-all cursor-pointer ${
                      downloadedMock 
                        ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200' 
                        : 'bg-black/80 border-white/20 text-white hover:bg-neutral-900'
                    }`}
                  >
                    {downloadedMock ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>CACHED (OFFLINE 1080P)</span>
                      </>
                    ) : (
                      <>
                        <DownloadCloud className="w-3.5 h-3.5" />
                        <span>DOWNLOAD 1080P BATCH</span>
                      </>
                    )}
                  </button>

                  {selectedAnime.siteUrl && (
                    <a
                      href={selectedAnime.siteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-2.5 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-white/15 text-neutral-300 hover:text-white text-xs flex items-center gap-1.5 transition-colors"
                      title="View on AniList"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>AniList</span>
                    </a>
                  )}
                </div>
              </div>

            </div>

            {/* Bottom Technical Spec Bar */}
            <div className="p-4 bg-black border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-neutral-400">
              <div>
                <div className="text-neutral-500 text-[10px]">VIDEO RESOLUTION</div>
                <div className="text-white font-bold">1080p Full HD (60 FPS)</div>
              </div>
              <div>
                <div className="text-neutral-500 text-[10px]">HARDWARE CODEC</div>
                <div className="text-white font-bold">AV1 / HEVC 10-Bit</div>
              </div>
              <div>
                <div className="text-neutral-500 text-[10px]">AUDIO FIDELITY</div>
                <div className="text-white font-bold">FLAC 2.0 / AAC Lossless</div>
              </div>
              <div>
                <div className="text-neutral-500 text-[10px]">METADATA PROVIDER</div>
                <div className="text-white font-bold">Official AniList GraphQL</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
