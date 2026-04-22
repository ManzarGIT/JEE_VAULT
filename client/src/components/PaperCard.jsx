import { Link } from 'react-router-dom';
import ShiftBadge from './ShiftBadge.jsx';

const SUBJECT_COLORS = {
  Physics:     { bg: '#3b82f615', text: '#3b82f6' },
  Chemistry:   { bg: '#22c55e15', text: '#22c55e' },
  Mathematics: { bg: '#f59e0b15', text: '#f59e0b' },
  Biology:     { bg: '#ec489915', text: '#ec4899' },
};

export default function PaperCard({ paper }) {
  const examName = paper.exams?.name || 'Unknown Exam';
  const subjects = paper.sections
    ? [...new Set(paper.sections.map(s => s.subjects?.name).filter(Boolean))]
    : [];

  return (
    <div className="card p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--subtext)' }}>
            {examName}
          </p>
          <h3 className="text-lg font-bold mt-0.5" style={{ color: 'var(--text)' }}>
            {paper.year}
          </h3>
        </div>
        <ShiftBadge session={paper.session} shift={paper.shift} />
      </div>

      {/* Subject pills */}
      <div className="flex flex-wrap gap-1.5">
        {subjects.map(sub => {
          const c = SUBJECT_COLORS[sub] || { bg: '#64748b15', text: '#64748b' };
          return (
            <span
              key={sub}
              className="badge"
              style={{ backgroundColor: c.bg, color: c.text }}
            >
              {sub}
            </span>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
        <span className="text-xs" style={{ color: 'var(--subtext)' }}>
          {paper.question_count ?? '—'} questions
        </span>
        <Link
          to={`/papers/${paper.id}`}
          className="text-sm font-semibold text-accent hover:text-blue-400 transition-colors flex items-center gap-1"
        >
          View Paper
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}