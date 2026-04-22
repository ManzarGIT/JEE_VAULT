-- ============================================================
-- JEE Vault — Seed Data
-- ============================================================

-- ─────────────────────────────────────────
-- EXAMS
-- ─────────────────────────────────────────
INSERT INTO exams (id, name, introduced_year) VALUES
  ('11111111-0000-0000-0000-000000000001', 'AIEEE',    2002),
  ('11111111-0000-0000-0000-000000000002', 'JEE Main', 2013);

-- ─────────────────────────────────────────
-- SUBJECTS
-- ─────────────────────────────────────────
INSERT INTO subjects (id, name) VALUES
  ('22222222-0000-0000-0000-000000000001', 'Physics'),
  ('22222222-0000-0000-0000-000000000002', 'Chemistry'),
  ('22222222-0000-0000-0000-000000000003', 'Mathematics');

-- ─────────────────────────────────────────
-- PAPERS
-- ─────────────────────────────────────────
INSERT INTO papers (id, exam_id, year, session, shift) VALUES
  ('33333333-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000001', 2010, NULL, NULL),
  ('33333333-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000002', 2023, 'Jan', 'S1'),
  ('33333333-0000-0000-0000-000000000003', '11111111-0000-0000-0000-000000000002', 2023, 'Jan', 'S2');

-- ─────────────────────────────────────────
-- TOPICS
-- ─────────────────────────────────────────
INSERT INTO topics (id, subject_id, name) VALUES
  -- Physics topics
  ('44444444-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000001', 'Mechanics'),
  ('44444444-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000001', 'Electrostatics'),
  ('44444444-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000001', 'Optics'),
  ('44444444-0000-0000-0000-000000000004', '22222222-0000-0000-0000-000000000001', 'Modern Physics'),
  ('44444444-0000-0000-0000-000000000005', '22222222-0000-0000-0000-000000000001', 'Thermodynamics'),
  ('44444444-0000-0000-0000-000000000006', '22222222-0000-0000-0000-000000000001', 'Waves'),
  -- Chemistry topics
  ('44444444-0000-0000-0000-000000000011', '22222222-0000-0000-0000-000000000002', 'Atomic Structure'),
  ('44444444-0000-0000-0000-000000000012', '22222222-0000-0000-0000-000000000002', 'Chemical Bonding'),
  ('44444444-0000-0000-0000-000000000013', '22222222-0000-0000-0000-000000000002', 'Organic Chemistry'),
  ('44444444-0000-0000-0000-000000000014', '22222222-0000-0000-0000-000000000002', 'Electrochemistry'),
  ('44444444-0000-0000-0000-000000000015', '22222222-0000-0000-0000-000000000002', 'Thermochemistry'),
  ('44444444-0000-0000-0000-000000000016', '22222222-0000-0000-0000-000000000002', 'Equilibrium'),
  -- Mathematics topics
  ('44444444-0000-0000-0000-000000000021', '22222222-0000-0000-0000-000000000003', 'Calculus'),
  ('44444444-0000-0000-0000-000000000022', '22222222-0000-0000-0000-000000000003', 'Algebra'),
  ('44444444-0000-0000-0000-000000000023', '22222222-0000-0000-0000-000000000003', 'Coordinate Geometry'),
  ('44444444-0000-0000-0000-000000000024', '22222222-0000-0000-0000-000000000003', 'Vectors & 3D'),
  ('44444444-0000-0000-0000-000000000025', '22222222-0000-0000-0000-000000000003', 'Probability'),
  ('44444444-0000-0000-0000-000000000026', '22222222-0000-0000-0000-000000000003', 'Trigonometry');

-- ─────────────────────────────────────────
-- SECTIONS — AIEEE 2010
-- ─────────────────────────────────────────
INSERT INTO sections (id, paper_id, subject_id, name, marks_per_question, negative_marking) VALUES
  ('55555555-1000-0000-0000-000000000001', '33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000001', 'Section A', 4, 1.0),
  ('55555555-1000-0000-0000-000000000002', '33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000002', 'Section A', 4, 1.0),
  ('55555555-1000-0000-0000-000000000003', '33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000003', 'Section A', 4, 1.0);

-- SECTIONS — JEE Main 2023 Jan S1
INSERT INTO sections (id, paper_id, subject_id, name, marks_per_question, negative_marking) VALUES
  ('55555555-2000-0000-0000-000000000001', '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000001', 'Section A', 4, 1.0),
  ('55555555-2000-0000-0000-000000000002', '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000001', 'Section B', 4, 0.0),
  ('55555555-2000-0000-0000-000000000003', '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000002', 'Section A', 4, 1.0),
  ('55555555-2000-0000-0000-000000000004', '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000002', 'Section B', 4, 0.0),
  ('55555555-2000-0000-0000-000000000005', '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000003', 'Section A', 4, 1.0),
  ('55555555-2000-0000-0000-000000000006', '33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000003', 'Section B', 4, 0.0);

-- SECTIONS — JEE Main 2023 Jan S2
INSERT INTO sections (id, paper_id, subject_id, name, marks_per_question, negative_marking) VALUES
  ('55555555-3000-0000-0000-000000000001', '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000001', 'Section A', 4, 1.0),
  ('55555555-3000-0000-0000-000000000002', '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000001', 'Section B', 4, 0.0),
  ('55555555-3000-0000-0000-000000000003', '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000002', 'Section A', 4, 1.0),
  ('55555555-3000-0000-0000-000000000004', '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000002', 'Section B', 4, 0.0),
  ('55555555-3000-0000-0000-000000000005', '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000003', 'Section A', 4, 1.0),
  ('55555555-3000-0000-0000-000000000006', '33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000003', 'Section B', 4, 0.0);

-- ─────────────────────────────────────────
-- QUESTIONS — AIEEE 2010
-- ─────────────────────────────────────────

-- Physics (5 questions)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000001',
  'A particle starts from rest and moves with constant acceleration $a$. The ratio of the distance covered in the $n$-th second to the distance covered in $n$ seconds is:',
  '["$\\\\frac{2n-1}{2n^2}$","$\\\\frac{2n+1}{2n^2}$","$\\\\frac{2n-1}{n^2}$","$\\\\frac{2n+1}{n^2}$"]',
  0,
  'Distance in n-th second: $S_n = u + \\frac{a}{2}(2n-1) = \\frac{a}{2}(2n-1)$ (since $u=0$). Distance in $n$ seconds: $S = \\frac{1}{2}an^2$. Ratio $= \\frac{\\frac{a}{2}(2n-1)}{\\frac{1}{2}an^2} = \\frac{2n-1}{n^2}$, which matches option (C).',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000002',
  'Two charges $+q$ and $-q$ are placed at positions $(a, 0, 0)$ and $(-a, 0, 0)$ respectively. The electric field at the origin is:',
  '["Zero","$\\\\frac{q}{4\\\\pi\\\\epsilon_0 a^2}$ along $+x$","$\\\\frac{q}{2\\\\pi\\\\epsilon_0 a^2}$ along $-x$","$\\\\frac{q}{2\\\\pi\\\\epsilon_0 a^2}$ along $+x$"]',
  2,
  'Field due to $+q$ at origin points in $-x$ direction. Field due to $-q$ at origin also points in $-x$ direction (toward $-q$). Both fields add up. Total $E = \\frac{2kq}{a^2} = \\frac{q}{2\\pi\\epsilon_0 a^2}$ along $-x$. So option (C) is correct.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000003',
  'A convex lens of focal length $f$ forms a real image of an object placed at distance $u$ from the lens. If $m$ is the lateral magnification, then $f$ equals:',
  '["$\\\\frac{mu}{m-1}$","$\\\\frac{u}{1-m}$","$\\\\frac{mu}{1-m}$","$\\\\frac{u(m-1)}{m}$"]',
  2,
  'Using lens formula $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ and $m = \\frac{v}{u}$, so $v = mu$. Then $\\frac{1}{mu} - \\frac{1}{u} = \\frac{1}{f}$. This gives $\\frac{1-m}{mu} = \\frac{1}{f}$, hence $f = \\frac{mu}{1-m}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000004',
  'The de Broglie wavelength of an electron accelerated through a potential difference of $V$ volts is approximately:',
  '["$\\\\frac{1.226}{\\\\sqrt{V}}$ nm","$\\\\frac{12.26}{\\\\sqrt{V}}$ Å","$\\\\frac{1.226}{\\\\sqrt{V}}$ Å","$\\\\frac{0.1226}{\\\\sqrt{V}}$ nm"]',
  2,
  'Using $\\lambda = \\frac{h}{\\sqrt{2meV}}$. Substituting values: $\\lambda = \\frac{6.626\\times10^{-34}}{\\sqrt{2\\times9.1\\times10^{-31}\\times1.6\\times10^{-19}\\times V}} = \\frac{1.226}{\\sqrt{V}}$ Å.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000005',
  'One mole of an ideal gas undergoes an isothermal expansion at temperature $T$. The work done by the gas when the volume doubles is:',
  '["$RT\\\\ln 2$","$RT$","$2RT$","$RT/2$"]',
  0,
  'For isothermal process, work done $W = nRT\\ln\\frac{V_2}{V_1} = 1 \\times RT \\times \\ln 2 = RT\\ln 2$.',
  'mcq',
  'easy',
  4
);

-- Chemistry (5 questions)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000011',
  'The number of radial nodes in a $3p$ orbital is:',
  '["0","1","2","3"]',
  1,
  'Number of radial nodes $= n - l - 1 = 3 - 1 - 1 = 1$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000012',
  'Which of the following molecules has a linear geometry?',
  '["$H_2O$","$NH_3$","$CO_2$","$SO_2$"]',
  2,
  '$CO_2$ has sp hybridization on carbon giving linear geometry. $H_2O$ is bent (sp3), $NH_3$ is trigonal pyramidal (sp3), $SO_2$ is bent (sp2 with lone pair).',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000013',
  'Which reagent converts an alkene to a vicinal diol?',
  '["$Br_2/CCl_4$","Cold dilute $KMnO_4$","Hot conc. $KMnO_4$","$HBr$"]',
  1,
  'Cold dilute $KMnO_4$ (Baeyer''s reagent) converts alkenes to vicinal diols (syn dihydroxylation). Hot concentrated $KMnO_4$ causes oxidative cleavage.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000015',
  'For the reaction $C(s) + O_2(g) \\rightarrow CO_2(g)$, $\\Delta H = -393.5$ kJ/mol. This value represents:',
  '["Heat of combustion of carbon","Heat of formation of $CO_2$","Both (A) and (B)","Neither (A) nor (B)"]',
  2,
  'The reaction shows complete combustion of 1 mol carbon (heat of combustion) AND formation of 1 mol $CO_2$ from its constituent elements in standard states (heat of formation). So both definitions apply simultaneously.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000016',
  'At $25°C$, $K_a$ of acetic acid is $1.8 \\times 10^{-5}$. The pH of a $0.1$ M solution of acetic acid is approximately:',
  '["2.87","3.87","4.87","1.87"]',
  0,
  '$[H^+] = \\sqrt{K_a \\times C} = \\sqrt{1.8\\times10^{-5} \\times 0.1} = \\sqrt{1.8\\times10^{-6}} = 1.34\\times10^{-3}$ M. $pH = -\\log(1.34\\times10^{-3}) \\approx 2.87$.',
  'mcq',
  'medium',
  4
);

-- Mathematics (5 questions)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000021',
  'If $f(x) = x^3 - 3x^2 + 3x - 100$, then $f(x)$ is:',
  '["Increasing on $\\mathbb{R}$","Decreasing on $\\mathbb{R}$","Neither increasing nor decreasing","Increasing on $(0,\\infty)$ only"]',
  0,
  '$f''(x) = 3x^2 - 6x + 3 = 3(x-1)^2 \\geq 0$ for all $x \\in \\mathbb{R}$, and equals zero only at $x=1$. So $f$ is monotonically increasing on all of $\\mathbb{R}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000022',
  'The number of solutions of the equation $\\tan^{-1}(x-1) + \\tan^{-1}(x) + \\tan^{-1}(x+1) = \\tan^{-1}(3x)$ is:',
  '["1","2","3","4"]',
  2,
  'Using addition formula and simplifying, we get $3x - x^3 = 3x(1-3x^2)$, i.e., $8x^3 = 0$ giving $x = 0$, plus $x = \\pm\\frac{1}{\\sqrt{2}}$ from domain boundary analysis. Total 3 solutions.',
  'mcq',
  'hard',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000023',
  'The eccentricity of the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ is:',
  '["$\\\\frac{\\\\sqrt{7}}{4}$","$\\\\frac{3}{4}$","$\\\\frac{\\\\sqrt{7}}{3}$","$\\\\frac{4}{3}$"]',
  0,
  'Here $a^2 = 16$, $b^2 = 9$. $c^2 = a^2 - b^2 = 16 - 9 = 7$. Eccentricity $e = \\frac{c}{a} = \\frac{\\sqrt{7}}{4}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000025',
  'A bag contains 5 red and 3 blue balls. Two balls are drawn at random without replacement. The probability that both are red is:',
  '["$\\\\frac{5}{14}$","$\\\\frac{5}{16}$","$\\\\frac{5}{28}$","$\\\\frac{25}{64}$"]',
  0,
  '$P = \\frac{^5C_2}{^8C_2} = \\frac{10}{28} = \\frac{5}{14}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-1000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000026',
  'The value of $\\sin 18°$ is:',
  '["$\\\\frac{\\\\sqrt{5}-1}{4}$","$\\\\frac{\\\\sqrt{5}+1}{4}$","$\\\\frac{\\\\sqrt{5}-1}{2}$","$\\\\frac{1}{4}$"]',
  0,
  'Let $\\theta = 18°$. Then $5\\theta = 90°$, so $\\sin 2\\theta = \\cos 3\\theta$. Expanding and simplifying: $4\\sin^2\\theta + 2\\sin\\theta - 1 = 0$. $\\sin\\theta = \\frac{-2 + \\sqrt{4+16}}{8} = \\frac{\\sqrt{5}-1}{4}$.',
  'mcq',
  'medium',
  4
);

-- ─────────────────────────────────────────
-- QUESTIONS — JEE Main 2023 Jan S1
-- ─────────────────────────────────────────

-- Physics Section A (4 MCQ)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000001',
  'A projectile is fired with velocity $u$ at angle $\\theta$ to the horizontal. The time of flight is $T$ and horizontal range is $R$. If $\\theta = 45°$, which of the following is correct?',
  '["$R = gT^2$","$R = gT^2/2$","$R = 2gT^2$","$R = gT^2/4$"]',
  1,
  'At $\\theta = 45°$: $T = \\frac{2u\\sin45°}{g} = \\frac{u\\sqrt{2}}{g}$. $R = \\frac{u^2\\sin90°}{g} = \\frac{u^2}{g}$. Now $gT^2 = g\\cdot\\frac{2u^2}{g^2} = \\frac{2u^2}{g}$. So $R = \\frac{gT^2}{2}$.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000002',
  'A parallel plate capacitor with plate area $A$ and separation $d$ is charged to potential $V$. The energy stored in the capacitor is:',
  '["$\\\\frac{\\\\epsilon_0 A V^2}{2d}$","$\\\\frac{\\\\epsilon_0 A V^2}{d}$","$\\\\frac{2\\\\epsilon_0 A V^2}{d}$","$\\\\frac{\\\\epsilon_0 A V}{2d}$"]',
  0,
  '$C = \\frac{\\epsilon_0 A}{d}$. Energy $U = \\frac{1}{2}CV^2 = \\frac{1}{2}\\cdot\\frac{\\epsilon_0 A}{d}\\cdot V^2 = \\frac{\\epsilon_0 A V^2}{2d}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000006',
  'Two waves of same frequency and amplitude travel in opposite directions on a string. The resulting standing wave has:',
  '["Nodes and antinodes at all points","Fixed nodes and fixed antinodes","Moving nodes","No energy"]',
  1,
  'Standing waves are formed by superposition of two identical waves traveling in opposite directions. They produce fixed nodes (zero displacement) and fixed antinodes (maximum displacement) at definite positions.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000004',
  'In photoelectric effect, stopping potential $V_0$ is related to frequency $\\nu$ of incident light by ($\\phi$ = work function, $h$ = Planck constant):',
  '["$eV_0 = h\\nu - \\phi$","$eV_0 = h\\nu + \\phi$","$eV_0 = \\phi - h\\nu$","$eV_0 = h\\nu\\cdot\\phi$"]',
  0,
  'By Einstein''s photoelectric equation: $KE_{max} = h\\nu - \\phi$. The stopping potential $V_0$ is defined such that $eV_0 = KE_{max}$. Hence $eV_0 = h\\nu - \\phi$.',
  'mcq',
  'easy',
  4
);

-- Physics Section B (1 Integer)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000005',
  'A gas expands adiabatically such that its volume doubles. If $\\gamma = 1.5$, the ratio $T_f/T_i$ is $\\frac{1}{x}$ where $x = ?$ (Answer as integer closest to $2^{\\gamma - 1}$)',
  NULL,
  2,
  'For adiabatic process: $TV^{\\gamma-1} = \\text{const}$. $\\frac{T_f}{T_i} = \\left(\\frac{V_i}{V_f}\\right)^{\\gamma-1} = \\left(\\frac{1}{2}\\right)^{0.5} = \\frac{1}{\\sqrt{2}} \\approx \\frac{1}{1.414}$. Since $2^{\\gamma-1} = 2^{0.5} = \\sqrt{2} \\approx 1.414$, the integer answer is $x = 2$.',
  'integer',
  'hard',
  4
);

-- Chemistry Section A (4 MCQ)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000014',
  'In a galvanic cell with $E°_{cell} = 1.1$ V at $25°C$, the standard Gibbs energy change $\\Delta G°$ for $n = 2$ is:',
  '["$-212.3$ kJ/mol","$+212.3$ kJ/mol","$-106.15$ kJ/mol","$+106.15$ kJ/mol"]',
  0,
  '$\\Delta G° = -nFE°_{cell} = -2 \\times 96485 \\times 1.1 = -212267$ J/mol $\\approx -212.3$ kJ/mol.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000013',
  'Which of the following undergoes $S_N1$ reaction most readily?',
  '["$CH_3Cl$","$(CH_3)_2CHCl$","$(CH_3)_3CCl$","$CH_3CH_2Cl$"]',
  2,
  '$S_N1$ reaction rate depends on stability of carbocation intermediate. $(CH_3)_3CCl$ gives tertiary carbocation, which is most stable. Hence it undergoes $S_N1$ most readily.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000011',
  'The quantum numbers for the last electron in $Cl$ (Z=17) are:',
  '["$n=3, l=1, m_l=0, m_s=+\\frac{1}{2}$","$n=3, l=1, m_l=1, m_s=-\\frac{1}{2}$","$n=3, l=0, m_l=0, m_s=+\\frac{1}{2}$","$n=3, l=2, m_l=0, m_s=+\\frac{1}{2}$"]',
  1,
  'Cl configuration: $[Ne]3s^23p^5$. The last electron goes into $3p$ subshell. $n=3, l=1$. By Hund''s rule and filling, the last electron pairs in $m_l=1$ orbital with $m_s = -\\frac{1}{2}$.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000015',
  'For which process is $\\Delta S > 0$?',
  '["Freezing of water","Condensation of steam","Dissolving sugar in water","Crystallization of salt"]',
  2,
  'Dissolution of sugar in water increases randomness/disorder of the system. Hence $\\Delta S > 0$. All other processes involve decrease in disorder.',
  'mcq',
  'easy',
  4
);

-- Chemistry Section B (1 Integer)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000004',
  '44444444-0000-0000-0000-000000000016',
  'For the equilibrium $N_2 + 3H_2 \\rightleftharpoons 2NH_3$, in $K_p = \\frac{p^2_{NH_3}}{p_{N_2} \\cdot p^3_{H_2}}$, what is the sum of absolute values of all exponents?',
  NULL,
  6,
  '$K_p = \\frac{p^2_{NH_3}}{p_{N_2} \\cdot p^3_{H_2}}$. The exponents are 2 (for $NH_3$), 1 (for $N_2$), and 3 (for $H_2$). Sum $= 2 + 1 + 3 = 6$.',
  'integer',
  'easy',
  4
);

-- Mathematics Section A (4 MCQ)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000021',
  'The value of $\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x} dx$ is:',
  '["$0$","$\\frac{\\pi}{2}$","$\\frac{\\pi}{4}$","$1$"]',
  2,
  'Let $I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}dx$. Using property $\\int_0^{a}f(x)dx = \\int_0^{a}f(a-x)dx$: $I = \\int_0^{\\pi/2}\\frac{\\cos x}{\\cos x + \\sin x}dx$. Adding: $2I = \\int_0^{\\pi/2}1\\,dx = \\frac{\\pi}{2}$. So $I = \\frac{\\pi}{4}$.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000022',
  'If $\\alpha$ and $\\beta$ are roots of $x^2 - 5x + 6 = 0$, then $\\alpha^3 + \\beta^3$ equals:',
  '["$35$","$45$","$55$","$25$"]',
  0,
  '$\\alpha + \\beta = 5$, $\\alpha\\beta = 6$. $\\alpha^2 + \\beta^2 = 25 - 12 = 13$. $\\alpha^3 + \\beta^3 = (\\alpha+\\beta)(\\alpha^2-\\alpha\\beta+\\beta^2) = 5 \\times (13 - 6) = 35$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000024',
  'The angle between vectors $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b} = \\hat{j} + \\hat{k}$ is:',
  '["$30°$","$45°$","$60°$","$90°$"]',
  2,
  '$\\vec{a}\\cdot\\vec{b} = 1$. $|\\vec{a}| = \\sqrt{2}$, $|\\vec{b}| = \\sqrt{2}$. $\\cos\\theta = \\frac{1}{2}$. $\\theta = 60°$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000023',
  'The equation of a circle with centre $(2, -3)$ and radius $5$ is:',
  '["$(x-2)^2+(y+3)^2=25$","$(x+2)^2+(y-3)^2=25$","$(x-2)^2+(y-3)^2=25$","$(x+2)^2+(y+3)^2=25$"]',
  0,
  'Standard equation: $(x-h)^2 + (y-k)^2 = r^2$. Here $h=2, k=-3, r=5$: $(x-2)^2 + (y+3)^2 = 25$.',
  'mcq',
  'easy',
  4
);

-- Mathematics Section B (1 Integer)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-2000-0000-0000-000000000006',
  '44444444-0000-0000-0000-000000000021',
  'If $f(x) = x^2 + bx + c$ has minimum value $-5$ at $x = 2$, then $b + c$ equals:',
  NULL,
  -5,
  'Vertex at $x = -b/2 = 2 \\Rightarrow b = -4$. Minimum value $f(2) = 4 + 2b + c = -5 \\Rightarrow 4 - 8 + c = -5 \\Rightarrow c = -1$. So $b + c = -4 + (-1) = -5$.',
  'integer',
  'medium',
  4
);

-- ─────────────────────────────────────────
-- QUESTIONS — JEE Main 2023 Jan S2
-- ─────────────────────────────────────────

-- Physics Section A (4 MCQ)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000001',
  'A body of mass $m$ is tied to a string of length $L$ and rotated in a vertical circle. Minimum speed at the top to maintain contact is:',
  '["$\\sqrt{gL}$","$\\sqrt{2gL}$","$\\sqrt{5gL}$","$\\sqrt{3gL}$"]',
  0,
  'At the top of the circle, for minimum speed: centripetal force = gravity (tension = 0). $\\frac{mv^2}{L} = mg \\Rightarrow v = \\sqrt{gL}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000003',
  'In Young''s double slit experiment with wavelength $\\lambda$ and slit separation $d$, the fringe width is $\\beta$. If $d$ is halved, the new fringe width is:',
  '["$\\beta/2$","$\\beta$","$2\\beta$","$4\\beta$"]',
  2,
  'Fringe width $\\beta = \\frac{\\lambda D}{d}$. If $d \\to d/2$: $\\beta'' = \\frac{\\lambda D}{d/2} = \\frac{2\\lambda D}{d} = 2\\beta$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000002',
  'In a uniform electric field $E$, a charge $+q$ is displaced by distance $d$ at angle $60°$ to the field. Work done by the field is:',
  '["$qEd\\cos 60°$","$qEd\\sin 60°$","$qEd$","$0$"]',
  0,
  'Work done by electric field $W = qE \\cdot d\\cos\\theta = qEd\\cos 60° = \\frac{qEd}{2}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000005',
  'A Carnot engine operates between $T_1 = 800$ K and $T_2 = 400$ K. Its efficiency is:',
  '["$25\\%$","$50\\%$","$75\\%$","$100\\%$"]',
  1,
  'Carnot efficiency $\\eta = 1 - \\frac{T_2}{T_1} = 1 - \\frac{400}{800} = 0.5 = 50\\%$.',
  'mcq',
  'easy',
  4
);

-- Physics Section B (1 Integer)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000006',
  'A string of length 2 m is fixed at both ends. The number of antinodes in the 4th harmonic is:',
  NULL,
  4,
  'For a string fixed at both ends, the $n$th harmonic has $n$ antinodes. For the 4th harmonic, the number of antinodes $= 4$.',
  'integer',
  'easy',
  4
);

-- Chemistry Section A (4 MCQ)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000012',
  'Which of the following has the highest bond order?',
  '["$N_2$","$O_2$","$F_2$","$B_2$"]',
  0,
  '$N_2$: bond order $= 3$. $O_2$: bond order $= 2$. $F_2$: bond order $= 1$. $B_2$: bond order $= 1$. $N_2$ has highest bond order.',
  'mcq',
  'medium',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000013',
  'The IUPAC name of $CH_3-CH(OH)-CH_2-CH_3$ is:',
  '["2-butanol","3-butanol","1-butanol","2-methylpropanol"]',
  0,
  'The longest chain has 4 carbons (butane). $-OH$ is on C2. IUPAC name: butan-2-ol or 2-butanol.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000014',
  'Standard reduction potential of $Zn^{2+}/Zn$ is $-0.76$ V and $Cu^{2+}/Cu$ is $+0.34$ V. EMF of the Daniell cell is:',
  '["$0.42$ V","$1.10$ V","$0.76$ V","$0.34$ V"]',
  1,
  '$E°_{cell} = E°_{cathode} - E°_{anode} = 0.34 - (-0.76) = 1.10$ V.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000011',
  'The first ionization energy is highest for which element?',
  '["$Na$","$Mg$","$Al$","$Ne$"]',
  3,
  'Noble gases have the highest ionization energies due to completely filled stable electronic configurations. $Ne$ has the highest first ionization energy among these options.',
  'mcq',
  'easy',
  4
);

-- Chemistry Section B (1 Integer)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000004',
  '44444444-0000-0000-0000-000000000015',
  'Enthalpy of combustion of methane is $-890$ kJ/mol. How many moles of methane must be burned to release $4450$ kJ of heat?',
  NULL,
  5,
  'Moles of methane $= \\frac{4450}{890} = 5$ moles.',
  'integer',
  'easy',
  4
);

-- Mathematics Section A (4 MCQ)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000021',
  'The area bounded by the curve $y = x^2$, x-axis and lines $x = 1$ and $x = 3$ is:',
  '["$\\frac{26}{3}$","$\\frac{28}{3}$","$9$","$\\frac{8}{3}$"]',
  0,
  '$A = \\int_1^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_1^3 = \\frac{27}{3} - \\frac{1}{3} = \\frac{26}{3}$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000022',
  'If $z = 3 + 4i$, then $|z|^2$ is:',
  '["$7$","$25$","$5$","$12$"]',
  1,
  '$|z|^2 = 3^2 + 4^2 = 9 + 16 = 25$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000025',
  'If events $A$ and $B$ are independent with $P(A) = 0.4$ and $P(B) = 0.5$, then $P(A \\cup B)$ is:',
  '["$0.9$","$0.7$","$0.2$","$0.8$"]',
  1,
  '$P(A \\cup B) = P(A) + P(B) - P(A)P(B) = 0.4 + 0.5 - 0.2 = 0.7$.',
  'mcq',
  'easy',
  4
),
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000021',
  'The derivative of $\\ln(\\sin x)$ with respect to $x$ is:',
  '["$\\cot x$","$\\tan x$","$-\\cot x$","$\\sec x$"]',
  0,
  '$\\frac{d}{dx}\\ln(\\sin x) = \\frac{1}{\\sin x} \\cdot \\cos x = \\cot x$.',
  'mcq',
  'easy',
  4
);

-- Mathematics Section B (1 Integer)
INSERT INTO questions (id, section_id, topic_id, text, options, correct_answer, solution, question_type, difficulty, marks) VALUES
(
  uuid_generate_v4(),
  '55555555-3000-0000-0000-000000000006',
  '44444444-0000-0000-0000-000000000022',
  'The number of ways to arrange the letters of the word "BANANA" is:',
  NULL,
  60,
  'BANANA has 6 letters: B(1), A(3), N(2). Number of arrangements $= \\frac{6!}{1! \\cdot 3! \\cdot 2!} = \\frac{720}{12} = 60$.',
  'integer',
  'easy',
  4
);