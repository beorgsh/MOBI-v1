export interface GitHubAsset {
  id: number;
  name: string;
  label?: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  content_type: string;
  updated_at: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  body: string;
  draft: boolean;
  prerelease: boolean;
  created_at: string;
  published_at: string;
  html_url: string;
  tarball_url: string;
  zipball_url: string;
  author: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  assets: GitHubAsset[];
}

export interface GitHubRepoMeta {
  full_name: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  description: string;
  html_url: string;
  default_branch: string;
}

export type PlatformType = 'android' | 'windows' | 'mac' | 'linux' | 'ios' | 'unknown';

export interface CategorizedAsset {
  asset: GitHubAsset;
  platform: PlatformType;
  arch: string;
  isPrimary: boolean;
  extension: string;
  formattedSize: string;
}

export interface AnimeShowcaseItem {
  id: string;
  title: string;
  jpTitle: string;
  episode: string;
  rating: string;
  genre: string[];
  description: string;
  year: string;
  quality: string;
  backdrop: string;
  siteUrl?: string;
}

export interface AniListMedia {
  id: number;
  title: {
    romaji?: string;
    english?: string;
    native?: string;
  };
  coverImage: {
    extraLarge?: string;
    large?: string;
    medium?: string;
    color?: string;
  };
  bannerImage?: string;
  description?: string;
  episodes?: number;
  averageScore?: number;
  genres: string[];
  seasonYear?: number;
  status?: string;
  siteUrl?: string;
}
