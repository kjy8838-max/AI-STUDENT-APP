import React from 'react';
import {
  Calendar,
  Zap,
  Heart,
  Layers,
  ChevronRight,
  Sparkles,
  Trophy,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { CATEGORIES } from '../data/questions';
import { GameMode, QuizCategory, UserStats } from '../types';
import { sound } from '../utils/sound';

interface ModeSelectorProps {
  stats: UserStats;
  onSelectMode: (mode: GameMode, category?: QuizCategory) => void;
  onOpenReview: (tab?: 'wrong' | 'bookmark') => void;
  onOpenStats: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  stats,
  onSelectMode,
  onOpenReview,
  onOpenStats,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<QuizCategory>('finance');

  const today = new Date().toISOString().slice(0, 10);
  const playedDailyToday = stats.lastPlayedDate === today && stats.dailyStreak > 0;

  const winRate =
    stats.totalAnswered > 0
      ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
      : 0;

  const handleModeClick = (mode: GameMode, category?: QuizCategory) => {
    sound.playTick();
    onSelectMode(mode, category);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Welcome Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 shadow-xl shadow-indigo-950/20">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-emerald-300 border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              <span>대한민국 20대 필수 생존 지식</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              사회초년생 · 대학생을 위한
              <br className="hidden sm:inline" /> 실전 상식 퀴즈
            </h1>
            <p className="text-sm text-indigo-200/90 max-w-md font-medium leading-relaxed">
              전세사기 예방법부터 연말정산 절세 꿀팁, 근로기준법, 최신 트렌드까지!
              하루 3분으로 스마트한 20대가 되어보세요.
            </p>
          </div>

          {/* Quick Summary Pill / Stats Mini Card */}
          <div className="flex sm:flex-col gap-3 shrink-0 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-4 text-center">
            <button
              id="btn-hero-stats"
              onClick={onOpenStats}
              className="flex-1 sm:flex-initial text-left sm:text-center group transition-transform hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between sm:justify-center gap-2 mb-1">
                <span className="text-xs text-indigo-200 font-medium">누적 정답률</span>
                <Trophy className="w-4 h-4 text-amber-300" />
              </div>
              <div className="text-2xl font-black tracking-tight text-white">
                {winRate}%
              </div>
              <div className="text-[11px] text-indigo-300 font-medium mt-0.5">
                총 {stats.totalAnswered}문제 완료
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Game Modes Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>도전 모드 선택</span>
          </h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            원하는 스타일로 즐겨보세요
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1. Daily Quiz */}
          <button
            id="btn-mode-daily"
            onClick={() => handleModeClick('daily')}
            className="relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-indigo-400 dark:hover:border-indigo-500 transition-all text-left group"
          >
            <div className="flex items-start justify-between w-full mb-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/60 group-hover:scale-105 transition-transform">
                <Calendar className="w-5 h-5" />
              </div>
              {playedDailyToday ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 오늘 완료
                </span>
              ) : (
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
                  매일 갱신
                </span>
              )}
            </div>

            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                오늘의 데일리 상식
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed">
                하루 5문제로 꾸준히 채우는 핵심 상식! 연속 출석 스트릭을 이어가세요.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <span>5문제 · 부담 제로</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* 2. Speed Run */}
          <button
            id="btn-mode-speed"
            onClick={() => handleModeClick('speed')}
            className="relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-amber-400 dark:hover:border-amber-500 transition-all text-left group"
          >
            <div className="flex items-start justify-between w-full mb-3">
              <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-100 dark:border-amber-900/60 group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                15초 타이머
              </span>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                스피드런 10
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed">
                문제당 15초 카운트다운! 순발력과 상식을 시험하는 박진감 넘치는 10문항.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400">
              <span>10문제 · 타이머 레이스</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* 3. Survival Mode */}
          <button
            id="btn-mode-survival"
            onClick={() => handleModeClick('survival')}
            className="relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-rose-400 dark:hover:border-rose-500 transition-all text-left group"
          >
            <div className="flex items-start justify-between w-full mb-3">
              <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center border border-rose-100 dark:border-rose-900/60 group-hover:scale-105 transition-transform">
                <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
              </div>
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">
                라이프 3개
              </span>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                무한 서바이벌
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed">
                틀리면 하트가 깎입니다! 어디까지 버틸 수 있는지 당신의 한계에 도전하세요.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-rose-600 dark:text-rose-400">
              <span>무한 도전 · 최고 기록 경쟁</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </div>

      {/* Category Challenge Section */}
      <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              분야별 집중 공략
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            취약한 분야를 골라 마스터하세요
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const catStat = stats.categoryStats[cat.id] || { total: 0, correct: 0 };
            const catRate =
              catStat.total > 0
                ? Math.round((catStat.correct / catStat.total) * 100)
                : 0;

            return (
              <button
                key={cat.id}
                id={`btn-cat-${cat.id}`}
                onClick={() => {
                  sound.playTick();
                  setSelectedCategory(cat.id);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-indigo-600 dark:border-indigo-400 ring-2 ring-indigo-500/20 bg-indigo-50/50 dark:bg-indigo-950/30'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50/50 dark:bg-slate-900/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold ${cat.color}`}>
                    {cat.name}
                  </span>
                  {catStat.total > 0 && (
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {catRate}%
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>

        <button
          id="btn-start-category"
          onClick={() => handleModeClick('category', selectedCategory)}
          className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition-all"
        >
          <span>
            {CATEGORIES.find((c) => c.id === selectedCategory)?.name} 10문제 시작하기
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Action Footer / Wrong Notes shortcut */}
      {stats.wrongNotesIds.length > 0 && (
        <div className="flex items-center justify-between p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                복습할 오답이 {stats.wrongNotesIds.length}개 있어요!
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                틀렸던 문제를 다시 확인하고 실전 꿀팁을 내 것으로 만드세요.
              </div>
            </div>
          </div>
          <button
            id="btn-shortcut-wrong"
            onClick={() => onOpenReview('wrong')}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 text-xs font-bold border border-rose-200 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950 transition-colors shrink-0"
          >
            오답 노트 열기
          </button>
        </div>
      )}
    </div>
  );
};
