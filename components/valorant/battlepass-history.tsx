"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Gift,
  Lock,
  Sparkles,
  Star,
} from "lucide-react";
import { BATTLE_PASS_HISTORY, GUNS, type BattlePassData } from "@/lib/valorant-data";

function isOwnedSkin(weapon: string, skinName: string): boolean {
  const gun = GUNS.find((g) => g.name === weapon);
  if (!gun) return false;
  return gun.skins.some((s) => s.name === skinName && s.owned);
}

function BattlePassCard({
  bp,
  isExpanded,
  onToggle,
}: {
  bp: BattlePassData;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const ownedCount = bp.skins.filter((s) =>
    isOwnedSkin(s.weapon, s.skinName),
  ).length;
  const freeSkins = bp.skins.filter((s) => s.free);
  const premiumSkins = bp.skins.filter((s) => !s.free);

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/30">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-4 px-4 py-3 text-left"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Star className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-sm font-bold uppercase text-foreground">
              {bp.season} // {bp.act}
            </h3>
            {ownedCount > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-medium text-primary">
                <Sparkles className="h-2.5 w-2.5" />
                {ownedCount} owned
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {bp.startDate} - {bp.endDate} &middot;{" "}
            {bp.collections.join(", ")}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{bp.skins.length} skins</span>
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-border px-4 py-3">
          {/* Premium skins */}
          <div className="mb-3">
            <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Lock className="h-3 w-3" />
              Premium Skins
            </h4>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {premiumSkins.map((skin) => {
                const owned = isOwnedSkin(skin.weapon, skin.skinName);
                return (
                  <div
                    key={skin.skinName}
                    className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                      owned
                        ? "border border-primary/20 bg-primary/5 text-foreground"
                        : "bg-secondary/50 text-muted-foreground"
                    }`}
                  >
                    {owned && (
                      <Sparkles className="h-3 w-3 shrink-0 text-primary" />
                    )}
                    <span className={`truncate ${owned ? "font-medium" : ""}`}>
                      {skin.skinName}
                    </span>
                    <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">
                      Tier {skin.tier}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Free skins */}
          {freeSkins.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Gift className="h-3 w-3" />
                Free Skins
              </h4>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {freeSkins.map((skin) => {
                  const owned = isOwnedSkin(skin.weapon, skin.skinName);
                  return (
                    <div
                      key={skin.skinName}
                      className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                        owned
                          ? "border border-primary/20 bg-primary/5 text-foreground"
                          : "bg-secondary/50 text-muted-foreground"
                      }`}
                    >
                      <Gift className="h-3 w-3 shrink-0 text-green-500" />
                      <span
                        className={`truncate ${owned ? "font-medium" : ""}`}
                      >
                        {skin.skinName}
                      </span>
                      <span className="ml-auto shrink-0 text-[10px] text-green-500">
                        FREE
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function BattlePassHistory() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [filterSeason, setFilterSeason] = useState<string>("All");
  const [showDropdown, setShowDropdown] = useState(false);

  const seasons = [
    "All",
    ...Array.from(new Set(BATTLE_PASS_HISTORY.map((bp) => bp.season))),
  ];

  const filtered =
    filterSeason === "All"
      ? BATTLE_PASS_HISTORY
      : BATTLE_PASS_HISTORY.filter((bp) => bp.season === filterSeason);

  const totalSkinsOwned = BATTLE_PASS_HISTORY.reduce(
    (acc, bp) =>
      acc +
      bp.skins.filter((s) => isOwnedSkin(s.weapon, s.skinName)).length,
    0,
  );

  const totalSkins = BATTLE_PASS_HISTORY.reduce(
    (acc, bp) => acc + bp.skins.length,
    0,
  );

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
            Battle Pass History
          </h2>
          <p className="text-xs text-muted-foreground">
            {totalSkinsOwned} of {totalSkins} battle pass skins owned across{" "}
            {BATTLE_PASS_HISTORY.length} passes
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 rounded border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/50"
          >
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Season:
            </span>
            <span className="font-medium">{filterSeason}</span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform ${
                showDropdown ? "rotate-180" : ""
              }`}
            />
          </button>
          {showDropdown && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowDropdown(false)}
              />
              <div className="absolute right-0 top-full z-50 mt-1 min-w-[180px] overflow-hidden rounded border border-border bg-popover shadow-xl shadow-black/50">
                {seasons.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setFilterSeason(s);
                      setShowDropdown(false);
                    }}
                    className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-secondary ${
                      filterSeason === s
                        ? "bg-primary/10 text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((bp, i) => (
          <BattlePassCard
            key={`${bp.season}-${bp.act}`}
            bp={bp}
            isExpanded={expandedIndex === i}
            onToggle={() => setExpandedIndex(expandedIndex === i ? null : i)}
          />
        ))}
      </div>
    </div>
  );
}
