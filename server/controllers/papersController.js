const supabase = require('../supabase/supabaseClient');

async function getAllPapers(req, res) {
  try {
    const { year, exam_type, session, shift, subject_id } = req.query;

    let query = supabase
      .from('papers')
      .select(`
        *,
        exams ( id, name ),
        sections (
          id,
          subject_id,
          name,
          marks_per_question,
          negative_marking,
          subjects ( id, name )
        )
      `)
      .order('year', { ascending: false });

    if (year)      query = query.eq('year', Number(year));
    if (session)   query = query.eq('session', session);
    if (shift)     query = query.eq('shift', shift);

    if (exam_type) {
      const { data: examData, error: examError } = await supabase
        .from('exams')
        .select('id')
        .eq('name', exam_type)
        .single();
      if (!examError && examData) {
        query = query.eq('exam_id', examData.id);
      }
    }

    const { data: papers, error } = await query;
    if (error) throw error;

    // Attach question counts per paper
    const papersWithCounts = await Promise.all(papers.map(async (paper) => {
      const sectionIds = paper.sections.map(s => s.id);
      let count = 0;
      if (sectionIds.length > 0) {
        const { count: c, error: cErr } = await supabase
          .from('questions')
          .select('id', { count: 'exact', head: true })
          .in('section_id', sectionIds);
        if (!cErr) count = c;
      }

      // Filter by subject if requested
      if (subject_id) {
        const hasSubject = paper.sections.some(s => s.subject_id === subject_id);
        if (!hasSubject) return null;
      }

      return { ...paper, question_count: count };
    }));

    const filtered = papersWithCounts.filter(Boolean);
    res.json(filtered);
  } catch (err) {
    console.error('getAllPapers error:', err);
    res.status(500).json({ error: err.message });
  }
}

async function getPaperById(req, res) {
  try {
    const { id } = req.params;

    // Fetch paper with exam info
    const { data: paper, error: paperError } = await supabase
      .from('papers')
      .select('*, exams(id, name)')
      .eq('id', id)
      .single();

    if (paperError) throw paperError;
    if (!paper) return res.status(404).json({ error: 'Paper not found' });

    // Fetch sections with subject info
    const { data: sections, error: sectionsError } = await supabase
      .from('sections')
      .select('*, subjects(id, name)')
      .eq('paper_id', id)
      .order('name');

    if (sectionsError) throw sectionsError;

    // Fetch all questions for all sections
    const sectionIds = sections.map(s => s.id);
    const { data: questions, error: questionsError } = sectionIds.length > 0
      ? await supabase
          .from('questions')
          .select('*, topics(id, name)')
          .in('section_id', sectionIds)
      : { data: [], error: null };

    if (questionsError) throw questionsError;

    // Nest questions inside sections
    const sectionsWithQuestions = sections.map(section => ({
      ...section,
      questions: questions.filter(q => q.section_id === section.id),
    }));

    // Group sections by subject
    const subjectMap = {};
    for (const section of sectionsWithQuestions) {
      const subjectName = section.subjects.name;
      if (!subjectMap[subjectName]) {
        subjectMap[subjectName] = {
          subject: section.subjects,
          sections: [],
        };
      }
      subjectMap[subjectName].sections.push(section);
    }

    res.json({
      ...paper,
      subjects: Object.values(subjectMap),
    });
  } catch (err) {
    console.error('getPaperById error:', err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getAllPapers, getPaperById };