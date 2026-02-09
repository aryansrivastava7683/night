import type { MatchHistory } from "./valorant-data";

export function mapApiMatchToHistory(match: any, puuid: string): MatchHistory {
  const player = match.players.all_players.find(
    (p: any) => p.puuid === puuid
  );

  const isRed = player.team === "Red";
  const team = isRed ? match.teams.red : match.teams.blue;
  const enemy = isRed ? match.teams.blue : match.teams.red;

  return {
    id: match.metadata.matchid,

    // ✅ Correct map
    map: match.metadata.map,

    // ✅ Correct agent
    agent: player.character,

    mode: match.metadata.mode,

    result:
      team.rounds_won > enemy.rounds_won
        ? "win"
        : team.rounds_won < enemy.rounds_won
        ? "loss"
        : "draw",

    // ✅ Correct score
    score: `${team.rounds_won}-${enemy.rounds_won}`,

    kills: player.stats.kills,
    deaths: player.stats.deaths,
    assists: player.stats.assists,

    // headshot %
    headshots: Math.round(
      (player.stats.headshots / player.stats.shots) * 100
    ),

    // ✅ Proper date from timestamp
    date: new Date(match.metadata.game_start).toLocaleDateString(),

    // RR comes from MMR endpoint, keep 0 here
    rr: 0,
  };
}
