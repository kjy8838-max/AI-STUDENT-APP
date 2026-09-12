import React from 'react';
import {
  X,
  BarChart3,
  Trophy,
  Flame,
  CheckCircle2,
  TrendingUp,
  Award,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../data/questions';
import { UserStats } from '../types';

interface StatsModalProps {
  isOpen: boolean;
  stats: UserStats;
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  stats,
  onClose,
}) => {
  if (!isOpen) return null;

  const winRate =
    stats.totalAnswered > 0
      ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
      : 0;

  // Find strongest and weakest categories
  let bestCategory = '';
  let bestRate = -1;
  let worstCategory = '';
  let worstRate = 101;

  CATEGORIES.forEach((c) => {
    const s = stats.categoryStats[c.id];
    if (s && s.total >= 3) {
      const r = Math.round((s.correct / s.total) * 100);
      if (r > bestRate) {
        bestRate = r;
        bestCategory = c.name;
      }
      if (r < worstRate) {
        worstRate = r;
        worstCategory = c.name;
      }
    }
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                나의 20대 상식 분석표
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                실전 상식 레벨과 분야별 정답률
              </p>
            </div>
          </div>

          <button
            id="btn-close-stats"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Key Metric Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-400 font-medium mb-1">
                누적 정답률
              </div>
              <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                {winRate}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                {stats.totalCorrect}/{stats.totalAnswered}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-400 font-medium mb-1">
                완료 게임
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white">
                {stats.totalPlayed}회
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">다양한 모드</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-400 font-medium mb-1">
                최고 스트릭
              </div>
              <div className="text-xl font-black text-amber-500">
                {stats.bestStreak}연속
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">정답 기록</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-400 font-medium mb-1">
                데일리 스트릭
              </div>
              <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                {stats.dailyStreak}일
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">연속 출석</div>
            </div>
          </div>

          {/* AI / Smart Diagnosis Note for 20s */}
          {stats.totalAnswered >= 5 && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/90 to-purple-50/90 dark:from-indigo-950/40 dark:to-purple-950/40 border border-indigo-100 dark:border-indigo-900/60 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <Award className="w-4 h-4" />
                <span>20대 상식 진단 코멘트</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                {bestCategory ? (
                  <>
                    <strong className="text-indigo-600 dark:text-indigo-400">
                      [{bestCategory}]
                    </strong>{' '}
                    분야에 가장 강점이 있습니다!{' '}
                    {worstCategory && worstCategory !== bestCategory && (
                      <>
                        <strong className="text-rose-600 dark:text-rose-400">
                          [{worstCategory}]
                        </strong>{' '}
                        분야를 집중 공략하면 완벽한 갓생 20대가 될 수 있어요.
                      </>
                    )}
                  </>
                ) : (
                  '다양한 분야의 퀴즈를 풀어보시면 취약한 영역과 강점 분야를 분석해 드립니다!'
                )}
              </p>
            </div>
          )}

          {/* Category Progress Breakdown */}
          <div className="space-y-3.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
              <span>분야별 정답률</span>
              <span className="text-xs font-normal text-slate-400">정답 / 풀이</span>
            </h3>

            <div className="space-y-3">
              {CATEGORIES.map((cat) => {
                const s = stats.categoryStats[cat.id] || { total: 0, correct: 0 };
                const rate = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;

                return (
                  <div key={cat.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {cat.name}
                      </span>
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        {rate}% ({s.correct}/{s.total})
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 bg-indigo-600 dark:bg-indigo-500"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-right bg-slate-50 dark:bg-slate-900/60 shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
