import { useState, type FormEvent } from 'react';
import { 
  Github, 
  Check, 
  AlertCircle, 
  ExternalLink, 
  RefreshCw, 
  Sparkles, 
  FileCode,
  X
} from 'lucide-react';
import { POPULAR_FALLBACK_REPOS } from '../services/github';

interface RepoConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRepo: string;
  onSaveRepo: (repo: string) => void;
  isLoading: boolean;
}

export function RepoConfigModal({
  isOpen,
  onClose,
  currentRepo,
  onSaveRepo,
  isLoading,
}: RepoConfigModalProps) {
  const [inputValue, setInputValue] = useState(currentRepo);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '');
    if (!cleaned.includes('/')) {
      setError('Please provide a valid GitHub repository in the format "owner/repo"');
      return;
    }
    setError(null);
    onSaveRepo(cleaned);
    onClose();
  };

  const handleSelectPreset = (preset: string) => {
    setInputValue(preset);
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-neutral-950 border border-white/20 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-black border border-white/15 text-white">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                GitHub Release Source
              </h3>
              <p className="text-xs font-mono text-neutral-400">
                Connect your repository to auto-fetch releases
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white font-mono text-lg p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-neutral-300 font-bold uppercase">
              Target Repository (owner/repo):
            </label>
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setError(null);
                }}
                placeholder="e.g. jeorgeseniagan11/mobi"
                className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl font-mono text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                autoFocus
              />
            </div>
            {error && (
              <p className="text-xs font-mono text-rose-400 flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{error}</span>
              </p>
            )}
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono text-neutral-400">
              Quick Suggestions / Test Repositories:
            </div>
            <div className="flex flex-wrap gap-2">
              {POPULAR_FALLBACK_REPOS.map((preset) => (
                <button
                  type="button"
                  key={preset}
                  onClick={() => handleSelectPreset(preset)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                    inputValue === preset
                      ? 'bg-white text-black font-bold border-white'
                      : 'bg-neutral-900 text-neutral-300 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-white/10 text-xs font-mono text-neutral-400 space-y-1">
            <div className="text-white font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              How Auto-Release Works:
            </div>
            <p>
              MOBI queries the GitHub REST API <code className="text-neutral-300">/repos/{'{owner}'}/{'{repo}'}/releases/latest</code> in real-time. Whenever you tag and publish an APK/EXE/DMG on GitHub, the download buttons update automatically for all visitors.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-white/15 text-neutral-400 hover:text-white font-mono text-xs cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 rounded-xl bg-white text-black font-mono font-bold text-xs hover:bg-neutral-200 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Fetching...</span>
                </>
              ) : (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Apply & Fetch Releases</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
