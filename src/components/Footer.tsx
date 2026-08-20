import { Github, ArrowUp, ShieldCheck, Heart, Terminal, Sparkles } from 'lucide-react';
import { GitHubRelease } from '../types';

interface FooterProps {
  currentRepo: string;
  release: GitHubRelease | null;
}

export function Footer({ currentRepo, release }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const version = release?.tag_name || 'v2.8.4';

  return (
    <footer className="bg-black border-t border-white/10 text-neutral-400 font-mono text-xs py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white text-black font-display font-black text-lg flex items-center justify-center">
                M
              </div>
              <span className="font-display font-black text-xl text-white tracking-wider">
                MOBI
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 border border-white/15 text-neutral-300">
                {version}
              </span>
            </div>
            <p className="text-neutral-500 text-xs max-w-md">
              Minimalist, high-performance anime streaming client. Free and open source forever.
            </p>
          </div>

          {/* Quick Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-6 text-neutral-400">
            <a 
              href="https://github.com/beorgsh" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Github className="w-4 h-4" />
              <span>@beorgsh</span>
            </a>
            <a 
              href={`https://github.com/${currentRepo}`} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Repository
            </a>
            <a 
              href={`https://github.com/${currentRepo}/releases`} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              All Releases
            </a>
            <a 
              href={`https://github.com/${currentRepo}/issues`} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Report Issue
            </a>
            <button
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-white/15 text-white hover:bg-neutral-800 flex items-center gap-1.5 cursor-pointer"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Legal & DMCA Disclaimer */}
        <div className="space-y-4 text-neutral-500 text-[11px] leading-relaxed max-w-4xl">
          <div className="flex items-center gap-2 text-neutral-400 font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
            Open Source & Content Disclaimer
          </div>
          <p>
            MOBI is an open-source client-side application interface. MOBI does not host, upload, store, or manage any media files or video streams on any proprietary servers. All media metadata, artwork, and streams are scraped or indexed from community third-party sources and public APIs.
          </p>
          <p>
            Licensed under GNU General Public License v3.0 (GPL-3.0). Built with zero commercial trackers or telemetry.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5 text-neutral-600 text-[11px]">
          <div>
            © {new Date().getFullYear()} MOBI PROJECT. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Crafted by</span>
            <a 
              href="https://github.com/beorgsh" 
              target="_blank" 
              rel="noreferrer"
              className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors font-bold"
            >
              @beorgsh
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
