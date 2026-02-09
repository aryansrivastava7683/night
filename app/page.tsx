"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/valorant/header";
import { StatCards } from "@/components/valorant/stat-cards";
import { RankCard } from "@/components/valorant/rank-card";
import { GunInventory } from "@/components/valorant/gun-inventory";
import { BattlePassHistory } from "@/components/valorant/battlepass-history";
import { BodyChart } from "@/components/valorant/body-chart";
import { getPlayerStats } from "@/lib/valorant-data";

type TabId = "overview" | "arsenal" | "battlepass";

export default function Page() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [shotData, setShotData] = useState({
    head: { percent: 0, hits: 0 },
    body: { percent: 0, hits: 0 },
    legs: { percent: 0, hits: 0 },
  });
  const [avgHS, setAvgHS] = useState<number[]>([]);

  const stats = getPlayerStats(); // mock stats

  useEffect(() => {
    async function fetchMMR() {
      try {
        const res = await fetch("/api/valorant/mmr");
        const data = await res.json();
        console.log("MMR API DATA:", data);

        if (data?.data?.current_data) {
          const current = data.data.current_data;

          // Mock body chart data from MMR kills/hs (replace with real API if available)
          const totalKills = current.kills ?? 1000; // fallback
          const head = Math.round((current.headshots ?? 200) / totalKills * 100);
          const body = Math.round((current.bodyshots ?? 700) / totalKills * 100);
          const legs = Math.round((current.legshots ?? 100) / totalKills * 100);

          setShotData({
            head: { percent: head, hits: current.headshots ?? 200 },
            body: { percent: body, hits: current.bodyshots ?? 700 },
            legs: { percent: legs, hits: current.legshots ?? 100 },
          });

          // Optional: Mock avg HS% over last matches
          setAvgHS([20, 25, 30, 28, 35, 32, 27, 30]);
        }
      } catch (err) {
        console.error("Failed to fetch MMR:", err);
      }
    }

    fetchMMR();
  }, []);

  const tabs: { id: TabId; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "arsenal", label: "Arsenal" },
    { id: "battlepass", label: "Battle Pass" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Tab Navigation */}
        <div className="mb-6 flex items-center gap-1 border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-3 font-display text-sm font-semibold uppercase tracking-wider transition-colors ${
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-6">
                <StatCards stats={stats} />

                {/* Body Chart */}
                <BodyChart shots={shotData} avgHs={avgHS} />
              </div>

              <div className="lg:sticky lg:top-6 lg:self-start">
                <RankCard stats={stats} />
              </div>
            </div>
          </div>
        )}

        {activeTab === "arsenal" && <GunInventory />}
        {activeTab === "battlepass" && <BattlePassHistory />}
      </main>

      <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground">
        VALOSTAT is not affiliated with Riot Games. All game assets belong to
        their respective owners.
      </footer>
    </div>
  );
}
