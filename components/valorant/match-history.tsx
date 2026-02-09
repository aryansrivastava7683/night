"use client";

import type { MatchHistory } from "@/lib/valorant-data";

/* -------------------- Agent Role Mapping -------------------- */

const AGENT_ROLE: Record<
  string,
  "duelist" | "initiator" | "controller" | "sentinel"
> = {
  Astra: "controller",
  Breach: "initiator",
  Brimstone: "controller",
  Chamber: "sentinel",
  Clove: "controller",
  Cypher: "sentinel",
  Deadlock: "sentinel",
  Fade: "initiator",
  Gekko: "initiator",
  Harbor: "controller",
  Iso: "duelist",
  Jett: "duelist",
  "KAY/O": "initiator",
  KAYO: "initiator",      // API version
  Killjoy: "sentinel",
  Neon: "duelist",
  Omen: "controller",
  Phoenix: "duelist",
  Raze: "duelist",
  Reyna: "duelist",
  Sage: "sentinel",
  Skye: "initiator",
  Sova: "initiator",
  Tejo: "initiator",
  Veto: "sentinel",
  Viper: "controller",
  Vyse: "sentinel",
  Waylay: "duelist",
  Yoru: "duelist",
};


/* -------------------- Role Color Styles -------------------- */

const ROLE_STYLES = {
  duelist: "bg-red-500/20 text-red-400",
  initiator: "bg-blue-500/20 text-blue-400",
  controller: "bg-purple-500/20 text-purple-400",
  sentinel: "bg-emerald-500/20 text-emerald-400",
};

/* -------------------- Helpers -------------------- */

const getAgentStyle = (agent: string) => {
  const role = AGENT_ROLE[agent];
  return (
    ROLE_STYLES[role] ?? "bg-secondary text-secondary-foreground"
  );
};

const formatMap = (map: string) => map.replace(/_/g, " ");

/* -------------------- Match Row -------------------- */

function MatchRow({ match }: { match: MatchHistory }) {
  const isWin = match.result === "win";
  const agentStyle = getAgentStyle(match.agent);

  return (
    <div
      className={`group flex items-center gap-4 rounded-lg border px-4 py-3 transition-all hover:border-primary/30 ${
        isWin
          ? "border-emerald-500/20 bg-emerald-500/5"
          : "border-red-500/20 bg-red-500/5"
      }`}
    >
      {/* Result indicator */}
      <div
        className={`h-10 w-1 rounded-full ${
          isWin ? "bg-emerald-500" : "bg-red-500"
        }`}
      />

      {/* Map & Agent */}
      <div className="min-w-[120px]">
        <p className="text-sm font-semibold text-foreground">
          {formatMap(match.map)}
        </p>
        <span
          className={`mt-0.5 inline-block rounded px-1.5 py-0.5 text-xs font-medium ${agentStyle}`}
        >
          {match.agent}
        </span>
      </div>

      {/* Score */}
      <div className="min-w-[60px] text-center">
        <p className="font-display text-lg font-bold text-foreground">
          {match.score}
        </p>
        <p className="text-xs text-muted-foreground">{match.mode}</p>
      </div>

      {/* KDA */}
      <div className="hidden min-w-[80px] text-center md:block">
        <p className="text-sm font-semibold text-foreground">
          {match.kills}/{match.deaths}/{match.assists}
        </p>
        <p className="text-xs text-muted-foreground">KDA</p>
      </div>

      {/* HS */}
      <div className="hidden min-w-[50px] text-center lg:block">
        <p className="text-sm font-semibold text-foreground">
          {match.headshots}
        </p>
        <p className="text-xs text-muted-foreground">HS%</p>
      </div>

      {/* RR */}
      {match.rr !== 0 && (
        <div className="hidden min-w-[50px] text-center md:block">
          <p
            className={`text-sm font-bold ${
              match.rr > 0 ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {match.rr > 0 ? `+${match.rr}` : match.rr}
          </p>
          <p className="text-xs text-muted-foreground">RR</p>
        </div>
      )}

      {/* Time */}
      <div className="ml-auto text-right">
        <p className="text-xs text-muted-foreground">{match.date}</p>
      </div>
    </div>
  );
}

/* -------------------- Match History List -------------------- */

export function MatchHistoryList({
  matches,
}: {
  matches: MatchHistory[];
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
          Recent Matches
        </h2>
        <span className="text-xs text-muted-foreground">
          {matches.length} games
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {matches.map((m) => (
          <MatchRow key={m.id} match={m} />
        ))}
      </div>
    </div>
  );
}
