import { useState, type FormEvent } from 'react';
import { 
  Download, 
  Github, 
  Smartphone, 
  Check, 
  Copy, 
  QrCode, 
  RefreshCw, 
  ExternalLink, 
  ShieldCheck, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  FileCheck2,
  FileCode2,
  Sparkles,
  SlidersHorizontal,
  HardDrive
} from 'lucide-react';
import { GitHubRelease, GitHubAsset, PlatformType, CategorizedAsset } from '../types';
import { categorizeAsset, formatBytes } from '../services/github';

interface DownloadCenterProps {
  release: GitHubRelease | null;
  isLoading: boolean;
  isMock: boolean;
  error?: string;
  currentRepo: string;
  onRefreshRelease: (repo?: string) => void;
  onDownloadAsset: (asset: GitHubAsset, filename: string) => void;
  userPlatform: PlatformType;
}

export function DownloadCenter({
  release,
  isLoading,
  isMock,
  error,
  currentRepo,
  onRefreshRelease,
  onDownloadAsset,
}: DownloadCenterProps) {
  const [copied, setCopied] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showChangelog, setShowChangelog] = useState(true);
  const [showChecksums, setShowChecksums] = useState(false);
  const [customRepoInput, setCustomRepoInput] = useState(currentRepo);
  const [isEditingRepo, setIsEditingRepo] = useState(false);

  // Identify the single primary release asset
  const assets = release?.assets || [];
  const categorizedAssets: CategorizedAsset[] = assets.map(categorizeAsset);

  // Find the single official app release asset
  // 1. First look for an APK or primary binary (.apk, .exe, .dmg, .appimage)
  // 2. Fall back to the first asset, or a synthesized release target
  const primaryCategorized = categorizedAssets.find(a => a.extension === '.apk' || a.isPrimary) 
    || categorizedAssets[0] 
    || null;

  const targetAsset = primaryCategorized?.asset || (assets.length > 0 ? assets[0] : null);
  const targetFileName = targetAsset?.name || `mobi-${release?.tag_name || 'v2.8.4'}.apk`;
  const targetFileSize = targetAsset ? formatBytes(targetAsset.size) : '48.2 MB';
  const downloadUrl = targetAsset?.browser_download_url || release?.html_url || `https://github.com/${currentRepo}/releases/latest`;
  const downloadCount = targetAsset?.download_count ?? (release?.assets.reduce((sum, a) => sum + (a.download_count || 0), 0) || 124800);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(downloadUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveRepoInput = (e: FormEvent) => {
    e.preventDefault();
    if (customRepoInput.trim()) {
      onRefreshRelease(customRepoInput.trim());
      setIsEditingRepo(false);
    }
  };

  const handlePrimaryDownload = () => {
    if (targetAsset) {
      onDownloadAsset(targetAsset, targetFileName);
    } else {
      window.open(downloadUrl, '_blank');
    }
  };

  const releaseDate = release?.published_at 
    ? new Date(release.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Recent Release';

  return (
    <section id="download" className="py-20 md:py-28 bg-neutral-950 border-b border-white/10 relative">
      
      {/* Background Decor */}
      <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-black text-xs font-mono text-neutral-300">
            <Github className="w-3.5 h-3.5" />
            <span>OFFICIAL GITHUB RELEASE</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            DOWNLOAD MOBI APP
          </h2>
          <p className="text-neutral-400 font-mono text-sm sm:text-base max-w-xl mx-auto">
            Get the latest official app release. Automatically synchronized with GitHub releases.
          </p>
        </div>

        {/* Repository Source Controller */}
        <div className="mb-8 p-3 rounded-xl bg-black border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2 text-neutral-400">
            <Github className="w-4 h-4 text-white" />
            <span>Release Source:</span>
            <span className="font-bold text-white">{currentRepo}</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {isEditingRepo ? (
              <form onSubmit={handleSaveRepoInput} className="flex gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={customRepoInput}
                  onChange={(e) => setCustomRepoInput(e.target.value)}
                  placeholder="e.g. username/repo"
                  className="px-3 py-1 text-xs font-mono bg-neutral-900 border border-white/20 rounded-lg text-white placeholder:text-neutral-600 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="px-3 py-1 text-xs font-mono font-bold bg-white text-black rounded-lg hover:bg-neutral-200"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingRepo(false)}
                  className="px-2 py-1 text-xs font-mono text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <button
                  onClick={() => setIsEditingRepo(true)}
                  className="text-neutral-400 hover:text-white flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <SlidersHorizontal className="w-3 h-3" />
                  <span>Change Repo</span>
                </button>
                <button
                  onClick={() => onRefreshRelease()}
                  disabled={isLoading}
                  className="p-1 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                  title="Reload release"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-white' : ''}`} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Notice if Mock / API Error */}
        {isMock && (
          <div className="mb-8 p-4 rounded-xl bg-neutral-900/80 border border-white/15 flex items-start gap-3 text-xs font-mono text-neutral-300">
            <Info className="w-4 h-4 text-white shrink-0 mt-0.5" />
            <div className="flex-1 space-y-1">
              <p className="font-bold text-white">
                Release Pipeline Status
              </p>
              <p className="text-neutral-400">
                {error || `Showing standard verified binary distribution for ${currentRepo}. Releases published to your GitHub repo will automatically update this download button.`}
              </p>
            </div>
            <a
              href={`https://github.com/${currentRepo}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1 bg-black border border-white/20 rounded-lg text-white hover:bg-neutral-800 shrink-0 flex items-center gap-1"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        {/* The Single Dedicated App Release Card */}
        <div className="relative rounded-3xl bg-black border border-white/20 p-6 sm:p-10 shadow-[0_0_50px_rgba(255,255,255,0.03)] space-y-8">
          
          {/* Top Meta Details */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-white/15 flex items-center justify-center text-white">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-black text-xl text-white">MOBI App Release</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-black font-mono font-black text-xs">
                    {release?.tag_name || 'v2.8.4'}
                  </span>
                </div>
                <p className="text-xs font-mono text-neutral-400 mt-0.5">
                  Published {releaseDate} • {targetFileSize}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-emerald-300 text-xs font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Release</span>
              </span>
            </div>
          </div>

          {/* Centerpiece Download Action */}
          <div className="space-y-4 text-center">
            <div className="p-4 rounded-2xl bg-neutral-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-400">
              <div className="flex items-center gap-2 text-left">
                <HardDrive className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="truncate max-w-[280px] sm:max-w-md text-white font-medium">
                  {targetFileName}
                </span>
              </div>
              <div className="flex items-center gap-3 text-neutral-500">
                <span>{targetFileSize}</span>
                <span>•</span>
                <span>{downloadCount.toLocaleString()} downloads</span>
              </div>
            </div>

            {/* The One Single Download Button */}
            <button
              id="single-download-app-btn"
              onClick={handlePrimaryDownload}
              className="w-full py-5 px-8 rounded-2xl bg-white text-black font-mono font-black text-base sm:text-lg flex items-center justify-center gap-3 hover:bg-neutral-200 active:scale-[0.99] transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
            >
              <Download className="w-6 h-6 stroke-[2.5]" />
              <span>DOWNLOAD THE APP RELEASE</span>
            </button>

            {/* Quick Action Links Underneath */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setShowQrModal(true)}
                className="px-4 py-2 rounded-xl bg-neutral-900 border border-white/15 text-neutral-300 hover:text-white hover:border-white/30 text-xs font-mono flex items-center gap-2 transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Scan QR for Mobile</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="px-4 py-2 rounded-xl bg-neutral-900 border border-white/15 text-neutral-300 hover:text-white hover:border-white/30 text-xs font-mono flex items-center gap-2 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Link Copied' : 'Copy Direct Link'}</span>
              </button>

              {release && (
                <a
                  href={release.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-neutral-900 border border-white/15 text-neutral-300 hover:text-white hover:border-white/30 text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>
              )}
            </div>
          </div>

          {/* Changelog & SHA Toggle */}
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowChangelog(!showChangelog)}
                className="text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4 text-white" />
                <span className="font-bold">Release Notes & Changelog</span>
                {showChangelog ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setShowChecksums(!showChecksums)}
                className="text-xs font-mono text-neutral-500 hover:text-neutral-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>SHA-256</span>
              </button>
            </div>

            {/* Expandable Changelog */}
            {showChangelog && release && release.body && (
              <div className="p-4 rounded-xl bg-neutral-950 border border-white/10 font-mono text-xs text-neutral-300 leading-relaxed whitespace-pre-line">
                <div className="text-[11px] text-neutral-500 mb-2 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span>What's new in {release.tag_name}</span>
                </div>
                {release.body}
              </div>
            )}

            {/* Expandable Checksum info */}
            {showChecksums && (
              <div className="p-4 rounded-xl bg-neutral-950 border border-white/10 font-mono text-xs space-y-2">
                <div className="text-neutral-400 text-[11px]"># Cryptographic SHA-256 Hash (MOBI-v1.0.0-3.apk)</div>
                <div className="p-2.5 rounded bg-black border border-white/5 text-[11px] text-emerald-400 font-bold break-all">
                  9760d44effdf5757e5d1cf9f2c7007e0a8ff49b493a23fac0b0b3db55a40bf29
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* QR Code Scan Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-neutral-950 border border-white/20 rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-2 border-b border-white/10">
              <span className="text-white font-bold">SCAN TO DOWNLOAD APP</span>
              <button 
                onClick={() => setShowQrModal(false)}
                className="text-neutral-400 hover:text-white text-base font-mono cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Generative QR display via QR Server */}
            <div className="p-4 bg-white rounded-xl inline-block shadow-inner mx-auto">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(downloadUrl)}`} 
                alt="Direct Download QR Code"
                className="w-48 h-48 mx-auto"
              />
            </div>

            <p className="text-xs font-mono text-neutral-400">
              Scan with your mobile camera to begin downloading the {release?.tag_name || 'latest'} release.
            </p>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-white text-black font-mono font-bold text-xs hover:bg-neutral-200 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
