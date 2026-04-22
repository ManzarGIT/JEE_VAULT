import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import { SkeletonQuestion } from '../components/SkeletonLoader.jsx';
import ShiftBadge from '../components/ShiftBadge.jsx';

const TAB_ALL = 'All';

export default function PaperView() {
  const { id }            = useParams();
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const [activeTab, setActiveTab] = useState(TAB_ALL);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/papers/${id}`)
      .then(r => { if (!r.ok) throw new Error('Paper not found'); return r.json(); })
      .then(data => { setPaper(data); setLoading(false); })
      .catch(e  => { setError(e.message); setLoading(false); });
  }, [id]);

  if (loading) return (
    <main className="page-container">
      <div className="h-6 skeleton w-48 mb-8 rounded" />
      <div className="grid gap-5">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonQuestion key={i} />)}
      </div>
    </main>
  );

  if (error) return (
    <main className="page-container">
      <div className="card p-12 text-center">
        <div className="text-5xl mb-4">❌</div>
        <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>{error}</h3>
      </div>
    </main>
  );

  if (!paper) return null;

  const examName = paper.exams?.name || 'Unknown';
  const title    = `${paper.year} ${examName}${paper.session ? ` ${paper.session}` : ''}${paper.shift ? ` ${paper.shift}` : ''}`;

  const subjectNames = [TAB_ALL, ...(paper.subjects || []).map(s => s.subject.name)];

  const visibleSubjects = paper.subjects
    ? (activeTab === TAB_ALL
        ? paper.subjects
        : paper.subjects.filter(s => s.subject.name === activeTab))
    : [];

  // Running question number
  let qNum = 0;

  return (
    <main className="page-container">
      <Breadcrumb crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Papers', to: '/papers' },
        { label: title },
      ]} />

      {/* Paper header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--text)' }}>{title}</h1>
          <ShiftBadge session={paper.session} shift={paper.shift} />
        </div>
        <p className="text-sm" style={{ color: 'var(--subtext)' }}>
          {paper.subjects?.reduce((t, s) =>
            t + s.sections.reduce((st, sec) => st + sec.questions.length, 0), 0)
          } questions • {examName}
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 overflow-x-auto pb-1 mb-8 border-b" style={{ borderColor: 'var(--border)' }}>
        {subjectNames.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-4 py-2.5 text-sm font-semibold rounded-t-xl transition-all flex-shrink-0 whitespace-nowrap -mb-px border-b-2"
            style={
              activeTab === tab
                ? { color: '#3b82f6', borderBottomColor: '#3b82f6', backgroundColor: '#3b82f608' }
                : { color: 'var(--subtext)', borderBottomColor: 'transparent' }
            }
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Questions grouped by subject → section */}
      <div className="space-y-10">
        {visibleSubjects.map(subjectGroup => (
          <div key={subjectGroup.subject.id}>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text)' }}>
              <span className="w-2 h-6 rounded-full bg-accent" />
              {subjectGroup.subject.name}
            </h2>

            {subjectGroup.sections.map(section => (
              <div key={section.id} className="mb-8">
                {/* Section header */}
                <div className="flex flex-wrap items-center gap-3 mb-4 px-4 py-3 rounded-xl"
                  style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <span className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{section.name}</span>
                  <span className="text-xs" style={{ color: 'var(--subtext)' }}>
                    +{section.marks_per_question} marks each
                  </span>
                  {section.negative_marking > 0 && (
                    <span className="badge" style={{ backgroundColor: '#ef444415', color: '#ef4444' }}>
                      −{section.negative_marking} negative
                    </span>
                  )}
                  <span className="text-xs ml-auto" style={{ color: 'var(--subtext)' }}>
                    {section.questions.length} questions
                  </span>
                </div>

                {/* Questions */}
                <div className="space-y-4">
                  {section.questions.map(q => {
                    qNum++;
                    return <QuestionCard key={q.id} question={q} number={qNum} showIndex />;
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}

        {visibleSubjects.length === 0 && (
          <div className="card p-10 text-center">
            <p style={{ color: 'var(--subtext)' }}>No questions found for this filter.</p>
          </div>
        )}
      </div>
    </main>
  );
}