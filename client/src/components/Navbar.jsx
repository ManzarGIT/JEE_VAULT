import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import DarkModeToggle from './DarkModeToggle.jsx';
import { supabase } from '../lib/supabaseClient.js';

export default function Navbar({ dark, onToggleDark }) {
  const [session, setSession]   = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/admin');
  }

  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive ? 'text-accent' : 'text-[var(--subtext)] hover:text-[var(--text)]'
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)cc' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-sm">JV</div>
          <span className="font-bold text-lg tracking-tight" style={{ color: 'var(--text)' }}>
            JEE<span className="text-accent">Vault</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/"        className={linkCls} end>Home</NavLink>
          <NavLink to="/papers"  className={linkCls}>Papers</NavLink>
          <NavLink to="/subjects/Physics"     className={linkCls}>Physics</NavLink>
          <NavLink to="/subjects/Chemistry"   className={linkCls}>Chemistry</NavLink>
          <NavLink to="/subjects/Mathematics" className={linkCls}>Maths</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <DarkModeToggle dark={dark} onToggle={onToggleDark} />
          {session ? (
            <div className="hidden md:flex items-center gap-3">
              <Link to="/admin/dashboard" className="btn-outline py-1.5 px-3 text-sm">Dashboard</Link>
              <button onClick={handleLogout} className="btn-primary py-1.5 px-3 text-sm">Logout</button>
            </div>
          ) : (
            <Link to="/admin" className="hidden md:block btn-outline py-1.5 px-3 text-sm">Admin</Link>
          )}

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[var(--border)] transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t px-4 py-4 flex flex-col gap-3" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
          <NavLink to="/"        className={linkCls} end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/papers"  className={linkCls} onClick={() => setMenuOpen(false)}>Papers</NavLink>
          <NavLink to="/subjects/Physics"     className={linkCls} onClick={() => setMenuOpen(false)}>Physics</NavLink>
          <NavLink to="/subjects/Chemistry"   className={linkCls} onClick={() => setMenuOpen(false)}>Chemistry</NavLink>
          <NavLink to="/subjects/Mathematics" className={linkCls} onClick={() => setMenuOpen(false)}>Mathematics</NavLink>
          {session
            ? <button onClick={handleLogout} className="btn-primary text-sm text-left">Logout</button>
            : <Link to="/admin" className="btn-outline text-sm" onClick={() => setMenuOpen(false)}>Admin Login</Link>}
        </div>
      )}
    </header>
  );
}