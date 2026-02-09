"use client";

import {
  Shield,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
} from "lucide-react";
import type { PlayerStats } from "@/lib/valorant-data";
import { useMMR } from "@/hooks/use-mmr";

export function RankCard({ stats }: { stats: PlayerStats }) {
  const { mmr, isLoading, isError } = useMMR();

  // Use live data when available, fallback to static mock
  const currentRank = mmr?.currentTier ?? stats.currentRank;
  const rr = mmr?.rr ?? stats.rr;
  const peakRank = mmr?.peakRank ?? stats.peakRank;
  const rrChange = mmr?.rrChange ?? 0;
  const rankImage = mmr?.rankImageLarge;
  const elo = mmr?.elo;
  const rrProgress = (rr / 100) * 100;

  const TIER_MAP: Record<number, string> = {
    0: "Unranked",

    3: "Iron 1",
    4: "Iron 2",
    5: "Iron 3",

    6: "Bronze 1",
    7: "Bronze 2",
    8: "Bronze 3",

    9: "Silver 1",
    10: "Silver 2",
    11: "Silver 3",

    12: "Gold 1",
    13: "Gold 2",
    14: "Gold 3",

    15: "Platinum 1",
    16: "Platinum 2",
    17: "Platinum 3",

    18: "Diamond 1",
    19: "Diamond 2",
    20: "Diamond 3",

    21: "Ascendant 1",
    22: "Ascendant 2",
    23: "Ascendant 3",

    24: "Immortal 1",
    25: "Immortal 2",
    26: "Immortal 3",

    27: "Radiant",
  };

  const tierToRank = (tier?: number) =>
    tier !== undefined ? TIER_MAP[tier] ?? "Unranked" : "Unranked";


  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Rank Header */}
      <div className="border-b border-border bg-primary/5 px-5 py-4">
        <div className="flex items-center gap-3">
          {rankImage ? (
            <img
              src={rankImage}
              alt={typeof currentRank === "number" ? tierToRank(currentRank) : currentRank}
              className="h-14 w-14"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/20">
              {isLoading ? (
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              ) : (
                <Shield className="h-8 w-8 text-primary" />
              )}
            </div>
          )}
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Current Rank
            </p>
            <p className="font-display text-2xl font-bold text-foreground">
              {typeof currentRank === "number" ? tierToRank(currentRank) : currentRank}
            </p>

            {mmr && (
              <p className="text-xs text-muted-foreground">
                {mmr.name}#{mmr.tag}
              </p>
            )}
          </div>
        </div>
        {isError && (
          <p className="mt-2 text-xs text-destructive">
            Live data unavailable - showing cached stats
          </p>
        )}
      </div>

      <div className="space-y-4 p-5">
        {/* RR Progress */}
        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Rating</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">
                {rr} / 100 RR
              </span>
              {rrChange !== 0 && (
                <span
                  className={`flex items-center gap-0.5 text-xs font-semibold ${rrChange > 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                >
                  {rrChange > 0 ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {rrChange > 0 ? `+${rrChange}` : rrChange}
                </span>
              )}
            </div>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-700"
              style={{ width: `${rrProgress}%` }}
            />
          </div>
          {elo !== undefined && (
            <p className="mt-1 text-right text-[10px] text-muted-foreground">
              ELO: {elo}
            </p>
          )}
        </div>

        {/* Peak Rank */}
        <div className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Peak Rank</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-foreground">
              {peakRank}
            </span>
            <ArrowUpRight className="h-3 w-3 text-primary" />
          </div>
        </div>

        {/* Season History (from live API) */}
        {mmr && mmr.seasonalStats.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Recent Seasons
            </p>
            <div className="flex flex-col gap-1.5">
              {mmr.seasonalStats.slice(0, 5).map((s) => (
                <div
                  key={s.season}
                  className="flex items-center justify-between rounded bg-secondary/50 px-3 py-1.5 text-xs"
                >
                  <span className="font-mono text-muted-foreground">
                    {s.season.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">
                      {s.rank}
                    </span>
                    <span className="text-muted-foreground">
                      {s.wins}W / {s.games}G
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-secondary px-3 py-2 text-center">
            <p className="font-display text-xl font-bold text-foreground">
              {stats.wins}
            </p>
            <p className="text-xs text-muted-foreground">Wins</p>
          </div>
          <div className="rounded-lg bg-secondary px-3 py-2 text-center">
            <p className="font-display text-xl font-bold text-foreground">
              {stats.losses}
            </p>
            <p className="text-xs text-muted-foreground">Losses</p>
          </div>
        </div>
      </div>
    </div>
  );
}
