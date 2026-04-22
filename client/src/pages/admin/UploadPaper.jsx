import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient.js';
import toast from 'react-hot-toast';
import Breadcrumb from '../../components/Breadcrumb.jsx';

const EMPTY_QUESTION = {
  text: '', options: ['', '', '', ''], correct_answer: 0,
  solution: '', question_type: 'mcq', difficulty: 'medium',
  topic_id: '', marks: 4, image_url: '',
};

export default function UploadPaper() {
  const navigate = useNavigate();

  // Step management
  const [step, setStep] = useState(1);

  // Step 1: Paper metadata
  const [exams,   setExams]   = useState([]);
  const [examId,  setExamId]  = useState('');
  const [year,    setYear]    = useState('');
  const [session, setSession] = useState('');
  const [shift,   setShift]   = useState('');

  // Step 2: Questions
  const [subjects,  setSubjects]  = useState([]);
  const [topics,    setTopics]    = useState([]);
  const [questions, setQuestions] = useState([{ ...EMPTY_QUESTION, subject_id: '' }]);
  const [activeQIdx, setActiveQIdx] = useState(0);

  // Step 3: Review & Submit
  const [submitting, setSubmitting] = useState(false);

  // Bulk import
  const [jsonText, setJsonText] = useState('');

  useEffect(() => {
    fetch('/api/subjects').then(r => r.json()).then(setSubjects).catch(() => {});
    fetch('/api/topics').then(r => r.json()).then(setTopics).catch(() => {});
    // Fetch exams
    supabase.from('exams').select('*').then(({ data }) => { if (data) setExams(data); });
  }, []);

  function addQuestion() {
    setQuestions(qs => [...qs, { ...EMPTY_QUESTION, subject_id: '' }]);
    setActiveQIdx(questions.length);
  }

  function removeQuestion(i) {
    setQuestions(qs => qs.filter((_, idx) => idx !== i));
    setActiveQIdx(Math.max(0, activeQIdx - 1));
  }

  function updateQ(i, field, value) {
    setQuestions(qs => qs.map((q, idx) => idx === i ? { ...q, [field]: value } : q));
  }

  function updateOption(qIdx, optIdx, value) {
    setQuestions(qs => qs.map((q, i) => {
      if (i !== qIdx) return q;
      const opts = [...q.options];
      opts[optIdx] = value;
      return { ...q, options: opts };
    }));
  }

  async function handleImageUpload(qIdx, file) {
    if (!file) return;
    try {
      const ext  = file.name.split('.').pop();
      const path = `questions/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from('question-images').upload(path, file);
      if (error) throw error;
      const { data } = supabase.storage.from('question-images').getPublicUrl(path);
      updateQ(qIdx, 'image_url', data.publicUrl);
      toast.success('Image uploaded');
    } catch (err) {
      toast.error('Image upload failed: ' + err.message);
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const { data: { session: authSession } } = await supabase.auth.getSession();
      if (!authSession) { navigate('/admin'); return; }
      const token = authSession.access_token;

      // 1. Create paper + sections
      // Build unique subject_ids from questions
      const subjectIds = [...new Set(questions.map(q => q.subject_id).filter(Boolean))];

      const sectionsPayload = subjectIds.flatMap(sid => {
        // Create Section A for MCQ and optionally Section B for integer
        const hasMcq  = questions.some(q => q.subject_id === sid && q.question_type === 'mcq');
        const hasInt  = questions.some(q => q.subject_id === sid && q.question_type === 'integer');
        const secs = [];
        if (hasMcq) secs.push({ subject_id: sid, name: 'Section A', marks_per_question: 4, negative_marking: 1.0 });
        if (hasInt) secs.push({ subject_id: sid, name: 'Section B', marks_per_question: 4, negative_marking: 0.0 });
        return secs;
      });

      const paperRes = await fetch('/api/admin/papers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          exam_id: examId,
          year: Number(year),
          session: session || null,
          shift:   shift   || null,
          sections: sectionsPayload,
        }),
      });
      if (!paperRes.ok) {
        const e = await paperRes.json();
        throw new Error(e.error || 'Failed to create paper');
      }
      const { paper } = await paperRes.json();

      // 2. Get created sections
      const { data: createdSections } = await supabase
        .from('sections')
        .select('*')
        .eq('paper_id', paper.id);

      // 3. Create questions
      for (const q of questions) {
        if (!q.text || !q.subject_id) continue;
        // Find matching section
        const sectionName = q.question_type === 'integer' ? 'Section B' : 'Section A';
        const sec = createdSections?.find(s => s.subject_id === q.subject_id && s.name === sectionName);
        if (!sec) continue;

        const qRes = await fetch('/api/admin/questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            section_id:     sec.id,
            topic_id:       q.topic_id    || null,
            text:           q.text,
            options:        q.question_type === 'mcq' ? q.options : null,
            correct_answer: Number(q.correct_answer),
            solution:       q.solution    || null,
            image_url:      q.image_url   || null,
            question_type:  q.question_type,
            difficulty:     q.difficulty,
            marks:          Number(q.marks),
          }),
        });
        if (!qRes.ok) {
          const e = await qRes.json();
          console.warn('Question failed:', e.error);
        }
      }

      toast.success('Paper uploaded successfully!');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function importJson() {
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) throw new Error('Expected a JSON array of questions');
      setQuestions(parsed.map(q => ({ ...EMPTY_QUESTION, ...q })));
      toast.success(`Imported ${parsed.length} questions`);
      setStep(2);
    } catch (err) {
      toast.error('Invalid JSON: ' + err.message);
    }
  }

  const q = questions[activeQIdx] || questions[0];
  const topicsForSubject = topics.filter(t => t.subject_id === q?.subject_id);

  return (
    <main className="page-container max-w-5xl">
      <Breadcrumb crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Dashboard', to: '/admin/dashboard' },
        { label: 'Upload Paper' },
      ]} />

      <h1 className="section-title mb-8" style={{ color: 'var(--text)' }}>Upload New Paper</h1>

      {/* Step indicators */}
      <div className="flex items-center gap-0 mb-10">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1 flex-1">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all"
                style={step >= s
                  ? { backgroundColor: '#3b82f6', color: '#fff' }
                  : { backgroundColor: 'var(--border)', color: 'var(--subtext)' }}
              >
                {step > s ? '✓' : s}
              </div>
              <span className="text-xs hidden sm:block" style={{ color: step >= s ? '#3b82f6' : 'var(--subtext)' }}>
                {['Paper Info', 'Questions', 'Review'][s - 1]}
              </span>
            </div>
            {s < 3 && <div className="h-px flex-1 mb-4" style={{ backgroundColor: step > s ? '#3b82f6' : 'var(--border)' }} />}
          </div>
        ))}
      </div>

      {/* ── Step 1: Paper Info ───────────────────────── */}
      {step === 1 && (
        <div className="card p-6 space-y-5 max-w-md">
          <h2 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Paper Information</h2>

          <div>
            <label className="label">Exam Type</label>
            <select className="input" value={examId} onChange={e => setExamId(e.target.value)} required>
              <option value="">Select exam…</option>
              {exams.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Year</label>
            <input type="number" className="input" value={year} onChange={e => setYear(e.target.value)}
              placeholder="e.g. 2023" min={2002} max={2030} />
          </div>

          <div>
            <label className="label">Session (optional)</label>
            <select className="input" value={session} onChange={e => setSession(e.target.value)}>
              <option value="">None</option>
              <option>Jan</option>
              <option>Apr</option>
            </select>
          </div>

          <div>
            <label className="label">Shift (optional)</label>
            <select className="input" value={shift} onChange={e => setShift(e.target.value)}>
              <option value="">None</option>
              <option>S1</option>
              <option>S2</option>
            </select>
          </div>

          {/* Bulk import JSON */}
          <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <label className="label">Bulk Import via JSON (optional)</label>
            <textarea
              className="input font-mono text-xs"
              rows={4}
              value={jsonText}
              onChange={e => setJsonText(e.target.value)}
              placeholder={'[{"text":"...", "options":[...], ...}]'}
            />
            <button onClick={importJson} className="btn-outline text-sm mt-2 py-2">
              Import JSON
            </button>
          </div>

          <button
            className="btn-primary w-full"
            disabled={!examId || !year}
            onClick={() => setStep(2)}
          >
            Next: Add Questions →
          </button>
        </div>
      )}

      {/* ── Step 2: Questions ────────────────────────── */}
      {step === 2 && (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Question list */}
          <aside className="w-full lg:w-56 flex-shrink-0">
            <div className="card p-3 space-y-1 max-h-[600px] overflow-y-auto">
              {questions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setActiveQIdx(i)}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center gap-2"
                  style={activeQIdx === i
                    ? { backgroundColor: '#3b82f615', color: '#3b82f6', fontWeight: 600 }
                    : { color: 'var(--subtext)' }}
                >
                  <span className="w-5 h-5 rounded-full border text-xs flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: 'currentColor' }}>{i + 1}</span>
                  <span className="truncate">{q.text ? q.text.slice(0, 24) + '…' : 'Empty question'}</span>
                </button>
              ))}
              <button
                onClick={addQuestion}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-accent hover:bg-accent/10 transition-colors flex items-center gap-2"
              >
                <span className="text-lg leading-none">+</span> Add Question
              </button>
            </div>
          </aside>

          {/* Question editor */}
          {q && (
            <div className="flex-1 card p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-bold" style={{ color: 'var(--text)' }}>Question {activeQIdx + 1}</h2>
                {questions.length > 1 && (
                  <button onClick={() => removeQuestion(activeQIdx)} className="text-sm" style={{ color: '#ef4444' }}>
                    Remove
                  </button>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className="label">Subject</label>
                <select className="input" value={q.subject_id} onChange={e => updateQ(activeQIdx, 'subject_id', e.target.value)}>
                  <option value="">Select subject…</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              {/* Topic */}
              <div>
                <label className="label">Topic / Chapter</label>
                <select className="input" value={q.topic_id} onChange={e => updateQ(activeQIdx, 'topic_id', e.target.value)}>
                  <option value="">Select topic…</option>
                  {topicsForSubject.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>

              {/* Question text */}
              <div>
                <label className="label">Question Text (use $…$ for inline math, $$…$$ for display)</label>
                <textarea
                  className="input font-mono text-sm"
                  rows={4}
                  value={q.text}
                  onChange={e => updateQ(activeQIdx, 'text', e.target.value)}
                  placeholder="Enter question text…"
                />
              </div>

              {/* Type + Difficulty + Marks */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="label">Type</label>
                  <select className="input" value={q.question_type} onChange={e => updateQ(activeQIdx, 'question_type', e.target.value)}>
                    <option value="mcq">MCQ</option>
                    <option value="integer">Integer</option>
                  </select>
                </div>
                <div>
                  <label className="label">Difficulty</label>
                  <select className="input" value={q.difficulty} onChange={e => updateQ(activeQIdx, 'difficulty', e.target.value)}>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="label">Marks</label>
                  <input type="number" className="input" value={q.marks} min={1}
                    onChange={e => updateQ(activeQIdx, 'marks', e.target.value)} />
                </div>
              </div>

              {/* Options (MCQ only) */}
              {q.question_type === 'mcq' && (
                <div>
                  <label className="label">Options</label>
                  <div className="space-y-2">
                    {['A', 'B', 'C', 'D'].map((lbl, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${activeQIdx}`}
                          checked={q.correct_answer === i}
                          onChange={() => updateQ(activeQIdx, 'correct_answer', i)}
                          className="flex-shrink-0 accent-green-500"
                        />
                        <span className="text-xs font-bold w-5 flex-shrink-0" style={{ color: 'var(--subtext)' }}>{lbl}</span>
                        <input
                          type="text"
                          className="input text-sm"
                          value={q.options[i] || ''}
                          onChange={e => updateOption(activeQIdx, i, e.target.value)}
                          placeholder={`Option ${lbl}`}
                        />
                      </div>
                    ))}
                    <p className="text-xs" style={{ color: 'var(--subtext)' }}>Select the radio button next to the correct answer</p>
                  </div>
                </div>
              )}

              {/* Integer answer */}
              {q.question_type === 'integer' && (
                <div>
                  <label className="label">Correct Answer (integer)</label>
                  <input
                    type="number"
                    className="input"
                    value={q.correct_answer}
                    onChange={e => updateQ(activeQIdx, 'correct_answer', Number(e.target.value))}
                  />
                </div>
              )}

              {/* Solution */}
              <div>
                <label className="label">Solution / Explanation</label>
                <textarea
                  className="input font-mono text-sm"
                  rows={3}
                  value={q.solution}
                  onChange={e => updateQ(activeQIdx, 'solution', e.target.value)}
                  placeholder="Step-by-step solution…"
                />
              </div>

              {/* Image upload */}
              <div>
                <label className="label">Question Image (optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  className="input text-sm py-2"
                  onChange={e => handleImageUpload(activeQIdx, e.target.files[0])}
                />
                {q.image_url && (
                  <div className="mt-2">
                    <img src={q.image_url} alt="preview" className="max-h-32 rounded-lg object-contain" />
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-2">
                <button onClick={() => setStep(1)} className="btn-outline text-sm py-2">← Back</button>
                <button onClick={() => setStep(3)} className="btn-primary">
                  Review & Submit →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Step 3: Review & Submit ─────────────────── */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="card p-5">
            <h2 className="font-bold mb-3" style={{ color: 'var(--text)' }}>Paper Summary</h2>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              {[
                { label: 'Exam',     value: exams.find(e => e.id === examId)?.name || '—' },
                { label: 'Year',     value: year || '—' },
                { label: 'Session',  value: session || 'None' },
                { label: 'Shift',    value: shift || 'None' },
              ].map(item => (
                <div key={item.label}>
                  <dt className="text-xs font-medium uppercase tracking-wider mb-0.5" style={{ color: 'var(--subtext)' }}>{item.label}</dt>
                  <dd className="font-semibold" style={{ color: 'var(--text)' }}>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card p-5">
            <h2 className="font-bold mb-3" style={{ color: 'var(--text)' }}>
              {questions.length} Question{questions.length !== 1 ? 's' : ''}
            </h2>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {questions.map((q, i) => {
                const sub = subjects.find(s => s.id === q.subject_id);
                return (
                  <div key={i} className="flex items-start gap-3 text-sm py-2 border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                    <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-medium" style={{ color: 'var(--text)' }}>{q.text || '(empty)'}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--subtext)' }}>
                        {sub?.name || 'No subject'} • {q.question_type} • {q.difficulty} • {q.marks} marks
                      </p>
                    </div>
                    <button onClick={() => { setActiveQIdx(i); setStep(2); }} className="text-xs text-accent hover:underline flex-shrink-0">
                      Edit
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setStep(2)} className="btn-outline">← Back to Edit</button>
            <button onClick={handleSubmit} disabled={submitting} className="btn-primary flex items-center gap-2">
              {submitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Uploading…
                </>
              ) : (
                <>✓ Submit Paper</>
              )}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}