import React from 'react';
import {
  Volume2,
  VolumeX,
  Flame,
  BookMarked,
  BarChart3,
  Moon,
  Sun,
  Sparkles,
} from 'lucide-react';
import { sound } from '../utils/sound';

interface HeaderProps {
  streak: number;
  wrongCount: number;
  bookmarkCount: number;
  onOpenReview: (tab?: 'wrong' | 'bookmark') => void;
  onOpenStats: () => void;
  onGoHome: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  streak,
  wrongCount,
  bookmarkCount,
  onOpenReview,
  onOpenStats,
  onGoHome,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [isMuted, setIsMuted] = React.useState(sound.getIsMuted());

  const handleToggleSound = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      sound.playTick();
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo & Title */}
        <button
          id="btn-logo-home"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left group transition-transform active:scale-95"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                20대 상식퀴즈
              </span>
              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                실전
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 -mt-0.5 font-medium">
              재테크 · 취업 · 자취 꿀팁
            </p>
          </div>
        </button>

        {/* Right side controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Daily Streak Badge */}
          {streak > 0 && (
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-400 text-xs font-bold"
              title={`${streak}일 연속 학습 중!`}
            >
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500 animate-pulse" />
              <span>{streak}일 연속</span>
            </div>
          )}

          {/* Sound Toggle */}
          <button
            id="btn-toggle-sound"
            onClick={handleToggleSound}
            aria-label={isMuted ? '음소거 해제' : '음소거'}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-slate-400" />
            ) : (
              <Volume2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            )}
          </button>

          {/* Review / Wrong Notes & Bookmarks */}
          <button
            id="btn-open-review"
            onClick={() => onOpenReview('wrong')}
            aria-label="오답노트 및 북마크"
            className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="오답 노트 & 북마크"
          >
            <BookMarked className="w-5 h-5" />
            {(wrongCount > 0 || bookmarkCount > 0) && (
              <span className="absolute 1 top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
            )}
          </button>

          {/* Stats Button */}
          <button
            id="btn-open-stats"
            onClick={onOpenStats}
            aria-label="통계 및 상식 진단"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="상식 레벨 & 통계"
          >
            <BarChart3 className="w-5 h-5" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            id="btn-toggle-darkmode"
            onClick={onToggleDarkMode}
            aria-label="다크 모드 전환"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
