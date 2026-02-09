"use client";

import React from "react"

import {
  Crosshair,
  Target,
  Trophy,
  Flame,
  Skull,
  Zap,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import type { PlayerStats } from "@/lib/valorant-data";

interface StatCardProps {
  label: string;
  value: string | number;
  subLabel?: string;
  icon: React.ReactNode;
  highlight?: boolean;
}

function StatCard({ label, value, subLabel, icon, highlight }: StatCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-lg border p-4 transition-all duration-300 hover:scale-[1.02] hover:border-primary/50 ${
        highlight
          ? "border-primary/30 bg-primary/5"
          : "border-border bg-card"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-foreground lg:text-3xl">
            {value}
          </p>
          {subLabel && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subLabel}</p>
          )}
        </div>
        <div className="rounded bg-secondary p-2 text-muted-foreground transition-colors group-hover:bg-primary/20 group-hover:text-primary">
          {icon}
        </div>
      </div>
    </div>
  );
}

export function StatCards({ stats }: { stats: PlayerStats }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-4">
      <StatCard
        label="K/D Ratio"
        value={stats.kd.toFixed(2)}
        subLabel={`${stats.kills}K / ${stats.deaths}D`}
        icon={<Crosshair className="h-5 w-5" />}
        highlight
      />
      <StatCard
        label="Win Rate"
        value={`${stats.winRate}%`}
        subLabel={`${stats.wins}W - ${stats.losses}L`}
        icon={<Trophy className="h-5 w-5" />}
        highlight
      />
      <StatCard
        label="Headshot %"
        value={`${stats.headshotPct}%`}
        subLabel={`Avg DMG: ${stats.avgDamage}`}
        icon={<Target className="h-5 w-5" />}
      />
      <StatCard
        label="Avg Score"
        value={stats.avgScore}
        subLabel={`${stats.matchesPlayed} matches`}
        icon={<TrendingUp className="h-5 w-5" />}
      />
      <StatCard
        label="First Bloods"
        value={stats.firstBloods.toLocaleString()}
        icon={<Flame className="h-5 w-5" />}
      />
      <StatCard
        label="Clutches"
        value={stats.clutches}
        subLabel={`${stats.aces} Aces`}
        icon={<Zap className="h-5 w-5" />}
      />
      <StatCard
        label="Plants"
        value={stats.plants}
        icon={<Skull className="h-5 w-5" />}
      />
      <StatCard
        label="Defuses"
        value={stats.defuses}
        icon={<ShieldCheck className="h-5 w-5" />}
      />
    </div>
  );
}
