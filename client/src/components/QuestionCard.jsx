import { useState, useEffect, useRef } from 'react';
import katex from 'katex';

function renderMath(text) {
  if (!text) return '';
  // Replace display math $$...$$ and inline math $...$
  try {
    return text
      .replace(/\$\$(.+?)\$\$/gs, (_, expr) => {
        try { return katex.renderToString(expr, { displayMode: true, throwOnError: false }); }
        catch { return _; }
      })
      .replace(/\$(.+?)\$/g, (_, expr) => {
        try { return katex.renderToString(expr, { displayMode: false, throwOnError: false }); }
        catch { return _; }
      });
  } catch {
    return text;
  }
}

function MathText({ text, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && text) {
      ref.current.innerHTML = renderMath(text);
    }
  }, [text]);
  return <span ref={ref} className={className} />;
}

const DIFFICULTY_STYLE = {
  easy:   { bg: '#22c55e15', text: '#22c55e', label: 'Easy' },
  medium: { bg: '#f59e0b15', text: '#f59e0b', label: 'Medium' },
  hard:   { bg: '#ef444415', text: '#ef4444', label: 'Hard' },
};

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuestionCard({ question, number, showIndex = false }) {
  const [revealed, setRevealed]   = useState(false);
  const [selected, setSelected]   = useState(null);

  const diff = DIFFICULTY_STYLE[question.difficulty] || DIFFICULTY_STYLE.medium;
  const isInteger = question.question_type === 'integer';

  return (
    <div className="card p-5 sm:p-6 space-y-4">
      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-2">
        {showIndex && (
          <span className="w-7 h-7 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center flex-shrink-0">
            {number}
          </span>
        )}
        <span className="badge" style={{ backgroundColor: diff.bg, color: diff.text }}>
          {diff.label}
        </span>
        <span className="badge" style={{ backgroundColor: 'var(--border)', color: 'var(--subtext)' }}>
          {isInteger ? 'Integer' : 'MCQ'}
        </span>
        <span className="badge" style={{ backgroundColor: '#3b82f615', color: '#3b82f6' }}>
          +{question.marks} marks
        </span>
        {question.topics?.name && (
          <span className="badge" style={{ backgroundColor: 'var(--border)', color: 'var(--subtext)' }}>
            {question.topics.name}
          </span>
        )}
      </div>

      {/* Question text */}
      <div className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>
        <span className="font-semibold mr-2" style={{ color: 'var(--subtext)' }}>Q{number}.</span>
        <MathText text={question.text} />
      </div>

      {/* Question image */}
      {question.image_url && (
        <img
          src={question.image_url}
          alt="Question diagram"
          className="max-h-48 rounded-lg object-contain"
          style={{ border: '1px solid var(--border)' }}
        />
      )}

      {/* Options (MCQ only) */}
      {!isInteger && question.options && (
        <div className="space-y-2">
          {question.options.map((opt, i) => {
            const isCorrect  = revealed && i === question.correct_answer;
            const isSelected = selected === i && !revealed;
            const isWrong    = revealed && selected === i && i !== question.correct_answer;

            let style = { backgroundColor: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' };
            if (isCorrect) style = { backgroundColor: '#22c55e15', borderColor: '#22c55e', color: '#22c55e' };
            else if (isWrong) style = { backgroundColor: '#ef444415', borderColor: '#ef4444', color: '#ef4444' };
            else if (isSelected) style = { backgroundColor: '#3b82f615', borderColor: '#3b82f6', color: '#3b82f6' };

            return (
              <button
                key={i}
                onClick={() => !revealed && setSelected(i)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-150 hover:border-accent/50"
                style={style}
                disabled={revealed}
              >
                <span className="w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ borderColor: 'inherit', color: 'inherit' }}>
                  {OPTION_LABELS[i]}
                </span>
                <MathText text={opt} className="flex-1 text-sm" />
                {isCorrect && (
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Integer type — show answer box */}
      {isInteger && revealed && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ backgroundColor: '#22c55e15', border: '1px solid #22c55e' }}>
          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-semibold" style={{ color: '#22c55e' }}>
            Answer: {question.correct_answer}
          </span>
        </div>
      )}

      {/* Show Answer / Solution toggle */}
      <div className="pt-2 border-t space-y-3" style={{ borderColor: 'var(--border)' }}>
        <button
          onClick={() => setRevealed(r => !r)}
          className="text-sm font-semibold text-accent hover:text-blue-400 transition-colors flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {revealed
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            }
          </svg>
          {revealed ? 'Hide Answer' : 'Show Answer & Solution'}
        </button>

        {revealed && question.solution && (
          <div className="rounded-xl p-4 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: 'var(--bg)', border: '1px solid var(--border)' }}>
            <p className="font-semibold text-xs uppercase tracking-wider" style={{ color: 'var(--subtext)' }}>Solution</p>
            <MathText text={question.solution} style={{ color: 'var(--text)' }} />
          </div>
        )}
      </div>
    </div>
  );
}