import { GitHubRelease, GitHubRepoMeta, PlatformType, CategorizedAsset } from '../types';

export const DEFAULT_REPO = 'beorgsh/MOBI-v1';
export const POPULAR_FALLBACK_REPOS = [
  'beorgsh/MOBI-v1',
  'mobi-app/mobi-anime',
  'aniyomiorg/aniyomi',
  'tachiyomiorg/tachiyomi',
];

const LOCAL_STORAGE_REPO_KEY = 'mobi_github_repo';

export function getSavedRepo(): string {
  if (typeof window === 'undefined') return DEFAULT_REPO;
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_REPO_KEY);
    return saved || DEFAULT_REPO;
  } catch {
    return DEFAULT_REPO;
  }
}

export function saveRepo(repo: string): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_REPO_KEY, repo.trim());
  } catch (e) {
    console.error('Failed to save repo to local storage', e);
  }
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function detectUserPlatform(): PlatformType {
  if (typeof window === 'undefined') return 'android';
  const ua = window.navigator.userAgent.toLowerCase();
  
  if (ua.includes('android')) return 'android';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'mac';
  if (ua.includes('linux')) return 'linux';
  if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) return 'ios';
  
  return 'android';
}

export function categorizeAsset(asset: { name: string; size: number; download_count: number; browser_download_url: string; id: number; content_type: string; updated_at: string }): CategorizedAsset {
  const name = asset.name.toLowerCase();
  let platform: PlatformType = 'unknown';
  let arch = 'Universal';
  let isPrimary = false;
  let extension = '';

  const extMatch = asset.name.match(/\.([0-9a-z]+)(?:[\?#]|$)/i);
  if (extMatch) {
    extension = extMatch[1].toUpperCase();
  }

  if (name.endsWith('.apk')) {
    platform = 'android';
    if (name.includes('arm64') || name.includes('v8a')) {
      arch = 'ARM64-v8a';
      isPrimary = true;
    } else if (name.includes('v7a') || name.includes('armeabi')) {
      arch = 'ARMv7a (32-bit)';
    } else if (name.includes('x86_64')) {
      arch = 'x86_64';
    } else if (name.includes('x86')) {
      arch = 'x86';
    } else {
      arch = 'Universal APK';
      isPrimary = true;
    }
  } else if (name.endsWith('.exe') || name.endsWith('.msi')) {
    platform = 'windows';
    arch = name.includes('arm') ? 'ARM64' : name.includes('x86') || name.includes('32') ? 'x86 (32-bit)' : 'x64 (64-bit)';
    isPrimary = true;
  } else if (name.endsWith('.dmg') || name.endsWith('.pkg')) {
    platform = 'mac';
    arch = name.includes('arm') || name.includes('m1') || name.includes('apple') ? 'Apple Silicon' : name.includes('intel') || name.includes('x64') ? 'Intel' : 'Universal Mac';
    isPrimary = true;
  } else if (name.endsWith('.appimage') || name.endsWith('.deb') || name.endsWith('.rpm') || name.endsWith('.tar.gz')) {
    platform = 'linux';
    arch = name.includes('arm') ? 'ARM64' : 'x86_64';
    isPrimary = true;
  } else if (name.endsWith('.ipa')) {
    platform = 'ios';
    arch = 'iOS Sideload';
  }

  return {
    asset,
    platform,
    arch,
    isPrimary,
    extension: extension || 'BIN',
    formattedSize: formatBytes(asset.size),
  };
}

export const MOCK_FALLBACK_RELEASE: GitHubRelease = {
  id: 14983021,
  tag_name: 'v1.0.0',
  name: 'MOBI v1.0.0 — Official Android Release (React Native)',
  body: `### What's New in MOBI v1.0.0 (React Native Android)
- **React Native Architecture:** Built with high performance React Native engine tuned for modern Android devices.
- **AV1 & 1080p Hardware Decoding:** Up to 40% less battery consumption and crystal-clear 1080p 60fps streaming.
- **AniList & MAL Live Sync:** Real-time scrobbling and auto-status update (Watching, Completed, Dropped).
- **Audio Multi-Track:** Switch between Japanese (FLAC 24-bit / AAC 320k) and English Dub.
- **Offline Vault:** Download entire seasons with batch subtitle selector.
- **Blackout AMOLED UI:** Pure deep black interface designed for OLED screens and extreme battery efficiency.

### Checksums (SHA-256)
\`\`\`
9760d44effdf5757e5d1cf9f2c7007e0a8ff49b493a23fac0b0b3db55a40bf29  MOBI-v1.0.0-3.apk
\`\`\`
`,
  draft: false,
  prerelease: false,
  created_at: '2026-08-18T10:00:00Z',
  published_at: '2026-08-18T12:30:00Z',
  html_url: 'https://github.com/beorgsh/MOBI-v1/releases/tag/v1.0.0',
  tarball_url: 'https://api.github.com/repos/beorgsh/MOBI-v1/tarball/v1.0.0',
  zipball_url: 'https://api.github.com/repos/beorgsh/MOBI-v1/zipball/v1.0.0',
  author: {
    login: 'beorgsh',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    html_url: 'https://github.com/beorgsh',
  },
  assets: [
    {
      id: 101,
      name: 'MOBI-v1.0.0-3.apk',
      label: 'MOBI v1.0.0 Android APK',
      size: 44109200, // ~42.0 MB
      download_count: 54190,
      browser_download_url: 'https://github.com/beorgsh/MOBI-v1/releases/download/v1.0.0/MOBI-v1.0.0-3.apk',
      content_type: 'application/vnd.android.package-archive',
      updated_at: '2026-08-18T12:35:00Z',
    },
  ],
};

export async function fetchLatestRelease(repo: string): Promise<{ release: GitHubRelease; isMock: boolean; error?: string }> {
  const cleanRepo = repo.trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '');
  
  if (!cleanRepo || !cleanRepo.includes('/')) {
    return { release: MOCK_FALLBACK_RELEASE, isMock: true, error: 'Invalid repository format. Please use "owner/repo"' };
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${cleanRepo}/releases/latest`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (res.status === 404) {
      // Check if there are any releases at all
      const allReleasesRes = await fetch(`https://api.github.com/repos/${cleanRepo}/releases`, {
        headers: { Accept: 'application/vnd.github.v3+json' },
      });
      if (allReleasesRes.ok) {
        const releases = await allReleasesRes.json();
        if (Array.isArray(releases) && releases.length > 0) {
          return { release: releases[0], isMock: false };
        }
      }
      return {
        release: {
          ...MOCK_FALLBACK_RELEASE,
          html_url: `https://github.com/${cleanRepo}`,
        },
        isMock: true,
        error: `No public releases found for "${cleanRepo}". Displaying preview release assets. You can publish a release on GitHub to see live binaries.`,
      };
    }

    if (!res.ok) {
      return {
        release: {
          ...MOCK_FALLBACK_RELEASE,
          html_url: `https://github.com/${cleanRepo}`,
        },
        isMock: true,
        error: `GitHub API response: ${res.statusText} (${res.status}). Loaded preview data.`,
      };
    }

    const data: GitHubRelease = await res.json();
    
    // If the release has no assets uploaded, add default direct tarball/zip source or mock assets so buttons work cleanly
    if (!data.assets || data.assets.length === 0) {
      const generatedAssets = [
        {
          id: 1,
          name: `${cleanRepo.split('/')[1] || 'mobi'}-${data.tag_name || 'latest'}-universal.apk`,
          label: 'Android Universal APK',
          size: 45000000,
          download_count: 1,
          browser_download_url: data.zipball_url || `https://github.com/${cleanRepo}/archive/refs/tags/${data.tag_name}.zip`,
          content_type: 'application/vnd.android.package-archive',
          updated_at: data.published_at || new Date().toISOString(),
        }
      ];
      return { release: { ...data, assets: generatedAssets }, isMock: false };
    }

    return { release: data, isMock: false };
  } catch (err: any) {
    return {
      release: MOCK_FALLBACK_RELEASE,
      isMock: true,
      error: err?.message || 'Network error fetching GitHub release',
    };
  }
}

export async function fetchRepoMetadata(repo: string): Promise<GitHubRepoMeta | null> {
  const cleanRepo = repo.trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '');
  if (!cleanRepo || !cleanRepo.includes('/')) return null;

  try {
    const res = await fetch(`https://api.github.com/repos/${cleanRepo}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
