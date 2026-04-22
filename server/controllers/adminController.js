const supabase = require('../supabase/supabaseClient');

async function getDashboardStats(req, res) {
  try {
    const [
      { count: papersCount },
      { count: questionsCount },
      { data: recentPapers },
      { data: subjectCounts },
    ] = await Promise.all([
      supabase.from('papers').select('id', { count: 'exact', head: true }),
      supabase.from('questions').select('id', { count: 'exact', head: true }),
      supabase
        .from('papers')
        .select('*, exams(name)')
        .order('created_at', { ascending: false })
        .limit(10),
      supabase.from('subjects').select('id, name'),
    ]);

    // Get question counts by subject
    const subjectStats = await Promise.all(
      (subjectCounts || []).map(async (sub) => {
        const { data: sectionIds } = await supabase
          .from('sections')
          .select('id')
          .eq('subject_id', sub.id);
        if (!sectionIds || sectionIds.length === 0) return { ...sub, count: 0 };
        const { count } = await supabase
          .from('questions')
          .select('id', { count: 'exact', head: true })
          .in('section_id', sectionIds.map(s => s.id));
        return { ...sub, count: count || 0 };
      })
    );

    res.json({
      papers_count:    papersCount  || 0,
      questions_count: questionsCount || 0,
      recent_papers:   recentPapers || [],
      subject_stats:   subjectStats,
    });
  } catch (err) {
    console.error('getDashboardStats error:', err);
    res.status(500).json({ error: err.message });
  }
}

async function createPaper(req, res) {
  try {
    const { exam_id, year, session, shift, sections } = req.body;

    if (!exam_id || !year) {
      return res.status(400).json({ error: 'exam_id and year are required' });
    }

    // Insert paper
    const { data: paper, error: paperError } = await supabase
      .from('papers')
      .insert({ exam_id, year: Number(year), session: session || null, shift: shift || null })
      .select()
      .single();

    if (paperError) throw paperError;

    // Insert sections if provided
    if (sections && Array.isArray(sections)) {
      const sectionsToInsert = sections.map(s => ({
        paper_id:           paper.id,
        subject_id:         s.subject_id,
        name:               s.name,
        marks_per_question: s.marks_per_question || 4,
        negative_marking:   s.negative_marking   !== undefined ? s.negative_marking : 1.0,
      }));
      const { error: secError } = await supabase.from('sections').insert(sectionsToInsert);
      if (secError) throw secError;
    }

    res.status(201).json({ message: 'Paper created successfully', paper });
  } catch (err) {
    console.error('createPaper error:', err);
    res.status(500).json({ error: err.message });
  }
}

async function createQuestion(req, res) {
  try {
    const {
      section_id, topic_id, text, options, correct_answer,
      solution, image_url, question_type, difficulty, marks
    } = req.body;

    if (!section_id || !text || correct_answer === undefined || !question_type || !difficulty) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { data, error } = await supabase
      .from('questions')
      .insert({
        section_id,
        topic_id:      topic_id      || null,
        text,
        options:       options       || null,
        correct_answer: Number(correct_answer),
        solution:      solution      || null,
        image_url:     image_url     || null,
        question_type,
        difficulty,
        marks:         marks         !== undefined ? Number(marks) : 4,
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: 'Question created successfully', question: data });
  } catch (err) {
    console.error('createQuestion error:', err);
    res.status(500).json({ error: err.message });
  }
}

async function updateQuestion(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Whitelist allowed fields
    const allowed = [
      'topic_id', 'text', 'options', 'correct_answer',
      'solution', 'image_url', 'question_type', 'difficulty', 'marks'
    ];
    const sanitized = {};
    for (const key of allowed) {
      if (updates[key] !== undefined) sanitized[key] = updates[key];
    }

    const { data, error } = await supabase
      .from('questions')
      .update(sanitized)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Question not found' });

    res.json({ message: 'Question updated successfully', question: data });
  } catch (err) {
    console.error('updateQuestion error:', err);
    res.status(500).json({ error: err.message });
  }
}

async function deleteQuestion(req, res) {
  try {
    const { id } = req.params;

    const { error } = await supabase.from('questions').delete().eq('id', id);
    if (error) throw error;

    res.json({ message: 'Question deleted successfully' });
  } catch (err) {
    console.error('deleteQuestion error:', err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getDashboardStats, createPaper, createQuestion, updateQuestion, deleteQuestion };