import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const FEATURE_CARDS = [
  {
    icon: '📅',
    title: 'Browse by Year',
    desc: 'Access every paper from AIEEE 2002 to JEE Main 2024, organized chronologically.',
    to: '/papers',
    color: '#3b82f6',
  },
  {
    icon: '🔬',
    title: 'Browse by Subject',
    desc: 'Dive deep into Physics, Chemistry, or Mathematics across all years.',
    to: '/subjects/Physics',
    color: '#22c55e',
  },
  {
    icon: '📋',
    title: 'Browse by Exam',
    desc: 'Filter between AIEEE and JEE Main papers with session and shift filters.',
    to: '/papers',
    color: '#f59e0b',
  },
];

export default function Home() {
  const [stats, setStats]     = useState(null);
  const [search, setSearch]   = useState('');
  const navigate              = useNavigate();

  useEffect(() => {
    fetch('/api/papers')
      .then(r => r.json())
      .then(papers => {
        if (!Array.isArray(papers)) return;
        const totalQ  = papers.reduce((a, p) => a + (p.question_count || 0), 0);
        const years   = [...new Set(papers.map(p => p.year))];
        setStats({ papers: papers.length, questions: totalQ, years: years.length });
      })
      .catch(() => {});
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim()) navigate(`/papers?q=${encodeURIComponent(search.trim())}`);
  }

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Gradient blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }} />

        <div className="relative page-container text-center py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border"
            style={{ backgroundColor: '#3b82f615', color: '#3b82f6', borderColor: '#3b82f630' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Free • No Login Required • 2002–2024
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6"
            style={{ color: 'var(--text)' }}>
            The Complete{' '}
            <span className="text-accent">JEE / AIEEE</span>
            <br />Question Bank
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-10" style={{ color: 'var(--subtext)' }}>
            Every question from every paper — with detailed solutions, KaTeX-rendered math,
            and instant answer reveal. Built for serious JEE aspirants.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search papers by year, exam, session..."
              className="input flex-1 text-base"
            />
            <button type="submit" className="btn-primary flex-shrink-0 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search
            </button>
          </form>
        </div>
      </section>

      {/* ── Stats bar ─────────────────────────────────── */}
      {stats && (
        <section className="border-y" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
          <div className="page-container py-6">
            <div className="grid grid-cols-3 divide-x" style={{ '--tw-divide-opacity': 1, borderColor: 'var(--border)' }}>
              {[
                { label: 'Total Questions', value: stats.questions.toLocaleString() },
                { label: 'Papers Archived', value: stats.papers.toLocaleString() },
                { label: 'Years Covered',   value: '2002–2024' },
              ].map(s => (
                <div key={s.label} className="text-center px-4">
                  <p className="text-2xl sm:text-3xl font-extrabold text-accent">{s.value}</p>
                  <p className="text-xs sm:text-sm mt-1 font-medium" style={{ color: 'var(--subtext)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Feature cards ──────────────────────────────── */}
      <section className="page-container py-16">
        <h2 className="section-title text-center mb-2" style={{ color: 'var(--text)' }}>Explore the Vault</h2>
        <p className="text-center mb-10 text-base" style={{ color: 'var(--subtext)' }}>
          Three ways to find exactly what you need
        </p>
        <div className="grid sm:grid-cols-3 gap-6">
          {FEATURE_CARDS.map(card => (
            <Link
              key={card.title}
              to={card.to}
              className="card p-6 flex flex-col gap-4 group cursor-pointer"
              style={{ textDecoration: 'none' }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: card.color + '15' }}>
                {card.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 group-hover:text-accent transition-colors" style={{ color: 'var(--text)' }}>
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--subtext)' }}>{card.desc}</p>
              </div>
              <div className="flex items-center gap-1 text-sm font-semibold mt-auto" style={{ color: card.color }}>
                Explore
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Subject quick links ────────────────────────── */}
      <section className="page-container pb-20">
        <div className="rounded-2xl p-8 sm:p-10 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #3b82f620 0%, #1e293b 100%)', border: '1px solid var(--border)' }}>
          <div className="absolute right-0 top-0 w-48 h-48 opacity-5"
            style={{ background: 'radial-gradient(circle at top right, #3b82f6, transparent)' }} />
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>Jump to a Subject</h2>
          <p className="mb-6 text-sm" style={{ color: 'var(--subtext)' }}>
            Practice chapter-wise with filters for year, difficulty, and exam type
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { name: 'Physics',     emoji: '⚡', color: '#3b82f6' },
              { name: 'Chemistry',   emoji: '🧪', color: '#22c55e' },
              { name: 'Mathematics', emoji: '📐', color: '#f59e0b' },
            ].map(sub => (
              <Link
                key={sub.name}
                to={`/subjects/${sub.name}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                style={{ backgroundColor: sub.color + '20', color: sub.color, border: `1px solid ${sub.color}30` }}
              >
                <span>{sub.emoji}</span>
                {sub.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}