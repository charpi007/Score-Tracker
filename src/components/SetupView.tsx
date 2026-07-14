import { PLAYER_COLORS, Player, Game } from '../types';
import { generateId } from '../utils';
import { motion } from 'motion/react';
import { ArrowLeft, Play, Settings, Trophy, UserPlus } from 'lucide-react';
import { useState, useEffect, FormEvent } from 'react';
import { useLanguage } from '../i18n';

interface SetupViewProps {
  onStartGame: (title: string, players: Player[]) => void;
  onBack: () => void;
}

export default function SetupView({ onStartGame, onBack }: SetupViewProps) {
  const { t } = useLanguage();
  const [gameTitle, setGameTitle] = useState('');
  const [numPlayers, setNumPlayers] = useState(4);
  const [playerNames, setPlayerNames] = useState<string[]>([]);

  // Initialize player names array when the number of players changes
  useEffect(() => {
    setPlayerNames((prev) => {
      const updated = [...prev];
      if (updated.length < numPlayers) {
        // Add default names
        for (let i = updated.length; i < numPlayers; i++) {
          updated.push(`${t('playersSingular')} ${i + 1}`);
        }
      } else if (updated.length > numPlayers) {
        // Trim
        updated.splice(numPlayers);
      }
      return updated;
    });
  }, [numPlayers, t]);

  const handleNameChange = (index: number, value: string) => {
    setPlayerNames((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const handleStart = (e: FormEvent) => {
    e.preventDefault();
    
    // Create player objects
    const players: Player[] = playerNames.map((name, index) => ({
      id: generateId(),
      name: name.trim() || `${t('playersSingular')} ${index + 1}`,
      score: 0,
      color: PLAYER_COLORS[index % PLAYER_COLORS.length],
    }));

    const title = gameTitle.trim() || t('appName');
    onStartGame(title, players);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-2" id="setup-view-container">
      {/* Top Bar with Back Button */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-slate-100 active:bg-slate-200 text-slate-600 rounded-xl transition-all duration-200 cursor-pointer"
          title={t('backToHome')}
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-display font-extrabold text-slate-900 tracking-tight">
          {t('newGame')}
        </h2>
      </div>

      <form onSubmit={handleStart} className="space-y-6">
        {/* Game Title Input */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-100 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="game-title" className="text-xs font-bold text-slate-600 tracking-wide uppercase">
              {t('gameTitleLabel')}
            </label>
            <input
              type="text"
              id="game-title"
              value={gameTitle}
              onChange={(e) => setGameTitle(e.target.value)}
              placeholder={t('gameTitlePlaceholder')}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700 placeholder-slate-400"
            />
          </div>

          {/* Number of players selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label htmlFor="num-players" className="text-xs font-bold text-slate-600 tracking-wide uppercase">
                {t('playersCountLabel')}
              </label>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100/50 font-mono">
                {numPlayers} {numPlayers > 1 ? t('playersPlural') : t('playersSingular')}
              </span>
            </div>

            {/* Selector dropdown and grid */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <select
                  id="num-players"
                  value={numPlayers}
                  onChange={(e) => setNumPlayers(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700 appearance-none cursor-pointer"
                >
                  {Array.from({ length: 11 }, (_, i) => i + 2).map((num) => (
                    <option key={num} value={num}>
                      {num} {num > 1 ? t('playersPlural') : t('playersSingular')}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                  <UserPlus size={16} />
                </div>
              </div>
            </div>

            {/* Fast selection pills for common player counts */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setNumPlayers(num)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    numPlayers === num
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {num} {t('playersSingular').charAt(0).toLowerCase()}.
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Player Names Input Section */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-100 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display font-bold text-slate-800 text-base">
              {t('playersSetupTitle')}
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              {t('maxPlayersLabel')}
            </span>
          </div>

          <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1" id="player-inputs-scrollable">
            {Array.from({ length: numPlayers }).map((_, idx) => {
              const color = PLAYER_COLORS[idx % PLAYER_COLORS.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.2 }}
                  className="relative"
                >
                  <div className="flex items-center gap-3">
                    {/* Color dot */}
                    <div
                      className="w-4 h-4 rounded-full border border-slate-200 shadow-inner shrink-0"
                      style={{ backgroundColor: color }}
                      title={`${t('playersSingular')} ${idx + 1}`}
                    />

                    {/* Input field with floating style container */}
                    <div className="relative flex-1">
                      <span className="absolute -top-2 left-3 bg-white px-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {t('playersSingular')} {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={playerNames[idx] || ''}
                        onChange={(e) => handleNameChange(idx, e.target.value)}
                        placeholder={`${t('playersSingular')} ${idx + 1}`}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Start Game CTA */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="pt-2"
        >
          <button
            type="submit"
            id="btn-submit-start"
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-indigo-100 hover:shadow-indigo-200 transition-all duration-300 cursor-pointer"
          >
            <Play size={18} className="fill-current" />
            <span>{t('startGameBtn')}</span>
          </button>
        </motion.div>
      </form>
    </div>
  );
}
