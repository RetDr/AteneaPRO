/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal as TerminalIcon,
  Search,
  Database,
  Activity,
  Wifi,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Play,
  RotateCcw,
  FileText,
  AlertTriangle,
  Flame,
  UserCheck,
  Shield,
  HelpCircle,
  Hash,
  Coins,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { SportType, ContentTabType, FutbolStanding, BaloncestoStanding, BeisbolStanding, Match, FootballOdds, TickerMessage } from './types';
import { FUTBOL_STANDINGS_BY_LEAGUE, NBA_STANDINGS, MLB_STANDINGS, MOCK_MATCHES, MOCK_FOOTBALL_ODDS, INITIAL_TICKER_MESSAGES, GET_TEAM_ANALYTICS } from './data';

const getSportSpecificPlayers = (team: string, sport: SportType) => {
  const hash = team.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  
  if (sport === 'futbol') {
    return {
      injuries: [
        { name: ['K. De Bruyne', 'M. Ødegaard', 'V. Van Dijk', 'R. Lewandowski', 'J. Musiala', 'K. Mbappé'][hash % 6], status: 'Lesión Muscular', severity: 'HIGH', impact: 'Crítico', matchAbsence: '2-3 Partidos', returnDate: '12 de Jun' },
        { name: ['Rodri', 'Pedri', 'E. Militão', 'F. de Jong', 'Gavi', 'L. Sané'][(hash + 2) % 6], status: 'Esguince de Tobillo', severity: 'MEDIUM', impact: 'Moderado', matchAbsence: '1 Partido', returnDate: '18 de Jun' },
      ],
      activeLeaders: [
        { name: ['E. Haaland', 'Vinícius Jr.', 'M. Salah', 'H. Kane', 'L. Messi', 'J. Bellingham'][(hash + 1) % 6], role: 'Goleador Clave', rating: 96, status: '100% Óptimo' },
        { name: ['B. Saka', 'L. Yamal', 'F. Valverde', 'A. Griezmann', 'L. Martínez', 'K. Mbappé'][(hash + 3) % 6], role: 'Motor Creativo', rating: 92, status: '95% Físico' }
      ]
    };
  } else if (sport === 'baloncesto') {
    // NBA
    return {
      injuries: [
        { name: ['N. Jokić', 'L. James', 'G. Antetokounmpo', 'K. Durant', 'J. Embiid', 'L. Dončić'][hash % 6], status: 'Protocolo de Rodilla', severity: 'HIGH', impact: 'Crítico', matchAbsence: 'En Observación', returnDate: 'Día a Día' },
        { name: ['J. Brunson', 'J. Morant', 'S. Curry', 'K. Irving', 'K. Leonard', 'J. Butler'][(hash + 2) % 6], status: 'Esguince de Muñeca', severity: 'MEDIUM', impact: 'Moderado', matchAbsence: '1-2 Juegos', returnDate: '08 de Jun' },
      ],
      activeLeaders: [
        { name: ['A. Edwards', 'S. Gilgeous-Alexander', 'T. Tatum', 'D. Mitchell', 'A. Davis', 'D. Booker'][(hash + 1) % 6], role: 'Líder Anotador', rating: 97, status: 'Óptimo (100%)' },
        { name: ['P. Banchero', 'V. Wembanyama', 'T. Haliburton', 'J. Brown', 'K. Towns', 'B. Adebayo'][(hash + 3) % 6], role: 'Pilar Defensivo', rating: 91, status: 'Restringido (32m)' }
      ]
    };
  } else {
    // baseball
    return {
      injuries: [
        { name: ['Shohei Ohtani', 'Aaron Judge', 'Ronald Acuña Jr.', 'Mookie Betts', 'Mike Trout', 'Bryce Harper'][hash % 6], status: 'Inflamación de Codo (IL15)', severity: 'HIGH', impact: 'Crítico', matchAbsence: 'Lista de Lesionados', returnDate: '05 de Jul' },
        { name: ['Gerritt Cole', 'Spencer Strider', 'Corey Seager', 'Yordan Alvarez', 'Juan Soto', 'Freddie Freeman'][(hash + 2) % 6], status: 'Contractura de Espalda', severity: 'MEDIUM', impact: 'Moderado', matchAbsence: 'Día a Día', returnDate: 'Eval. Diaria' },
      ],
      activeLeaders: [
        { name: ['Bobby Witt Jr.', 'Gunnar Henderson', 'Francisco Lindor', 'Kyle Tucker', 'Adley Rutschman', 'Jose Altuve'][(hash + 1) % 6], role: 'Bateador Designado', rating: 95, status: 'Activo (100%)' },
        { name: ['Luis Arraez', 'Trea Turner', 'Elly De La Cruz', 'Pete Alonso', 'Austin Riley', 'Ozzie Albies'][(hash + 3) % 6], role: 'Abridor Estrella', rating: 89, status: 'Activo (90%)' }
      ]
    };
  }
};

export default function App() {
  // Top-level Selection States
  const [activeSport, setActiveSport] = useState<SportType>('futbol');
  const [activeLeague, setActiveLeague] = useState<string>('Premier League');
  const [activeTab, setActiveTab] = useState<ContentTabType>('clasificacion');

  // Dynamic Live Data States
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [footballOdds, setFootballOdds] = useState<FootballOdds[]>(MOCK_FOOTBALL_ODDS);
  const [tickerMessages, setTickerMessages] = useState<TickerMessage[]>(INITIAL_TICKER_MESSAGES);
  const [selectedTeamName, setSelectedTeamName] = useState<string>('Real Madrid CF');

  // Interactivity Search & Command State
  const [searchValue, setSearchValue] = useState<string>('');
  const [cmdInput, setCmdInput] = useState<string>('');
  const [terminalFeed, setTerminalFeed] = useState<string[]>([
    'SPORT_TERM v4.16.2 CONECTADO',
    'INICIO STR STRAT... RECALIBRADO',
    'SISTEMA: ESCRIBA "AYUDA" O "HELP" PARA VER COMANDOS'
  ]);

  // Bet Slip Calculator state
  const [betSlip, setBetSlip] = useState<{
    matchId: string;
    team: string;
    oddType: '1' | 'X' | '2' | 'Over' | 'Under';
    oddsValue: number;
    stake: number;
  } | null>({
    matchId: 'f-pl-1',
    team: 'Arsenal FC',
    oddType: '1',
    oddsValue: 1.62,
    stake: 100
  });

  // Highlight flash state for dynamic live events
  const [flashingOdds, setFlashingOdds] = useState<Record<string, 'up' | 'down'>>({});
  const [flashingMatches, setFlashingMatches] = useState<Record<string, boolean>>({});

  // System Clock State
  const [currentTime, setCurrentTime] = useState<string>('');
  const [fpsVal, setFpsVal] = useState<number>(60);
  const [latencyVal, setLatencyVal] = useState<number>(12);

  // Command input ref to focus
  const cmdRef = useRef<HTMLInputElement>(null);

  // Sync default league with selected sport
  useEffect(() => {
    if (activeSport === 'futbol') {
      setActiveLeague('Premier League');
    } else if (activeSport === 'baloncesto') {
      setActiveLeague('NBA');
      if (activeTab === 'cuotas') {
        setActiveTab('clasificacion'); // Odds only for football
      }
    } else if (activeSport === 'beisbol') {
      setActiveLeague('MLB');
      if (activeTab === 'cuotas') {
        setActiveTab('clasificacion'); // Odds only for football
      }
    }
  }, [activeSport]);

  // Tick System Clock & Performance Values
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.getUTCFullYear() + '-' + 
        String(now.getUTCMonth() + 1).padStart(2, '0') + '-' + 
        String(now.getUTCDate()).padStart(2, '0') + ' ' + 
        String(now.getUTCHours()).padStart(2, '0') + ':' + 
        String(now.getUTCMinutes()).padStart(2, '0') + ':' + 
        String(now.getUTCSeconds()).padStart(2, '0') + ' UTC'
      );
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);

    // Random jitter for system diagnostics
    const metricInterval = setInterval(() => {
      setFpsVal(prev => Math.max(57, Math.min(61, prev + (Math.random() > 0.5 ? 1 : -1))));
      setLatencyVal(prev => Math.max(8, Math.min(18, prev + Math.floor(Math.random() * 5) - 2)));
    }, 2500);

    return () => {
      clearInterval(clockInterval);
      clearInterval(metricInterval);
    };
  }, []);

  // Background Live Events Simulator: Occurs every 4 seconds to simulate active Bloomberg feed
  useEffect(() => {
    const liveSimulation = setInterval(() => {
      // 1. Chance to add a new goal/basket/action or change odds
      const roll = Math.random();

      if (roll < 0.4) {
        // Goal / Action Event
        const liveMatches = matches.filter(m => m.status === 'LIVE');
        if (liveMatches.length > 0) {
          const selectedMatch = liveMatches[Math.floor(Math.random() * liveMatches.length)];
          const selectHomeGoal = Math.random() > 0.55;
          
          setMatches(prevMatches => prevMatches.map(m => {
            if (m.id === selectedMatch.id) {
              const prevHome = m.homeScore ?? 0;
              const prevAway = m.awayScore ?? 0;
              const newHome = selectHomeGoal ? prevHome + 1 : prevHome;
              const newAway = !selectHomeGoal ? prevAway + 1 : prevAway;
              
              const isGoal = m.sport === 'futbol' || m.sport === 'beisbol';
              const pointsScored = m.sport === 'baloncesto' ? (Math.random() > 0.6 ? 3 : 2) : 1;

              return {
                ...m,
                homeScore: selectHomeGoal ? prevHome + pointsScored : prevHome,
                awayScore: !selectHomeGoal ? prevAway + pointsScored : prevAway,
              };
            }
            return m;
          }));

          // Trigger flash on match card
          setFlashingMatches(prev => ({ ...prev, [selectedMatch.id]: true }));
          setTimeout(() => {
            setFlashingMatches(prev => ({ ...prev, [selectedMatch.id]: false }));
          }, 1500);

          // Add message to feed
          const timestampStr = new Date().toISOString().substring(11, 19);
          const iconSymbol = selectedMatch.sport === 'futbol' ? '⚽' : selectedMatch.sport === 'baloncesto' ? '🏀' : '⚾';
          const scoreMsg = selectHomeGoal 
            ? `¡Anotación de ${selectedMatch.homeTeam}! (+${selectedMatch.sport === 'baloncesto' ? 'PTS' : 'PTO'})`
            : `¡Anotación de ${selectedMatch.awayTeam}! (+${selectedMatch.sport === 'baloncesto' ? 'PTS' : 'PTO'})`;

          const newTicker: TickerMessage = {
            id: String(Date.now()),
            timestamp: timestampStr,
            symbol: `${iconSymbol} ${selectedMatch.league.substring(0, 3).toUpperCase()}`,
            message: `${selectedMatch.homeTeam} vs ${selectedMatch.awayTeam}: ${scoreMsg}`,
            type: 'GOAL'
          };

          setTickerMessages(prev => [newTicker, ...prev.slice(0, 7)]);
          setTerminalFeed(prev => [`[EVENTO] Marcador Actualizado: ${selectedMatch.homeTeam}`, ...prev.slice(0, 10)]);
        }
      } else if (roll < 0.8) {
        // Odds shift event
        if (footballOdds.length > 0) {
          const targetIndex = Math.floor(Math.random() * footballOdds.length);
          const oldOdds = footballOdds[targetIndex];
          const typeToChange = Math.random() > 0.5 ? 'odds1' : 'odds2';
          const isUp = Math.random() > 0.55;
          const shiftValue = parseFloat((isUp ? 0.05 : -0.05).toFixed(2));
          
          setFootballOdds(prevOdds => prevOdds.map((o, idx) => {
            if (idx === targetIndex) {
              const currentVal = o[typeToChange];
              const newVal = Math.max(1.05, parseFloat((currentVal + shiftValue).toFixed(2)));
              return {
                ...o,
                [typeToChange]: newVal,
                trend: isUp ? 'up' : 'down'
              };
            }
            return o;
          }));

          const key = `${oldOdds.matchId}-${typeToChange}`;
          setFlashingOdds(prev => ({ ...prev, [key]: isUp ? 'up' : 'down' }));
          setTimeout(() => {
            setFlashingOdds(prev => {
              const copy = { ...prev };
              delete copy[key];
              return copy;
            });
          }, 1500);

          // Add to ticker message
          const timestampStr = new Date().toISOString().substring(11, 19);
          const teamName = typeToChange === 'odds1' ? oldOdds.homeTeam : oldOdds.awayTeam;
          const newTicker: TickerMessage = {
            id: String(Date.now()),
            timestamp: timestampStr,
            symbol: `📈 CUOTAS`,
            message: `Desviación de Mercado: Cuotas de ${teamName} cambiadas a ${((oldOdds[typeToChange]) + shiftValue).toFixed(2)} (${isUp ? '▲' : '▼'})`,
            type: 'ODDS'
          };
          setTickerMessages(prev => [newTicker, ...prev.slice(0, 7)]);
        }
      }
    }, 4000);

    return () => clearInterval(liveSimulation);
  }, [matches, footballOdds]);

  // Manual Command Prompt input handling for Terminal-feeling interaction
  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = cmdInput.trim().toUpperCase();
    if (!cleanCmd) return;

    let response = '';
    
    if (cleanCmd === 'HELP' || cleanCmd === 'AYUDA') {
      response = 'LISTA: "FUT" (Fútbol), "BB" (Béisbol), "BC" (Baloncesto), "LIVE" / "DIRECTO", "ODDS" / "CUOTAS", "SORT" / "ORDENAR", "RESET"';
    } else if (cleanCmd === 'FUT' || cleanCmd === 'FUTBOL') {
      setActiveSport('futbol');
      setActiveLeague('Premier League');
      response = 'CAMBIO DE DEPORTE: FÚTBOL';
    } else if (cleanCmd === 'BB' || cleanCmd === 'BEISBOL') {
      setActiveSport('beisbol');
      setActiveLeague('MLB');
      response = 'CAMBIO DE DEPORTE: BÉISBOL';
    } else if (cleanCmd === 'BC' || cleanCmd === 'BALONCESTO') {
      setActiveSport('baloncesto');
      setActiveLeague('NBA');
      response = 'CAMBIO DE DEPORTE: BALONCESTO';
    } else if (cleanCmd === 'ODDS' || cleanCmd === 'CUOTAS') {
      if (activeSport === 'futbol') {
        setActiveTab('cuotas');
        response = 'CAMBIO DE PESTAÑA: CUOTAS';
      } else {
        response = 'ERROR: CUOTAS SOLO DISPONIBLES EN FÚTBOL';
      }
    } else if (cleanCmd === 'LIVE' || cleanCmd === 'DIRECTO') {
      setActiveTab('partidos');
      response = 'CAMBIO DE PESTAÑA: PARTIDOS';
    } else if (cleanCmd === 'SORT' || cleanCmd === 'ORDENAR') {
      response = 'ORDENAR: LISTA ORDENADA POR PUNTOS / PORCENTAJE';
    } else if (cleanCmd === 'RESET') {
      setMatches(MOCK_MATCHES);
      setFootballOdds(MOCK_FOOTBALL_ODDS);
      response = 'SIS: SIMULADORES DE DATOS RESTABLECIDOS';
    } else {
      // Treat as filter query
      setSearchValue(cmdInput);
      response = `FILTRO APLICADO PARA: "${cmdInput}"`;
    }

    setTerminalFeed(prev => [`> ${cmdInput}`, response, ...prev.slice(0, 10)]);
    setCmdInput('');
  };

  // Keyboard command helpers
  const handleKeyboardShortcut = (cmd: string) => {
    setCmdInput(cmd);
    const mockEvent = { preventDefault: () => {} } as React.FormEvent;
    setTimeout(() => {
      // Simple direct dispatch
      setCmdInput('');
    }, 50);

    if (cmd === 'FUT') {
      setActiveSport('futbol');
      setTerminalFeed(prev => [`TECLA > FUT`, 'CAMBIO DE DEPORTE: FÚTBOL', ...prev.slice(0, 10)]);
    } else if (cmd === 'BB') {
      setActiveSport('beisbol');
      setTerminalFeed(prev => [`TECLA > BB`, 'CAMBIO DE DEPORTE: BÉISBOL', ...prev.slice(0, 10)]);
    } else if (cmd === 'BC') {
      setActiveSport('baloncesto');
      setTerminalFeed(prev => [`TECLA > BC`, 'CAMBIO DE DEPORTE: BALONCESTO', ...prev.slice(0, 10)]);
    } else if (cmd === 'S') {
      setActiveTab('clasificacion');
      setTerminalFeed(prev => [`TECLA > POSICIONES`, 'CAMBIO DE PESTAÑA: POSICIONES', ...prev.slice(0, 10)]);
    } else if (cmd === 'P') {
      setActiveTab('partidos');
      setTerminalFeed(prev => [`TECLA > PARTIDOS`, 'CAMBIO DE PESTAÑA: PARTIDOS', ...prev.slice(0, 10)]);
    } else if (cmd === 'C') {
      setTerminalFeed(prev => [`TECLA > CUOTAS`, 'SIS: TABLA DE TRADING TRASLADADA A MENÚ LATERAL DERECHO', ...prev.slice(0, 10)]);
    }
  };

  // Safe fetch analytical specs for RHS sidebar
  const selectedTeamStats = GET_TEAM_ANALYTICS(selectedTeamName);

  // Filter standings based on user inputs
  const getFilteredFutbolStandings = (): FutbolStanding[] => {
    const list = FUTBOL_STANDINGS_BY_LEAGUE[activeLeague] || FUTBOL_STANDINGS_BY_LEAGUE['Premier League'];
    if (!searchValue) return list;
    return list.filter(item => item.team.toLowerCase().includes(searchValue.toLowerCase()));
  };

  const getFilteredNbaStandings = (): { eastern: BaloncestoStanding[], western: BaloncestoStanding[] } => {
    let filteredList = NBA_STANDINGS;
    if (searchValue) {
      filteredList = NBA_STANDINGS.filter(item => item.team.toLowerCase().includes(searchValue.toLowerCase()));
    }
    return {
      eastern: filteredList.filter(item => item.conference === 'Eastern'),
      western: filteredList.filter(item => item.conference === 'Western')
    };
  };

  const getFilteredMlbStandings = (): Record<string, BeisbolStanding[]> => {
    let filteredList = MLB_STANDINGS;
    if (searchValue) {
      filteredList = MLB_STANDINGS.filter(item => item.team.toLowerCase().includes(searchValue.toLowerCase()));
    }
    
    // Group by division
    const groups: Record<string, BeisbolStanding[]> = {
      'AL East': [], 'AL Central': [], 'AL West': [],
      'NL East': [], 'NL Central': [], 'NL West': []
    };
    
    filteredList.forEach(item => {
      if (groups[item.division]) {
        groups[item.division].push(item);
      }
    });
    return groups;
  };

  // Filter live matches
  const getFilteredMatches = (): Match[] => {
    const list = matches.filter(m => m.sport === activeSport);
    if (!searchValue) return list;
    return list.filter(m => 
      m.homeTeam.toLowerCase().includes(searchValue.toLowerCase()) || 
      m.awayTeam.toLowerCase().includes(searchValue.toLowerCase())
    );
  };

  // Filter odds
  const getFilteredOdds = (): FootballOdds[] => {
    const list = footballOdds;
    if (!searchValue) return list;
    return list.filter(o => 
      o.homeTeam.toLowerCase().includes(searchValue.toLowerCase()) || 
      o.awayTeam.toLowerCase().includes(searchValue.toLowerCase())
    );
  };

  // Handle betting odds selection to fill Bet Slip Ledger
  const handleOddsSelection = (matchId: string, team: string, type: '1' | 'X' | '2' | 'Over' | 'Under', value: number) => {
    setBetSlip({
      matchId,
      team,
      oddType: type,
      oddsValue: value,
      stake: 100
    });
    setTerminalFeed(prev => [
      `SIS: CUOTA COLOCADA EN CALCULADORA [ID:${matchId.substring(0,6).toUpperCase()}]`,
      `BOLETO MARCADOR: ${team} @ ${value}`,
      ...prev.slice(0, 10)
    ]);
  };

  // Render Form circles inside tables nicely
  const renderFormHistory = (form: string[]) => {
    return (
      <div className="flex gap-0.5 justify-center">
        {form.map((f, i) => (
          <span 
            key={i} 
            className={`font-mono text-[9px] w-3.5 h-3.5 flex items-center justify-center font-bold
              ${f === 'W' ? 'text-[#05070a] bg-terminal-accent' : f === 'L' ? 'bg-terminal-red text-white' : 'bg-gray-800 text-gray-400'}`}
          >
            {f}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div id="sports-terminal-root" className="min-h-screen bg-[#05070a] text-[#c1ccd8] flex flex-col font-sans select-none antialiased border-[4px] border-[#0a0e14]">
      
      {/* 1. TOP STATUS / DIAGNOSTICS BAR (Bloomberg style) */}
      <header className="flex flex-col md:flex-row justify-between items-center bg-[#0d131b] border-b border-terminal-border px-3 py-1.5 text-xs text-slate-400 gap-2">
        {/* Left branding meta */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-[#fafbfc] tracking-wider text-[11px]">
            <TerminalIcon className="w-3.5 h-3.5 text-terminal-accent animate-pulse" />
            <span>AteneaPRO <span className="text-terminal-accent">v4.16</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-1 border-l border-slate-700 pl-3 text-[10px] font-mono text-slate-500 uppercase">
            <span className="text-terminal-accent animate-pulse">● EMISIÓN EN VIVO</span>
          </div>
        </div>

        {/* Center Live Ticker Summary */}
        <div className="hidden md:flex items-center gap-4 text-[11px] font-mono whitespace-nowrap overflow-hidden max-w-xl">
          <span className="text-slate-500">TICKER DE MERCADO:</span>
          <div className="flex gap-4 animate-[marquee_15s_linear_infinite]">
            <span className="text-terminal-accent">MCI (+0.12) ▲</span>
            <span className="text-terminal-red">RMA (-0.08) ▼</span>
            <span className="text-terminal-accent">BOS RACHA G6 ▲</span>
            <span className="text-slate-400">NYY %VIC .650 ▬</span>
            <span className="text-terminal-accent font-semibold text-[10px] bg-terminal-accent/10 px-1 border border-terminal-accent">SISTEMA_ACTIVO</span>
          </div>
        </div>

        {/* Right clock & telemetry */}
        <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px]">
          <div className="flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-terminal-accent" />
            <span>{fpsVal} FPS // {latencyVal}MS</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-terminal-accent" />
            <span className="text-terminal-accent">EN LÍNEA</span>
          </div>
          <div className="flex items-center gap-1.5 border-l border-slate-700 pl-3">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#00ff66] font-mono tracking-wider font-semibold">{currentTime || 'SINCRONIZANDO...'}</span>
          </div>
        </div>
      </header>

      {/* 2. COMMAND CONTROL DESK / HOTKEYS PANEL */}
      <div className="bg-[#0a0e14] border-b border-terminal-border p-2 flex flex-wrap items-center justify-between gap-3">
        {/* CLI Prompt form */}
        <div className="flex items-center gap-2 flex-grow max-w-md">
          <form onSubmit={handleCommandSubmit} className="flex items-center w-full bg-[#05070a] border border-[#1f2e3d] text-xs focus-within:border-terminal-accent px-2 py-1 gap-1">
            <span className="text-terminal-accent font-mono font-bold">CMD&gt;</span>
            <input
              ref={cmdRef}
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              placeholder="INGRESE COMANDO O EQUIPO (ej. AYUDA, MCI, ORDENAR, BB)"
              className="bg-transparent text-white font-mono placeholder-slate-600 outline-none w-full border-none"
            />
            <button type="submit" className="hidden">Ejecutar</button>
          </form>
          
          {/* Quick-erase */}
          {searchValue && (
            <button 
              onClick={() => setSearchValue('')}
              className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-terminal-red/10 border border-terminal-red text-terminal-red flex items-center gap-1"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>Limpiar Filtro</span>
            </button>
          )}
        </div>

        {/* Keyboard Quick Command Chips */}
        <div className="flex items-center gap-1.5 text-[10px] font-mono flex-wrap">
          <span className="text-slate-500 mr-1 uppercase">TECLAS RÁPIDAS:</span>
          <button 
            onClick={() => handleKeyboardShortcut('FUT')}
            className={`cursor-pointer px-2 py-0.5 border ${activeSport === 'futbol' ? 'border-[#00ff66] text-[#00ff66] bg-[#00ff66]/10' : 'border-slate-800 text-slate-400 bg-slate-900/50'}`}
          >
            [Fútbol ⚽]
          </button>
          <button 
            onClick={() => handleKeyboardShortcut('BB')}
            className={`cursor-pointer px-2 py-0.5 border ${activeSport === 'beisbol' ? 'border-[#00ff66] text-[#00ff66] bg-[#00ff66]/10' : 'border-slate-800 text-slate-400 bg-slate-900/50'}`}
          >
            [Béisbol ⚾]
          </button>
          <button 
            onClick={() => handleKeyboardShortcut('BC')}
            className={`cursor-pointer px-2 py-0.5 border ${activeSport === 'baloncesto' ? 'border-[#00ff66] text-[#00ff66] bg-[#00ff66]/10' : 'border-slate-800 text-slate-400 bg-slate-900/50'}`}
          >
            [Baloncesto 🏀]
          </button>
          <span className="text-slate-600 block pl-1 mr-1">|</span>
          <button 
            onClick={() => handleKeyboardShortcut('S')}
            className={`cursor-pointer px-2 py-0.5 border ${activeTab === 'clasificacion' ? 'border-[#00f0ff] text-[#00f0ff] bg-[#00f0ff]/10' : 'border-slate-800 text-slate-400 bg-slate-900/50'}`}
          >
            [CLASIFICACIÓN]
          </button>
          <button 
            onClick={() => handleKeyboardShortcut('P')}
            className={`cursor-pointer px-2 py-0.5 border ${activeTab === 'partidos' ? 'border-[#00f0ff] text-[#00f0ff] bg-[#00f0ff]/10' : 'border-slate-800 text-slate-400 bg-slate-900/50'}`}
          >
            [PARTIDOS]
          </button>
        </div>
      </div>

      {/* 3. THREE-COLUMN HIGH-DENSITY GRID FRAME */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-y-auto lg:overflow-hidden">
        
        {/* COLUMN A: TERMINAL TELEMETRY LOGGER & EVENT NEWS TICKER (Left Sidebar) */}
        <section className="lg:col-span-3 border-r border-terminal-border bg-[#070b10] flex flex-col h-full lg:overflow-hidden overflow-y-auto max-h-[500px] lg:max-h-none min-h-0">
          
          {/* Section A1: Sport & League Switches */}
          <div className="p-3 border-b border-terminal-border lg:overflow-y-auto flex-grow min-h-0">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
              SELECCIÓN_CONSOLA_DEPORTE (CONSOLA TRADING)
            </span>
            
            {/* Top Level Switcher */}
            <div className="grid grid-cols-3 gap-1 mb-3">
              {[
                { type: 'futbol', label: 'FÚTBOL', icon: '⚽' },
                { type: 'beisbol', label: 'BÉISBOL', icon: '⚾' },
                { type: 'baloncesto', label: 'BALONCESTO', icon: '🏀' }
              ].map(item => (
                <button
                  key={item.type}
                  onClick={() => {
                    setActiveSport(item.type as SportType);
                    setTerminalFeed(prev => [`SW_SPORT: ${item.type.toUpperCase()}`, ...prev.slice(0, 10)]);
                  }}
                  className={`border py-1.5 focus:outline-none transition-all flex flex-col items-center justify-center cursor-pointer
                    ${activeSport === item.type 
                      ? 'border-terminal-accent text-terminal-accent bg-terminal-accent/5' 
                      : 'border-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-900/45'
                    }`}
                >
                  <span className="text-base mb-0.5">{item.icon}</span>
                  <span className="font-mono text-[9px] tracking-widest leading-none font-bold">{item.label}</span>
                </button>
              ))}
            </div>

            {/* League pills count */}
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
              ÍNDICE_DE_LIGAS_DISPONIBLES
            </span>

            {/* LEAGUE SELECTOR PILLS */}
            {activeSport === 'futbol' && (
              <div className="flex flex-col gap-1.5 max-h-[280px] lg:max-h-[340px] overflow-y-auto pr-1 border border-slate-900 bg-[#040609] p-2 rounded-sm scrollbar-thin scrollbar-thumb-slate-800 mb-2">
                {[
                  'Premier League', 'La Liga', 'Bundesliga', 'Serie A', 
                  'Ligue 1', 'Eredivisie', 'Primeira Liga', 'Championship', 
                  'Brasileirão', 'Champions League', 'Mundial', 'Eurocopa'
                ].map(league => (
                  <button
                    key={league}
                    onClick={() => {
                      setActiveLeague(league);
                      setTerminalFeed(prev => [`SW_LEAGUE: ${league.toUpperCase()}`, ...prev.slice(0, 10)]);
                    }}
                    className={`cursor-pointer font-mono text-[9px] text-left px-1.5 py-1 border transition-all truncate
                      ${activeLeague === league 
                        ? 'border-terminal-blue bg-terminal-blue/10 text-terminal-blue font-bold' 
                        : 'border-slate-800 text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                      }`}
                  >
                    :: {league}
                  </button>
                ))}
              </div>
            )}

            {activeSport === 'baloncesto' && (
              <button className="w-full text-left font-mono text-xs px-2 py-1.5 border border-terminal-blue bg-terminal-blue/10 text-terminal-blue font-bold mb-3">
                :: NBA (División de Conferencia Este y Oeste)
              </button>
            )}

            {activeSport === 'beisbol' && (
              <button className="w-full text-left font-mono text-xs px-2 py-1.5 border border-[#ffaa00] bg-[#ffaa00]/10 text-[#ffaa00] font-bold mb-3">
                :: MLB (Desglose por División)
              </button>
            )}
          </div>

          {/* Section A3: LIVE SYSTEM TERMINAL CONSOLE LOGGER */}
          <div className="p-3 bg-black flex flex-col font-mono text-[10px] h-[240px] shrink-0 border-t border-terminal-border selection:bg-slate-800 mt-auto">
            <span className="text-[8px] text-slate-600 uppercase tracking-widest block mb-1">
              SIS::REPORTE DIAGNÓSTICO DEL SISTEMA
            </span>
            <div className="flex-grow overflow-y-auto space-y-0.5 text-slate-500 select-text">
              {terminalFeed.map((log, i) => (
                <div key={i} className="leading-none">
                  <span className="text-slate-700">[{100 + i}]</span>{' '}
                  <span className={`${log.startsWith('>') ? 'text-terminal-blue font-semibold' : log.startsWith('ERROR') ? 'text-terminal-red' : ''}`}>{log}</span>
                </div>
              ))}
              <div className="text-slate-500">
                <span className="text-terminal-accent font-bold">$</span>{' '}
                <span className="text-white cursor-blink">█</span>
              </div>
            </div>
          </div>
        </section>

        {/* COLUMN B: CENTRAL ANALYTICS DESK (Main Dashboard Data Display) */}
        <section className="col-span-1 lg:col-span-6 border-r border-[#141e29] bg-[#05070a] flex flex-col h-full overflow-y-auto lg:overflow-hidden">
          
          {/* Tab Selection Header */}
          <nav className="flex bg-[#0a0e14] border-b border-terminal-border shrink-0">
            <button
              onClick={() => {
                setActiveTab('clasificacion');
                setTerminalFeed(prev => ['PEST_CAM: CLASIFICACIÓN', ...prev.slice(0, 10)]);
              }}
              className={`flex-1 font-mono text-[11px] font-bold py-2.5 text-center border-r border-terminal-border cursor-pointer
                ${activeTab === 'clasificacion' 
                  ? 'text-terminal-accent bg-[#070b10] border-b border-b-terminal-accent' 
                  : 'text-slate-400 hover:bg-[#070b10] hover:text-slate-100'}`}
            >
              :: 1. CLASIFICACIÓN
            </button>
            
            <button
              onClick={() => {
                setActiveTab('partidos');
                setTerminalFeed(prev => ['PEST_CAM: PARTIDOS (EN VIVO)', ...prev.slice(0, 10)]);
              }}
              className={`flex-1 font-mono text-[11px] font-bold py-2.5 text-center cursor-pointer
                ${activeTab === 'partidos' 
                  ? 'text-terminal-accent bg-[#070b10] border-b border-b-terminal-accent' 
                  : 'text-slate-400 hover:bg-[#070b10] hover:text-[#00ff66]'}`}
            >
              :: 2. PARTIDOS (EN VIVO)
            </button>
          </nav>

          {/* Search Filtering Bar inside Desk */}
          <div className="bg-[#0b1016] border-b border-terminal-border px-3 py-1.5 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-600">CONSULTA:</span>
              <span className="text-terminal-blue font-semibold">{activeSport.toUpperCase()}</span>
              <span>/</span>
              <span className="text-slate-300 font-medium">{activeLeague}</span>
              <span>/</span>
              <span className="text-terminal-accent font-semibold">{activeTab === 'clasificacion' ? 'CLASIFICACIÓN' : 'PARTIDOS'}</span>
            </div>
            
            <div className="relative">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="FILTRAR SHEET..."
                className="bg-[#05070a] border border-[#1f2e3d] text-[10px] font-mono text-white outline-none pl-6 pr-2 py-0.5 w-[140px] focus:w-[180px] transition-all"
              />
              <Search className="w-3 h-3 text-slate-500 absolute left-2 top-1.5" />
            </div>
          </div>

          {/* MAIN DESK BODY SCROLLABLE WINDOW */}
          <div className="flex-grow overflow-y-auto p-3">
            
            {/* =================================_________ ================================= */}
            {/* TAB CONTENT 1: CLASIFICACIÓN (STANDINGS) */}
            {/* ========================================== ================================= */}
            {activeTab === 'clasificacion' && (
              <div className="space-y-4">
                
                {/* INSTRUCTIONAL TIP */}
                <div className="bg-[#0c121a] border border-[#1a2635] p-2 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500">ACCIONES TRADING: HAGA CLIC EN CUALQUIER EQUIPO PARA VER SU EXPEDIENTE DIRECTAMENTE</span>
                  <span className="text-terminal-accent animate-pulse">BLOQUEAR // TELEMETRÍA_ACTIVA</span>
                </div>

                {/* FUTBOL STANDINGS RENDERING */}
                {activeSport === 'futbol' && (
                  <div className="border border-terminal-border">
                    <table className="w-full text-xs font-mono text-left border-collapse">
                      <thead>
                        <tr className="bg-[#101720] text-slate-400 border-b border-terminal-border select-none uppercase text-[10px] tracking-wider">
                          <th className="py-2 px-2 text-center w-8">#</th>
                          <th className="py-2 px-2 text-left">Equipo</th>
                          <th className="py-2 px-1 text-center w-10">PJ</th>
                          <th className="py-2 px-1 text-center w-10">G</th>
                          <th className="py-2 px-1 text-center w-10">E</th>
                          <th className="py-2 px-1 text-center w-10">P</th>
                          <th className="py-2 px-2 text-right w-12">DG</th>
                          <th className="py-2 px-3 text-right text-terminal-accent font-bold w-14 border-l border-[#192433]">Pts</th>
                          <th className="py-2 px-2 text-center w-28 hidden sm:table-cell">Racha</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#121c27]">
                        {getFilteredFutbolStandings().map((item) => (
                          <tr 
                            key={item.team}
                            onClick={() => setSelectedTeamName(item.team)}
                            className={`hover:bg-slate-900/40 cursor-pointer transition-colors duration-100 group
                              ${selectedTeamName === item.team ? 'bg-terminal-blue/5' : ''}
                              ${item.zone === 'champions' ? 'border-l-2 border-l-terminal-blue' : item.zone === 'relegation' ? 'border-l-2 border-l-terminal-red' : ''}`}
                          >
                            <td className="py-1.5 px-2 text-center text-slate-500 font-semibold">{item.position}</td>
                            <td className="py-1.5 px-2 text-slate-200 group-hover:text-terminal-accent font-sans font-medium">
                              {item.team}
                              {item.zone === 'champions' && <span className="text-[9px] font-mono text-terminal-blue border border-terminal-blue/25 px-0.5 ml-1 bg-terminal-blue/5">[UCL]</span>}
                              {item.zone === 'relegation' && <span className="text-[9px] font-mono text-terminal-red border border-terminal-red/25 px-0.5 ml-1 bg-terminal-red/5">[DESC]</span>}
                            </td>
                            <td className="py-1.5 px-1 text-center font-mono opacity-80">{item.pj}</td>
                            <td className="py-1.5 px-1 text-center font-mono text-slate-400">{item.g}</td>
                            <td className="py-1.5 px-1 text-center font-mono text-slate-400">{item.e}</td>
                            <td className="py-1.5 px-1 text-center font-mono text-slate-400">{item.p}</td>
                            <td className={`py-1.5 px-2 text-right font-mono font-semibold ${item.dg > 0 ? 'text-terminal-accent' : item.dg < 0 ? 'text-terminal-red' : 'text-slate-400'}`}>
                              {item.dg > 0 ? `+${item.dg}` : item.dg}
                            </td>
                            <td className="py-1.5 px-3 text-right font-mono font-bold text-terminal-accent text-sm bg-terminal-accent/[0.02] border-l border-[#192433]">
                              {item.pts}
                            </td>
                            <td className="py-1.5 px-2 text-center hidden sm:table-cell">
                              {renderFormHistory(item.form)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* NBA BALONCESTO STANDINGS */}
                {activeSport === 'baloncesto' && (
                  <div className="space-y-4">
                    {/* CONFERENCE SEPARATOR */}
                    {['Eastern', 'Western'].map(conference => {
                      const list = conference === 'Eastern' ? getFilteredNbaStandings().eastern : getFilteredNbaStandings().western;
                      return (
                        <div key={conference} className="border border-terminal-border">
                          <div className="bg-[#111924] text-[#00f0ff] font-mono text-[10px] font-bold px-3 py-1.5 uppercase tracking-wider border-b border-[#1c293a] flex justify-between items-center">
                            <span>:: Conferencia {conference === 'Eastern' ? 'Este' : 'Oeste'}</span>
                            <span className="text-slate-400 text-[9px]">ÍNDICE TOTAL DE EQUIPOS: {list.length}</span>
                          </div>
                          
                          <table className="w-full text-xs font-mono text-left border-collapse">
                            <thead>
                              <tr className="bg-[#0a0e14] text-slate-400 border-b border-[#141e29] select-none uppercase text-[10px] tracking-wider">
                                <th className="py-1.5 px-2 text-center w-8">#</th>
                                <th className="py-1.5 px-2 text-left">Equipo (NBA)</th>
                                <th className="py-1.5 px-1 text-center w-10">PJ</th>
                                <th className="py-1.5 px-1 text-center w-10 text-terminal-accent">G</th>
                                <th className="py-1.5 px-1 text-center w-10 text-terminal-red">P</th>
                                <th className="py-1.5 px-2 text-right w-16">PCT</th>
                                <th className="py-1.5 px-2 text-right w-12">GB</th>
                                <th className="py-1.5 px-2 text-center w-14">Racha</th>
                                <th className="py-1.5 px-2 text-center w-28 hidden sm:table-cell">Forma</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#101822]">
                              {list.map((item, idx) => (
                                <tr 
                                  key={item.team}
                                  onClick={() => setSelectedTeamName(item.team)}
                                  className={`hover:bg-slate-900/40 cursor-pointer transition-colors duration-100 group
                                    ${selectedTeamName === item.team ? 'bg-terminal-blue/5' : ''}
                                    ${idx < 6 ? 'border-l-2 border-l-terminal-accent/70' : idx < 10 ? 'border-l-2 border-l-terminal-blue/15' : ''}`}
                                >
                                  <td className="py-1.5 px-2 text-center text-slate-500 font-semibold">{idx + 1}</td>
                                  <td className="py-1.5 px-2 text-slate-200 group-hover:text-terminal-accent font-sans font-medium">
                                    {item.team}
                                    {idx < 6 && <span className="text-[8px] font-mono text-terminal-accent border border-terminal-accent/25 px-0.5 ml-1 bg-terminal-accent/5">[PLAYOFFS]</span>}
                                  </td>
                                  <td className="py-1.5 px-1 text-center font-mono text-slate-400">{item.pj}</td>
                                  <td className="py-1.5 px-1 text-center font-mono text-terminal-accent font-semibold">{item.g}</td>
                                  <td className="py-1.5 px-1 text-center font-mono text-slate-400">{item.p}</td>
                                  <td className="py-1.5 px-2 text-right font-mono font-semibold">{item.pct.toFixed(3)}</td>
                                  <td className="py-1.5 px-2 text-right font-mono text-slate-400">{item.gb}</td>
                                  <td className={`py-1.5 px-2 text-center font-mono text-[10px] font-bold ${item.racha.startsWith('W') ? 'text-terminal-accent' : 'text-terminal-red'}`}>
                                    {item.racha}
                                  </td>
                                  <td className="py-1.5 px-2 text-center hidden sm:table-cell">
                                    {renderFormHistory(item.form)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* BÉISBOL MLB STANDINGS */}
                {activeSport === 'beisbol' && (
                  <div className="space-y-4">
                    {/* Render MLB by divisions as requested */}
                    {Object.entries(getFilteredMlbStandings()).map(([divisionName, divisionList]) => {
                      if (divisionList.length === 0) return null;
                      return (
                        <div key={divisionName} className="border border-terminal-border">
                          <div className="bg-[#121922] text-[#ffaa00] font-mono text-[10px] font-semibold px-3 py-1.5 uppercase tracking-wider border-b border-[#1c293a]">
                            :: MLB {divisionName === 'AL East' ? 'Liga Americana - Este' : divisionName === 'AL Central' ? 'Liga Americana - Central' : divisionName === 'AL West' ? 'Liga Americana - Oeste' : divisionName === 'NL East' ? 'Liga Nacional - Este' : divisionName === 'NL Central' ? 'Liga Nacional - Central' : 'Liga Nacional - Oeste'}
                          </div>
                          
                          <table className="w-full text-xs font-mono text-left border-collapse">
                            <thead>
                              <tr className="bg-[#0a0e14] text-slate-400 border-b border-[#141e29] select-none text-[10px] tracking-wider uppercase">
                                <th className="py-1.5 px-2 text-center w-8">#</th>
                                <th className="py-1.5 px-2 text-left">Equipo (MLB)</th>
                                <th className="py-1.5 px-1 text-center w-12 text-terminal-accent">G</th>
                                <th className="py-1.5 px-1 text-center w-12 text-terminal-red">P</th>
                                <th className="py-1.5 px-2 text-right w-16">PCT</th>
                                <th className="py-1.5 px-2 text-right w-12">GB</th>
                                <th className="py-1.5 px-2 text-center w-14">Racha</th>
                                <th className="py-1.5 px-2 text-center w-28 hidden sm:table-cell">Historial</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#0f1620]">
                              {divisionList.map((item, idx) => (
                                <tr 
                                  key={item.team}
                                  onClick={() => setSelectedTeamName(item.team)}
                                  className={`hover:bg-slate-900/40 cursor-pointer transition-colors duration-100 group
                                    ${selectedTeamName === item.team ? 'bg-terminal-blue/5' : ''}
                                    ${idx === 0 ? 'border-l-2 border-l-[#ffaa00]' : ''}`}
                                >
                                  <td className="py-1.5 px-2 text-center text-slate-500 font-semibold">{idx + 1}</td>
                                  <td className="py-1.5 px-2 text-slate-200 group-hover:text-terminal-accent font-sans font-medium">
                                    {item.team}
                                    {idx === 0 && <span className="text-[8px] font-mono text-[#ffaa00] border border-[#ffaa00]/25 px-0.5 ml-1 bg-[#ffaa00]/5">[LÍDER_DIV]</span>}
                                  </td>
                                  <td className="py-1.5 px-1 text-center font-mono text-terminal-accent font-bold">{item.g}</td>
                                  <td className="py-1.5 px-1 text-center font-mono text-slate-400">{item.p}</td>
                                  <td className="py-1.5 px-2 text-right font-mono font-semibold">{item.pct.toFixed(3)}</td>
                                  <td className="py-1.5 px-2 text-right font-mono text-slate-400">{item.gb}</td>
                                  <td className={`py-1.5 px-2 text-center font-mono font-bold text-[10px] ${item.racha.startsWith('W') ? 'text-terminal-accent' : 'text-terminal-red'}`}>
                                    {item.racha}
                                  </td>
                                  <td className="py-1.5 px-2 text-center hidden sm:table-cell">
                                    {renderFormHistory(item.form)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* =================================_________ ================================= */}
            {/* TAB CONTENT 2: PARTIDOS (LIVE MATCHES / SCORES) */}
            {/* ========================================== ================================= */}
            {activeTab === 'partidos' && (
              <div className="space-y-3">
                <div className="bg-[#121922] font-mono text-[10px] p-2 text-slate-400 border border-terminal-border flex justify-between items-center sm:text-[11px]">
                  <span>RE-SINCRONIZACIÓN DE RELOJ: 4000MSEC</span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block"></span>
                    <span>TRANSMISIÓN DE EVENTOS EN VIVO</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {getFilteredMatches().map((m) => {
                    const isFlashed = flashingMatches[m.id];
                    return (
                      <div 
                        key={m.id}
                        onClick={() => {
                          setSelectedTeamName(m.homeTeam);
                          setTerminalFeed(prev => [`OBJETIVO FIJADO: ${m.homeTeam}`, ...prev.slice(0, 10)]);
                        }}
                        className={`border transition-all duration-300 relative cursor-pointer flex flex-col justify-between p-3 select-none
                          ${isFlashed ? 'bg-[#00ff66]/15 border-terminal-accent' : 'border-terminal-border bg-[#0d131b] hover:border-slate-500 hover:bg-[#111922]'}
                          ${m.status === 'LIVE' ? 'border-l-2 border-l-terminal-blue' : ''}`}
                      >
                        {/* Live indicator badge */}
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">{m.league}</span>
                          
                          {m.status === 'LIVE' ? (
                            <span className="flex items-center gap-1 font-mono text-[9px] text-[#00f0ff] font-bold bg-[#00f0ff]/10 px-1.5 py-0.5 animate-pulse border border-[#00f0ff]/30">
                              ● EN VIVO {m.time}
                            </span>
                          ) : m.status === 'FINISHED' ? (
                            <span className="font-mono text-[9px] text-slate-500 bg-slate-900 border border-slate-800 px-1 py-0.5 uppercase font-bold">
                              FINAL
                            </span>
                          ) : (
                            <span className="font-mono text-[9px] text-indigo-400 bg-indigo-950/40 border border-indigo-900/40 px-1 py-0.5 font-bold">
                              {m.time} UTC
                            </span>
                          )}
                        </div>

                        {/* Scores grid display */}
                        <div className="space-y-2 mb-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-3 inline-block" style={{ backgroundColor: m.homeLogoColor }} />
                              <span className="font-sans font-semibold text-slate-200 text-sm group-hover:text-terminal-accent">{m.homeTeam}</span>
                            </div>
                            <span className="font-mono text-base font-bold text-white tracking-wider">
                              {m.status !== 'SCHEDULED' ? m.homeScore : '-'}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-3 inline-block" style={{ backgroundColor: m.awayLogoColor }} />
                              <span className="font-sans font-semibold text-slate-200 text-sm">{m.awayTeam}</span>
                            </div>
                            <span className="font-mono text-base font-bold text-white tracking-wider">
                              {m.status !== 'SCHEDULED' ? m.awayScore : '-'}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Insights Drawer */}
                        <div className="border-t border-[#1a2635] pt-2 mt-1 space-y-1 text-[10px] font-mono text-slate-400">
                          {m.insights.possession && (
                            <div className="flex justify-between">
                              <span className="text-slate-500 mr-2 uppercase">POSESIÓN:</span>
                              <span className="text-slate-300 font-bold">{m.insights.possession}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-slate-500 uppercase mr-2">ENFRENTAMIENTOS RECIENTES:</span>
                            <span className="text-[#ffaa00] font-semibold">{m.insights.headToHead}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500 uppercase">REGISTRO SIS:</span>
                            <span className="text-[9px] bg-slate-900 px-1 font-bold text-slate-500 tracking-tight">ID: {m.id.toUpperCase()}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}


            
            {/* NO SEARCH RESULTS STATE */}
            {((activeTab === 'clasificacion' && activeSport === 'futbol' && getFilteredFutbolStandings().length === 0) ||
               (activeTab === 'clasificacion' && activeSport === 'baloncesto' && getFilteredNbaStandings().eastern.length === 0 && getFilteredNbaStandings().western.length === 0) ||
               (activeTab === 'partidos' && getFilteredMatches().length === 0)) && (
              <div className="border border-dashed border-terminal-red p-6 text-center text-slate-500">
                <AlertTriangle className="w-8 h-8 text-terminal-red mx-auto mb-2 animate-bounce" />
                <p className="font-mono text-xs uppercase text-slate-300">EXCEPCIÓN DE BÚSQUEDA :: 0 COLUMNAS COINCIDENTES</p>
                <p className="text-[10px] text-slate-600 font-mono mt-1">EL TÉRMINO "{searchValue}" RESULTÓ EN EXCLUSIÓN TOTAL</p>
                <button 
                  onClick={() => setSearchValue('')}
                  className="mt-3 px-3 py-1 bg-slate-900 border border-slate-700 text-xs font-mono text-white cursor-pointer hover:bg-slate-850"
                >
                  LIMPIAR FILTRO DE BÚSQUEDA
                </button>
              </div>
            )}

          </div>

          {/* LOWER RUNNING CLINT STATS */}
          <footer className="bg-[#0b1016] border-t border-terminal-border px-3 py-1 text-[10px] font-mono text-slate-500 flex justify-between shrink-0">
            <span>MUTEX RECALC: EN_LÍNEA_LISTO</span>
            <span>FUENTE DE DATOS: GRUPO_DE_TRADING_DELTA // MONITOREO_ACTIVO</span>
          </footer>
        </section>

        {/* COLUMN C: TECHNICAL SQUAD ANALYTICS & INTERACTIVE TRADER BET SLIP (Right Sidebar) */}
        <section className="col-span-1 lg:col-span-3 bg-[#070b10] flex flex-col h-full overflow-y-auto max-h-[500px] lg:max-h-none">
          
          {/* Section C1: Technical Team Analytics dossier */}
          <div className="p-3 border-b border-terminal-border">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
              EXPEDIENTE_EQUIPO (OBJETIVO: {selectedTeamName})
            </span>

            {/* Micro Team Dashboard Details */}
            <div className="bg-[#0c121a] border border-[#1a2635] p-3 text-xs leading-5">
              <div className="flex justify-between items-center border-b border-[#141e29] pb-1.5 mb-2 select-none">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 inline-block bg-terminal-accent" />
                  <span className="font-sans font-bold text-slate-200 text-sm">{selectedTeamName}</span>
                </div>
                <div className="font-mono text-[10px] text-terminal-blue font-bold tracking-tight uppercase bg-terminal-blue/5 border border-terminal-blue/20 px-1">
                  RANGO DE PODER {selectedTeamStats.powerRank}
                </div>
              </div>

              {/* Data Table rows */}
              <div className="space-y-1.5 font-mono text-[10.5px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">RATIO DE VICTORIA:</span>
                  <span className="text-white font-bold">{selectedTeamStats.winRate}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-500">ESTADO DE RACHA:</span>
                  <span className={`font-bold ${selectedTeamStats.formHistory.startsWith('W') ? 'text-terminal-accent' : 'text-terminal-red'}`}>
                    {selectedTeamStats.formHistory}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">TÁCTICA UTILIZADA:</span>
                  <span className="text-slate-300 truncate max-w-[170px]" title={selectedTeamStats.tactics}>
                    {selectedTeamStats.tactics}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">PROMEDIO GOLES/PTOS:</span>
                  <span className="text-terminal-accent font-bold">{selectedTeamStats.avgPointsGoals} por part.</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">VALLAS INVICTAS:</span>
                  <span className="text-slate-300">{selectedTeamStats.cleanSheets} partidos</span>
                </div>
              </div>

              {/* Graphical horizontal gauges (Bloomberg Battery Level meter style) */}
              <div className="mt-3 pt-2.5 border-t border-[#141e29] space-y-2">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                  MÉTRICAS DEL SISTEMA DE RENDIMIENTO
                </span>
                
                {/* Attack Stat index */}
                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-0.5 font-medium text-slate-400">
                    <span>ÍNDICE DE ATAQUE</span>
                    <span>{selectedTeamStats.rating}%</span>
                  </div>
                  <div className="bg-slate-900 h-2 border border-slate-800 flex">
                    <div 
                      className="bg-terminal-accent h-full" 
                      style={{ width: `${selectedTeamStats.rating}%` }}
                    />
                  </div>
                </div>

                {/* Defense Stat Index */}
                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-0.5 font-medium text-slate-400">
                    <span>FORTALEZA DE DEFENSA</span>
                    <span>{selectedTeamStats.defense}%</span>
                  </div>
                  <div className="bg-slate-900 h-2 border border-slate-800 flex">
                    <div 
                      className="bg-terminal-blue h-full" 
                      style={{ width: `${selectedTeamStats.defense}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section C2: Injury and Squad health roster - HIGHLIGHTED AS HIGH IMPORTANCE FOR FÚTBOL, BALONCESTO, BÉISBOL */}
          <div className="p-3 border-b border-terminal-border bg-gradient-to-b from-transparent to-[#0a1016]/20">
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-terminal-accent"></span>
                </span>
                SQUAD INTELLIGENCE & JUGADORES CLAVE
              </span>
              <span className="font-mono text-[9px] text-slate-600 font-bold uppercase border border-slate-800 px-1 hover:text-white transition-colors cursor-help" title="Análisis de disponibilidad y rating físico en tiempo real">
                SISTEMA: ACTIVO
              </span>
            </div>

            {/* Dynamic Athletes Grid & Injury Ledger */}
            <div className="space-y-3">
              {/* Active Leaders / Stars */}
              <div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-[#00f0ff]" />
                  <span>ALINEACIÓN Y LÍDERES CLAVE DE RENDIMIENTO</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {getSportSpecificPlayers(selectedTeamName, activeSport).activeLeaders.map((player, idx) => (
                    <div key={idx} className="bg-[#0b121a] p-2 border border-slate-800 hover:border-terminal-blue/40 transition-all flex flex-col justify-between">
                      <div>
                        <span className="text-slate-100 font-sans font-bold text-[10.5px] block truncate leading-tight">{player.name}</span>
                        <span className="text-slate-500 font-mono text-[8px] uppercase tracking-tighter leading-none">{player.role}</span>
                      </div>
                      <div className="mt-1.5 flex justify-between items-center border-t border-[#121b26] pt-1">
                        <span className="text-terminal-accent text-[9px] font-mono font-bold">{player.status}</span>
                        <span className="text-[9.5px] font-mono text-slate-300 font-extrabold bg-slate-900 px-1 border border-slate-800">{player.rating}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Injury / Restrictions List */}
              <div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-terminal-red fill-terminal-red/10 animate-pulse" />
                  <span>BAJAS REGISTRADAS / RECONOCIMIENTO MÉDICO</span>
                </div>
                
                <div className="space-y-1.5 font-mono text-[10px]">
                  {getSportSpecificPlayers(selectedTeamName, activeSport).injuries.map((player, idx) => (
                    <div key={idx} className="bg-[#0b1016]/95 p-2 border border-slate-900 border-l-2 border-l-terminal-red flex justify-between items-center transition-all hover:bg-black/30">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-200 font-sans font-bold text-[10.5px]">{player.name}</span>
                          <span className="bg-terminal-red/10 text-terminal-red text-[8px] px-1 font-semibold border border-terminal-red/20 uppercase tracking-tighter shrink-0">{player.impact}</span>
                        </div>
                        <span className="text-terminal-red font-semibold text-[9.5px] block">{player.status}</span>
                        <span className="text-slate-600 text-[8.5px] block">Ausencia: {player.matchAbsence}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-slate-500 text-[8px] bg-[#0c121a]/95 px-1.5 py-0.5 border border-[#16212e]/50 text-slate-400 block font-bold leading-none uppercase">
                          RETORNO
                        </span>
                        <span className="text-slate-400 text-[9.5px] font-bold block mt-0.5">{player.returnDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section C3: CUOTAS (TRADING LEDGER ODDS) */}
          <div className="p-3 bg-[#0a0f16]/90 border-t border-terminal-border flex-grow flex flex-col justify-between min-h-[220px] overflow-hidden">
            <div className="flex justify-between items-center mb-2.5 shrink-0">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-terminal-accent animate-pulse" />
                MÁRGENES DE TRADING :: CUOTAS
              </span>
              <span className="font-mono text-[9px] text-[#00f0ff] font-bold uppercase bg-[#00f0ff]/5 px-1.5 py-0.5 border border-[#00f0ff]/15 animate-pulse">
                EN VIVO
              </span>
            </div>

            {activeSport === 'futbol' ? (
              <div className="space-y-2.5 flex-grow overflow-y-auto pr-1 max-h-[350px]">
                {getFilteredOdds().map((odds) => {
                  const flashKey1 = `${odds.matchId}-odds1`;
                  const flashKeyX = `${odds.matchId}-oddsX`;
                  const flashKey2 = `${odds.matchId}-odds2`;

                  const flasher1 = flashingOdds[flashKey1];
                  const flasherX = flashingOdds[flashKeyX];
                  const flasher2 = flashingOdds[flashKey2];

                  return (
                    <div key={odds.matchId} className="border border-[#141e29] p-2 bg-[#080c12]/80 space-y-1.5 transition-colors hover:border-[#223348]">
                      {/* Match names info */}
                      <div className="flex justify-between items-start font-mono text-[10px] pb-1 border-b border-[#0f151f]">
                        <div>
                          <div className="font-sans font-bold text-slate-200 text-[11px]">{odds.homeTeam} vs {odds.awayTeam}</div>
                          <span className="text-[8.5px] text-slate-500 leading-none">LÍNEA: {odds.league}</span>
                        </div>
                        <span className="text-[9px] text-slate-500 bg-[#101720] px-1 py-0.5 font-bold">VOL: {odds.volume}</span>
                      </div>

                      {/* 1X2 Odds Buttons Grid */}
                      <div className="grid grid-cols-3 gap-1">
                        {/* BACK HOME WIN BUTTON */}
                        <button
                          onClick={() => handleOddsSelection(odds.matchId, odds.homeTeam, '1', odds.odds1)}
                          className={`py-1 border font-semibold text-center transition-all cursor-pointer text-[10.5px] font-mono
                            ${flasher1 === 'up' ? 'bg-terminal-accent/30 text-white border-terminal-accent' : 
                              flasher1 === 'down' ? 'bg-terminal-red/30 text-white border-terminal-red' : 
                              'border-[#1c2937] text-terminal-accent bg-[#070b10] hover:border-terminal-accent hover:bg-terminal-accent/5'}`}
                          title={`1 (Local: ${odds.homeTeam})`}
                        >
                          1: {odds.odds1.toFixed(2)}
                          {flasher1 === 'up' && ' ▲'}
                          {flasher1 === 'down' && ' ▼'}
                        </button>

                        {/* DRAW WIN BUTTON */}
                        <button
                          onClick={() => handleOddsSelection(odds.matchId, 'Empate', 'X', odds.oddsX)}
                          className={`py-1 border font-semibold text-center transition-all cursor-pointer text-[10.5px] font-mono
                            ${flasherX === 'up' ? 'bg-terminal-accent/30 text-white border-terminal-accent' : 
                              flasherX === 'down' ? 'bg-terminal-red/30 text-white border-terminal-red' : 
                              'border-[#1c2937] text-slate-300 bg-[#070b10] hover:border-terminal-accent hover:bg-terminal-accent/5'}`}
                          title="X (Empate)"
                        >
                          X: {odds.oddsX.toFixed(2)}
                        </button>

                        {/* AWAY WIN BUTTON */}
                        <button
                          onClick={() => handleOddsSelection(odds.matchId, odds.awayTeam, '2', odds.odds2)}
                          className={`py-1 border font-semibold text-center transition-all cursor-pointer text-[10.5px] font-mono
                            ${flasher2 === 'up' ? 'bg-terminal-accent/30 text-white border-terminal-accent' : 
                              flasher2 === 'down' ? 'bg-[#ef4444]/30 text-white border-[#ef4444]' : 
                              'border-[#1c2937] text-terminal-accent bg-[#070b10] hover:border-terminal-accent hover:bg-terminal-accent/5'}`}
                          title={`2 (Visitante: ${odds.awayTeam})`}
                        >
                          2: {odds.odds2.toFixed(2)}
                          {flasher2 === 'up' && ' ▲'}
                          {flasher2 === 'down' && ' ▼'}
                        </button>
                      </div>

                      {/* Over/Under Limit Selection */}
                      <div className="grid grid-cols-2 gap-1 text-[9px] font-mono pt-0.5">
                        <button
                          onClick={() => handleOddsSelection(odds.matchId, 'Más de 2.5 Goles', 'Over', odds.over2_5)}
                          className="py-0.5 border border-slate-800 text-slate-400 bg-slate-900/50 hover:border-[#00f0ff] hover:text-[#00f0ff] text-center cursor-pointer"
                        >
                          +2.5 ({odds.over2_5.toFixed(2)})
                        </button>
                        <button
                          onClick={() => handleOddsSelection(odds.matchId, 'Menos de 2.5 Goles', 'Under', odds.under2_5)}
                          className="py-0.5 border border-slate-800 text-slate-400 bg-slate-900/50 hover:border-[#00f0ff] hover:text-[#00f0ff] text-center cursor-pointer"
                        >
                          -2.5 ({odds.under2_5.toFixed(2)})
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="border border-dashed border-[#1a2533] p-4 text-center rounded-none bg-[#05070a] flex-grow flex flex-col justify-center items-center">
                <p className="font-mono text-[9px] text-slate-500 uppercase">PRODUCTOS DE TRADE LIMITADOS</p>
                <p className="font-mono text-[8px] text-slate-600 mt-1 max-w-[200px]">
                  LAS LÍNEAS DE MERCADO EN VIVO Y LIQUIDEZ ESTIMADA ESTÁN ACTIVADAS ÚNICAMENTE PARA ENCUENTROS DE FÚTBOL.
                </p>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* 4. LOWER DETAILED DIAGNOSTIC FOOTER */}
      <footer className="bg-[#090d13] border-t border-terminal-border px-3 py-1.5 text-[10.5px] font-mono text-slate-500 flex flex-wrap justify-between gap-2 items-center">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.2 font-semibold">
            <span className="w-2 h-2 bg-terminal-accent rounded-full animate-pulse"></span>
            SIS: DELTA_TRADING_CORRECTO
          </span>
          <span>CÓDIGO DE ZONA: CET-UST-00</span>
          <span>DIR LOC: 0x9A48F</span>
          <span className="hidden sm:inline">CICLO DE DATOS SEG: REF UTC ORIGINAL CRONOMETRADA</span>
        </div>
        <div>
          <span className="text-slate-600 text-[10px]">DISEÑO CREADO POR GOOGLE AI STUDIO EN 2026 // TODOS LOS SISTEMAS ACTIVOS</span>
        </div>
      </footer>

    </div>
  );
}
