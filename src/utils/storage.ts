import { GameResult, QuizCategory, UserStats } from '../types';

const STATS_KEY = 'quiz_20s_user_stats';

const DEFAULT_STATS: UserStats = {
  totalPlayed: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreak: 0,
  currentStreak: 0,
  lastPlayedDate: '',
  dailyStreak: 0,
  categoryStats: {
    finance: { total: 0, correct: 0 },
    career: { total: 0, correct: 0 },
    living: { total: 0, correct: 0 },
    trend: { total: 0, correct: 0 },
    society: { total: 0, correct: 0 },
    culture: { total: 0, correct: 0 },
  },
  bookmarkedIds: [],
  wrongNotesIds: [],
};

export function loadUserStats(): UserStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATS,
      ...parsed,
      categoryStats: {
        ...DEFAULT_STATS.categoryStats,
        ...(parsed.categoryStats || {}),
      },
    };
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveUserStats(stats: UserStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats to localStorage', e);
  }
}

export function recordGameResult(
  result: GameResult,
  questionCategories: Record<string, QuizCategory>
): UserStats {
  const current = loadUserStats();
  const today = new Date().toISOString().slice(0, 10);

  // Calculate daily streak
  let newDailyStreak = current.dailyStreak;
  if (result.mode === 'daily') {
    if (current.lastPlayedDate === today) {
      // already played today
    } else {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (current.lastPlayedDate === yesterday) {
        newDailyStreak += 1;
      } else {
        newDailyStreak = 1;
      }
    }
  }

  // Update category stats
  const newCatStats = { ...current.categoryStats };
  const wrongIdsToAdd: string[] = [];

  result.answers.forEach((ans) => {
    const cat = questionCategories[ans.questionId];
    if (cat && newCatStats[cat]) {
      newCatStats[cat].total += 1;
      if (ans.isCorrect) {
        newCatStats[cat].correct += 1;
      }
    }
    if (!ans.isCorrect) {
      wrongIdsToAdd.push(ans.questionId);
    }
  });

  // Unique wrong notes
  const updatedWrongNotes = Array.from(
    new Set([...wrongIdsToAdd, ...current.wrongNotesIds])
  );

  const updated: UserStats = {
    ...current,
    totalPlayed: current.totalPlayed + 1,
    totalCorrect: current.totalCorrect + result.correctCount,
    totalAnswered: current.totalAnswered + result.total,
    bestStreak: Math.max(current.bestStreak, result.maxStreak),
    currentStreak: result.maxStreak,
    lastPlayedDate: today,
    dailyStreak: newDailyStreak,
    categoryStats: newCatStats,
    wrongNotesIds: updatedWrongNotes,
  };

  saveUserStats(updated);
  return updated;
}

export function toggleBookmark(questionId: string): boolean {
  const stats = loadUserStats();
  const exists = stats.bookmarkedIds.includes(questionId);
  const nextBookmarks = exists
    ? stats.bookmarkedIds.filter((id) => id !== questionId)
    : [...stats.bookmarkedIds, questionId];

  saveUserStats({
    ...stats,
    bookmarkedIds: nextBookmarks,
  });
  return !exists;
}

export function removeWrongNote(questionId: string): void {
  const stats = loadUserStats();
  saveUserStats({
    ...stats,
    wrongNotesIds: stats.wrongNotesIds.filter((id) => id !== questionId),
  });
}

export function clearAllWrongNotes(): void {
  const stats = loadUserStats();
  saveUserStats({
    ...stats,
    wrongNotesIds: [],
  });
}
