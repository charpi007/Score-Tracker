/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Game, Player, ScoreHistoryEntry, Screen } from './types';
import {
  loadActiveGame,
  saveActiveGame,
  loadHistory,
  saveHistory,
  addGameToHistory,
  deleteGameFromHistory,
} from './utils';
import HomeView from './components/HomeView';
import SetupView from './components/SetupView';
import GameView from './components/GameView';
import ChartView from './components/ChartView';
import { Home, Gamepad2, Plus, BarChart3 } from 'lucide-react';
import { useLanguage } from './i18n';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [screen, setScreen] = useState<Screen>('HOME');
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [history, setHistory] = useState<Game[]>([]);
  const [archivedGame, setArchivedGame] = useState<Game | null>(null);

  // Load initial data from localStorage on component mount
  useEffect(() => {
    setActiveGame(loadActiveGame());
    setHistory(loadHistory());
  }, []);

  const handleStartNewGame = () => {
    setScreen('SETUP');
  };

  const handleCreateGame = (title: string, players: Player[]) => {
    const newGame: Game = {
      id: Math.random().toString(36).substring(2, 9),
      title: title,
      players: players,
      status: 'active',
      createdAt: new Date().toISOString(),
      history: [],
    };
    setActiveGame(newGame);
    saveActiveGame(newGame);
    setScreen('GAME');
  };

  const handleUpdateScores = (updatedPlayers: Player[], historyEntry?: ScoreHistoryEntry) => {
    if (!activeGame) return;

    const updatedGame: Game = {
      ...activeGame,
      players: updatedPlayers,
      history: historyEntry ? [...activeGame.history, historyEntry] : activeGame.history,
    };

    setActiveGame(updatedGame);
    saveActiveGame(updatedGame);
  };

  const handleResetScores = () => {
    if (!activeGame) return;

    const resetPlayers = activeGame.players.map((p) => ({ ...p, score: 0 }));
    const resetEntry: ScoreHistoryEntry = {
      id: Math.random().toString(36).substring(2, 9),
      playerId: 'system',
      playerName: 'System',
      change: 0,
      absoluteScore: 0,
      timestamp: new Date().toISOString(),
    };

    // Add a specific log entry in history
    const updatedGame: Game = {
      ...activeGame,
      players: resetPlayers,
      history: [
        ...activeGame.history,
        {
          id: resetEntry.id,
          playerId: 'system',
          playerName: 'Reset',
          change: 0,
          absoluteScore: 0,
          timestamp: new Date().toISOString(),
        },
      ],
    };

    setActiveGame(updatedGame);
    saveActiveGame(updatedGame);
  };

  const handleFinishGame = () => {
    if (!activeGame) return;

    const completedGame: Game = {
      ...activeGame,
      status: 'completed',
      completedAt: new Date().toISOString(),
    };

    // Save to history list
    const updatedHistory = addGameToHistory(completedGame);
    setHistory(updatedHistory);

    // Clear active game
    setActiveGame(null);
    saveActiveGame(null);

    // Go back home
    setScreen('HOME');
  };

  const handleAbandonGame = () => {
    setActiveGame(null);
    saveActiveGame(null);
    setScreen('HOME');
  };

  const handleDeleteHistory = (id: string) => {
    const updatedHistory = deleteGameFromHistory(id);
    setHistory(updatedHistory);
  };

  const handleViewArchivedGame = (game: Game) => {
    setArchivedGame(game);
    setScreen('CHART');
  };

  const handleChartBack = () => {
    if (archivedGame) {
      setArchivedGame(null);
      setScreen('HOME');
    } else {
      setScreen('GAME');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-20 bg-slate-900 flex md:flex-col items-center justify-between md:justify-start py-4 md:py-8 px-6 md:px-0 gap-6 md:gap-10 shadow-xl md:shadow-2xl z-20 shrink-0">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <Gamepad2 className="w-6 h-6 text-white" />
        </div>
        
        <nav className="flex md:flex-col gap-4 md:gap-8">
          <button
            onClick={() => setScreen('HOME')}
            className={`p-2.5 md:p-3 rounded-xl transition-all duration-200 cursor-pointer ${
              screen === 'HOME'
                ? 'bg-slate-800 text-indigo-400 shadow-inner'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
            title={t('backToHome')}
          >
            <Home className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <button
            onClick={() => {
              if (activeGame) {
                setScreen('GAME');
              } else {
                setScreen('SETUP');
              }
            }}
            className={`p-2.5 md:p-3 rounded-xl transition-all duration-200 cursor-pointer ${
              screen === 'GAME' || screen === 'SETUP'
                ? 'bg-slate-800 text-indigo-400 shadow-inner'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
            title={activeGame ? t('activeGame') : t('newGame')}
          >
            <Plus className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {activeGame && (
            <button
              onClick={() => setScreen('CHART')}
              className={`p-2.5 md:p-3 rounded-xl transition-all duration-200 cursor-pointer ${
                screen === 'CHART' && !archivedGame
                  ? 'bg-slate-800 text-indigo-400 shadow-inner'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
              title={t('scoreChartTitle')}
            >
              <BarChart3 className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}
        </nav>

        <div className="hidden md:flex mt-auto mb-2 flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 border border-slate-700">
            SS
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sleek Header */}
        <header className="bg-white border-b border-slate-100 py-4 px-6 md:px-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold font-display text-slate-900 tracking-tight flex items-center gap-2">
              <span>{activeGame ? activeGame.title : t('appName')}</span>
              {activeGame && (
                <span className="text-xs bg-emerald-50 text-emerald-700 font-semibold px-2.5 py-0.5 rounded-full border border-emerald-100 animate-pulse">
                  {t('activeBadge')}
                </span>
              )}
            </h1>
            <p className="text-slate-400 text-xs mt-0.5 font-medium">
              {activeGame 
                ? t('sessionStartedWith').replace('{count}', activeGame.players.length.toString()) 
                : t('appDesc')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
            {/* Language Selector */}
            <div className="flex bg-slate-100 p-1 rounded-xl items-center border border-slate-200/50" id="lang-selector">
              {(['en', 'fr', 'es'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer uppercase ${
                    language === lang
                      ? 'bg-white text-indigo-600 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="flex gap-2 shrink-0">
              {screen !== 'SETUP' && !activeGame && (
                <button
                  onClick={handleStartNewGame}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-indigo-100 transition-all duration-200 hover:shadow-indigo-200 active:scale-95 cursor-pointer"
                >
                  {t('newGame')}
                </button>
              )}
              {activeGame && screen !== 'CHART' && (
                <button
                  onClick={() => setScreen('CHART')}
                  className="px-4 py-2 border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <BarChart3 size={15} />
                  {t('chartsBtn')}
                </button>
              )}
            </div>
          </div>
        </header>

        {/* View Component Wrapper */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto max-w-5xl w-full mx-auto">
          {screen === 'HOME' && (
            <HomeView
              activeGame={activeGame}
              history={history}
              onStartNewGame={handleStartNewGame}
              onResumeGame={() => setScreen('GAME')}
              onAbandonGame={handleAbandonGame}
              onDeleteHistory={handleDeleteHistory}
              onViewArchivedGame={handleViewArchivedGame}
            />
          )}

          {screen === 'SETUP' && (
            <SetupView
              onStartGame={handleCreateGame}
              onBack={() => setScreen('HOME')}
            />
          )}

          {screen === 'GAME' && activeGame && (
            <GameView
              game={activeGame}
              onUpdateScores={handleUpdateScores}
              onResetScores={handleResetScores}
              onFinishGame={handleFinishGame}
              onBackToHome={() => setScreen('HOME')}
              onViewChart={() => setScreen('CHART')}
            />
          )}

          {screen === 'CHART' && (
            <ChartView
              game={archivedGame || activeGame!}
              isReadOnly={!!archivedGame}
              onBack={handleChartBack}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="py-4 border-t border-slate-100 text-center text-[11px] text-slate-400 font-medium">
          <span>{t('copyright').replace('{year}', new Date().getFullYear().toString())}</span>
        </footer>
      </div>
    </div>
  );
}

