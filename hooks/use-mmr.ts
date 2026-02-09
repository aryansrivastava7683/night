import useSWR from "swr";

// ── Types matching Henrik v2 MMR response ───────────────────────────────────

interface HenrikMMRImages {
  small: string;
  large: string;
  triangle_down: string;
  triangle_up: string;
}

interface HenrikCurrentData {
  currenttier: number;
  currenttier_patched: string;
  images: HenrikMMRImages;
  ranking_in_tier: number;
  mmr_change_to_last_game: number;
  elo: number;
  old: boolean;
}

interface HenrikHighestRank {
  old: boolean;
  tier: number;
  patched_tier: string;
  season: string;
}

interface HenrikSeasonData {
  error: boolean;
  wins: number;
  number_of_games: number;
  final_rank: number;
  final_rank_patched: string;
  act_rank_wins: { patched_tier: string; tier: number }[];
  old: boolean;
}

interface HenrikMMRv2Response {
  status: number;
  data: {
    name: string;
    tag: string;
    current_data: HenrikCurrentData;
    highest_rank: HenrikHighestRank;
    by_season: Record<string, HenrikSeasonData>;
  };
}

// ── Parsed output for components ────────────────────────────────────────────

export interface LiveMMRData {
  name: string;
  tag: string;
  currentRank: string;
  currentTier: number;
  rr: number;
  rrChange: number;
  elo: number;
  peakRank: string;
  peakSeason: string;
  rankImageSmall: string;
  rankImageLarge: string;
  seasonalStats: {
    season: string;
    rank: string;
    wins: number;
    games: number;
  }[];
}

const fetcher = async (url: string): Promise<LiveMMRData> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const json: HenrikMMRv2Response = await res.json();

  if (!json.data) {
    throw new Error("No data returned from API");
  }

  const d = json.data;
  const current = d.current_data;
  const peak = d.highest_rank;

  console.log("[v0] Parsed MMR - currenttier_patched:", current?.currenttier_patched);
  console.log("[v0] Parsed MMR - currenttier:", current?.currenttier);
  console.log("[v0] Parsed MMR - images:", current?.images);
  console.log("[v0] Parsed MMR - full current_data:", JSON.stringify(current));

  // Parse seasonal data
  const seasonalStats = Object.entries(d.by_season || {})
    .filter(([, s]) => !s.error && s.number_of_games > 0)
    .map(([key, s]) => ({
      season: key,
      rank: s.final_rank_patched,
      wins: s.wins,
      games: s.number_of_games,
    }))
    .sort((a, b) => {
      // Sort by episode/act descending
      const parseKey = (k: string) => {
        const match = k.match(/e(\d+)a(\d+)/);
        return match ? Number(match[1]) * 10 + Number(match[2]) : 0;
      };
      return parseKey(b.season) - parseKey(a.season);
    });

  return {
    name: d.name,
    tag: d.tag,
    currentRank: current?.currenttier_patched || "Unrated",
    currentTier: current?.currenttier || 0,
    rr: current?.ranking_in_tier || 0,
    rrChange: current?.mmr_change_to_last_game || 0,
    elo: current?.elo || 0,
    peakRank: peak?.patched_tier || "Unknown",
    peakSeason: peak?.season || "",
    rankImageSmall: current?.images?.small || "",
    rankImageLarge: current?.images?.large || "",
    seasonalStats,
  };
};

export function useMMR() {
  const { data, error, isLoading, mutate } = useSWR<LiveMMRData>(
    "/api/valorant/mmr",
    fetcher,
    {
      revalidateOnFocus: false,
      refreshInterval: 120_000, // refresh every 2 minutes
      dedupingInterval: 60_000,
    }
  );

  return {
    mmr: data,
    isLoading,
    isError: !!error,
    error,
    refresh: mutate,
  };
}
