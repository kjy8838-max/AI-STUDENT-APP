import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  RotateCcw,
  Home,
  Share2,
  CheckCircle2,
  XCircle,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Flame,
  Clock,
  Check,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, calculateTier } from '../data/questions';
import { GameResult, QuizQuestion } from '../types';
import { sound } from '../utils/sound';
import { toggleBookmark } from '../utils/storage';

interface QuizResultProps {
  result: GameResult;
  allQuestions: QuizQuestion[];
  bookmarkedIds: string[];
  onPlayAgain: () => void;
  onRetryWrongs: (wrongQuestions: QuizQuestion[]) => void;
  onGoHome: () => void;
  onToggleBookmarkState: (questionId: string) => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({
  result,
  allQuestions,
  bookmarkedIds,
  onPlayAgain,
  onRetryWrongs,
  onGoHome,
  onToggleBookmarkState,
}) => {
  const [copied, setCopied] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const tier = calculateTier(result.score, result.mode);

  // Trigger fanfare and confetti for good scores
  useEffect(() => {
    if (result.score >= 70) {
      sound.playFanfare();
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
    }
  }, [result.score]);

  // Find question objects for the answers log
  const questionMap = new Map<string, QuizQuestion>(
    allQuestions.map((q) => [q.id, q])
  );
  const wrongQuestions = result.answers
    .filter((a) => !a.isCorrect)
    .map((a) => questionMap.get(a.questionId))
    .filter((q): q is QuizQuestion => q !== undefined);

  const handleShare = () => {
    sound.playTick();
    const modeName =
      result.mode === 'daily'
        ? '오늘의 데일리 상식'
        : result.mode === 'speed'
        ? '15초 스피드런'
        : result.mode === 'survival'
        ? '무한 서바이벌'
        : '분야별 상식 마스터';

    const text = `[20대 상식 퀴즈 - ${modeName}]\n` +
      `🏆 내 칭호: ${tier.tierEmoji} ${tier.tierTitle}\n` +
      `📊 점수: ${result.score}점 (${result.correctCount}/${result.total} 정답)\n` +
      `🔥 최고 연속 정답: ${result.maxStreak}회\n` +
      `20대 필수 생존 상식, 지금 도전해보세요!`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleBookmark = (qId: string) => {
    toggleBookmark(qId);
    onToggleBookmarkState(qId);
    sound.playTick();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Main Score & Tier Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 text-center shadow-lg">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="inline-flex text-5xl sm:text-6xl animate-bounce">
            {tier.tierEmoji}
          </div>

          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/60">
              상식 진단 결과
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white pt-1">
              {tier.tierTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto font-medium leading-relaxed">
              {tier.tierDesc}
            </p>
          </div>

          {/* Big Score Display */}
          <div className="py-2">
            <div className="text-5xl sm:text-6xl font-black tracking-tight text-indigo-600 dark:text-indigo-400">
              {result.score}
              <span className="text-2xl sm:text-3xl text-slate-400 font-bold ml-1">
                점
              </span>
            </div>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">
              총 {result.total}문제 중 {result.correctCount}문제 정답
            </p>
          </div>

          {/* Quick Stat Badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-center gap-1 text-slate-400 dark:text-slate-500 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="text-[11px] font-semibold">정답률</span>
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">
                {result.score}%
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-center gap-1 text-slate-400 dark:text-slate-500 mb-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[11px] font-semibold">최고 스트릭</span>
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">
                {result.maxStreak}연속
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-center gap-1 text-slate-400 dark:text-slate-500 mb-1">
                <Clock className="w-3.5 h-3.5 text-blue-500" />
                <span className="text-[11px] font-semibold">소요 시간</span>
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">
                {result.timeTakenSec}초
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {wrongQuestions.length > 0 ? (
          <button
            id="btn-result-retry-wrong"
            onClick={() => onRetryWrongs(wrongQuestions)}
            className="py-3.5 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-rose-600/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>틀린 문제만 다시 풀기 ({wrongQuestions.length}개)</span>
          </button>
        ) : (
          <button
            id="btn-result-play-again"
            onClick={onPlayAgain}
            className="py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>한 번 더 도전하기</span>
          </button>
        )}

        <button
          id="btn-result-share"
          onClick={handleShare}
          className="py-3.5 px-4 rounded-2xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
              <span>결과가 복사되었습니다!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>결과 친구에게 공유하기</span>
            </>
          )}
        </button>
      </div>

      {/* Secondary Buttons */}
      <div className="flex items-center justify-between px-1">
        <button
          id="btn-result-gohome"
          onClick={onGoHome}
          className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center gap-1.5 py-1 px-2 rounded-lg transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>홈으로 돌아가기</span>
        </button>

        {wrongQuestions.length > 0 && (
          <button
            id="btn-result-again-all"
            onClick={onPlayAgain}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 py-1 px-2"
          >
            <span>전체 문제 다시 풀기</span>
          </button>
        )}
      </div>

      {/* Detailed Question Review List */}
      <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/80 pb-3">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <span>이번 퀴즈 상세 복습</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              {result.answers.length}문항
            </span>
          </h3>
          <span className="text-xs text-slate-400">클릭하여 해설 확인</span>
        </div>

        <div className="space-y-3">
          {result.answers.map((ans, idx) => {
            const q = questionMap.get(ans.questionId);
            if (!q) return null;

            const isExpanded = expandedId === q.id;
            const isBookmarked = bookmarkedIds.includes(q.id);
            const cat = CATEGORIES.find((c) => c.id === q.category);

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-700/70 overflow-hidden transition-colors"
              >
                {/* Header Row */}
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : q.id)
                  }
                  className="w-full p-4 flex items-center justify-between text-left gap-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 shrink-0">
                      {ans.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-500" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            cat?.bgColor || 'bg-slate-100'
                          } ${cat?.color || 'text-slate-600'}`}
                        >
                          {cat?.name}
                        </span>
                        <span className="text-xs text-slate-400">Q{idx + 1}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {q.question}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookmark(q.id);
                      }}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isBookmarked
                          ? 'text-amber-500'
                          : 'text-slate-300 dark:text-slate-600 hover:text-slate-500'
                      }`}
                      title={isBookmarked ? '북마크 해제' : '북마크 저장'}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`}
                      />
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Collapsible Content */}
                {isExpanded && (
                  <div className="p-4 bg-slate-50/80 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-700/60 space-y-3 text-xs sm:text-sm">
                    {/* User selection vs Correct Answer */}
                    <div className="space-y-1.5">
                      <div className="text-slate-600 dark:text-slate-300">
                        <span className="font-bold text-slate-500">내가 고른 답: </span>
                        <span
                          className={
                            ans.isCorrect
                              ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                              : 'text-rose-600 dark:text-rose-400 font-bold line-through'
                          }
                        >
                          {ans.selectedIndex === -1
                            ? '시간 초과로 미응답'
                            : q.options[ans.selectedIndex]}
                        </span>
                      </div>
                      {!ans.isCorrect && (
                        <div className="text-slate-800 dark:text-slate-200">
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            정답:{' '}
                          </span>
                          <span className="font-bold">
                            {q.options[q.correctIndex]}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Explanation */}
                    <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      {q.explanation}
                    </div>

                    {/* 20s Practical Tip */}
                    <div className="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 leading-relaxed">
                      <span className="font-bold text-amber-800 dark:text-amber-300 block mb-1">
                        💡 20대 실전 꿀팁
                      </span>
                      {q.tip20s}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
