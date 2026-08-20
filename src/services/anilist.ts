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

export interface AniListResponse {
  data: {
    Page: {
      media: AniListMedia[];
    };
  };
}

const ANILIST_GRAPHQL_ENDPOINT = 'https://graphql.anilist.co';

const TRENDING_ANIME_QUERY = `
query ($page: Int, $perPage: Int, $sort: [MediaSort], $search: String) {
  Page(page: $page, perPage: $perPage) {
    media(type: ANIME, sort: $sort, search: $search, isAdult: false) {
      id
      title {
        romaji
        english
        native
      }
      coverImage {
        extraLarge
        large
        medium
        color
      }
      bannerImage
      description(asHtml: false)
      episodes
      averageScore
      genres
      seasonYear
      status
      siteUrl
    }
  }
}
`;

// Rock-solid fallback list of real top AniList records in case network is offline
export const FALLBACK_ANILIST_DATA: AniListMedia[] = [
  {
    id: 154587,
    title: {
      romaji: "Sousou no Frieren",
      english: "Frieren: Beyond Journey's End",
      native: "葬送のフリーレン"
    },
    coverImage: {
      extraLarge: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop&q=80",
      large: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
      color: "#e0d7c6"
    },
    bannerImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80",
    description: "The mage Frieren and her courageous party of heroes have finally defeated the Demon King. As decades pass, the elven mage embarks on a new quest to understand human mortality and feelings.",
    episodes: 28,
    averageScore: 94,
    genres: ["Adventure", "Drama", "Fantasy"],
    seasonYear: 2023,
    status: "FINISHED",
    siteUrl: "https://anilist.co/anime/154587/Sousou-no-Frieren"
  },
  {
    id: 145064,
    title: {
      romaji: "Jujutsu Kaisen 2nd Season",
      english: "Jujutsu Kaisen Season 2",
      native: "呪術廻戦 懐玉・玉折／渋谷事変"
    },
    coverImage: {
      extraLarge: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&auto=format&fit=crop&q=80",
      large: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
      color: "#2b2b36"
    },
    bannerImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=80",
    description: "The past of Satoru Gojo and Suguru Geto during their days as students at Jujutsu High, followed by the catastrophic Shibuya Incident on Halloween night.",
    episodes: 23,
    averageScore: 89,
    genres: ["Action", "Drama", "Supernatural"],
    seasonYear: 2023,
    status: "FINISHED",
    siteUrl: "https://anilist.co/anime/145064/Jujutsu-Kaisen-2nd-Season"
  },
  {
    id: 151807,
    title: {
      romaji: "Solo Leveling",
      english: "Solo Leveling (Ore dake Level Up na Ken)",
      native: "俺だけレベルアップな件"
    },
    coverImage: {
      extraLarge: "https://images.unsplash.com/photo-1563089145-599997674d42?w=1000&auto=format&fit=crop&q=80",
      large: "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80",
      color: "#1e293b"
    },
    bannerImage: "https://images.unsplash.com/photo-1563089145-599997674d42?w=1600&auto=format&fit=crop&q=80",
    description: "In a world where hunters awaken with special abilities to battle dangerous monsters, Sung Jinwoo is notoriously known as the Weakest Hunter of All Mankind until a mysterious double dungeon quest unlocks a system.",
    episodes: 12,
    averageScore: 84,
    genres: ["Action", "Adventure", "Fantasy"],
    seasonYear: 2024,
    status: "FINISHED",
    siteUrl: "https://anilist.co/anime/151807/Solo-Leveling"
  },
  {
    id: 127230,
    title: {
      romaji: "Chainsaw Man",
      english: "Chainsaw Man",
      native: "チェンソーマン"
    },
    coverImage: {
      extraLarge: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1000&auto=format&fit=crop&q=80",
      large: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",
      color: "#e11d48"
    },
    bannerImage: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1600&auto=format&fit=crop&q=80",
    description: "Denji is a young man living in extreme poverty, working as a Devil Hunter alongside Pochita, the Chainsaw Devil. After a brutal betrayal, Denji is resurrected as Chainsaw Man.",
    episodes: 12,
    averageScore: 86,
    genres: ["Action", "Drama", "Horror", "Supernatural"],
    seasonYear: 2022,
    status: "FINISHED",
    siteUrl: "https://anilist.co/anime/127230/Chainsaw-Man"
  },
  {
    id: 16498,
    title: {
      romaji: "Shingeki no Kyojin",
      english: "Attack on Titan",
      native: "進撃の巨人"
    },
    coverImage: {
      extraLarge: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop&q=80",
      large: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
      color: "#18181b"
    },
    bannerImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80",
    description: "Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called Titans, forcing humans to hide behind massive concentric walls.",
    episodes: 25,
    averageScore: 90,
    genres: ["Action", "Drama", "Fantasy", "Mystery"],
    seasonYear: 2013,
    status: "FINISHED",
    siteUrl: "https://anilist.co/anime/16498/Shingeki-no-Kyojin"
  },
  {
    id: 11061,
    title: {
      romaji: "Hunter x Hunter (2011)",
      english: "Hunter x Hunter",
      native: "HUNTER×HUNTER"
    },
    coverImage: {
      extraLarge: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&auto=format&fit=crop&q=80",
      large: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
      color: "#059669"
    },
    bannerImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=80",
    description: "Gon Freecss aspires to become a Hunter, an exceptional being capable of greatness, in order to find his father who departed when Gon was a child.",
    episodes: 148,
    averageScore: 91,
    genres: ["Action", "Adventure", "Fantasy"],
    seasonYear: 2011,
    status: "FINISHED",
    siteUrl: "https://anilist.co/anime/11061/Hunter-x-Hunter-2011"
  }
];

export async function fetchAniListAnime(options: {
  sort?: string[];
  search?: string;
  perPage?: number;
} = {}): Promise<{ media: AniListMedia[]; isFallback: boolean }> {
  const { sort = ['TRENDING_DESC', 'POPULARITY_DESC'], search, perPage = 8 } = options;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(ANILIST_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        query: TRENDING_ANIME_QUERY,
        variables: {
          page: 1,
          perPage,
          sort,
          search: search && search.trim() ? search.trim() : undefined,
        },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn(`AniList API returned status ${response.status}`);
      return { media: FALLBACK_ANILIST_DATA, isFallback: true };
    }

    const json: AniListResponse = await response.json();
    if (json?.data?.Page?.media && json.data.Page.media.length > 0) {
      // Clean HTML tags from description if any
      const cleaned = json.data.Page.media.map((item) => ({
        ...item,
        description: item.description 
          ? item.description.replace(/<[^>]*>?/gm, '').replace(/&quot;/g, '"').replace(/&#039;/g, "'")
          : 'No synopsis available from AniList.',
      }));
      return { media: cleaned, isFallback: false };
    }

    return { media: FALLBACK_ANILIST_DATA, isFallback: true };
  } catch (err) {
    console.warn('AniList fetch error, utilizing verified catalog fallback:', err);
    return { media: FALLBACK_ANILIST_DATA, isFallback: true };
  }
}
