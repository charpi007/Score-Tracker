import { Game, Player } from '../types';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Crown, TrendingUp, History, User } from 'lucide-react';
import { formatDate } from '../utils';
import { useLanguage } from '../i18n';

interface ChartViewProps {
  game: Game;
  onBack: () => void;
  isReadOnly?: boolean;
}

export default function ChartView({ game, onBack, isReadOnly = false }: ChartViewProps) {
  const { t } = useLanguage();
  // Find min and max scores to compute relative widths
  const scores = game.players.map((p) => p.score);
  const maxVal = Math.max(...scores, 0); // clamp min max to at least 0
  const minVal = Math.min(...scores, 0);
  
  // Calculate total span range
  let totalRange = maxVal - minVal;
  if (totalRange === 0) {
    totalRange = 10; // default fallback if everyone is at 0
  }

  // Calculate where the 0-line sits as a percentage from the left
  const zeroPercentage = ((0 - minVal) / totalRange) * 100;

  // Find the leader(s) - highest score
  const highestScore = Math.max(...game.players.map((p) => p.score));
  const isLeader = (player: Player) => player.score === highestScore && highestScore > 0;

  // Sort players by score descending for the leaderboard presentation
  const sortedPlayers = [...game.players].sort((a, b) => b.score - a.score);

  return (
    <div className="max-w-2xl mx-auto px-4 py-2 space-y-6" id="chart-view-container">
      {/* Top Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-xl transition-all cursor-pointer"
          title={t('backBtn')}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-lg font-display font-bold text-slate-800">
            {t('scoreChartTitle')}
          </h2>
          <p className="text-xs text-slate-400 font-sans font-medium">
            {game.title || t('appName')} {isReadOnly && `(${t('archivedBadge')})`}
          </p>
        </div>
      </div>

      {/* Main Graphical Chart Card */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-100 space-y-8">
        <div className="flex items-center justify-between pb-2 border-b border-slate-50">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {t('scoreComparison')}
          </span>
          <span className="text-xs font-mono text-slate-400 font-semibold bg-slate-50 px-2 py-0.5 rounded border border-slate-100/50">
            {t('zeroLineLabel')}
          </span>
        </div>

        {/* Custom Visual Bar Chart */}
        <div className="space-y-6 relative py-2">
          {/* Vertical Zero-Line helper */}
          {minVal < 0 && (
            <div
              className="absolute top-0 bottom-0 border-l-2 border-dashed border-slate-300 z-0"
              style={{ left: `${zeroPercentage}%` }}
              title={t('zeroLineLabel')}
            >
              <span className="absolute -top-5 -translate-x-1/2 text-[10px] font-bold text-slate-400 font-mono">
                0
              </span>
            </div>
          )}

          {sortedPlayers.map((player, index) => {
            const score = player.score;
            
            // Calculate left offset and width percentage of the score bar
            let leftPct = zeroPercentage;
            let widthPct = 0;

            if (score >= 0) {
              widthPct = (score / totalRange) * 100;
            } else {
              // score < 0
              leftPct = ((score - minVal) / totalRange) * 100;
              widthPct = (Math.abs(score) / totalRange) * 100;
            }

            // Ensure width is at least a small fraction for rendering visibility if it's non-zero
            if (score !== 0 && widthPct < 2) {
              widthPct = 2;
            }

            const leader = isLeader(player);

            return (
              <div key={player.id} className="relative z-10 flex items-center gap-4">
                {/* Name Label */}
                <div className="w-24 sm:w-28 text-slate-700 font-bold text-sm truncate flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-inner"
                    style={{ backgroundColor: player.color }}
                  />
                  <span className="truncate" title={player.name}>
                    {player.name}
                  </span>
                  {leader && (
                    <Crown size={14} className="text-amber-500 fill-current shrink-0 animate-bounce" />
                  )}
                </div>

                {/* Progress Bar Track */}
                <div className="flex-1 h-8 bg-slate-50 rounded-full relative overflow-hidden border border-slate-100/80">
                  {/* The actual colored bar */}
                  {score !== 0 && (
                    <motion.div
                      initial={{ width: 0, left: `${zeroPercentage}%` }}
                      animate={{ width: `${widthPct}%`, left: `${leftPct}%` }}
                      transition={{ duration: 0.8, type: 'spring', delay: index * 0.05 }}
                      className="absolute top-1 bottom-1 rounded-full shadow-inner"
                      style={{ backgroundColor: player.color }}
                    />
                  )}

                  {/* Absolute numeric overlay inside or outside */}
                  <div
                    className={`absolute inset-y-0 flex items-center px-3.5 font-mono font-black text-xs z-20 ${
                      score >= 0 ? 'right-0 text-slate-900 bg-white/70 rounded-full my-1.5 mr-1.5 border border-slate-100/50' : 'left-0 text-rose-600 bg-white/70 rounded-full my-1.5 ml-1.5 border border-slate-100/50'
                    }`}
                  >
                    {score}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Turn History / Log of modifications */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-100 space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
          <History size={16} className="text-slate-400" />
          <h3 className="font-display font-bold text-slate-800 text-xs uppercase tracking-wider">
            {t('scoreLogTitle')} ({game.history.length})
          </h3>
        </div>

        {game.history.length === 0 ? (
          <p className="text-center py-6 text-xs text-slate-400 font-sans font-semibold">
            {t('noHistoryYet')}
          </p>
        ) : (
          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 text-xs scrollbar-thin">
            {[...game.history].reverse().map((entry) => {
              const playerObj = game.players.find((p) => p.id === entry.playerId);
              const color = playerObj ? playerObj.color : '#94a3b8';
              const isNegative = entry.change < 0;

              // Check if system log and translate dynamically
              const isSystem = entry.playerId === 'system';
              let displayPlayerName = entry.playerName;
              if (isSystem) {
                if (entry.playerName === 'System') {
                  displayPlayerName = t('system');
                } else if (entry.playerName === 'Reset') {
                  displayPlayerName = t('resetLog');
                }
              }

              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between py-2.5 px-3 bg-slate-50 rounded-xl text-slate-600 border border-slate-100"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 rounded-full shrink-0 shadow-inner" style={{ backgroundColor: color }} />
                    <span className="font-bold text-slate-800 truncate">{displayPlayerName}</span>
                    {!isSystem && <span className="text-slate-400 font-medium">{t('scoredLabel')}</span>}
                    {!isSystem && (
                      <span
                        className={`font-mono font-bold px-1.5 py-0.5 rounded-lg text-[10px] ${
                          isNegative ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                        }`}
                      >
                        {entry.change >= 0 ? `+${entry.change}` : entry.change}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 font-semibold shrink-0">
                    {t('totalLabel')} : {entry.absoluteScore} {t('pts')}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
