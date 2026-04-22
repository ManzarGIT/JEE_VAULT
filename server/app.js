const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const papersRouter    = require('./routes/papers');
const questionsRouter = require('./routes/questions');
const adminRouter     = require('./routes/admin');

const app = express();

// ── Middleware ──────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

// ── Routes ──────────────────────────────────────────────
app.use('/api/papers',    papersRouter);
app.use('/api/questions', questionsRouter);
app.use('/api/admin',     adminRouter);

// Subjects and Topics convenience routes
const supabase = require('./supabase/supabaseClient');

app.get('/api/subjects', async (req, res) => {
  try {
    const { data, error } = await supabase.from('subjects').select('*').order('name');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/topics', async (req, res) => {
  try {
    let query = supabase.from('topics').select('*, subjects(name)').order('name');
    if (req.query.subject_id) query = query.eq('subject_id', req.query.subject_id);
    const { data, error } = await query;
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── 404 ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Global error handler ─────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;