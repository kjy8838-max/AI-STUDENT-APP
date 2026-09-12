export type QuizCategory =
  | 'finance'
  | 'career'
  | 'living'
  | 'trend'
  | 'society'
  | 'culture';

export type GameMode = 'daily' | 'speed' | 'survival' | 'category';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tip20s: string;
  difficulty: Difficulty;
}

export interface GameResult {
  score: number;
  total: number;
  correctCount: number;
  incorrectCount: number;
  maxStreak: number;
  timeTakenSec: number;
  mode: GameMode;
  category?: QuizCategory;
  date: string;
  answers: {
    questionId: string;
    selectedIndex: number;
    isCorrect: boolean;
    timeSpentSec: number;
  }[];
  tierTitle: string;
  tierEmoji: string;
  tierDesc: string;
}

export interface UserStats {
  totalPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
  currentStreak: number;
  lastPlayedDate: string;
  dailyStreak: number;
  categoryStats: Record<QuizCategory, { total: number; correct: number }>;
  bookmarkedIds: string[];
  wrongNotesIds: string[];
}
