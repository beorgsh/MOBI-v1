import { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { 
  GitHubRelease, 
  GitHubAsset, 
  PlatformType, 
  CategorizedAsset 
} from './types';
import { 
  fetchLatestRelease, 
  getSavedRepo, 
  saveRepo, 
  detectUserPlatform, 
  categorizeAsset 
} from './services/github';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DownloadCenter } from './components/DownloadCenter';
import { AppPreviewSection } from './components/AppPreviewSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { InstallationGuide } from './components/InstallationGuide';
import { RepoConfigModal } from './components/RepoConfigModal';
import { Footer } from './components/Footer';
import { Download, CheckCircle2, X } from 'lucide-react';

export default function App() {
  const [currentRepo, setCurrentRepo] = useState<string>(getSavedRepo);
  const [release, setRelease] = useState<GitHubRelease | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMock, setIsMock] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | undefined>(undefined);
  const [userPlatform, setUserPlatform] = useState<PlatformType>('android');
  const [isRepoModalOpen, setIsRepoModalOpen] = useState<boolean>(false);
  const [downloadToast, setDownloadToast] = useState<{ filename: string; visible: boolean } | null>(null);

  // Detect platform on mount
  useEffect(() => {
    setUserPlatform(detectUserPlatform());
  }, []);

  // Fetch release from GitHub API
  const loadReleaseData = useCallback(async (repoToFetch: string) => {
    setIsLoading(true);
    setErrorMsg(undefined);
    try {
      const result = await fetchLatestRelease(repoToFetch);
      setRelease(result.release);
      setIsMock(result.isMock);
      setErrorMsg(result.error);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to fetch release');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReleaseData(currentRepo);
  }, [currentRepo, loadReleaseData]);

  // Find primary asset for current user OS
  const getPrimaryAsset = (): CategorizedAsset | null => {
    if (!release || !release.assets || release.assets.length === 0) return null;
    const categorized = release.assets.map(categorizeAsset);
    
    // Look for platform match
    const matchingPlatform = categorized.filter(a => a.platform === userPlatform);
    if (matchingPlatform.length > 0) {
      // Prefer ARM64 or universal for Android
      const arm64 = matchingPlatform.find(a => a.arch.includes('ARM64'));
      if (arm64) return arm64;
      return matchingPlatform[0];
    }

    // Default to first Android APK or first asset
    const androidApk = categorized.find(a => a.platform === 'android');
    return androidApk || categorized[0];
  };

  const primaryAsset = getPrimaryAsset();

  const handleDownloadAsset = (asset: GitHubAsset, filename: string) => {
    // Fire confetti in monochrome shades
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#ffffff', '#a3a3a3', '#525252', '#000000'],
      });
    } catch {
      // Ignored if confetti fails in iframe
    }

    // Show feedback toast
    setDownloadToast({ filename, visible: true });
    setTimeout(() => {
      setDownloadToast(null);
    }, 6000);

    // Trigger direct download
    if (asset.browser_download_url) {
      const a = document.createElement('a');
      a.href = asset.browser_download_url;
      a.download = filename || asset.name;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleQuickDownload = () => {
    if (primaryAsset) {
      handleDownloadAsset(primaryAsset.asset, primaryAsset.asset.name);
    } else {
      const downloadSection = document.getElementById('download');
      downloadSection?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSaveRepo = (newRepo: string) => {
    saveRepo(newRepo);
    setCurrentRepo(newRepo);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
      
      {/* Top Navigation */}
      <Navbar
        release={release}
        currentRepo={currentRepo}
        onOpenRepoModal={() => setIsRepoModalOpen(true)}
        userPlatform={userPlatform}
        onQuickDownload={handleQuickDownload}
      />

      {/* Hero Section */}
      <main>
        <HeroSection
          release={release}
          primaryAsset={primaryAsset}
          userPlatform={userPlatform}
          onDownloadAsset={handleDownloadAsset}
          onOpenRepoModal={() => setIsRepoModalOpen(true)}
          currentRepo={currentRepo}
        />

        {/* Live Releases & Auto-Download Hub */}
        <DownloadCenter
          release={release}
          isLoading={isLoading}
          isMock={isMock}
          error={errorMsg}
          currentRepo={currentRepo}
          onRefreshRelease={(repo) => {
            if (repo) handleSaveRepo(repo);
            else loadReleaseData(currentRepo);
          }}
          onDownloadAsset={handleDownloadAsset}
          userPlatform={userPlatform}
        />

        {/* App Showcase & Interactive Stream Preview */}
        <AppPreviewSection />

        {/* Core Architectural Features Bento Grid */}
        <FeaturesGrid />

        {/* Installation & Sideload Guide */}
        <InstallationGuide userPlatform={userPlatform} />
      </main>

      {/* Footer */}
      <Footer currentRepo={currentRepo} release={release} />

      {/* Repository Configuration Modal */}
      <RepoConfigModal
        isOpen={isRepoModalOpen}
        onClose={() => setIsRepoModalOpen(false)}
        currentRepo={currentRepo}
        onSaveRepo={handleSaveRepo}
        isLoading={isLoading}
      />

      {/* Download Trigger Toast Notification */}
      {downloadToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-neutral-900 border border-white/20 rounded-2xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex items-start gap-3 font-mono text-xs animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="p-2 rounded-xl bg-white text-black shrink-0">
            <Download className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Download Initiated
            </div>
            <p className="text-neutral-300 text-[11px] break-all">
              {downloadToast.filename}
            </p>
            <p className="text-neutral-500 text-[10px]">
              Transferring directly from official GitHub Release CDN.
            </p>
          </div>
          <button
            onClick={() => setDownloadToast(null)}
            className="text-neutral-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
