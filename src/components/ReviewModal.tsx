import React, { useState } from 'react';
import {
  X,
  BookMarked,
  AlertCircle,
  Bookmark,
  Trash2,
  CheckCircle2,
  Play,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { CATEGORIES } from '../data/questions';
import { QuizCategory, QuizQuestion } from '../types';
import { sound } from '../utils/sound';
import {
  clearAllWrongNotes,
  removeWrongNote,
  toggleBookmark,
} from '../utils/storage';

interface ReviewModalProps {
  isOpen: boolean;
  initialTab?: 'wrong' | 'bookmark';
  allQuestions: QuizQuestion[];
  wrongQuestionIds: string[];
  bookmarkedIds: string[];
  onClose: () => void;
  onStartQuizWithQuestions: (questions: QuizQuestion[]) => void;
  onRefreshData: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  initialTab = 'wrong',
  allQuestions,
  wrongQuestionIds,
  bookmarkedIds,
  onClose,
  onStartQuizWithQuestions,
  onRefreshData,
}) => {
  const [activeTab, setActiveTab] = useState<'wrong' | 'bookmark'>(initialTab);
  const [selectedCat, setSelectedCat] = useState<QuizCategory | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  const questionMap = new Map<string, QuizQuestion>(
    allQuestions.map((q) => [q.id, q])
  );

  const targetIds = activeTab === 'wrong' ? wrongQuestionIds : bookmarkedIds;
  const filteredQuestions = targetIds
    .map((id) => questionMap.get(id))
    .filter((q): q is QuizQuestion => q !== undefined)
    .filter((q) => selectedCat === 'all' || q.category === selectedCat);

  const handleRemoveWrong = (qId: string) => {
    removeWrongNote(qId);
    onRefreshData();
    sound.playTick();
  };

  const handleToggleBookmark = (qId: string) => {
    toggleBookmark(qId);
    onRefreshData();
    sound.playTick();
  };

  const handleClearAllWrong = () => {
    if (window.confirm('오답 노트를 모두 비우시겠습니까?')) {
      clearAllWrongNotes();
      onRefreshData();
      sound.playTick();
    }
  };

  const handleStartReviewQuiz = () => {
    if (filteredQuestions.length === 0) return;
    sound.playTick();
    onStartQuizWithQuestions(filteredQuestions);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                복습 및 저장소
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                틀린 문제 복습과 북마크한 꿀팁 모아보기
              </p>
            </div>
          </div>

          <button
            id="btn-close-review"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="px-5 sm:px-6 pt-4 shrink-0">
          <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-1">
            <button
              id="btn-tab-wrong"
              onClick={() => {
                setActiveTab('wrong');
                sound.playTick();
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'wrong'
                  ? 'bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              <span>오답 노트 ({wrongQuestionIds.length})</span>
            </button>

            <button
              id="btn-tab-bookmark"
              onClick={() => {
                setActiveTab('bookmark');
                sound.playTick();
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                activeTab === 'bookmark'
                  ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>북마크 ({bookmarkedIds.length})</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-3 no-scrollbar text-xs">
            <button
              onClick={() => setSelectedCat('all')}
              className={`px-3 py-1.5 rounded-full font-bold transition-colors shrink-0 ${
                selectedCat === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              전체 ({targetIds.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = targetIds.filter(
                (id) => questionMap.get(id)?.category === cat.id
              ).length;
              if (count === 0 && selectedCat !== cat.id) return null;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`px-3 py-1.5 rounded-full font-semibold transition-colors shrink-0 ${
                    selectedCat === cat.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-2 space-y-3">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {activeTab === 'wrong'
                    ? '틀린 문제가 없습니다!'
                    : '저장된 북마크가 없습니다.'}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {activeTab === 'wrong'
                    ? '퀴즈를 풀며 헷갈렸던 문제들이 여기에 자동으로 모입니다.'
                    : '퀴즈 풀이 중 북마크 아이콘(★)을 눌러 유용한 상식을 저장하세요.'}
                </p>
              </div>
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const isExpanded = expandedId === q.id;
              const cat = CATEGORIES.find((c) => c.id === q.category);
              const isBookmarked = bookmarkedIds.includes(q.id);

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm"
                >
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="p-4 cursor-pointer flex items-start justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            cat?.bgColor || 'bg-slate-100'
                          } ${cat?.color || 'text-slate-600'}`}
                        >
                          {cat?.name}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          정답: {q.options[q.correctIndex]}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {q.question}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 pt-0.5">
                      {activeTab === 'wrong' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveWrong(q.id);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                          title="오답 노트에서 삭제"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleBookmark(q.id);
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
                  </div>

                  {isExpanded && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
                      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                        {q.explanation}
                      </div>

                      <div className="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200">
                        <div className="flex items-center gap-1 font-bold text-amber-800 dark:text-amber-300 mb-1">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>💡 20대 실전 꿀팁</span>
                        </div>
                        {q.tip20s}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-slate-50 dark:bg-slate-900/80">
          {activeTab === 'wrong' && wrongQuestionIds.length > 0 && (
            <button
              onClick={handleClearAllWrong}
              className="text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors"
            >
              오답 전체 비우기
            </button>
          )}

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              닫기
            </button>
            {filteredQuestions.length > 0 && (
              <button
                id="btn-start-review-quiz"
                onClick={handleStartReviewQuiz}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>이 목록으로 복습 퀴즈 ({filteredQuestions.length}개)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
