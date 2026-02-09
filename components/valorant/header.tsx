"use client";

import { Crosshair, RefreshCw, Loader2 } from "lucide-react";
import { useMMR } from "@/hooks/use-mmr";

export function Header() {
  const { mmr, isLoading, isError, refresh } = useMMR();

  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded bg-primary">
          <Crosshair className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display text-xl font-bold uppercase tracking-wider text-foreground">
            VALOSTAT
          </h1>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {mmr ? `${mmr.name}#${mmr.tag}` : "Personal Tracker"}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Live Rank Badge */}
        <div className="hidden items-center gap-2 md:flex">
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          ) : isError ? (
            <span className="text-xs text-destructive">API Error</span>
          ) : mmr ? (
            <>
              {mmr.rankImageSmall && (
                <img
                  src={mmr.rankImageSmall}
                  alt={mmr.currentRank}
                  className="h-6 w-6"
                  crossOrigin="anonymous"
                />
              )}
              <span className="text-sm font-medium text-foreground">
                {mmr.currentRank}
              </span>
              <span
                className={`ml-1 rounded px-2 py-0.5 text-xs font-semibold ${
                  mmr.rrChange >= 0
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {mmr.rr} RR {mmr.rrChange >= 0 ? `+${mmr.rrChange}` : mmr.rrChange}
              </span>
            </>
          ) : null}
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={() => refresh()}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-primary/20 hover:text-primary"
          title="Refresh MMR data"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
        </button>

        {/* Player Avatar */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 font-display text-sm font-bold text-primary">
          N
        </div>
      </div>
    </header>
  );
}
