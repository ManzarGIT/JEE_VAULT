import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard.jsx';
import { SkeletonQuestion } from '../components/SkeletonLoader.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import YearSelector from '../components/YearSelector.jsx';

const DIFFICULTIES = ['', 'easy', 'medium', 'hard'];
const EXAMS        = ['', 'AIEEE', 'JEE Main'];

export default function SubjectView() {
  const { subject }               = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [questions,  setQuestions]  = useState([]);
  const [total,      setTotal]      = useState(0);
  const [loading,    setLoading]    = useState(true);
  const [subjects,   setSubjects]   = useState([]);
  const [topics,     setTopics]     = useState([]);

  const year       = searchParams.get('year')       || '';
  const difficulty = searchParams.get('difficulty') || '';
  const examType   = searchParams.get('exam_type')  || '';
  const topicId    = searchParams.get('topic_id')   || '';
  const page       = Number(searchParams.get('page') || 1);

  function update(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) { next.set(key, value); next.delete('page'); }
    else next.delete(key);
    setSearchParams(next);
  }

  // Fetch subjects to find subject_id
  useEffect(() => {
    fetch('/api/subjects')
      .then(r => r.json())
      .then(setSubjects)
      .catch(() => {});
  }, []);

  const subjectObj = subjects.find(s => s.name === subject);

  // Fetch topics for this subject
  useEffect(() => {
    if (!subjectObj) return;
    fetch(`/api/topics?subject_id=${subjectObj.id}`)
      .then(r => r.json())
      .then(setTopics)
      .catch(() => {});
  }, [subjectObj]);

  // Fetch questions
  useEffect(() => {
    if (!subjectObj) return;
    setLoading(true);
    const params = new URLSearchParams({
      subject_id: subjectObj.id,
      page,
      limit: 10,
    });
    if (year)       params.set('year',       year);
    if (difficulty) params.set('difficulty', difficulty);
    if (examType)   params.set('exam_type',  examType);
    if (topicId)    params.set('topic_id',   topicId);

    fetch(`/api/questions?${params}`)
      .then(r => r.json())
      .then(data => {
        setQuestions(data.questions || []);
        setTotal(data.total || 0);
        setLoading(false);
      })
      .catch(() => { setLoading(false); });
  }, [subjectObj, year, difficulty, examType, topicId, page]);

  const totalPages = Math.ceil(total / 10);

  return (
    <main className="page-container">
      <Breadcrumb crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Subjects' },
        { label: subject },
      ]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title" style={{ color: 'var(--text)' }}>{subject}</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--subtext)' }}>
            {loading ? 'Loading…' : `${total} question${total !== 1 ? 's' : ''} found`}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-5">
          <div className="card p-5 space-y-5">
            <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: 'var(--subtext)' }}>Filters</h2>

            <div>
              <label className="label">Year</label>
              <YearSelector value={year} onChange={v => update('year', v)} />
            </div>

            <div>
              <label className="label">Topic / Chapter</label>
              <select className="input text-sm" value={topicId} onChange={e => update('topic_id', e.target.value)}>
                <option value="">All Topics</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>

            <div>
              <label className="label">Difficulty</label>
              <div className="flex flex-wrap gap-1.5">
                {DIFFICULTIES.map(d => (
                  <button
                    key={d || 'all'}
                    onClick={() => update('difficulty', d)}
                    className="px-3 py-1 rounded-full text-xs font-medium capitalize transition-all"
                    style={
                      difficulty === d
                        ? { backgroundColor: '#3b82f6', color: '#fff' }
                        : { backgroundColor: 'var(--border)', color: 'var(--subtext)' }
                    }
                  >
                    {d || 'All'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Exam Type</label>
              <div className="space-y-1">
                {EXAMS.map(e => (
                  <button
                    key={e || 'all'}
                    onClick={() => update('exam_type', e)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
                    style={
                      examType === e
                        ? { backgroundColor: '#3b82f615', color: '#3b82f6', fontWeight: 600 }
                        : { color: 'var(--subtext)' }
                    }
                  >
                    {e || 'All Exams'}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSearchParams({ page: '1' })}
              className="w-full btn-outline text-sm py-2"
            >
              Clear Filters
            </button>
          </div>
        </aside>

        {/* Questions */}
        <div className="flex-1 space-y-5">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonQuestion key={i} />)
          ) : questions.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text)' }}>No questions found</h3>
              <p className="text-sm" style={{ color: 'var(--subtext)' }}>Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              {questions.map((q, i) => (
                <div key={q.id}>
                  <QuestionCard question={q} number={(page - 1) * 10 + i + 1} showIndex />
                  {/* Link to original paper */}
                  {q.sections?.papers && (
                    <div className="mt-1 ml-1">
                      <a
                        href={`/papers/${q.sections.papers.id}`}
                        className="text-xs text-accent hover:underline"
                      >
                        ↗ {q.sections.papers.exams?.name} {q.sections.papers.year}
                        {q.sections.papers.session ? ` ${q.sections.papers.session}` : ''}
                        {q.sections.papers.shift ? ` ${q.sections.papers.shift}` : ''}
                      </a>
                    </div>
                  )}
                </div>
              ))}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  <button
                    onClick={() => update('page', String(page - 1))}
                    disabled={page <= 1}
                    className="btn-outline py-2 px-3 text-sm disabled:opacity-40"
                  >
                    ← Prev
                  </button>
                  <span className="text-sm" style={{ color: 'var(--subtext)' }}>
                    Page {page} of {totalPages}
                  </span>
                  <button
                    onClick={() => update('page', String(page + 1))}
                    disabled={page >= totalPages}
                    className="btn-outline py-2 px-3 text-sm disabled:opacity-40"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}