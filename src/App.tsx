import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ModeSelector } from './components/ModeSelector';
import { QuizPlay } from './components/QuizPlay';
import { QuizResult } from './components/QuizResult';
import { ReviewModal } from './components/ReviewModal';
import { StatsModal } from './components/StatsModal';
import { QUIZ_QUESTIONS, getQuestionsForGame } from './data/questions';
import { GameMode, GameResult, QuizCategory, QuizQuestion, UserStats } from './types';
import { loadUserStats, recordGameResult } from './utils/storage';

type AppScreen = 'home' | 'play' | 'result';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [mode, setMode] = useState<GameMode>('daily');
  const [category, setCategory] = useState<QuizCategory | undefined>(undefined);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);

  const [stats, setStats] = useState<UserStats>(loadUserStats);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return (
      localStorage.getItem('quiz_theme') === 'dark' ||
      (!localStorage.getItem('quiz_theme') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    );
  });

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewTab, setReviewTab] = useState<'wrong' | 'bookmark'>('wrong');
  const [statsModalOpen, setStatsModalOpen] = useState(false);

  // Sync dark mode class with html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('quiz_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('quiz_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const refreshStats = () => {
    setStats(loadUserStats());
  };

  const handleStartMode = (selectedMode: GameMode, selectedCategory?: QuizCategory) => {
    setMode(selectedMode);
    setCategory(selectedCategory);

    const questions = getQuestionsForGame(selectedMode, selectedCategory);
    setActiveQuestions(questions);
    setScreen('play');
  };

  const handleStartCustomQuiz = (customQuestions: QuizQuestion[]) => {
    setReviewModalOpen(false);
    setMode('category');
    setActiveQuestions(customQuestions);
    setScreen('play');
  };

  const handleFinishQuiz = (result: GameResult) => {
    // Build category mapping for all questions
    const catMap: Record<string, QuizCategory> = {};
    QUIZ_QUESTIONS.forEach((q) => {
      catMap[q.id] = q.category;
    });

    const updatedStats = recordGameResult(result, catMap);
    setStats(updatedStats);
    setLastResult(result);
    setScreen('result');
  };

  const handlePlayAgain = () => {
    const questions = getQuestionsForGame(mode, category);
    setActiveQuestions(questions);
    setScreen('play');
  };

  const handleRetryWrongs = (wrongQuestions: QuizQuestion[]) => {
    setActiveQuestions(wrongQuestions);
    setScreen('play');
  };

  const handleGoHome = () => {
    setScreen('home');
  };

  const handleOpenReview = (tab: 'wrong' | 'bookmark' = 'wrong') => {
    setReviewTab(tab);
    setReviewModalOpen(true);
  };

  const handleToggleBookmarkState = (qId: string) => {
    refreshStats();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Header */}
      <Header
        streak={stats.dailyStreak}
        wrongCount={stats.wrongNotesIds.length}
        bookmarkCount={stats.bookmarkedIds.length}
        onOpenReview={handleOpenReview}
        onOpenStats={() => setStatsModalOpen(true)}
        onGoHome={handleGoHome}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8">
        {screen === 'home' && (
          <ModeSelector
            stats={stats}
            onSelectMode={handleStartMode}
            onOpenReview={handleOpenReview}
            onOpenStats={() => setStatsModalOpen(true)}
          />
        )}

        {screen === 'play' && (
          <QuizPlay
            mode={mode}
            category={category}
            questions={activeQuestions}
            bookmarkedIds={stats.bookmarkedIds}
            onFinish={handleFinishQuiz}
            onExit={handleGoHome}
            onToggleBookmarkState={handleToggleBookmarkState}
          />
        )}

        {screen === 'result' && lastResult && (
          <QuizResult
            result={lastResult}
            allQuestions={QUIZ_QUESTIONS}
            bookmarkedIds={stats.bookmarkedIds}
            onPlayAgain={handlePlayAgain}
            onRetryWrongs={handleRetryWrongs}
            onGoHome={handleGoHome}
            onToggleBookmarkState={handleToggleBookmarkState}
          />
        )}
      </main>

      {/* Review Modal (Wrong notes & bookmarks) */}
      <ReviewModal
        isOpen={reviewModalOpen}
        initialTab={reviewTab}
        allQuestions={QUIZ_QUESTIONS}
        wrongQuestionIds={stats.wrongNotesIds}
        bookmarkedIds={stats.bookmarkedIds}
        onClose={() => setReviewModalOpen(false)}
        onStartQuizWithQuestions={handleStartCustomQuiz}
        onRefreshData={refreshStats}
      />

      {/* Stats Modal */}
      <StatsModal
        isOpen={statsModalOpen}
        stats={stats}
        onClose={() => setStatsModalOpen(false)}
      />

      {/* Simple Footer */}
      <footer className="w-full py-6 border-t border-slate-200/80 dark:border-slate-800/80 text-center text-xs text-slate-400 dark:text-slate-500">
        <p className="font-medium">
          20대 상식 퀴즈 · 사회초년생과 청년을 위한 필수 실전 상식 가이드
        </p>
      </footer>
    </div>
  );
}
