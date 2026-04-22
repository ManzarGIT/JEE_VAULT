import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient.js';
import toast from 'react-hot-toast';
import Breadcrumb from '../../components/Breadcrumb.jsx';

export default function AdminDashboard() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function loadStats() {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate('/admin'); return; }

      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (!res.ok) throw new Error('Failed to load stats');
      const data = await res.json();
      setStats(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadStats(); }, []);

  async function deletePaper(paperId) {
    if (!confirm('Delete this paper and all its questions?')) return;
    try {
      const { data: { session } } = await supabase.auth.getSession();
      // Use Supabase client directly for delete (papers are linked to questions via cascade)
      const { error } = await supabase.from('papers').delete().eq('id', paperId);
      if (error) throw error;
      toast.success('Paper deleted');
      loadStats();
    } catch (err) {
      toast.error(err.message);
    }
  }

  const SUBJECT_COLORS = {
    Physics:     '#3b82f6',
    Chemistry:   '#22c55e',
    Mathematics: '#f59e0b',
    Biology:     '#ec4899',
  };

  return (
    <main className="page-container">
      <Breadcrumb crumbs={[{ label: 'Home', to: '/' }, { label: 'Admin Dashboard' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="section-title" style={{ color: 'var(--text)' }}>Admin Dashboard</h1>
        <Link to="/admin/upload" className="btn-primary flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload Paper
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
        </div>
      ) : stats ? (
        <>
          {/* Stats row */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <div className="card p-5">
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--subtext)' }}>Total Papers</p>
              <p className="text-3xl font-extrabold text-accent">{stats.papers_count}</p>
            </div>
            <div className="card p-5">
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--subtext)' }}>Total Questions</p>
              <p className="text-3xl font-extrabold text-accent">{stats.questions_count}</p>
            </div>
            {stats.subject_stats?.slice(0, 2).map(sub => (
              <div key={sub.id} className="card p-5">
                <p className="text-sm font-medium mb-1" style={{ color: 'var(--subtext)' }}>{sub.name}</p>
                <p className="text-3xl font-extrabold" style={{ color: SUBJECT_COLORS[sub.name] || '#3b82f6' }}>
                  {sub.count}
                </p>
              </div>
            ))}
          </div>

          {/* Subject breakdown */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {stats.subject_stats?.map(sub => (
              <div key={sub.id} className="card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                  style={{ backgroundColor: (SUBJECT_COLORS[sub.name] || '#3b82f6') + '20',
                           color: SUBJECT_COLORS[sub.name] || '#3b82f6' }}>
                  {sub.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{sub.name}</p>
                  <p className="text-xs" style={{ color: 'var(--subtext)' }}>{sub.count} questions</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recent papers table */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
              <h2 className="font-bold" style={{ color: 'var(--text)' }}>Recent Papers</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
                    {['Year', 'Exam', 'Session', 'Shift', 'Created', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider" style={{ color: 'var(--subtext)' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stats.recent_papers?.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-sm" style={{ color: 'var(--subtext)' }}>
                        No papers yet. Upload your first paper!
                      </td>
                    </tr>
                  )}
                  {stats.recent_papers?.map((paper, i) => (
                    <tr
                      key={paper.id}
                      style={{
                        borderBottom: i < stats.recent_papers.length - 1 ? '1px solid var(--border)' : 'none',
                      }}
                    >
                      <td className="px-5 py-3 font-semibold" style={{ color: 'var(--text)' }}>{paper.year}</td>
                      <td className="px-5 py-3" style={{ color: 'var(--text)' }}>{paper.exams?.name}</td>
                      <td className="px-5 py-3" style={{ color: 'var(--subtext)' }}>{paper.session || '—'}</td>
                      <td className="px-5 py-3" style={{ color: 'var(--subtext)' }}>{paper.shift || '—'}</td>
                      <td className="px-5 py-3 text-xs" style={{ color: 'var(--subtext)' }}>
                        {new Date(paper.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/papers/${paper.id}`}
                            className="text-xs text-accent hover:underline font-medium"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => deletePaper(paper.id)}
                            className="text-xs hover:underline font-medium"
                            style={{ color: '#ef4444' }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </main>
  );
}