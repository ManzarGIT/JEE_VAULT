import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PaperCard from '../components/PaperCard.jsx';
import SkeletonLoader from '../components/SkeletonLoader.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import YearSelector from '../components/YearSelector.jsx';

const EXAMS     = ['', 'AIEEE', 'JEE Main'];
const SESSIONS  = ['', 'Jan', 'Apr'];
const SHIFTS    = ['', 'S1', 'S2'];

export default function PaperList() {
  const [papers,  setPapers]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const year     = searchParams.get('year')      || '';
  const examType = searchParams.get('exam_type') || '';
  const session  = searchParams.get('session')   || '';
  const shift    = searchParams.get('shift')     || '';

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
  }

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (year)     params.set('year',      year);
    if (examType) params.set('exam_type', examType);
    if (session)  params.set('session',   session);
    if (shift)    params.set('shift',     shift);

    fetch(`/api/papers?${params}`)
      .then(r => r.json())
      .then(data => { setPapers(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => { setPapers([]); setLoading(false); });
  }, [year, examType, session, shift]);

  const anyFilter = year || examType || session || shift;

  return (
    <main className="page-container">
      <Breadcrumb crumbs={[{ label: 'Home', to: '/' }, { label: 'Papers' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title" style={{ color: 'var(--text)' }}>Question Papers</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--subtext)' }}>
            {loading ? 'Loading…' : `${papers.length} paper${papers.length !== 1 ? 's' : ''} found`}
          </p>
        </div>
        {anyFilter && (
          <button
            onClick={() => setSearchParams({})}
            className="btn-outline text-sm py-2 flex-shrink-0"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── Sidebar filters ─────────────────────────── */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="card p-5 space-y-5">
            <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: 'var(--subtext)' }}>Filters</h2>

            {/* Exam Type */}
            <div>
              <label className="label">Exam Type</label>
              <div className="space-y-1.5">
                {EXAMS.map(e => (
                  <button
                    key={e || 'all'}
                    onClick={() => updateFilter('exam_type', e)}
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

            {/* Year */}
            <div>
              <label className="label">Year</label>
              <YearSelector value={year} onChange={v => updateFilter('year', v)} />
            </div>

            {/* Session */}
            <div>
              <label className="label">Session</label>
              <div className="flex gap-2 flex-wrap">
                {SESSIONS.map(s => (
                  <button
                    key={s || 'all'}
                    onClick={() => updateFilter('session', s)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                    style={
                      session === s
                        ? { backgroundColor: '#3b82f6', color: '#fff' }
                        : { backgroundColor: 'var(--border)', color: 'var(--subtext)' }
                    }
                  >
                    {s || 'All'}
                  </button>
                ))}
              </div>
            </div>

            {/* Shift */}
            <div>
              <label className="label">Shift</label>
              <div className="flex gap-2 flex-wrap">
                {SHIFTS.map(s => (
                  <button
                    key={s || 'all'}
                    onClick={() => updateFilter('shift', s)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                    style={
                      shift === s
                        ? { backgroundColor: '#3b82f6', color: '#fff' }
                        : { backgroundColor: 'var(--border)', color: 'var(--subtext)' }
                    }
                  >
                    {s || 'All'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ── Papers grid ─────────────────────────────── */}
        <div className="flex-1">
          {loading ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              <SkeletonLoader count={6} type="card" />
            </div>
          ) : papers.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="text-5xl mb-4">📭</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text)' }}>No papers found</h3>
              <p className="text-sm mb-6" style={{ color: 'var(--subtext)' }}>
                Try adjusting or clearing your filters.
              </p>
              <button onClick={() => setSearchParams({})} className="btn-primary">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {papers.map(p => <PaperCard key={p.id} paper={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}