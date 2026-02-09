// ── Mock stat data (replace with API later) ──────────────────────────────

export interface PlayerStats {
  kills: number;
  deaths: number;
  assists: number;
  kd: number;
  winRate: number;
  headshotPct: number;
  avgDamage: number;
  avgScore: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  clutches: number;
  aces: number;
  firstBloods: number;
  plants: number;
  defuses: number;
  currentRank: string;
  peakRank: string;
  rr: number;
}

export interface MatchHistory {
  id: string;
  map: string;
  agent: string;
  mode: string;
  result: "win" | "loss" | "draw";
  score: string;
  kills: number;
  deaths: number;
  assists: number;
  headshots: number;
  date: string;
  rr: number;
}

export const ACTS = [
  "Season 2026 - Act 1",
  "Season 2025 - Act 6",
  "Season 2025 - Act 5",
  "Season 2025 - Act 4",
  "Season 2025 - Act 3",
  "Season 2025 - Act 2",
  "Season 2025 - Act 1",
  "Episode 9 - Act 3",
  "Episode 9 - Act 2",
  "Episode 9 - Act 1",
] as const;

export const GAME_MODES = [
  "All Modes",
  "Competitive",
  "Unrated",
  "Swiftplay",
  "Spike Rush",
  "Deathmatch",
  "Team Deathmatch",
  "Escalation",
] as const;

export const QUEUE_TYPES = [
  "All Queues",
  "Solo/Duo",
  "3 Stack",
  "5 Stack",
] as const;

export function getPlayerStats(): PlayerStats {
  return {
    kills: 12847,
    deaths: 10232,
    assists: 4589,
    kd: 1.26,
    winRate: 54.3,
    headshotPct: 28.7,
    avgDamage: 156.2,
    avgScore: 248,
    matchesPlayed: 847,
    wins: 460,
    losses: 387,
    clutches: 89,
    aces: 12,
    firstBloods: 1024,
    plants: 342,
    defuses: 198,
    currentRank: "Gold",
    peakRank: "Gold 3",
    rr: 45,
  };
}

export function getMatchHistory(): MatchHistory[] {
  // Current competitive map pool: Breeze, Corrode, Split, Abyss, Pearl, Bind, Haven
  return [
    {
      id: "1",
      map: "Split",
      agent: "Jett",
      mode: "Competitive",
      result: "win",
      score: "13-8",
      kills: 24,
      deaths: 14,
      assists: 6,
      headshots: 9,
      date: "2h ago",
      rr: 22,
    },
    {
      id: "2",
      map: "Bind",
      agent: "Reyna",
      mode: "Competitive",
      result: "loss",
      score: "11-13",
      kills: 18,
      deaths: 19,
      assists: 3,
      headshots: 5,
      date: "4h ago",
      rr: -16,
    },
    {
      id: "3",
      map: "Haven",
      agent: "Omen",
      mode: "Competitive",
      result: "win",
      score: "13-5",
      kills: 28,
      deaths: 10,
      assists: 4,
      headshots: 12,
      date: "Yesterday",
      rr: 25,
    },
    {
      id: "4",
      map: "Abyss",
      agent: "Jett",
      mode: "Competitive",
      result: "win",
      score: "13-11",
      kills: 20,
      deaths: 17,
      assists: 8,
      headshots: 7,
      date: "Yesterday",
      rr: 18,
    },
    {
      id: "5",
      map: "Breeze",
      agent: "Sova",
      mode: "Unrated",
      result: "win",
      score: "13-4",
      kills: 32,
      deaths: 8,
      assists: 2,
      headshots: 15,
      date: "2 days ago",
      rr: 0,
    },
    {
      id: "6",
      map: "Pearl",
      agent: "Raze",
      mode: "Competitive",
      result: "loss",
      score: "9-13",
      kills: 15,
      deaths: 20,
      assists: 5,
      headshots: 4,
      date: "2 days ago",
      rr: -19,
    },
    {
      id: "7",
      map: "Corrode",
      agent: "Cypher",
      mode: "Competitive",
      result: "win",
      score: "13-10",
      kills: 22,
      deaths: 16,
      assists: 3,
      headshots: 8,
      date: "3 days ago",
      rr: 20,
    },
    {
      id: "8",
      map: "Bind",
      agent: "Sage",
      mode: "Swiftplay",
      result: "win",
      score: "5-2",
      kills: 16,
      deaths: 6,
      assists: 9,
      headshots: 5,
      date: "3 days ago",
      rr: 0,
    },
  ];
}

// ── Gun Inventory ──────────────────────────────────────────────────────

export interface GunSkin {
  name: string;
  owned: boolean;
  source?: "Store" | "Battle Pass" | "Agent Reward" | "Event" | "Bundle";
  battlePass?: string;
  tier?: string;
}

export interface Gun {
  name: string;
  category: "Sidearm" | "SMG" | "Shotgun" | "Rifle" | "Sniper" | "Machine Gun" | "Melee";
  cost: number;
  fireRate: number;
  magSize: number;
  wallPen: "Low" | "Medium" | "High";
  skins: GunSkin[];
}

// ── Battle Pass History ────────────────────────────────────────────────

export interface BattlePassSkin {
  weapon: string;
  skinName: string;
  collection: string;
  tier: number | string;
  free: boolean;
}

export interface BattlePassData {
  season: string;
  act: string;
  startDate: string;
  endDate: string;
  collections: string[];
  skins: BattlePassSkin[];
}

export const BATTLE_PASS_HISTORY: BattlePassData[] = [
  // ── Season 2026 ──
  {
    season: "Season 2026",
    act: "Act 1",
    startDate: "Jan 7, 2026",
    endDate: "Mar 18, 2026",
    collections: ["Montage", "Stormborne", "Superset"],
    skins: [
      { weapon: "Sheriff", skinName: "Stormborne Sheriff", collection: "Stormborne", tier: 1, free: false },
      { weapon: "Marshal", skinName: "Superset Marshal", collection: "Superset", tier: 5, free: false },
      { weapon: "Spectre", skinName: "Montage Spectre", collection: "Montage", tier: 10, free: false },
      { weapon: "Guardian", skinName: "Stormborne Guardian", collection: "Stormborne", tier: 15, free: false },
      { weapon: "Classic", skinName: "Superset Classic", collection: "Superset", tier: 20, free: false },
      { weapon: "Phantom", skinName: "Montage Phantom", collection: "Montage", tier: 25, free: false },
      { weapon: "Bucky", skinName: "Stormborne Bucky", collection: "Stormborne", tier: 30, free: false },
      { weapon: "Ares", skinName: "Montage Ares", collection: "Montage", tier: 35, free: false },
      { weapon: "Operator", skinName: "Stormborne Operator", collection: "Stormborne", tier: 40, free: false },
      { weapon: "Vandal", skinName: "Superset Vandal", collection: "Superset", tier: 45, free: false },
      { weapon: "Knife", skinName: "Montage Axe", collection: "Montage", tier: 50, free: false },
      { weapon: "Frenzy", skinName: "Montage Frenzy", collection: "Montage", tier: "Free Ch.10", free: true },
    ],
  },
  // ── Season 2025 ──
  {
    season: "Season 2025",
    act: "Act 6",
    startDate: "Oct 15, 2025",
    endDate: "Jan 7, 2026",
    collections: ["Heartbreaker", "Heartseeker", "Heartstopper"],
    skins: [
      { weapon: "Shorty", skinName: "Heartseeker Shorty", collection: "Heartseeker", tier: 1, free: false },
      { weapon: "Bulldog", skinName: "Heartbreaker Bulldog", collection: "Heartbreaker", tier: 5, free: false },
      { weapon: "Stinger", skinName: "Heartseeker Stinger", collection: "Heartseeker", tier: 10, free: false },
      { weapon: "Odin", skinName: "Heartbreaker Odin", collection: "Heartbreaker", tier: 15, free: false },
      { weapon: "Outlaw", skinName: "Heartseeker Outlaw", collection: "Heartseeker", tier: 16, free: false },
      { weapon: "Vandal", skinName: "Heartstopper Vandal", collection: "Heartstopper", tier: 25, free: false },
      { weapon: "Sheriff", skinName: "Heartbreaker Sheriff", collection: "Heartbreaker", tier: 30, free: false },
      { weapon: "Guardian", skinName: "Heartseeker Guardian", collection: "Heartseeker", tier: 35, free: false },
      { weapon: "Operator", skinName: "Heartbreaker Operator", collection: "Heartbreaker", tier: 40, free: false },
      { weapon: "Phantom", skinName: "Heartseeker Phantom", collection: "Heartseeker", tier: 45, free: false },
      { weapon: "Knife", skinName: "Heart Splitter", collection: "Heartstopper", tier: 50, free: false },
      { weapon: "Ghost", skinName: "Heartstopper Ghost", collection: "Heartstopper", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Season 2025",
    act: "Act 5",
    startDate: "Aug 20, 2025",
    endDate: "Oct 15, 2025",
    collections: ["Belaflaire", "Haloform", "Interhelm"],
    skins: [
      { weapon: "Frenzy", skinName: "Haloform Frenzy", collection: "Haloform", tier: 1, free: false },
      { weapon: "Bucky", skinName: "Belaflaire Bucky", collection: "Belaflaire", tier: 5, free: false },
      { weapon: "Judge", skinName: "Interhelm Judge", collection: "Interhelm", tier: 10, free: false },
      { weapon: "Ares", skinName: "Haloform Ares", collection: "Haloform", tier: 15, free: false },
      { weapon: "Ghost", skinName: "Belaflaire Ghost", collection: "Belaflaire", tier: 16, free: false },
      { weapon: "Spectre", skinName: "Belaflaire Spectre", collection: "Belaflaire", tier: 20, free: false },
      { weapon: "Phantom", skinName: "Interhelm Phantom", collection: "Interhelm", tier: 25, free: false },
      { weapon: "Guardian", skinName: "Haloform Guardian", collection: "Haloform", tier: 30, free: false },
      { weapon: "Marshal", skinName: "Interhelm Marshal", collection: "Interhelm", tier: 35, free: false },
      { weapon: "Vandal", skinName: "Belaflaire Vandal", collection: "Belaflaire", tier: 40, free: false },
      { weapon: "Operator", skinName: "Haloform Operator", collection: "Haloform", tier: 45, free: false },
      { weapon: "Knife", skinName: "Interhelm Sword", collection: "Interhelm", tier: 50, free: false },
      { weapon: "Classic", skinName: "Interhelm Classic", collection: "Interhelm", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Season 2025",
    act: "Act 4",
    startDate: "Jun 25, 2025",
    endDate: "Aug 20, 2025",
    collections: ["ATLAS // CMD", "Perch", "Space Piercer"],
    skins: [
      { weapon: "Shorty", skinName: "Perch Shorty", collection: "Perch", tier: 1, free: false },
      { weapon: "Ares", skinName: "Space Piercer Ares", collection: "Space Piercer", tier: 5, free: false },
      { weapon: "Spectre", skinName: "ATLAS // CMD Spectre", collection: "ATLAS // CMD", tier: 10, free: false },
      { weapon: "Marshal", skinName: "Perch Marshal", collection: "Perch", tier: 15, free: false },
      { weapon: "Bulldog", skinName: "Perch Bulldog", collection: "Perch", tier: 16, free: false },
      { weapon: "Judge", skinName: "Space Piercer Judge", collection: "Space Piercer", tier: 20, free: false },
      { weapon: "Vandal", skinName: "ATLAS // CMD Vandal", collection: "ATLAS // CMD", tier: 25, free: false },
      { weapon: "Guardian", skinName: "Space Piercer Guardian", collection: "Space Piercer", tier: 30, free: false },
      { weapon: "Outlaw", skinName: "ATLAS // CMD Outlaw", collection: "ATLAS // CMD", tier: 35, free: false },
      { weapon: "Sheriff", skinName: "Space Piercer Sheriff", collection: "Space Piercer", tier: 40, free: false },
      { weapon: "Phantom", skinName: "Perch Phantom", collection: "Perch", tier: 45, free: false },
      { weapon: "Knife", skinName: "ATLAS // CMD Baton", collection: "ATLAS // CMD", tier: 50, free: false },
      { weapon: "Classic", skinName: "ATLAS // CMD Classic", collection: "ATLAS // CMD", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Season 2025",
    act: "Act 3",
    startDate: "Apr 30, 2025",
    endDate: "Jun 25, 2025",
    collections: ["Solarex", "Spellbound", "Tacti-Treat"],
    skins: [
      { weapon: "Frenzy", skinName: "Spellbound Frenzy", collection: "Spellbound", tier: 1, free: false },
      { weapon: "Odin", skinName: "Solarex Odin", collection: "Solarex", tier: 5, free: false },
      { weapon: "Guardian", skinName: "Tacti-Treat Guardian", collection: "Tacti-Treat", tier: 10, free: false },
      { weapon: "Bucky", skinName: "Spellbound Bucky", collection: "Spellbound", tier: 15, free: false },
      { weapon: "Judge", skinName: "Tacti-Treat Judge", collection: "Tacti-Treat", tier: 16, free: false },
      { weapon: "Marshal", skinName: "Spellbound Marshal", collection: "Spellbound", tier: 20, free: false },
      { weapon: "Phantom", skinName: "Solarex Phantom", collection: "Solarex", tier: 25, free: false },
      { weapon: "Ghost", skinName: "Tacti-Treat Ghost", collection: "Tacti-Treat", tier: 30, free: false },
      { weapon: "Bulldog", skinName: "Spellbound Bulldog", collection: "Spellbound", tier: 35, free: false },
      { weapon: "Spectre", skinName: "Solarex Spectre", collection: "Solarex", tier: 40, free: false },
      { weapon: "Operator", skinName: "Tacti-Treat Operator", collection: "Tacti-Treat", tier: 45, free: false },
      { weapon: "Knife", skinName: "Solarex Relic", collection: "Solarex", tier: 50, free: false },
      { weapon: "Sheriff", skinName: "Solarex Sheriff", collection: "Solarex", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Season 2025",
    act: "Act 2",
    startDate: "Mar 5, 2025",
    endDate: "Apr 30, 2025",
    collections: ["Byteshift", "Doom Wing", "Refractrix"],
    skins: [
      { weapon: "Classic", skinName: "Refractrix Classic", collection: "Refractrix", tier: 1, free: false },
      { weapon: "Shorty", skinName: "Doom Wing Shorty", collection: "Doom Wing", tier: 5, free: false },
      { weapon: "Judge", skinName: "Byteshift Judge", collection: "Byteshift", tier: 10, free: false },
      { weapon: "Stinger", skinName: "Refractrix Stinger", collection: "Refractrix", tier: 15, free: false },
      { weapon: "Marshal", skinName: "Doom Wing Marshal", collection: "Doom Wing", tier: 16, free: false },
      { weapon: "Guardian", skinName: "Refractrix Guardian", collection: "Refractrix", tier: 20, free: false },
      { weapon: "Vandal", skinName: "Byteshift Vandal", collection: "Byteshift", tier: 25, free: false },
      { weapon: "Odin", skinName: "Doom Wing Odin", collection: "Doom Wing", tier: 30, free: false },
      { weapon: "Outlaw", skinName: "Byteshift Outlaw", collection: "Byteshift", tier: 35, free: false },
      { weapon: "Phantom", skinName: "Doom Wing Phantom", collection: "Doom Wing", tier: 40, free: false },
      { weapon: "Knife", skinName: "Byteshift Knife", collection: "Byteshift", tier: 50, free: false },
      { weapon: "Ghost", skinName: "Byteshift Ghost", collection: "Byteshift", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Season 2025",
    act: "Act 1",
    startDate: "Jan 8, 2025",
    endDate: "Mar 5, 2025",
    collections: ["Celestia", "Hieroscape", "Moon Scout"],
    skins: [
      { weapon: "Sheriff", skinName: "Moon Scout Sheriff", collection: "Moon Scout", tier: 1, free: false },
      { weapon: "Frenzy", skinName: "Hieroscape Frenzy", collection: "Hieroscape", tier: 5, free: false },
      { weapon: "Stinger", skinName: "Celestia Stinger", collection: "Celestia", tier: 10, free: false },
      { weapon: "Ares", skinName: "Hieroscape Ares", collection: "Hieroscape", tier: 15, free: false },
      { weapon: "Bucky", skinName: "Moon Scout Bucky", collection: "Moon Scout", tier: 16, free: false },
      { weapon: "Spectre", skinName: "Celestia Spectre", collection: "Celestia", tier: 20, free: false },
      { weapon: "Phantom", skinName: "Hieroscape Phantom", collection: "Hieroscape", tier: 25, free: false },
      { weapon: "Outlaw", skinName: "Moon Scout Outlaw", collection: "Moon Scout", tier: 30, free: false },
      { weapon: "Bulldog", skinName: "Hieroscape Bulldog", collection: "Hieroscape", tier: 35, free: false },
      { weapon: "Guardian", skinName: "Moon Scout Guardian", collection: "Moon Scout", tier: 40, free: false },
      { weapon: "Operator", skinName: "Celestia Operator", collection: "Celestia", tier: 45, free: false },
      { weapon: "Knife", skinName: "Hieroscape Blades", collection: "Hieroscape", tier: 50, free: false },
      { weapon: "Ghost", skinName: "Celestia Ghost", collection: "Celestia", tier: "Free Ch.10", free: true },
    ],
  },
  // ── Episode 9 ──
  {
    season: "Episode 9",
    act: "Act 3",
    startDate: "Oct 23, 2024",
    endDate: "Jan 8, 2025",
    collections: ["Torque", "Bulletbox", "Nanobreak"],
    skins: [
      { weapon: "Classic", skinName: "Torque Classic", collection: "Torque", tier: 1, free: false },
      { weapon: "Frenzy", skinName: "Bulletbox Frenzy", collection: "Bulletbox", tier: 5, free: false },
      { weapon: "Spectre", skinName: "Torque Spectre", collection: "Torque", tier: 10, free: false },
      { weapon: "Bucky", skinName: "Bulletbox Bucky", collection: "Bulletbox", tier: 15, free: false },
      { weapon: "Judge", skinName: "Nanobreak Judge", collection: "Nanobreak", tier: 16, free: false },
      { weapon: "Operator", skinName: "Torque Operator", collection: "Torque", tier: 20, free: false },
      { weapon: "Vandal", skinName: "Torque Vandal", collection: "Torque", tier: 25, free: false },
      { weapon: "Guardian", skinName: "Bulletbox Guardian", collection: "Bulletbox", tier: 30, free: false },
      { weapon: "Bulldog", skinName: "Bulletbox Bulldog", collection: "Bulletbox", tier: 35, free: false },
      { weapon: "Phantom", skinName: "Nanobreak Phantom", collection: "Nanobreak", tier: 40, free: false },
      { weapon: "Sheriff", skinName: "Nanobreak Sheriff", collection: "Nanobreak", tier: 45, free: false },
      { weapon: "Knife", skinName: "Torque Melee", collection: "Torque", tier: 50, free: false },
      { weapon: "Odin", skinName: "Nanobreak Odin", collection: "Nanobreak", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Episode 9",
    act: "Act 2",
    startDate: "Aug 28, 2024",
    endDate: "Oct 23, 2024",
    collections: ["Frequency", "Overlay", "YoonSeul"],
    skins: [
      { weapon: "Classic", skinName: "YoonSeul Classic", collection: "YoonSeul", tier: 1, free: false },
      { weapon: "Bucky", skinName: "Frequency Bucky", collection: "Frequency", tier: 5, free: false },
      { weapon: "Stinger", skinName: "Overlay Stinger", collection: "Overlay", tier: 10, free: false },
      { weapon: "Guardian", skinName: "YoonSeul Guardian", collection: "YoonSeul", tier: 15, free: false },
      { weapon: "Spectre", skinName: "YoonSeul Spectre", collection: "YoonSeul", tier: 16, free: false },
      { weapon: "Ghost", skinName: "Frequency Ghost", collection: "Frequency", tier: 20, free: false },
      { weapon: "Sheriff", skinName: "Overlay Sheriff", collection: "Overlay", tier: 25, free: false },
      { weapon: "Outlaw", skinName: "Overlay Outlaw", collection: "Overlay", tier: 30, free: false },
      { weapon: "Phantom", skinName: "Overlay Phantom", collection: "Overlay", tier: 35, free: false },
      { weapon: "Ares", skinName: "YoonSeul Ares", collection: "YoonSeul", tier: 40, free: false },
      { weapon: "Bulldog", skinName: "Frequency Bulldog", collection: "Frequency", tier: 45, free: false },
      { weapon: "Knife", skinName: "Overlay Knife", collection: "Overlay", tier: 50, free: false },
      { weapon: "Operator", skinName: "Frequency Operator", collection: "Frequency", tier: "Free Ch.10", free: true },
    ],
  },
  {
    season: "Episode 9",
    act: "Act 1",
    startDate: "Jun 25, 2024",
    endDate: "Aug 28, 2024",
    collections: ["Bubble Pop", "Bumble Brigade", "Convergence"],
    skins: [
      { weapon: "Classic", skinName: "Bubble Pop Classic", collection: "Bubble Pop", tier: 1, free: false },
      { weapon: "Judge", skinName: "Bubble Pop Judge", collection: "Bubble Pop", tier: 10, free: false },
      { weapon: "Vandal", skinName: "Bubble Pop Vandal", collection: "Bubble Pop", tier: 25, free: false },
      { weapon: "Guardian", skinName: "Bubble Pop Guardian", collection: "Bubble Pop", tier: 35, free: false },
      { weapon: "Knife", skinName: "Bubble Pop Glow Stick", collection: "Bubble Pop", tier: 50, free: false },
    ],
  },
];

export const GUNS: Gun[] = [
  // Sidearms
  {
    name: "Classic",
    category: "Sidearm",
    cost: 0,
    fireRate: 6.75,
    magSize: 12,
    wallPen: "Low",
    skins: [
      { name: "Bubble Pop Classic", owned: true, source: "Battle Pass", battlePass: "EP9 Act 1" },
    ],
  },
  {
    name: "Shorty",
    category: "Sidearm",
    cost: 150,
    fireRate: 3.3,
    magSize: 2,
    wallPen: "Low",
    skins: [],
  },
  {
    name: "Frenzy",
    category: "Sidearm",
    cost: 450,
    fireRate: 10,
    magSize: 13,
    wallPen: "Low",
    skins: [],
  },
  {
    name: "Ghost",
    category: "Sidearm",
    cost: 500,
    fireRate: 6.75,
    magSize: 15,
    wallPen: "Medium",
    skins: [],
  },
  {
    name: "Sheriff",
    category: "Sidearm",
    cost: 800,
    fireRate: 4,
    magSize: 6,
    wallPen: "High",
    skins: [],
  },
  // SMGs
  {
    name: "Stinger",
    category: "SMG",
    cost: 950,
    fireRate: 16,
    magSize: 20,
    wallPen: "Low",
    skins: [],
  },
  {
    name: "Spectre",
    category: "SMG",
    cost: 1600,
    fireRate: 13.33,
    magSize: 30,
    wallPen: "Medium",
    skins: [{ name: "Forsaken", owned: true, source: "Store" }],
  },
  // Shotguns
  {
    name: "Bucky",
    category: "Shotgun",
    cost: 850,
    fireRate: 1.1,
    magSize: 5,
    wallPen: "Low",
    skins: [],
  },
  {
    name: "Judge",
    category: "Shotgun",
    cost: 1850,
    fireRate: 3.5,
    magSize: 7,
    wallPen: "Medium",
    skins: [
      { name: "Bubble Pop Judge", owned: true, source: "Battle Pass", battlePass: "EP9 Act 1" },
    ],
  },
  // Rifles
  {
    name: "Bulldog",
    category: "Rifle",
    cost: 2050,
    fireRate: 9.15,
    magSize: 24,
    wallPen: "Medium",
    skins: [],
  },
  {
    name: "Guardian",
    category: "Rifle",
    cost: 2250,
    fireRate: 5.25,
    magSize: 12,
    wallPen: "High",
    skins: [
      { name: "Bubble Pop Guardian", owned: true, source: "Battle Pass", battlePass: "EP9 Act 1" },
    ],
  },
  {
    name: "Phantom",
    category: "Rifle",
    cost: 2900,
    fireRate: 11,
    magSize: 30,
    wallPen: "Medium",
    skins: [
      { name: "Reaver", owned: true, source: "Store" },
      { name: "Oni", owned: true, source: "Store" },
    ],
  },
  {
    name: "Vandal",
    category: "Rifle",
    cost: 2900,
    fireRate: 9.75,
    magSize: 25,
    wallPen: "Medium",
    skins: [
      { name: "Primordium", owned: true, source: "Store" },
      { name: "Imperium", owned: true, source: "Store" },
      { name: "Gaia's Vengeance", owned: true, source: "Store" },
      { name: "Bubble Pop Vandal", owned: true, source: "Battle Pass", battlePass: "EP9 Act 1" },
    ],
  },
  // Snipers
  {
    name: "Marshal",
    category: "Sniper",
    cost: 950,
    fireRate: 1.5,
    magSize: 5,
    wallPen: "Medium",
    skins: [],
  },
  {
    name: "Outlaw",
    category: "Sniper",
    cost: 2400,
    fireRate: 2.75,
    magSize: 2,
    wallPen: "High",
    skins: [],
  },
  {
    name: "Operator",
    category: "Sniper",
    cost: 4700,
    fireRate: 0.75,
    magSize: 5,
    wallPen: "High",
    skins: [],
  },
  // Machine Guns
  {
    name: "Ares",
    category: "Machine Gun",
    cost: 1600,
    fireRate: 13,
    magSize: 50,
    wallPen: "High",
    skins: [],
  },
  {
    name: "Odin",
    category: "Machine Gun",
    cost: 3200,
    fireRate: 12,
    magSize: 100,
    wallPen: "High",
    skins: [],
  },
  // Melee
  {
    name: "Knife",
    category: "Melee",
    cost: 0,
    fireRate: 0,
    magSize: 0,
    wallPen: "Low",
    skins: [
      { name: "Bubble Pop Glow Stick", owned: true, source: "Battle Pass", battlePass: "EP9 Act 1" },
    ],
  },
];
