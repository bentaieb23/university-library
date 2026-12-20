import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';

interface QuizViewProps {
  bestScore: number | null;
  onSaveScore: (score: number) => void;
}

type DiffFilter = 'all' | 'أساسي' | 'متوسط' | 'فخ امتحاني';

export function QuizView({ bestScore, onSaveScore }: QuizViewProps) {
  const [filter, setFilter] = useState<DiffFilter>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = useMemo(() => {
    if (filter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.difficulty === filter);
  }, [filter]);

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleFinish = () => {
    setSubmitted(true);
    if (filter === 'all') {
      const pct = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
      if (bestScore === null || pct > bestScore) {
        onSaveScore(pct);
      }
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="pb-6 border-b border-[#E2DDD3] dark:border-[#2E2A24] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs text-[#78716C] dark:text-[#A8A29E] mb-2">
            <span>التقييم الذاتي</span>
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{QUIZ_QUESTIONS.length} سؤالاً مدقَّقًا</span>
            {bestScore !== null && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums text-[#14532D] dark:text-[#86EFAC]">
                  أعلى نتيجة محفوظة: {bestScore}%
                </span>
              </>
            )}
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F5F0E6]">
            اختبار المراجعة والفخاخ الامتحانية
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E]">
            أسئلة اختيار من متعدد مستخلصة من التصحيحات العلمية والنصوص الحاسمة في القانون المدني الجزائري.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-[#D6CEBE] dark:border-[#3D3730] bg-[#FFFFFF] dark:bg-[#1C1A17] text-[#44403C] dark:text-[#D6D3D1] hover:bg-[#EBE6DF]/60 dark:hover:bg-[#292524] cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>إعادة الاختبار</span>
        </button>
      </header>

      {/* Filter & Progress Row */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-[#EBE6DF]/80 dark:bg-[#24211D]"
          role="tablist"
          aria-label="تصفية مستوى الأسئلة"
        >
          {(['all', 'أساسي', 'متوسط', 'فخ امتحاني'] as DiffFilter[]).map((d) => {
            const active = filter === d;
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(d);
                  setSubmitted(false);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] dark:bg-[#1C1A17] text-[#14532D] dark:text-[#86EFAC] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#EDE8DF]'
                }`}
              >
                {d === 'all' ? 'الكل' : d}
              </button>
            );
          })}
        </div>

        <div className="text-xs text-[#78716C] dark:text-[#A8A29E] tabular-nums">
          أجبت عن {answeredCount} من {questions.length}
        </div>
      </div>

      {/* Results Banner */}
      {submitted && (
        <div className="mt-6 rounded-lg border border-[#14532D]/40 dark:border-[#86EFAC]/40 bg-[#FBF9F5] dark:bg-[#1A1815] p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#78716C] dark:text-[#A8A29E] mb-1">نتيجة التقييم</div>
            <p className="font-editorial text-2xl font-bold text-[#1C1917] dark:text-[#F5F0E6] tabular-nums">
              {correctCount} إجابة صحيحة من أصل {questions.length} ({Math.round((correctCount / questions.length) * 100)}%)
            </p>
          </div>
          <p className="text-sm text-[#44403C] dark:text-[#D6D3D1] max-w-md">
            {correctCount === questions.length
              ? 'إتقان كامل لجميع النصوص والتصحيحات المنهجية.'
              : 'راجع التعليل القانوني أسفل كل سؤال غير صحيح لتثبيت السند التشريعي الدقيق.'}
          </p>
        </div>
      )}

      {/* Questions */}
      <div className="mt-6 space-y-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const hasPicked = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          const showFeedback = submitted || hasPicked;

          return (
            <article
              key={q.id}
              className="rounded-lg border border-[#D6CEBE] dark:border-[#3D3730] bg-[#FFFFFF] dark:bg-[#1C1A17] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#A8A29E] mb-2">
                <span className="tabular-nums">
                  السؤال {idx + 1} · {q.difficulty}
                </span>
                <span>{q.articleRef}</span>
              </div>

              <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug text-[#1C1917] dark:text-[#F5F0E6] mb-4">
                {q.question}
              </h2>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const rightOption = optIdx === q.correctIndex;

                  let style =
                    'border-[#E2DDD3] dark:border-[#2E2A24] bg-[#FBF9F5] dark:bg-[#171512] text-[#292524] dark:text-[#E7E5E4] hover:border-[#14532D]/50';

                  if (showFeedback) {
                    if (rightOption) {
                      style =
                        'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#86EFAC] dark:bg-[#86EFAC]/10 dark:text-[#BBF7D0] font-medium';
                    } else if (chosen && !rightOption) {
                      style =
                        'border-[#991B1B] bg-[#991B1B]/10 text-[#991B1B] dark:border-[#FCA5A5] dark:bg-[#FCA5A5]/10 dark:text-[#FECACA]';
                    }
                  } else if (chosen) {
                    style = 'border-[#14532D] bg-[#14532D]/10 text-[#14532D]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(q.id, optIdx)}
                      disabled={submitted}
                      className={`w-full text-right px-4 py-3 text-sm leading-6 rounded-md border transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span>{opt}</span>
                      {showFeedback && rightOption && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#14532D] dark:text-[#86EFAC]" aria-hidden="true" />
                      )}
                      {showFeedback && chosen && !rightOption && (
                        <XCircle className="w-4 h-4 shrink-0 text-[#991B1B] dark:text-[#FCA5A5]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {showFeedback && (
                <div className="mt-4 pt-3 border-t border-[#EBE6DF] dark:border-[#2E2A24] text-sm leading-7 text-[#44403C] dark:text-[#D6D3D1]">
                  <strong
                    className={`font-semibold ${
                      isCorrect ? 'text-[#14532D] dark:text-[#86EFAC]' : 'text-[#78350F] dark:text-[#FCD34D]'
                    }`}
                  >
                    {isCorrect ? 'إجابة صحيحة — ' : 'التعليل القانوني — '}
                  </strong>
                  <span>{q.explanation}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {!submitted && questions.length > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleFinish}
            className="px-6 py-2.5 text-sm font-medium rounded-md bg-[#14532D] text-[#FBF9F5] hover:bg-[#0F3F22] dark:bg-[#166534] dark:hover:bg-[#15803D] transition-colors cursor-pointer"
          >
            اعتماد النتيجة وحفظ أفضل علامة
          </button>
        </div>
      )}
    </div>
  );
}
