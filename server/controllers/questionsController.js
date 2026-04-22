const supabase = require('../supabase/supabaseClient');

async function getQuestions(req, res) {
  try {
    const { subject_id, year, topic_id, difficulty, exam_type, page = 1, limit = 10 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let query = supabase
      .from('questions')
      .select(`
        *,
        topics ( id, name, subject_id ),
        sections (
          id,
          name,
          paper_id,
          subject_id,
          subjects ( id, name ),
          papers (
            id,
            year,
            session,
            shift,
            exams ( id, name )
          )
        )
      `, { count: 'exact' })
      .range(offset, offset + Number(limit) - 1);

    if (difficulty) query = query.eq('difficulty', difficulty);
    if (topic_id)   query = query.eq('topic_id', topic_id);

    if (subject_id) {
      // Filter via sections → subjects
      const { data: sectionIds } = await supabase
        .from('sections')
        .select('id')
        .eq('subject_id', subject_id);
      if (sectionIds && sectionIds.length > 0) {
        query = query.in('section_id', sectionIds.map(s => s.id));
      } else {
        return res.json({ questions: [], total: 0, page: Number(page), limit: Number(limit) });
      }
    }

    if (year) {
      // Filter via sections → papers
      const { data: paperIds } = await supabase
        .from('papers')
        .select('id')
        .eq('year', Number(year));
      if (paperIds && paperIds.length > 0) {
        const { data: sectionIds } = await supabase
          .from('sections')
          .select('id')
          .in('paper_id', paperIds.map(p => p.id));
        if (sectionIds && sectionIds.length > 0) {
          query = query.in('section_id', sectionIds.map(s => s.id));
        } else {
          return res.json({ questions: [], total: 0, page: Number(page), limit: Number(limit) });
        }
      }
    }

    if (exam_type) {
      const { data: exams } = await supabase.from('exams').select('id').eq('name', exam_type);
      if (exams && exams.length > 0) {
        const { data: paperIds } = await supabase
          .from('papers')
          .select('id')
          .in('exam_id', exams.map(e => e.id));
        if (paperIds && paperIds.length > 0) {
          const { data: sectionIds } = await supabase
            .from('sections')
            .select('id')
            .in('paper_id', paperIds.map(p => p.id));
          if (sectionIds && sectionIds.length > 0) {
            query = query.in('section_id', sectionIds.map(s => s.id));
          } else {
            return res.json({ questions: [], total: 0, page: Number(page), limit: Number(limit) });
          }
        }
      }
    }

    const { data: questions, error, count } = await query;
    if (error) throw error;

    res.json({
      questions: questions || [],
      total: count || 0,
      page: Number(page),
      limit: Number(limit),
    });
  } catch (err) {
    console.error('getQuestions error:', err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getQuestions };