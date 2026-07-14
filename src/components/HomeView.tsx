import { Game } from '../types';
import { formatDate } from '../utils';
import { motion } from 'motion/react';
import { Plus, Trophy, Trash2, Play, Users, Calendar, AlertTriangle, Eye } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../i18n';
import gameLogo from '../assets/game-logo.jpg';

interface HomeViewProps {
  activeGame: Game | null;
  history: Game[];
  onStartNewGame: () => void;
  onResumeGame: () => void;
  onAbandonGame: () => void;
  onDeleteHistory: (id: string) => void;
  onViewArchivedGame: (game: Game) => void;
}

export default function HomeView({
  activeGame,
  history,
  onStartNewGame,
  onResumeGame,
  onAbandonGame,
  onDeleteHistory,
  onViewArchivedGame,
}: HomeViewProps) {
  const { t } = useLanguage();
  const [showConfirmAbandon, setShowConfirmAbandon] = useState(false);
  const [gameToConfirmDelete, setGameToConfirmDelete] = useState<string | null>(null);

  // Helper to find the winner of a game
  const getWinner = (game: Game) => {
    if (!game.players || game.players.length === 0) return null;
    return game.players.reduce((max, player) => (player.score > max.score ? player : max), game.players[0]);
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto px-4 py-2" id="home-view-container">
      {/* App Header */}
      <div className="text-center space-y-3 py-6 bg-white rounded-2xl border border-slate-100 shadow-xs px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="inline-flex items-center justify-center p-4 bg-indigo-50 text-indigo-600 rounded-2xl shadow-sm border border-indigo-100/50"
        >
           <img src={gameLogo} alt="Logo du jeu" className="w-10 h-10 object-contain" />
        </motion.div>
        <motion.h2
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-3xl font-display font-extrabold tracking-tight text-slate-900"
        >
          {t('appName')}
        </motion.h2>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-sm text-slate-500 font-sans max-w-sm mx-auto leading-relaxed"
        >
          {t('appDesc')}
        </motion.p>
      </div>

      {/* Main Action - Start New Game */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        <button
          onClick={onStartNewGame}
          id="btn-new-game"
          className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-indigo-100 hover:shadow-indigo-200 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
        >
          <Plus size={22} className="stroke-[2.5]" />
          <span>{t('newGame')}</span>
        </button>
      </motion.div>

      {/* Active Game Section */}
      {activeGame && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-indigo-100 ring-4 ring-indigo-500/5 space-y-4"
          id="active-game-card"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <h2 className="font-display font-bold text-slate-800 text-base">
                {t('activeGame')}
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(activeGame.createdAt)}
            </span>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <h3 className="font-bold text-slate-800 text-base">
              {activeGame.title || t('appName')}
            </h3>
            
            {/* Players score preview */}
            <div className="grid grid-cols-2 gap-2 text-sm">
              {activeGame.players.map((p) => (
                <div key={p.id} className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-slate-100/80 shadow-xs">
                  <div className="flex items-center gap-2 truncate">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className="font-semibold text-slate-700 truncate">{p.name}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-lg text-xs">
                    {p.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {!showConfirmAbandon ? (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => setShowConfirmAbandon(true)}
                id="btn-abandon-game"
                className="flex items-center justify-center gap-2 bg-slate-50 hover:bg-rose-50 hover:text-rose-600 text-slate-500 font-semibold py-3 px-4 rounded-xl transition-all duration-200 cursor-pointer text-sm border border-slate-100"
              >
                <Trash2 size={16} />
                <span>{t('abandon')}</span>
              </button>
              <button
                onClick={onResumeGame}
                id="btn-resume-game"
                className="flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold py-3 px-4 rounded-xl transition-all duration-200 cursor-pointer text-sm"
              >
                <Play size={16} className="fill-current" />
                <span>{t('resume')}</span>
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-rose-50 border border-rose-100 rounded-xl p-4 space-y-3"
            >
              <div className="flex gap-2 text-rose-800">
                <AlertTriangle className="shrink-0" size={20} />
                <p className="text-sm font-semibold">
                  {t('confirmAbandonDesc')}
                </p>
              </div>
              <div className="flex justify-end gap-2 text-xs">
                <button
                  onClick={() => setShowConfirmAbandon(false)}
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={() => {
                    onAbandonGame();
                    setShowConfirmAbandon(false);
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-3 rounded-lg transition-colors cursor-pointer"
                >
                  {t('yesAbandon')}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* History Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
          <Trophy size={18} className="text-amber-500" />
          <h2 className="font-display font-bold text-slate-800 text-lg">
            {t('historyTitle')}
          </h2>
          <span className="ml-auto text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100/50 font-mono">
            {history.length} {history.length > 1 ? t('gamePlural') : t('gameSingular')}
          </span>
        </div>

        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 px-6 border-2 border-dashed border-slate-200 rounded-2xl space-y-3 bg-white"
          >
            <div className="text-slate-300 flex justify-center">
              <Calendar size={48} className="stroke-[1.25]" />
            </div>
            <p className="text-slate-500 font-semibold text-sm">{t('historyEmpty')}</p>
            <p className="text-slate-400 text-xs max-w-xs mx-auto">
              {t('historyEmptyDesc')}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-4" id="history-list">
            {history.map((game, idx) => {
              const winner = getWinner(game);
              const isConfirmingDelete = gameToConfirmDelete === game.id;

              return (
                <motion.div
                  key={game.id}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  className="bg-white rounded-2xl p-5 shadow-xs border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all duration-200 space-y-4 relative overflow-hidden"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-800 text-base">
                        {game.title || t('appName')}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono flex items-center gap-1">
                        <Calendar size={12} />
                        {formatDate(game.completedAt || game.createdAt)}
                      </p>
                    </div>
                    
                    {!isConfirmingDelete && (
                      <div className="flex gap-1">
                        <button
                          onClick={() => onViewArchivedGame(game)}
                          title={t('scoreChartTitle')}
                          className="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-xl transition-colors cursor-pointer"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => setGameToConfirmDelete(game.id)}
                          title={t('delete')}
                          className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-colors cursor-pointer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Summary row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                      <Users size={14} className="text-slate-400" />
                      <span>{game.players.length} {game.players.length > 1 ? t('playersPlural') : t('playersSingular')}</span>
                    </div>
                    
                    {winner && (
                      <div className="flex items-center gap-1.5 text-amber-700 bg-amber-50 px-3 py-1 rounded-full font-semibold border border-amber-100 shadow-2xs">
                        <Trophy size={13} className="fill-current text-amber-500" />
                        <span>{t('winnerLabel')} : <span className="font-extrabold">{winner.name}</span> ({winner.score} {t('pts')})</span>
                      </div>
                    )}
                  </div>

                  {/* Tiny list of scores */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {game.players.map((p) => (
                      <span key={p.id} className="bg-slate-50 px-2.5 py-1 rounded-lg font-semibold text-xs text-slate-600 flex items-center gap-1.5 border border-slate-100">
                        <span className="w-2 h-2 rounded-full shadow-inner" style={{ backgroundColor: p.color }} />
                        <span>{p.name}</span>
                        <strong className="font-mono text-slate-900 bg-slate-200/60 px-1.5 py-0.5 rounded">{p.score}</strong>
                      </span>
                    ))}
                  </div>

                  {isConfirmingDelete && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="border-t border-rose-100 pt-3 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-rose-700 font-semibold flex items-center gap-1">
                        <AlertTriangle size={14} /> {t('deleteHistoryTitle')}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setGameToConfirmDelete(null)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-lg font-semibold cursor-pointer"
                        >
                          {t('cancel')}
                        </button>
                        <button
                          onClick={() => {
                            onDeleteHistory(game.id);
                            setGameToConfirmDelete(null);
                          }}
                          className="bg-rose-600 hover:bg-rose-700 text-white py-1.5 px-3 rounded-lg font-bold cursor-pointer"
                        >
                          {t('delete')}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
