import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import PaperList from './pages/PaperList.jsx';
import PaperView from './pages/PaperView.jsx';
import SubjectView from './pages/SubjectView.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import UploadPaper from './pages/admin/UploadPaper.jsx';
import { supabase } from './lib/supabaseClient.js';

function ProtectedRoute({ children }) {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  if (session === undefined) return null; // loading
  if (!session) return <Navigate to="/admin" replace />;
  return children;
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('darkMode', dark);
  }, [dark]);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: dark ? '#1e293b' : '#fff',
            color: dark ? '#f1f5f9' : '#1e293b',
            border: '1px solid ' + (dark ? '#334155' : '#e2e8f0'),
            borderRadius: '0.75rem',
            fontFamily: 'Sora, sans-serif',
          },
        }}
      />
      <Navbar dark={dark} onToggleDark={() => setDark(d => !d)} />
      <Routes>
        <Route path="/"                  element={<Home />} />
        <Route path="/papers"            element={<PaperList />} />
        <Route path="/papers/:id"        element={<PaperView />} />
        <Route path="/subjects/:subject" element={<SubjectView />} />
        <Route path="/admin"             element={<AdminLogin />} />
        <Route path="/admin/dashboard"   element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/upload"      element={<ProtectedRoute><UploadPaper /></ProtectedRoute>} />
        <Route path="*"                  element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}