"use client";

import React from "react"

import { useState } from "react";
import {
  X,
  ChevronDown,
  Sparkles,
  CircleDot,
  Crosshair,
} from "lucide-react";
import { GUNS, type Gun } from "@/lib/valorant-data";

const CATEGORIES = [
  "All",
  "Sidearm",
  "SMG",
  "Shotgun",
  "Rifle",
  "Sniper",
  "Machine Gun",
  "Melee",
] as const;

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Sidearm: <CircleDot className="h-3.5 w-3.5" />,
  SMG: <Crosshair className="h-3.5 w-3.5" />,
  Shotgun: <Crosshair className="h-3.5 w-3.5" />,
  Rifle: <Crosshair className="h-3.5 w-3.5" />,
  Sniper: <Crosshair className="h-3.5 w-3.5" />,
  "Machine Gun": <Crosshair className="h-3.5 w-3.5" />,
  Melee: <Crosshair className="h-3.5 w-3.5" />,
};

function GunCard({
  gun,
  onClick,
}: {
  gun: Gun;
  onClick: () => void;
}) {
  const hasSkins = gun.skins.length > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex flex-col items-center overflow-hidden rounded-lg border p-4 text-center transition-all duration-300 hover:scale-[1.03] hover:border-primary/50 ${
        hasSkins
          ? "border-primary/20 bg-primary/5"
          : "border-border bg-card"
      }`}
    >
      {/* Glow effect for guns with skins */}
      {hasSkins && (
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
      )}

      {/* Gun silhouette placeholder */}
      <div className="relative flex h-16 w-full items-center justify-center">
        <Crosshair
          className={`h-10 w-10 transition-colors ${
            hasSkins
              ? "text-primary/60 group-hover:text-primary"
              : "text-muted-foreground/30 group-hover:text-muted-foreground/60"
          }`}
        />
      </div>

      <div className="relative mt-2">
        <p className="text-sm font-semibold text-foreground">{gun.name}</p>
        <p className="text-xs text-muted-foreground">
          {gun.cost > 0 ? `${gun.cost} creds` : "Free"}
        </p>
      </div>

      {hasSkins && (
        <div className="relative mt-2 flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5">
          <Sparkles className="h-3 w-3 text-primary" />
          <span className="text-xs font-medium text-primary">
            {gun.skins.filter((s) => s.owned).length} skin
            {gun.skins.filter((s) => s.owned).length !== 1 ? "s" : ""}
          </span>
        </div>
      )}
    </button>
  );
}

function SkinModal({
  gun,
  onClose,
}: {
  gun: Gun;
  onClose: () => void;
}) {
  const ownedSkins = gun.skins.filter((s) => s.owned);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative mx-4 w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/50">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-primary/5 px-6 py-4">
          <div>
            <h3 className="font-display text-xl font-bold uppercase text-foreground">
              {gun.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {gun.category} &middot;{" "}
              {gun.cost > 0 ? `${gun.cost} creds` : "Free"} &middot; Wall Pen:{" "}
              {gun.wallPen}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Gun stats */}
        <div className="grid grid-cols-3 gap-3 border-b border-border px-6 py-4">
          <div className="text-center">
            <p className="font-display text-lg font-bold text-foreground">
              {gun.fireRate > 0 ? gun.fireRate : "--"}
            </p>
            <p className="text-xs text-muted-foreground">Fire Rate</p>
          </div>
          <div className="text-center">
            <p className="font-display text-lg font-bold text-foreground">
              {gun.magSize > 0 ? gun.magSize : "--"}
            </p>
            <p className="text-xs text-muted-foreground">Magazine</p>
          </div>
          <div className="text-center">
            <p className="font-display text-lg font-bold text-foreground">
              {gun.wallPen}
            </p>
            <p className="text-xs text-muted-foreground">Wall Pen</p>
          </div>
        </div>

        {/* Owned Skins */}
        <div className="px-6 py-5">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Your Collection
          </h4>
          {ownedSkins.length > 0 ? (
            <div className="flex flex-col gap-2">
              {ownedSkins.map((skin) => (
                <div
                  key={skin.name}
                  className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 transition-all hover:border-primary/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {skin.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-primary">Owned</p>
                      {skin.source && (
                        <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                          {skin.source}
                          {skin.battlePass ? ` // ${skin.battlePass}` : ""}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-lg border border-dashed border-border py-8 text-center">
              <Crosshair className="mb-2 h-8 w-8 text-muted-foreground/30" />
              <p className="text-sm text-muted-foreground">
                No skins owned for this weapon
              </p>
              <p className="mt-1 text-xs text-muted-foreground/60">
                Default skin equipped
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function GunInventory() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedGun, setSelectedGun] = useState<Gun | null>(null);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const filteredGuns =
    selectedCategory === "All"
      ? GUNS
      : GUNS.filter((g) => g.category === selectedCategory);

  const totalOwned = GUNS.reduce(
    (acc, gun) => acc + gun.skins.filter((s) => s.owned).length,
    0,
  );

  return (
    <div>
      {/* Section Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
            Arsenal
          </h2>
          <p className="text-xs text-muted-foreground">
            {totalOwned} skins owned across {GUNS.length} weapons
          </p>
        </div>

        {/* Category Filter */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            className="flex items-center gap-2 rounded border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/50"
          >
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Category:
            </span>
            <span className="font-medium">{selectedCategory}</span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform ${
                showCategoryDropdown ? "rotate-180" : ""
              }`}
            />
          </button>
          {showCategoryDropdown && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowCategoryDropdown(false)}
              />
              <div className="absolute right-0 top-full z-50 mt-1 min-w-[160px] overflow-hidden rounded border border-border bg-popover shadow-xl shadow-black/50">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowCategoryDropdown(false);
                    }}
                    className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-secondary ${
                      selectedCategory === cat
                        ? "bg-primary/10 text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {cat !== "All" && CATEGORY_ICONS[cat]}
                    {cat}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Gun Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filteredGuns.map((gun) => (
          <GunCard
            key={gun.name}
            gun={gun}
            onClick={() => setSelectedGun(gun)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedGun && (
        <SkinModal
          gun={selectedGun}
          onClose={() => setSelectedGun(null)}
        />
      )}
    </div>
  );
}
