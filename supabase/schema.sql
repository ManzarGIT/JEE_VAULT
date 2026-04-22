-- ============================================================
-- JEE Vault — Supabase Schema
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────
-- TABLES
-- ─────────────────────────────────────────

CREATE TABLE IF NOT EXISTS exams (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL CHECK (name IN ('AIEEE', 'JEE Main')),
  introduced_year INT  NOT NULL
);

CREATE TABLE IF NOT EXISTS papers (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  exam_id    UUID NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
  year       INT  NOT NULL,
  session    TEXT CHECK (session IN ('Jan', 'Apr', NULL)),
  shift      TEXT CHECK (shift IN ('S1', 'S2', NULL)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subjects (
  id   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL CHECK (name IN ('Physics', 'Chemistry', 'Mathematics', 'Biology'))
);

CREATE TABLE IF NOT EXISTS sections (
  id                 UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  paper_id           UUID NOT NULL REFERENCES papers(id) ON DELETE CASCADE,
  subject_id         UUID NOT NULL REFERENCES subjects(id),
  name               TEXT NOT NULL,
  marks_per_question INT  NOT NULL DEFAULT 4,
  negative_marking   NUMERIC(3,1) NOT NULL DEFAULT 1.0
);

CREATE TABLE IF NOT EXISTS topics (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID NOT NULL REFERENCES subjects(id),
  name       TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS questions (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_id     UUID NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
  topic_id       UUID REFERENCES topics(id),
  text           TEXT NOT NULL,
  options        JSONB,
  correct_answer INT  NOT NULL,
  solution       TEXT,
  image_url      TEXT,
  question_type  TEXT NOT NULL CHECK (question_type IN ('mcq', 'integer')),
  difficulty     TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  marks          INT  NOT NULL DEFAULT 4
);

CREATE TABLE IF NOT EXISTS admin_users (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL UNIQUE,
  email      TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- INDEXES
-- ─────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_questions_section_id  ON questions(section_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic_id    ON questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty  ON questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_papers_year           ON papers(year);
CREATE INDEX IF NOT EXISTS idx_papers_exam_id        ON papers(exam_id);

-- ─────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────

ALTER TABLE exams       ENABLE ROW LEVEL SECURITY;
ALTER TABLE papers      ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects    ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections    ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics      ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public read exams"     ON exams     FOR SELECT USING (true);
CREATE POLICY "Public read papers"    ON papers    FOR SELECT USING (true);
CREATE POLICY "Public read subjects"  ON subjects  FOR SELECT USING (true);
CREATE POLICY "Public read sections"  ON sections  FOR SELECT USING (true);
CREATE POLICY "Public read topics"    ON topics    FOR SELECT USING (true);
CREATE POLICY "Public read questions" ON questions FOR SELECT USING (true);

-- Admin write policies (service role bypasses RLS, but we add explicit policies too)
CREATE POLICY "Admin insert exams"  ON exams  FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin update exams"  ON exams  FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin delete exams"  ON exams  FOR DELETE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);

CREATE POLICY "Admin insert papers"  ON papers  FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin update papers"  ON papers  FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin delete papers"  ON papers  FOR DELETE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);

CREATE POLICY "Admin insert sections"  ON sections  FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin update sections"  ON sections  FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin delete sections"  ON sections  FOR DELETE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);

CREATE POLICY "Admin insert topics"  ON topics  FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin update topics"  ON topics  FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);

CREATE POLICY "Admin insert questions"  ON questions  FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin update questions"  ON questions  FOR UPDATE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);
CREATE POLICY "Admin delete questions"  ON questions  FOR DELETE USING (
  EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
);

-- Admin users: only read by self
CREATE POLICY "Admin read self" ON admin_users FOR SELECT USING (user_id = auth.uid());