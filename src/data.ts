/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FutbolStanding, BaloncestoStanding, BeisbolStanding, Match, FootballOdds, TickerMessage } from './types';

// Map of 12 Fútbol leagues with realistic standings
export const FUTBOL_STANDINGS_BY_LEAGUE: Record<string, FutbolStanding[]> = {
  'Premier League': [
    { position: 1, team: 'Manchester City', pj: 34, g: 25, e: 6, p: 3, dg: 54, pts: 81, form: ['W', 'W', 'W', 'D', 'W'], zone: 'champions' },
    { position: 2, team: 'Arsenal FC', pj: 34, g: 24, e: 6, p: 4, dg: 48, pts: 78, form: ['W', 'W', 'L', 'W', 'W'], zone: 'champions' },
    { position: 3, team: 'Liverpool FC', pj: 34, g: 22, e: 8, p: 4, dg: 41, pts: 74, form: ['D', 'W', 'W', 'L', 'W'], zone: 'champions' },
    { position: 4, team: 'Aston Villa', pj: 35, g: 20, e: 7, p: 8, dg: 21, pts: 67, form: ['W', 'D', 'W', 'W', 'L'], zone: 'champions' },
    { position: 5, team: 'Tottenham Hotspur', pj: 34, g: 18, e: 6, p: 10, dg: 15, pts: 60, form: ['L', 'L', 'W', 'D', 'W'], zone: 'none' },
    { position: 6, team: 'Chelsea FC', pj: 34, g: 16, e: 9, p: 9, dg: 12, pts: 57, form: ['W', 'W', 'D', 'W', 'L'], zone: 'none' },
    { position: 7, team: 'Manchester United', pj: 34, g: 16, e: 6, p: 12, dg: 1, pts: 54, form: ['W', 'D', 'D', 'L', 'W'], zone: 'none' },
    { position: 8, team: 'Newcastle United', pj: 34, g: 16, e: 5, p: 13, dg: 10, pts: 53, form: ['W', 'L', 'W', 'W', 'D'], zone: 'none' },
    { position: 18, team: 'Luton Town', pj: 35, g: 6, e: 8, p: 21, dg: -24, pts: 26, form: ['L', 'D', 'L', 'L', 'W'], zone: 'relegation' },
    { position: 19, team: 'Burnley FC', pj: 35, g: 5, e: 9, p: 21, dg: -32, pts: 24, form: ['W', 'D', 'L', 'W', 'L'], zone: 'relegation' },
    { position: 20, team: 'Sheffield United', pj: 35, g: 3, e: 7, p: 25, dg: -50, pts: 16, form: ['L', 'L', 'L', 'L', 'D'], zone: 'relegation' },
  ],
  'La Liga': [
    { position: 1, team: 'Real Madrid CF', pj: 33, g: 26, e: 6, p: 1, dg: 48, pts: 84, form: ['W', 'W', 'W', 'W', 'W'], zone: 'champions' },
    { position: 2, team: 'FC Barcelona', pj: 33, g: 22, e: 7, p: 4, dg: 31, pts: 73, form: ['W', 'L', 'W', 'W', 'D'], zone: 'champions' },
    { position: 3, team: 'Girona FC', pj: 33, g: 22, e: 5, p: 6, dg: 29, pts: 71, form: ['W', 'W', 'W', 'L', 'W'], zone: 'champions' },
    { position: 4, team: 'Atlético de Madrid', pj: 33, g: 20, e: 4, p: 9, dg: 23, pts: 64, form: ['W', 'W', 'L', 'W', 'L'], zone: 'champions' },
    { position: 5, team: 'Athletic Club', pj: 33, g: 16, e: 10, p: 7, dg: 17, pts: 58, form: ['D', 'D', 'L', 'W', 'D'], zone: 'none' },
    { position: 6, team: 'Real Sociedad', pj: 33, g: 13, e: 12, p: 8, dg: 11, pts: 51, form: ['L', 'D', 'D', 'W', 'W'], zone: 'none' },
    { position: 7, team: 'Real Betis', pj: 33, g: 12, e: 13, p: 8, dg: 5, pts: 49, form: ['W', 'W', 'L', 'L', 'L'], zone: 'none' },
    { position: 18, team: 'Cádiz CF', pj: 33, g: 4, e: 14, p: 15, dg: -23, pts: 26, form: ['D', 'L', 'L', 'W', 'L'], zone: 'relegation' },
    { position: 19, team: 'Granada CF', pj: 33, g: 4, e: 9, p: 20, dg: -27, pts: 21, form: ['W', 'D', 'W', 'L', 'L'], zone: 'relegation' },
    { position: 20, team: 'UD Almería', pj: 33, g: 1, e: 11, p: 21, dg: -35, pts: 14, form: ['L', 'L', 'L', 'W', 'D'], zone: 'relegation' },
  ],
  'Bundesliga': [
    { position: 1, team: 'Bayer 04 Leverkusen', pj: 31, g: 25, e: 6, p: 0, dg: 54, pts: 81, form: ['D', 'D', 'W', 'W', 'W'], zone: 'champions' },
    { position: 2, team: 'FC Bayern München', pj: 31, g: 22, e: 3, p: 6, dg: 49, pts: 69, form: ['W', 'W', 'W', 'L', 'L'], zone: 'champions' },
    { position: 3, team: 'VfB Stuttgart', pj: 31, g: 20, e: 4, p: 7, dg: 32, pts: 64, form: ['L', 'W', 'W', 'W', 'D'], zone: 'champions' },
    { position: 4, team: 'RB Leipzig', pj: 31, g: 19, e: 5, p: 7, dg: 33, pts: 62, form: ['W', 'W', 'W', 'D', 'W'], zone: 'champions' },
    { position: 5, team: 'Borussia Dortmund', pj: 31, g: 16, e: 9, p: 6, dg: 20, pts: 57, form: ['L', 'D', 'W', 'L', 'W'], zone: 'none' },
    { position: 16, team: '1. FSV Mainz 05', pj: 31, g: 5, e: 13, p: 13, dg: -17, pts: 28, form: ['D', 'W', 'W', 'W', 'D'], zone: 'relegation' },
    { position: 17, team: '1. FC Köln', pj: 31, g: 4, e: 11, p: 16, dg: -28, pts: 23, form: ['D', 'L', 'L', 'W', 'D'], zone: 'relegation' },
    { position: 18, team: 'SV Darmstadt 98', pj: 31, g: 3, e: 8, p: 20, dg: -43, pts: 17, form: ['L', 'W', 'L', 'L', 'L'], zone: 'relegation' },
  ],
  'Serie A': [
    { position: 1, team: 'FC Internazionale Milano', pj: 34, g: 28, e: 5, p: 1, dg: 58, pts: 89, form: ['W', 'W', 'D', 'W', 'W'], zone: 'champions' },
    { position: 2, team: 'AC Milan', pj: 34, g: 21, e: 7, p: 6, dg: 27, pts: 70, form: ['D', 'L', 'D', 'W', 'W'], zone: 'champions' },
    { position: 3, team: 'Juventus FC', pj: 34, g: 18, e: 11, p: 5, dg: 21, pts: 65, form: ['D', 'D', 'D', 'W', 'L'], zone: 'champions' },
    { position: 4, team: 'Bologna FC', pj: 34, g: 17, e: 12, p: 5, dg: 22, pts: 63, form: ['D', 'W', 'D', 'D', 'W'], zone: 'champions' },
    { position: 5, team: 'AS Roma', pj: 34, g: 17, e: 8, p: 9, dg: 16, pts: 59, form: ['D', 'L', 'W', 'W', 'D'], zone: 'none' },
    { position: 18, team: 'Udinese Calcio', pj: 34, g: 4, e: 17, p: 13, dg: -17, pts: 29, form: ['L', 'L', 'L', 'D', 'D'], zone: 'relegation' },
    { position: 19, team: 'Sassuolo Calcio', pj: 34, g: 6, e: 8, p: 20, dg: -27, pts: 26, form: ['L', 'L', 'D', 'D', 'D'], zone: 'relegation' },
    { position: 20, team: 'US Salernitana 1919', pj: 34, g: 2, e: 9, p: 23, dg: -47, pts: 15, form: ['L', 'L', 'L', 'D', 'L'], zone: 'relegation' },
  ],
  'Ligue 1': [
    { position: 1, team: 'Paris Saint-Germain', pj: 31, g: 20, e: 10, p: 1, dg: 47, pts: 70, form: ['D', 'W', 'W', 'D', 'W'], zone: 'champions' },
    { position: 2, team: 'AS Monaco', pj: 31, g: 17, e: 7, p: 7, dg: 17, pts: 58, form: ['L', 'W', 'W', 'W', 'W'], zone: 'champions' },
    { position: 3, team: 'Stade Brestois 29', pj: 31, g: 16, e: 8, p: 7, dg: 16, pts: 56, form: ['W', 'L', 'L', 'W', 'D'], zone: 'champions' },
    { position: 4, team: 'LOSC Lille', pj: 31, g: 15, e: 10, p: 6, dg: 17, pts: 55, form: ['W', 'L', 'W', 'W', 'D'], zone: 'champions' },
    { position: 5, team: 'OGC Nice', pj: 31, g: 14, e: 9, p: 8, dg: 10, pts: 51, form: ['W', 'D', 'W', 'L', 'L'], zone: 'none' },
    { position: 16, team: 'FC Metz', pj: 31, g: 8, e: 5, p: 18, dg: -19, pts: 29, form: ['L', 'W', 'W', 'L', 'L'], zone: 'relegation' },
    { position: 17, team: 'FC Lorient', pj: 31, g: 6, e: 8, p: 17, dg: -25, pts: 26, form: ['L', 'L', 'L', 'L', 'L'], zone: 'relegation' },
    { position: 18, team: 'Clermont Foot 63', pj: 31, g: 5, e: 10, p: 16, dg: -27, pts: 25, form: ['W', 'L', 'D', 'L', 'L'], zone: 'relegation' },
  ],
  'Eredivisie': [
    { position: 1, team: 'PSV Eindhoven', pj: 31, g: 27, e: 3, p: 1, dg: 82, pts: 84, form: ['W', 'W', 'W', 'W', 'L'], zone: 'champions' },
    { position: 2, team: 'Feyenoord Rotterdam', pj: 31, g: 23, e: 6, p: 2, dg: 54, pts: 75, form: ['W', 'W', 'W', 'W', 'D'], zone: 'champions' },
    { position: 3, team: 'FC Twente', pj: 31, g: 19, e: 6, p: 6, dg: 26, pts: 63, form: ['W', 'L', 'W', 'D', 'W'], zone: 'none' },
    { position: 17, team: 'FC Volendam', pj: 31, g: 4, e: 7, p: 20, dg: -45, pts: 19, form: ['L', 'L', 'W', 'D', 'D'], zone: 'relegation' },
    { position: 18, team: 'Vitesse Arnhem', pj: 31, g: 5, e: 5, p: 21, dg: -41, pts: 2, form: ['L', 'L', 'L', 'L', 'D'], zone: 'relegation' },
  ],
  'Primeira Liga': [
    { position: 1, team: 'Sporting CP', pj: 31, g: 26, e: 3, p: 2, dg: 56, pts: 81, form: ['D', 'W', 'W', 'W', 'W'], zone: 'champions' },
    { position: 2, team: 'SL Benfica', pj: 31, g: 24, e: 4, p: 3, dg: 45, pts: 76, form: ['W', 'W', 'W', 'L', 'W'], zone: 'champions' },
    { position: 3, team: 'FC Porto', pj: 31, g: 19, e: 6, p: 6, dg: 28, pts: 63, form: ['D', 'W', 'D', 'L', 'L'], zone: 'none' },
    { position: 17, team: 'FC Vizela', pj: 31, g: 4, e: 10, p: 17, dg: -31, pts: 22, form: ['D', 'L', 'L', 'L', 'L'], zone: 'relegation' },
    { position: 18, team: 'GD Chaves', pj: 31, g: 5, e: 7, p: 19, dg: -38, pts: 22, form: ['D', 'L', 'W', 'L', 'L'], zone: 'relegation' },
  ],
  'Championship': [
    { position: 1, team: 'Leicester City', pj: 45, g: 31, e: 4, p: 10, dg: 49, pts: 97, form: ['W', 'W', 'W', 'L', 'L'], zone: 'champions' },
    { position: 2, team: 'Ipswich Town', pj: 45, g: 27, e: 12, p: 6, dg: 33, pts: 93, form: ['W', 'D', 'D', 'D', 'L'], zone: 'champions' },
    { position: 3, team: 'Leeds United', pj: 45, g: 27, e: 9, p: 9, dg: 39, pts: 90, form: ['L', 'W', 'L', 'D', 'W'], zone: 'none' },
    { position: 22, team: 'Birmingham City', pj: 45, g: 12, e: 11, p: 22, dg: -16, pts: 47, form: ['D', 'W', 'L', 'L', 'W'], zone: 'relegation' },
    { position: 23, team: 'Huddersfield Town', pj: 45, g: 9, e: 18, p: 18, dg: -27, pts: 45, form: ['D', 'L', 'D', 'L', 'W'], zone: 'relegation' },
    { position: 24, team: 'Rotherham United', pj: 45, g: 4, e: 12, p: 29, dg: -52, pts: 24, form: ['L', 'L', 'L', 'L', 'W'], zone: 'relegation' },
  ],
  'Brasileirão': [
    { position: 1, team: 'Palmeiras', pj: 6, g: 4, e: 2, p: 0, dg: 8, pts: 14, form: ['W', 'W', 'D', 'W', 'D'], zone: 'champions' },
    { position: 2, team: 'Athletico-PR', pj: 6, g: 4, e: 1, p: 1, dg: 7, pts: 13, form: ['W', 'D', 'W', 'W', 'L'], zone: 'champions' },
    { position: 3, team: 'Bahia', pj: 6, g: 4, e: 1, p: 1, dg: 4, pts: 13, form: ['W', 'W', 'D', 'W', 'W'], zone: 'champions' },
    { position: 4, team: 'Flamengo', pj: 6, g: 3, e: 2, p: 1, dg: 3, pts: 11, form: ['W', 'D', 'L', 'D', 'W'], zone: 'champions' },
    { position: 18, team: 'Fluminense FC', pj: 6, g: 1, e: 2, p: 3, dg: -4, pts: 5, form: ['D', 'L', 'L', 'W', 'D'], zone: 'relegation' },
    { position: 19, team: 'Cuiabá EC', pj: 6, g: 0, e: 1, p: 5, dg: -11, pts: 1, form: ['D', 'L', 'L', 'L', 'L'], zone: 'relegation' },
    { position: 20, team: 'Atlético-GO', pj: 6, g: 0, e: 1, p: 5, dg: -9, pts: 1, form: ['L', 'D', 'L', 'L', 'L'], zone: 'relegation' },
  ],
  'Champions League': [
    { position: 1, team: 'Real Madrid CF', pj: 10, g: 8, e: 2, p: 0, dg: 12, pts: 26, form: ['W', 'W', 'D', 'W', 'D'], zone: 'champions' },
    { position: 2, team: 'Manchester City FC', pj: 10, g: 7, e: 3, p: 0, dg: 15, pts: 24, form: ['W', 'D', 'W', 'W', 'W'], zone: 'champions' },
    { position: 3, team: 'Paris Saint-Germain FC', pj: 10, g: 6, e: 1, p: 3, dg: 8, pts: 19, form: ['L', 'W', 'W', 'L', 'W'], zone: 'champions' },
    { position: 4, team: 'FC Bayern München', pj: 10, g: 6, e: 2, p: 2, dg: 7, pts: 20, form: ['W', 'D', 'L', 'W', 'W'], zone: 'champions' },
    { position: 5, team: 'Borussia Dortmund', pj: 10, g: 5, e: 3, p: 2, dg: 5, pts: 18, form: ['W', 'W', 'L', 'L', 'W'], zone: 'none' },
    { position: 6, team: 'Arsenal FC', pj: 10, g: 5, e: 2, p: 3, dg: 4, pts: 17, form: ['L', 'W', 'D', 'W', 'L'], zone: 'none' },
    { position: 7, team: 'FC Barcelona', pj: 10, g: 5, e: 1, p: 4, dg: 3, pts: 16, form: ['L', 'W', 'W', 'W', 'L'], zone: 'none' },
    { position: 8, team: 'Atlético de Madrid', pj: 10, g: 5, e: 1, p: 4, dg: 2, pts: 16, form: ['L', 'W', 'L', 'W', 'W'], zone: 'none' },
  ],
  'Mundial': [
    { position: 1, team: 'Argentina', pj: 3, g: 3, e: 0, p: 0, dg: 7, pts: 9, form: ['W', 'W', 'W', 'W', 'W'], zone: 'champions' },
    { position: 2, team: 'Francia', pj: 3, g: 2, e: 1, p: 0, dg: 5, pts: 7, form: ['W', 'W', 'D', 'W', 'W'], zone: 'champions' },
    { position: 3, team: 'Brasil', pj: 3, g: 2, e: 0, p: 1, dg: 3, pts: 6, form: ['W', 'L', 'W', 'W', 'L'], zone: 'none' },
    { position: 4, team: 'Inglaterra', pj: 3, g: 1, e: 2, p: 0, dg: 2, pts: 5, form: ['D', 'W', 'D', 'D', 'W'], zone: 'none' },
    { position: 5, team: 'España', pj: 3, g: 1, e: 1, p: 1, dg: 1, pts: 4, form: ['L', 'W', 'D', 'W', 'W'], zone: 'none' },
    { position: 6, team: 'Croacia', pj: 3, g: 1, e: 1, p: 1, dg: -1, pts: 4, form: ['W', 'L', 'D', 'W', 'L'], zone: 'none' },
  ],
  'Eurocopa': [
    { position: 1, team: 'España', pj: 3, g: 3, e: 0, p: 0, dg: 5, pts: 9, form: ['W', 'W', 'W', 'W', 'W'], zone: 'champions' },
    { position: 2, team: 'Alemania', pj: 3, g: 2, e: 1, p: 0, dg: 6, pts: 7, form: ['D', 'W', 'W', 'W', 'W'], zone: 'champions' },
    { position: 3, team: 'Francia', pj: 3, g: 1, e: 2, p: 0, dg: 1, pts: 5, form: ['D', 'D', 'W', 'D', 'W'], zone: 'none' },
    { position: 4, team: 'Portugal', pj: 3, g: 2, e: 0, p: 1, dg: 2, pts: 6, form: ['L', 'W', 'W', 'W', 'L'], zone: 'none' },
    { position: 5, team: 'Inglaterra', pj: 3, g: 1, e: 2, p: 0, dg: 1, pts: 5, form: ['D', 'D', 'W', 'D', 'D'], zone: 'none' },
    { position: 6, team: 'Italia', pj: 3, g: 1, e: 1, p: 1, dg: 0, pts: 4, form: ['D', 'L', 'W', 'L', 'W'], zone: 'none' },
  ]
};

// NBA Standings 2026 Split into East and West Conferences
export const NBA_STANDINGS: BaloncestoStanding[] = [
  // Eastern Conference
  { position: 1, team: 'Boston Celtics', pj: 82, g: 64, p: 18, pct: 0.780, gb: '-', racha: 'W6', conference: 'Eastern', form: ['W', 'W', 'W', 'W', 'W'] },
  { position: 2, team: 'Milwaukee Bucks', pj: 82, g: 51, p: 31, pct: 0.622, gb: '13.0', racha: 'L1', conference: 'Eastern', form: ['L', 'W', 'W', 'L', 'W'] },
  { position: 3, team: 'New York Knicks', pj: 82, g: 50, p: 32, pct: 0.610, gb: '14.0', racha: 'W3', conference: 'Eastern', form: ['W', 'W', 'W', 'L', 'L'] },
  { position: 4, team: 'Cleveland Cavaliers', pj: 82, g: 48, p: 34, pct: 0.585, gb: '16.0', racha: 'L2', conference: 'Eastern', form: ['L', 'L', 'W', 'W', 'W'] },
  { position: 5, team: 'Orlando Magic', pj: 82, g: 47, p: 35, pct: 0.573, gb: '17.0', racha: 'W1', conference: 'Eastern', form: ['W', 'L', 'W', 'L', 'W'] },
  { position: 6, team: 'Indiana Pacers', pj: 82, g: 47, p: 35, pct: 0.573, gb: '17.0', racha: 'W2', conference: 'Eastern', form: ['W', 'W', 'L', 'W', 'L'] },
  { position: 7, team: 'Philadelphia 76ers', pj: 82, g: 46, p: 36, pct: 0.561, gb: '18.0', racha: 'W8', conference: 'Eastern', form: ['W', 'W', 'W', 'W', 'W'] },
  { position: 8, team: 'Miami Heat', pj: 82, g: 44, p: 38, pct: 0.537, gb: '20.0', racha: 'L1', conference: 'Eastern', form: ['L', 'W', 'L', 'W', 'W'] },
  { position: 9, team: 'Chicago Bulls', pj: 82, g: 39, p: 43, pct: 0.476, gb: '25.0', racha: 'W1', conference: 'Eastern', form: ['W', 'L', 'L', 'W', 'L'] },
  { position: 10, team: 'Atlanta Hawks', pj: 82, g: 36, p: 46, pct: 0.439, gb: '28.0', racha: 'L6', conference: 'Eastern', form: ['L', 'L', 'L', 'L', 'L'] },

  // Western Conference
  { position: 1, team: 'Oklahoma City Thunder', pj: 82, g: 57, p: 25, pct: 0.695, gb: '-', racha: 'W5', conference: 'Western', form: ['W', 'W', 'W', 'W', 'W'] },
  { position: 2, team: 'Denver Nuggets', pj: 82, g: 57, p: 25, pct: 0.695, gb: '-', racha: 'L1', conference: 'Western', form: ['L', 'W', 'W', 'W', 'L'] },
  { position: 3, team: 'Minnesota Timberwolves', pj: 82, g: 56, p: 26, pct: 0.683, gb: '1.0', racha: 'W1', conference: 'Western', form: ['W', 'L', 'W', 'L', 'W'] },
  { position: 4, team: 'Los Angeles Clippers', pj: 82, g: 51, p: 31, pct: 0.622, gb: '6.0', racha: 'L3', conference: 'Western', form: ['L', 'L', 'L', 'W', 'W'] },
  { position: 5, team: 'Dallas Mavericks', pj: 82, g: 50, p: 32, pct: 0.610, gb: '7.0', racha: 'L2', conference: 'Western', form: ['L', 'L', 'W', 'W', 'W'] },
  { position: 6, team: 'Phoenix Suns', pj: 82, g: 49, p: 33, pct: 0.598, gb: '8.0', racha: 'W3', conference: 'Western', form: ['W', 'W', 'W', 'L', 'W'] },
  { position: 7, team: 'New Orleans Pelicans', pj: 82, g: 49, p: 33, pct: 0.598, gb: '8.0', racha: 'W4', conference: 'Western', form: ['W', 'W', 'W', 'W', 'L'] },
  { position: 8, team: 'Los Angeles Lakers', pj: 82, g: 47, p: 35, pct: 0.573, gb: '10.0', racha: 'W2', conference: 'Western', form: ['W', 'W', 'L', 'L', 'W'] },
  { position: 9, team: 'Sacramento Kings', pj: 82, g: 46, p: 36, pct: 0.561, gb: '11.0', racha: 'W1', conference: 'Western', form: ['W', 'L', 'W', 'L', 'L'] },
  { position: 10, team: 'Golden State Warriors', pj: 82, g: 46, p: 36, pct: 0.561, gb: '11.0', racha: 'L1', conference: 'Western', form: ['L', 'W', 'W', 'W', 'W'] }
];

// MLB Standings 2026 Split into Divisions
export const MLB_STANDINGS: BeisbolStanding[] = [
  // AL East
  { position: 1, team: 'New York Yankees', g: 52, p: 28, pct: 0.650, gb: '-', racha: 'W4', division: 'AL East', form: ['W', 'W', 'W', 'W', 'L'] },
  { position: 2, team: 'Baltimore Orioles', g: 49, p: 30, pct: 0.620, gb: '2.5', racha: 'L1', division: 'AL East', form: ['L', 'W', 'W', 'L', 'W'] },
  { position: 3, team: 'Boston Red Sox', g: 41, p: 39, pct: 0.513, gb: '11.0', racha: 'W1', division: 'AL East', form: ['W', 'L', 'L', 'W', 'W'] },
  { position: 4, team: 'Tampa Bay Rays', g: 39, p: 41, pct: 0.488, gb: '13.0', racha: 'L2', division: 'AL East', form: ['L', 'L', 'W', 'W', 'L'] },
  { position: 5, team: 'Toronto Blue Jays', g: 36, p: 43, pct: 0.456, gb: '15.5', racha: 'W2', division: 'AL East', form: ['W', 'W', 'L', 'L', 'L'] },

  // AL Central
  { position: 1, team: 'Cleveland Guardians', g: 51, p: 29, pct: 0.638, gb: '-', racha: 'W3', division: 'AL Central', form: ['W', 'W', 'W', 'L', 'W'] },
  { position: 2, team: 'Kansas City Royals', g: 48, p: 33, pct: 0.593, gb: '3.5', racha: 'W1', division: 'AL Central', form: ['W', 'L', 'W', 'W', 'L'] },
  { position: 3, team: 'Minnesota Twins', g: 44, p: 36, pct: 0.550, gb: '7.0', racha: 'L1', division: 'AL Central', form: ['L', 'W', 'L', 'W', 'W'] },
  { position: 4, team: 'Detroit Tigers', g: 37, p: 42, pct: 0.468, gb: '13.5', racha: 'L3', division: 'AL Central', form: ['L', 'L', 'L', 'W', 'D'] },
  { position: 5, team: 'Chicago White Sox', g: 19, p: 62, pct: 0.235, gb: '32.5', racha: 'L8', division: 'AL Central', form: ['L', 'L', 'L', 'L', 'L'] },

  // AL West
  { position: 1, team: 'Seattle Mariners', g: 46, p: 36, pct: 0.561, gb: '-', racha: 'L1', division: 'AL West', form: ['L', 'W', 'W', 'L', 'W'] },
  { position: 2, team: 'Houston Astros', g: 41, p: 40, pct: 0.506, gb: '4.5', racha: 'W5', division: 'AL West', form: ['W', 'W', 'W', 'W', 'W'] },
  { position: 3, team: 'Texas Rangers', g: 38, p: 42, pct: 0.475, gb: '7.0', racha: 'W1', division: 'AL West', form: ['W', 'L', 'W', 'L', 'L'] },
  { position: 4, team: 'Los Angeles Angels', g: 33, p: 47, pct: 0.413, gb: '12.0', racha: 'L3', division: 'AL West', form: ['L', 'L', 'L', 'W', 'W'] },
  { position: 5, team: 'Oakland Athletics', g: 29, p: 52, pct: 0.358, gb: '16.5', racha: 'W1', division: 'AL West', form: ['W', 'L', 'L', 'L', 'W'] },

  // NL East
  { position: 1, team: 'Philadelphia Phillies', g: 53, p: 28, pct: 0.654, gb: '-', racha: 'L1', division: 'NL East', form: ['L', 'W', 'W', 'W', 'W'] },
  { position: 2, team: 'Atlanta Braves', g: 45, p: 33, pct: 0.577, gb: '6.5', racha: 'W2', division: 'NL East', form: ['W', 'W', 'L', 'W', 'L'] },
  { position: 3, team: 'Washington Nationals', g: 38, p: 41, pct: 0.481, gb: '14.0', racha: 'W1', division: 'NL East', form: ['W', 'L', 'W', 'L', 'L'] },
  { position: 4, team: 'New York Mets', g: 37, p: 41, pct: 0.474, gb: '14.5', racha: 'L1', division: 'NL East', form: ['L', 'W', 'L', 'W', 'W'] },
  { position: 5, team: 'Miami Marlins', g: 28, p: 52, pct: 0.350, gb: '24.5', racha: 'L2', division: 'NL East', form: ['L', 'L', 'W', 'L', 'W'] },

  // NL Central
  { position: 1, team: 'Milwaukee Brewers', g: 48, p: 33, pct: 0.593, gb: '-', racha: 'W2', division: 'NL Central', form: ['W', 'W', 'L', 'W', 'W'] },
  { position: 2, team: 'St. Louis Cardinals', g: 41, p: 38, pct: 0.519, gb: '6.0', racha: 'W1', division: 'NL Central', form: ['W', 'L', 'W', 'W', 'L'] },
  { position: 3, team: 'Pittsburgh Pirates', g: 39, p: 41, pct: 0.488, gb: '8.5', racha: 'L1', division: 'NL Central', form: ['L', 'W', 'L', 'L', 'W'] },
  { position: 4, team: 'Cincinnati Reds', g: 37, p: 42, pct: 0.468, gb: '10.0', racha: 'L3', division: 'NL Central', form: ['L', 'L', 'L', 'W', 'W'] },
  { position: 5, team: 'Chicago Cubs', g: 37, p: 43, pct: 0.463, gb: '10.5', racha: 'W1', division: 'NL Central', form: ['W', 'L', 'W', 'L', 'L'] },

  // NL West
  { position: 1, team: 'Los Angeles Dodgers', g: 51, p: 31, pct: 0.622, gb: '-', racha: 'W1', division: 'NL West', form: ['W', 'L', 'W', 'L', 'W'] },
  { position: 2, team: 'San Diego Padres', g: 44, p: 40, pct: 0.524, gb: '8.0', racha: 'W3', division: 'NL West', form: ['W', 'W', 'W', 'L', 'L'] },
  { position: 3, team: 'San Francisco Giants', g: 39, p: 42, pct: 0.481, gb: '11.5', racha: 'L1', division: 'NL West', form: ['L', 'L', 'W', 'W', 'W'] },
  { position: 4, team: 'Arizona Diamondbacks', g: 38, p: 42, pct: 0.475, gb: '12.0', racha: 'W2', division: 'NL West', form: ['W', 'W', 'L', 'L', 'W'] },
  { position: 5, team: 'Colorado Rockies', g: 27, p: 53, pct: 0.338, gb: '23.0', racha: 'L2', division: 'NL West', form: ['L', 'L', 'W', 'L', 'L'] }
];

// Comprehensive realistic matches database (LIVE, SCHEDULED, FINISHED)
export const MOCK_MATCHES: Match[] = [
  // FUTBOL - Premier League
  {
    id: 'f-pl-1',
    sport: 'futbol',
    league: 'Premier League',
    homeTeam: 'Arsenal FC',
    awayTeam: 'Chelsea FC',
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    time: "74'",
    date: '2026-05-30',
    homeLogoColor: '#ef4444',
    awayLogoColor: '#3b82f6',
    insights: { possession: '58% - 42%', injuriesCount: 3, headToHead: 'ARS 3 - 1 CHE (Últimos 5)', weather: 'Lluvioso 12°C' }
  },
  {
    id: 'f-pl-2',
    sport: 'futbol',
    league: 'Premier League',
    homeTeam: 'Manchester City',
    awayTeam: 'Manchester United',
    homeScore: 3,
    awayScore: 1,
    status: 'FINISHED',
    time: 'FINAL',
    date: '2026-05-30',
    homeLogoColor: '#00f0ff',
    awayLogoColor: '#ff2233',
    insights: { possession: '64% - 36%', injuriesCount: 1, headToHead: 'MCI 4 - 0 MUN (Últimos 5)', weather: 'Despejado 15°C' }
  },
  {
    id: 'f-pl-3',
    sport: 'futbol',
    league: 'Premier League',
    homeTeam: 'Liverpool FC',
    awayTeam: 'Aston Villa',
    status: 'SCHEDULED',
    time: '20:00',
    date: '2026-05-30',
    homeLogoColor: '#dc2626',
    awayLogoColor: '#781d34',
    insights: { injuriesCount: 4, headToHead: 'LIV 2 - 2 AVL (Últimos 5)', weather: 'Nublado 14°C' }
  },

  // FUTBOL - La Liga
  {
    id: 'f-ll-1',
    sport: 'futbol',
    league: 'La Liga',
    homeTeam: 'Real Madrid CF',
    awayTeam: 'FC Barcelona',
    homeScore: 1,
    awayScore: 2,
    status: 'LIVE',
    time: "32'",
    date: '2026-05-30',
    homeLogoColor: '#f1f5f9',
    awayLogoColor: '#9333ea',
    insights: { possession: '46% - 54%', injuriesCount: 2, headToHead: 'RMA 2 - 3 BAR (Últimos 5)', weather: 'Cálido 22°C' }
  },
  {
    id: 'f-ll-2',
    sport: 'futbol',
    league: 'La Liga',
    homeTeam: 'Atlético de Madrid',
    awayTeam: 'Athletic Club',
    status: 'SCHEDULED',
    time: '21:30',
    date: '2026-05-30',
    homeLogoColor: '#ef4444',
    awayLogoColor: '#dc2626',
    insights: { injuriesCount: 5, headToHead: 'ATM 1 - 2 ATH (Últimos 5)', weather: 'Despejado 19°C' }
  },

  // BALONCESTO - NBA
  {
    id: 'b-nba-1',
    sport: 'baloncesto',
    league: 'NBA',
    homeTeam: 'Boston Celtics',
    awayTeam: 'Milwaukee Bucks',
    homeScore: 104,
    awayScore: 99,
    status: 'LIVE',
    time: 'Q4 2:14',
    date: '2026-05-30',
    homeLogoColor: '#10b981',
    awayLogoColor: '#064e3b',
    insights: { injuriesCount: 2, headToHead: 'BOS 4 - 2 MIL (Últimos 5)' }
  },
  {
    id: 'b-nba-2',
    sport: 'baloncesto',
    league: 'NBA',
    homeTeam: 'Los Angeles Lakers',
    awayTeam: 'Golden State Warriors',
    homeScore: 112,
    awayScore: 118,
    status: 'FINISHED',
    time: 'FINAL',
    date: '2026-05-30',
    homeLogoColor: '#eab308',
    awayLogoColor: '#1d4ed8',
    insights: { injuriesCount: 3, headToHead: 'LAL 3 - 3 GSW (Últimos 5)' }
  },
  {
    id: 'b-nba-3',
    sport: 'baloncesto',
    league: 'NBA',
    homeTeam: 'Denver Nuggets',
    awayTeam: 'Oklahoma City Thunder',
    status: 'SCHEDULED',
    time: '22:30',
    date: '2026-05-30',
    homeLogoColor: '#1e3a8a',
    awayLogoColor: '#f97316',
    insights: { injuriesCount: 1, headToHead: 'DEN 2 - 3 OKC (Últimos 5)' }
  },

  // BEISBOL - MLB
  {
    id: 's-mlb-1',
    sport: 'beisbol',
    league: 'MLB',
    homeTeam: 'New York Yankees',
    awayTeam: 'Boston Red Sox',
    homeScore: 4,
    awayScore: 2,
    status: 'LIVE',
    time: 'Desc. 7',
    date: '2026-05-30',
    homeLogoColor: '#1e3a8a',
    awayLogoColor: '#ef4444',
    insights: { injuriesCount: 4, headToHead: 'NYY 12 - 8 BOS (2026)' }
  },
  {
    id: 's-mlb-2',
    sport: 'beisbol',
    league: 'MLB',
    homeTeam: 'Los Angeles Dodgers',
    awayTeam: 'San Francisco Giants',
    homeScore: 8,
    awayScore: 3,
    status: 'FINISHED',
    time: 'FINAL',
    date: '2026-05-30',
    homeLogoColor: '#3b82f6',
    awayLogoColor: '#f97316',
    insights: { injuriesCount: 2, headToHead: 'LAD 7 - 5 SFG (2026)' }
  },
  {
    id: 's-mlb-3',
    sport: 'beisbol',
    league: 'MLB',
    homeTeam: 'Houston Astros',
    awayTeam: 'Seattle Mariners',
    status: 'SCHEDULED',
    time: '19:10',
    date: '2026-05-30',
    homeLogoColor: '#ea580c',
    awayLogoColor: '#0d9488',
    insights: { injuriesCount: 3, headToHead: 'HOU 4 - 6 SEA (2026)' }
  },
];

// Football odds list for Fútbol matches
export const MOCK_FOOTBALL_ODDS: FootballOdds[] = [
  {
    matchId: 'f-pl-1',
    homeTeam: 'Arsenal FC',
    awayTeam: 'Chelsea FC',
    league: 'Premier League',
    odds1: 1.62,
    oddsX: 4.10,
    odds2: 5.25,
    over2_5: 1.55,
    under2_5: 2.45,
    handicapHome: '-1.0',
    handicapHomeOdds: 1.95,
    handicapAwayOdds: 1.88,
    trend: 'down',
    volume: '$1.45M'
  },
  {
    matchId: 'f-ll-1',
    homeTeam: 'Real Madrid CF',
    awayTeam: 'FC Barcelona',
    league: 'La Liga',
    odds1: 2.15,
    oddsX: 3.80,
    odds2: 3.10,
    over2_5: 1.48,
    under2_5: 2.65,
    handicapHome: '-0.25',
    handicapHomeOdds: 1.82,
    handicapAwayOdds: 2.05,
    trend: 'up',
    volume: '$3.89M'
  },
  {
    matchId: 'f-pl-3',
    homeTeam: 'Liverpool FC',
    awayTeam: 'Aston Villa',
    league: 'Premier League',
    odds1: 1.45,
    oddsX: 4.75,
    odds2: 6.80,
    over2_5: 1.40,
    under2_5: 2.90,
    handicapHome: '-1.25',
    handicapHomeOdds: 2.02,
    handicapAwayOdds: 1.80,
    trend: 'stable',
    volume: '$890K'
  },
  {
    matchId: 'f-ll-2',
    homeTeam: 'Atlético de Madrid',
    awayTeam: 'Athletic Club',
    league: 'La Liga',
    odds1: 1.95,
    oddsX: 3.40,
    odds2: 4.10,
    over2_5: 1.90,
    under2_5: 1.90,
    handicapHome: '-0.5',
    handicapHomeOdds: 1.95,
    handicapAwayOdds: 1.95,
    trend: 'up',
    volume: '$720K'
  }
];

// Initial feed messages
export const INITIAL_TICKER_MESSAGES: TickerMessage[] = [
  { id: '1', timestamp: '19:24:10', symbol: '⚽ PL', message: 'Arsenal FC vs Chelsea FC: GOL de Saka (68\') - ARS 2 - 1 CHE', type: 'GOAL' },
  { id: '2', timestamp: '19:23:45', symbol: '🏀 NBA', message: 'Cambio de Cuota: Línea de dinero de Celtics ajustada a 1.34 (era 1.40) vs Bucks', type: 'ODDS' },
  { id: '3', timestamp: '19:22:15', symbol: '⚾ MLB', message: 'Yankees vs Red Sox: Judge conectó doble por la línea del jardín izquierdo', type: 'INFO' },
  { id: '4', timestamp: '19:20:00', symbol: '⚽ LAL', message: 'Sevilla FC: El entrenador Javier Pimienta declara lesionado a un mediocampista clave', type: 'ALERT' },
  { id: '5', timestamp: '19:18:32', symbol: '⚽ UCL', message: 'La UEFA actualiza las reglas de estadios de la Fase 2 de la Champions League para la próxima semana', type: 'INFO' }
];

// Helper to get structured analytical details of a team for the RHS sidebar
export const GET_TEAM_ANALYTICS = (teamName: string) => {
  // We can return procedural or customized analytics depending on the team to make it look highly professional
  const hash = teamName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const rating = 82 + (hash % 16);
  const attack = 78 + (hash % 21);
  const defense = 75 + (hash % 23);
  const streakNum = (hash % 6) + 1;
  const isWinning = hash % 2 === 0;
  
  // Custom injuries
  const players = ['M. Ødegaard', 'K. De Bruyne', 'J. Bellingham', 'A. Davis', 'G. Antetokounmpo', 'A. Judge', 'M. Betts', 'L. Messi', 'K. Mbappé', 'V. Jr.'];
  const injured = [
    players[hash % players.length],
    players[(hash + 3) % players.length]
  ];

  return {
    powerRank: `#${(hash % 12) + 1}`,
    rating,
    attack,
    defense,
    formHistory: isWinning ? `G${streakNum}` : `P${streakNum}`,
    injuredPlayers: [
      { name: injured[0], returnDate: '12 de junio', status: 'Duda (Isquiotibiales)' },
      { name: injured[1], returnDate: '25 de junio', status: 'De baja (Esguince de tobillo)' }
    ],
    tactics: hash % 2 === 0 ? 'Presión Alta / Posesión (4-3-3)' : 'Contraataque / Bloque Bajo (4-2-3-1)',
    avgPointsGoals: (2.1 + (hash % 9) / 10).toFixed(2),
    winRate: `${60 + (hash % 31)}%`,
    cleanSheets: `${5 + (hash % 12)}`
  };
};
