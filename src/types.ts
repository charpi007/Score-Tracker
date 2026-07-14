export interface Player {
  id: string;
  name: string;
  score: number;
  color: string;
}

export interface ScoreHistoryEntry {
  id: string;
  playerId: string;
  playerName: string;
  change: number;
  absoluteScore: number;
  timestamp: string;
}

export interface Game {
  id: string;
  title: string;
  players: Player[];
  status: 'active' | 'completed';
  createdAt: string;
  completedAt?: string;
  history: ScoreHistoryEntry[];
}

export type Screen = 'HOME' | 'SETUP' | 'GAME' | 'CHART';

export type Language = 'en' | 'fr' | 'es';

export const PLAYER_COLORS = [
  '#84cc16', // Lime (Annie)
  '#0ea5e9', // Sky (Emmanuel)
  '#a27b5c', // Brown (Auregan)
  '#f43f5e', // Rose/Red (Joueur 4)
  '#8b5cf6', // Violet
  '#f97316', // Orange
  '#06b6d4', // Cyan
  '#ec4899', // Pink
  '#14b8a6', // Teal
  '#eab308', // Yellow
  '#10b981', // Emerald
  '#6366f1', // Indigo
];
