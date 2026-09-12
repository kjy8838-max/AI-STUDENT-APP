import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Clock,
  Heart,
  Flame,
  CheckCircle2,
  XCircle,
  Bookmark,
  ArrowRight,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { CATEGORIES } from '../data/questions';
import { GameMode, GameResult, QuizCategory, QuizQuestion } from '../types';
import { sound } from '../utils/sound';
import { toggleBookmark } from '../utils/storage';

interface QuizPlayProps {
  mode: GameMode;
  category?: QuizCategory;
  questions: QuizQuestion[];
  bookmarkedIds: string[];
  onFinish: (result: GameResult) => void;
  onExit: () => void;
  onToggleBookmarkState: (questionId: string) => void;
}

export const QuizPlay: React.FC<QuizPlayProps> = ({
  mode,
  category,
  questions,
  bookmarkedIds,
  onFinish,
  onExit,
  onToggleBookmarkState,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Speed run timer
  const SPEED_TIME_LIMIT = 15;
  const [timeLeft, setTimeLeft] = useState<number>(SPEED_TIME_LIMIT);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Survival lives
  const [lives, setLives] = useState(3);

  // Streak tracking
  const [currentStreak, setCurrentStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  // Result records
  const [answersLog, setAnswersLog] = useState<
    {
      questionId: string;
      selectedIndex: number;
      isCorrect: boolean;
      timeSpentSec: number;
    }[]
  >([]);

  const questionStartTimeRef = useRef<number>(Date.now());
  const gameStartTimeRef = useRef<number>(Date.now());

  const currentQuestion = questions[currentIndex];
  const catMeta = CATEGORIES.find((c) => c.id === currentQuestion?.category);
  const isBookmarked = currentQuestion
    ? bookmarkedIds.includes(currentQuestion.id)
    : false;

  // Handle timer for speed mode
  useEffect(() => {
    if (mode !== 'speed' || isAnswered || !currentQuestion) return;

    setTimeLeft(SPEED_TIME_LIMIT);
    questionStartTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeOut();
          return 0;
        }
        if (prev <= 4) {
          sound.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isAnswered, mode]);

  const handleTimeOut = () => {
    if (isAnswered) return;
    // Time out treated as wrong
    sound.playWrong();
    setIsAnswered(true);
    setSelectedAnswer(-1); // -1 signifies timeout
    setCurrentStreak(0);

    const timeSpent = SPEED_TIME_LIMIT;
    setAnswersLog((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: -1,
        isCorrect: false,
        timeSpentSec: timeSpent,
      },
    ]);
  };

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const timeSpent = Math.max(
      1,
      Math.round((Date.now() - questionStartTimeRef.current) / 1000)
    );
    const isCorrect = index === currentQuestion.correctIndex;

    setSelectedAnswer(index);
    setIsAnswered(true);

    if (isCorrect) {
      sound.playCorrect();
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > maxStreak) {
        setMaxStreak(newStreak);
      }
    } else {
      sound.playWrong();
      setCurrentStreak(0);
      if (mode === 'survival') {
        setLives((prev) => Math.max(0, prev - 1));
      }
    }

    setAnswersLog((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: index,
        isCorrect,
        timeSpentSec: timeSpent,
      },
    ]);
  };

  const handleNext = () => {
    sound.playTick();
    // Check if survival is dead
    const currentIsCorrect = selectedAnswer === currentQuestion.correctIndex;
    const nextLives =
      mode === 'survival' && !currentIsCorrect ? lives - 1 : lives;

    const isLastQuestion = currentIndex + 1 >= questions.length;
    const isSurvivalOver = mode === 'survival' && (lives <= 0 || nextLives <= 0);

    if (isLastQuestion || isSurvivalOver) {
      completeQuiz();
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setIsAnswered(false);
    questionStartTimeRef.current = Date.now();
  };

  const completeQuiz = () => {
    const totalTimeSec = Math.max(
      1,
      Math.round((Date.now() - gameStartTimeRef.current) / 1000)
    );
    const correctCount = answersLog.filter((a) => a.isCorrect).length;
    const total = answersLog.length;
    const score = Math.round((correctCount / Math.max(1, total)) * 100);

    onFinish({
      score,
      total,
      correctCount,
      incorrectCount: total - correctCount,
      maxStreak,
      timeTakenSec: totalTimeSec,
      mode,
      category,
      date: new Date().toISOString(),
      answers: answersLog,
      tierTitle: '',
      tierEmoji: '',
      tierDesc: '',
    });
  };

  const handleBookmarkToggle = () => {
    if (!currentQuestion) return;
    toggleBookmark(currentQuestion.id);
    onToggleBookmarkState(currentQuestion.id);
    sound.playTick();
  };

  if (!currentQuestion) return null;

  const progressPercent = Math.round(
    ((currentIndex + 1) / questions.length) * 100
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top HUD Bar */}
      <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              id="btn-quiz-exit"
              onClick={onExit}
              className="p-1.5 -ml-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 rounded-lg transition-colors"
              title="퀴즈 종료"
            >
              <X className="w-5 h-5" />
            </button>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                catMeta?.bgColor || 'bg-slate-100'
              } ${catMeta?.color || 'text-slate-700'}`}
            >
              {catMeta?.name || '일반 상식'}
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Q{currentIndex + 1} / {mode === 'survival' ? '무한' : questions.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Streak flame */}
            {currentStreak >= 2 && (
              <div className="flex items-center gap-1 text-xs font-black text-amber-500 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded-full animate-bounce">
                <Flame className="w-3.5 h-3.5 fill-amber-500" />
                <span>{currentStreak}연속</span>
              </div>
            )}

            {/* Survival Lives */}
            {mode === 'survival' && (
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((heartIndex) => (
                  <Heart
                    key={heartIndex}
                    className={`w-5 h-5 transition-all ${
                      heartIndex <= lives
                        ? 'fill-rose-500 text-rose-500 scale-100'
                        : 'text-slate-300 dark:text-slate-600 scale-75'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Speed Run Timer */}
            {mode === 'speed' && (
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-colors ${
                  timeLeft <= 5
                    ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 animate-pulse'
                    : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{timeLeft}초</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-700/60 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white dark:bg-slate-800/95 rounded-3xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              난이도:{' '}
              {currentQuestion.difficulty === 'easy'
                ? '기초 상식'
                : currentQuestion.difficulty === 'medium'
                ? '실전 상식'
                : '심화 상식'}
            </span>
            <button
              id="btn-quiz-bookmark"
              onClick={handleBookmarkToggle}
              className={`p-1.5 rounded-lg transition-colors ${
                isBookmarked
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
              title={isBookmarked ? '북마크 해제' : '북마크 저장'}
            >
              <Bookmark
                className={`w-5 h-5 ${isBookmarked ? 'fill-amber-500' : ''}`}
              />
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
            {currentQuestion.question}
          </h2>
        </div>

        {/* 4 Choices */}
        <div className="space-y-3 pt-2">
          {currentQuestion.options.map((option, idx) => {
            const isChosen = selectedAnswer === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let buttonStyle =
              'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-700/40 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800';

            if (isAnswered) {
              if (isCorrectOption) {
                buttonStyle =
                  'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold ring-2 ring-emerald-500/20';
              } else if (isChosen && !isCorrectOption) {
                buttonStyle =
                  'border-rose-500 bg-rose-50/80 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 font-bold ring-2 ring-rose-500/20';
              } else {
                buttonStyle =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-slate-400 dark:text-slate-500 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                id={`btn-opt-${idx}`}
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                className={`w-full text-left p-4 sm:p-4.5 rounded-2xl border transition-all flex items-center justify-between text-sm sm:text-base ${buttonStyle} active:scale-[0.99]`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isAnswered && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isChosen
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-medium leading-relaxed">{option}</span>
                </div>

                {isAnswered && (
                  <div className="shrink-0 ml-2">
                    {isCorrectOption && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    )}
                    {isChosen && !isCorrectOption && (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Answer Explanation & 20s Tip Card */}
        {isAnswered && (
          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700/80 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Result Header */}
            <div className="flex items-center gap-2">
              {selectedAnswer === currentQuestion.correctIndex ? (
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-extrabold text-base">
                  <Sparkles className="w-5 h-5" />
                  <span>정답입니다! 완벽해요 👏</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-extrabold text-base">
                  <XCircle className="w-5 h-5" />
                  <span>
                    {selectedAnswer === -1
                      ? '시간 초과! 정답을 확인하세요.'
                      : '아쉽네요! 정답을 확인해 보세요.'}
                  </span>
                </div>
              )}
            </div>

            {/* Explanation text */}
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              {currentQuestion.explanation}
            </p>

            {/* 20s Practical Life Tip */}
            <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/90 dark:border-amber-900/60 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 fill-amber-500/20" />
                <span>💡 20대 실전 꿀팁!</span>
              </div>
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
                {currentQuestion.tip20s}
              </p>
            </div>

            {/* Next Button */}
            <div className="pt-2">
              <button
                id="btn-quiz-next"
                onClick={handleNext}
                className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 transition-all"
              >
                <span>
                  {currentIndex + 1 >= questions.length ||
                  (mode === 'survival' && lives <= (selectedAnswer === currentQuestion.correctIndex ? 0 : 1))
                    ? '결과 확인하기'
                    : '다음 문제 풀기'}
                </span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
