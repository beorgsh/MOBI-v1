import { useState } from 'react';
import { 
  Download, 
  Github, 
  SlidersHorizontal, 
  Tv, 
  Sparkles, 
  Layers, 
  Menu, 
  X,
  Smartphone,
  Check
} from 'lucide-react';
import { GitHubRelease, PlatformType } from '../types';

interface NavbarProps {
  release: GitHubRelease | null;
  currentRepo: string;
  onOpenRepoModal: () => void;
  userPlatform: PlatformType;
  onQuickDownload: () => void;
}

export function Navbar({ 
  release, 
  currentRepo, 
  onOpenRepoModal, 
  userPlatform, 
  onQuickDownload 
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const cleanRepo = currentRepo.replace(/^https:\/\/github\.com\//, '');
  const versionTag = release?.tag_name || 'v2.8.4';

  const handleCopyClone = () => {
    navigator.clipboard.writeText(`git clone https://github.com/${cleanRepo}.git`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-xl border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#" 
          id="nav-logo"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center font-display font-extrabold text-xl tracking-tighter transition-transform group-hover:scale-105 group-active:scale-95 shadow-sm">
            M
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black tracking-widest text-lg text-white">
                MOBI
              </span>
              <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-neutral-900 border border-white/20 text-neutral-300">
                {versionTag}
              </span>
            </div>
            <span className="text-[9px] font-mono text-neutral-400 tracking-widest uppercase">
              モビ • ANIME STREAMING
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-mono text-neutral-400">
          <a href="#features" className="hover:text-white transition-colors">
            // features
          </a>
          <a href="#preview" className="hover:text-white transition-colors">
            // preview
          </a>
          <a href="#download" className="hover:text-white transition-colors">
            // releases
          </a>
          <a href="#installation" className="hover:text-white transition-colors">
            // install guide
          </a>
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Active GitHub Repo Badge */}
          <button
            id="nav-repo-btn"
            onClick={onOpenRepoModal}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded-lg bg-neutral-950 border border-white/15 text-neutral-300 hover:border-white/40 hover:text-white transition-all cursor-pointer"
            title="Configure GitHub Repository source"
          >
            <Github className="w-3.5 h-3.5 text-neutral-400" />
            <span className="max-w-[130px] truncate">{cleanRepo}</span>
            <SlidersHorizontal className="w-3 h-3 text-neutral-500" />
          </button>

          {/* Quick Download CTA */}
          <button
            id="nav-download-btn"
            onClick={onQuickDownload}
            className="flex items-center gap-2 px-4 py-1.5 text-xs font-mono font-semibold rounded-lg bg-white text-black hover:bg-neutral-200 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>GET {versionTag}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            id="nav-mobile-download-btn"
            onClick={onQuickDownload}
            className="p-2 rounded-lg bg-white text-black text-xs font-mono font-bold flex items-center gap-1"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            id="nav-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-black/95 px-4 py-4 space-y-3 font-mono text-sm">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-neutral-300 hover:text-white border-b border-white/5"
          >
            // features
          </a>
          <a
            href="#preview"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-neutral-300 hover:text-white border-b border-white/5"
          >
            // app preview
          </a>
          <a
            href="#download"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-neutral-300 hover:text-white border-b border-white/5"
          >
            // download & releases
          </a>
          <a
            href="#installation"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-neutral-300 hover:text-white border-b border-white/5"
          >
            // install guide
          </a>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRepoModal();
              }}
              className="w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg bg-neutral-900 border border-white/15 text-neutral-300"
            >
              <div className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                <span>Repo: {cleanRepo}</span>
              </div>
              <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-400" />
            </button>

            <button
              onClick={handleCopyClone}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs rounded-lg bg-neutral-900 border border-white/15 text-neutral-300 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>git clone command copied!</span>
                </>
              ) : (
                <>
                  <span>Copy clone URL</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
