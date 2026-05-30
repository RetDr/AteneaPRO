/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SportType = 'futbol' | 'beisbol' | 'baloncesto';

export type ContentTabType = 'clasificacion' | 'partidos' | 'cuotas';

// Standings
export interface FutbolStanding {
  position: number;
  team: string;
  pj: number; // Partidos Jugados
  g: number;  // Ganados
  e: number;  // Empatados
  p: number;  // Perdidos
  dg: number; // Diferencia de Goles
  pts: number; // Puntos
  form: string[]; // e.g. ['W', 'D', 'W', 'W', 'L']
  zone: 'champions' | 'relegation' | 'none';
}

export interface BaloncestoStanding {
  position: number;
  team: string;
  pj: number;  // Partidos Jugados
  g: number;   // Ganados
  p: number;   // Perdidos
  pct: number; // Porcentaje de victorias
  gb: string;  // Games Behind (e.g., '-', '1.5')
  racha: string; // Winning/Losing streak (e.g. 'W4', 'L1')
  conference: 'Eastern' | 'Western';
  form: string[];
}

export interface BeisbolStanding {
  position: number;
  team: string;
  g: number;   // Ganados
  p: number;   // Perdidos
  pct: number; // Porcentaje de victorias
  gb: string;  // Games Behind
  racha: string; // Racha
  division: 'AL East' | 'AL Central' | 'AL West' | 'NL East' | 'NL Central' | 'NL West';
  form: string[];
}

// Matches / Partidos
export interface Match {
  id: string;
  sport: SportType;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  status: 'LIVE' | 'SCHEDULED' | 'FINISHED';
  time?: string; // "78'" or "7:30 PM" or "FINAL"
  date: string;
  homeLogoColor: string;
  awayLogoColor: string;
  insights: {
    possession?: string; // Fútbol, e.g. "54% - 46%"
    injuriesCount: number;
    headToHead: string; // "RM 3 - 2 BAR (Last 5)"
    weather?: string;
  };
}

// Betting Odds / Cuotas
export interface FootballOdds {
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  odds1: number; // Home Win
  oddsX: number; // Draw
  odds2: number; // Away Win
  over2_5: number;
  under2_5: number;
  handicapHome: string; // e.g., "-1.5"
  handicapHomeOdds: number;
  handicapAwayOdds: number;
  trend: 'up' | 'down' | 'stable';
  volume: string; // e.g. "$452K"
}

// Live feed ticker message
export interface TickerMessage {
  id: string;
  timestamp: string;
  symbol: string; // e.g., "⚽ PL", "🏀 NBA"
  message: string;
  type: 'GOAL' | 'ODDS' | 'INFO' | 'ALERT';
}
