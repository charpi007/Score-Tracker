import { Game, Player, ScoreHistoryEntry } from '../types';
import { generateId } from '../utils';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart3, Home, RotateCcw, Check, Save, ArrowLeft, Plus, Minus, AlertTriangle, Eye } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { useLanguage } from '../i18n';

interface GameViewProps {
  game: Game;
  onUpdateScores: (players: Player[], historyEntry?: ScoreHistoryEntry) => void;
  onResetScores: () => void;
  onFinishGame: () => void;
  onBackToHome: () => void;
  onViewChart: () => void;
}

export default function GameView({
  game,
  onUpdateScores,
  onResetScores,
  onFinishGame,
  onBackToHome,
  onViewChart,
}: GameViewProps) {
  const { t } = useLanguage();
  const [manualInputs, setManualInputs] = useState<{ [playerId: string]: string }>({});
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  
  // Floating animation indicators state
  const [floatingIndicators, setFloatingIndicators] = useState<{
    [id: string]: { id: string; val: string; isNegative: boolean }[];
  }>({});

  const subtractValues = [-1, -2, -3, -5, -10];
  const addValues = [1, 2, 3, 5, 10];

  const triggerFloatingIndicator = (playerId: string, value: number) => {
    const indicatorId = generateId();
    const formattedVal = value >= 0 ? `+${value}` : `${value}`;
    
    setFloatingIndicators((prev) => ({
      ...prev,
      [playerId]: [
        ...(prev[playerId] || []),
        { id: indicatorId, val: formattedVal, isNegative: value < 0 },
      ],
    }));

    // Remove after 1 second
    setTimeout(() => {
      setFloatingIndicators((prev) => {
        const filtered = (prev[playerId] || []).filter((item) => item.id !== indicatorId);
        return {
          ...prev,
          [playerId]: filtered,
        };
      });
    }, 1000);
  };

  const handleAdjustScore = (player: Player, amount: number) => {
    triggerFloatingIndicator(player.id, amount);

    const updatedPlayers = game.players.map((p) => {
      if (p.id === player.id) {
        return { ...p, score: p.score + amount };
      }
      return p;
    });

    const historyEntry: ScoreHistoryEntry = {
      id: generateId(),
      playerId: player.id,
      playerName: player.name,
      change: amount,
      absoluteScore: player.score + amount,
      timestamp: new Date().toISOString(),
    };

    onUpdateScores(updatedPlayers, historyEntry);
  };

  const handleManualSubmit = (e: FormEvent, player: Player) => {
    e.preventDefault();
    const inputVal = manualInputs[player.id];
    if (!inputVal) return;

    // Parse the value (can support + or - expressions)
    const amount = parseInt(inputVal);
    if (isNaN(amount) || amount === 0) return;

    handleAdjustScore(player, amount);

    // Reset input
    setManualInputs((prev) => ({
      ...prev,
      [player.id]: '',
    }));
  };

  const handleInputChange = (playerId: string, val: string) => {
    // Allow digits, plus, minus symbols only
    if (/^[+-]?\d*$/.test(val)) {
      setManualInputs((prev) => ({
        ...prev,
        [playerId]: val,
      }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-2 space-y-6" id="game-view-container">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="p-2 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-xl transition-all cursor-pointer"
            title={t('backToHome')}
          >
            <Home size={20} />
          </button>
          <div>
            <h2 className="text-lg font-display font-bold text-slate-800 line-clamp-1">
              {game.title || t('activeGame')}
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              {t('activeBadge')} • {game.players.length} {game.players.length > 1 ? t('playersPlural') : t('playersSingular')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Chart button */}
          <button
            onClick={onViewChart}
            id="btn-goto-chart"
            className="p-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            title={t('scoreChartTitle')}
          >
            <BarChart3 size={18} />
            <span className="hidden sm:inline">{t('chartsBtn')}</span>
          </button>

          {/* Complete game button */}
          <button
            onClick={() => setShowFinishConfirm(true)}
            id="btn-save-game"
            className="p-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl transition-all flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            title={t('saveAndFinishBtn')}
          >
            <Save size={18} />
            <span className="hidden sm:inline">{t('saveAndFinishBtn').split(' ')[0]}</span>
          </button>
        </div>
      </div>

      {/* Players Score Cards */}
      <div className="grid grid-cols-1 gap-4" id="game-players-list">
        {game.players.map((player) => (
          <motion.div
            key={player.id}
            layoutId={`player-card-${player.id}`}
            className="bg-white rounded-2xl p-5 shadow-xs border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all duration-200 space-y-4 relative overflow-hidden"
          >
            {/* Upper part: Name & Score */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-slate-200 shadow-xs shrink-0"
                  style={{ backgroundColor: player.color }}
                />
                <h3 className="font-display font-extrabold text-slate-800 text-base">
                  {player.name}
                </h3>
              </div>
              
              <div className="relative flex items-center gap-1 font-mono text-3xl font-black text-slate-900 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100/50">
                <span>{player.score}</span>
                
                {/* Floating score change notifications */}
                <div className="absolute right-0 -top-6 pointer-events-none">
                  <AnimatePresence>
                    {(floatingIndicators[player.id] || []).map((ind) => (
                      <motion.span
                        key={ind.id}
                        initial={{ opacity: 0, y: 15, scale: 0.8 }}
                        animate={{ opacity: 1, y: -15, scale: 1.15 }}
                        exit={{ opacity: 0, y: -30, scale: 0.9 }}
                        transition={{ duration: 0.6 }}
                        className={`absolute right-0 font-display font-black text-xl ${
                          ind.isNegative ? 'text-rose-600' : 'text-emerald-600'
                        }`}
                      >
                        {ind.val}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Score updates: Increments */}
            <div className="space-y-2.5 pt-1">
              {/* Negative modifiers (Pink/Red row) */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                {subtractValues.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleAdjustScore(player, val)}
                    className="flex-1 min-w-[44px] py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold font-mono text-xs rounded-xl border border-rose-100/60 transition-all active:scale-95 cursor-pointer"
                  >
                    {val}
                  </button>
                ))}
              </div>

              {/* Positive modifiers (Green row) */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                {addValues.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleAdjustScore(player, val)}
                    className="flex-1 min-w-[44px] py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold font-mono text-xs rounded-xl border border-emerald-100/60 transition-all active:scale-95 cursor-pointer"
                  >
                    +{val}
                  </button>
                ))}
              </div>
            </div>

            {/* Manual score adjust form */}
            <form
              onSubmit={(e) => handleManualSubmit(e, player)}
              className="flex items-center gap-2 pt-1 border-t border-slate-100"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={t('manualEntryPlaceholder')}
                  value={manualInputs[player.id] || ''}
                  onChange={(e) => handleInputChange(player.id, e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700 placeholder-slate-400"
                />
              </div>
              <button
                type="submit"
                className="bg-slate-800 hover:bg-slate-900 active:bg-black text-white font-extrabold text-xs py-2 px-4 rounded-xl transition-all shadow-sm shrink-0 tracking-wider cursor-pointer"
              >
                {t('validateBtn')}
              </button>
            </form>
          </motion.div>
        ))}
      </div>

      {/* Bottom controls */}
      <div className="pt-4 flex flex-col items-center gap-3">
        {/* Reset scores button */}
        <button
          onClick={() => setShowResetConfirm(true)}
          id="btn-trigger-reset"
          className="w-full sm:w-auto flex items-center justify-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-bold py-3 px-6 rounded-full shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer text-sm"
        >
          <RotateCcw size={16} />
          <span>{t('resetScoresBtn')}</span>
        </button>

        {/* Complete Game CTA bottom */}
        <button
          onClick={() => setShowFinishConfirm(true)}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-indigo-100 hover:shadow-indigo-200 transition-all duration-300 cursor-pointer"
        >
          <Save size={18} />
          <span>{t('saveAndFinishBtn')}</span>
        </button>
      </div>

      {/* Confirmation Modal - Reset */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl border border-slate-100"
          >
            <div className="flex gap-3 text-amber-600">
              <div className="p-2 bg-amber-50 rounded-xl shrink-0">
                <RotateCcw size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-slate-900 text-base">
                  {t('resetConfirmTitle')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {t('resetConfirmDesc')}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 text-xs">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 py-2.5 px-3.5 rounded-xl font-bold transition-colors cursor-pointer border border-slate-100"
              >
                {t('cancel')}
              </button>
              <button
                onClick={() => {
                  onResetScores();
                  setShowResetConfirm(false);
                }}
                className="bg-rose-600 hover:bg-rose-700 text-white py-2.5 px-3.5 rounded-xl font-bold transition-colors shadow-sm cursor-pointer"
              >
                {t('yesReset')}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Confirmation Modal - Finish Game */}
      {showFinishConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full space-y-4 shadow-xl border border-slate-100"
          >
            <div className="flex gap-3 text-emerald-600">
              <div className="p-2 bg-emerald-50 rounded-xl shrink-0">
                <Save size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-slate-900 text-base">
                  {t('finishConfirmTitle')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {t('finishConfirmDesc')}
                </p>
              </div>
            </div>

            {/* Ranking preview */}
            <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {t('predictedRanking')}
              </h4>
              <div className="space-y-2">
                {[...game.players]
                  .sort((a, b) => b.score - a.score)
                  .map((p, idx) => (
                    <div key={p.id} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 truncate">
                        <span className="font-bold text-slate-400 font-mono w-4">{idx + 1}.</span>
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                        <span className="font-bold text-slate-700 truncate">{p.name}</span>
                      </span>
                      <span className="font-mono font-bold text-slate-950 bg-white/80 px-2 py-0.5 rounded border border-slate-100">{p.score} {t('pts')}</span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 text-xs">
              <button
                onClick={() => setShowFinishConfirm(false)}
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 py-2.5 px-3.5 rounded-xl font-bold transition-colors cursor-pointer border border-slate-100"
              >
                {t('keepPlaying')}
              </button>
              <button
                onClick={() => {
                  onFinishGame();
                  setShowFinishConfirm(false);
                }}
                id="btn-confirm-save"
                className="bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-3.5 rounded-xl font-bold transition-colors shadow-sm cursor-pointer"
              >
                {t('yesSave')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
