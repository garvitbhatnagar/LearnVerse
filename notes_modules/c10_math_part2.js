// Class 10 Mathematics (Code 041) — Chapters 6 to 10
module.exports = {
  "c10-math_ch6": {
    chapterNum: 6,
    title: "Triangles",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Architecture, bridge trusses, and satellite surveying depend on similar shapes—figures sharing identical shape though scaled in size! Unlike congruent triangles (identical shape AND identical size), <strong>similar triangles</strong> preserve all corresponding angles while keeping corresponding sides strictly proportional.<br><br>This pivotal geometry chapter proves the <strong>Basic Proportionality Theorem (Thales Theorem)</strong> and its converse, establishes the <strong>AAA, AA, SSS, and SAS similarity criteria</strong>, and proves classical proportional relationships across trapeziums and shadow heights.",
    learningObjectives: [
      "Distinguish congruent figures from similar polygons (equal corresponding angles + proportional sides).",
      "Prove and apply the Basic Proportionality Theorem (Thales Theorem: DE ∥ BC ⇒ AD/DB = AE/EC) and its converse.",
      "Apply AA/AAA, SSS, and SAS similarity criteria to prove geometric riders and compute unknown lengths."
    ],
    topics: [
      {
        id: "c10m6-t1",
        title: "1. Similar Figures & Basic Proportionality Theorem (Thales)",
        subtopics: ["Congruent vs Similar", "BPT Statement & Proof", "Converse of BPT"],
        content: "Two polygons of the same number of sides are <strong>similar</strong> if (i) all corresponding angles are equal, AND (ii) all corresponding sides are in the same ratio (scale factor). Every circle, every square, and every equilateral triangle pair are similar; rectangles vs rhombuses require checking both angles AND side ratios!<br><br><strong>Basic Proportionality Theorem (Thales Theorem):</strong> If a line is drawn parallel to one side of a triangle intersecting the other two sides at distinct points, the other two sides are divided in the same ratio.<br>• In ΔABC, if DE ∥ BC: <code>AD / DB = AE / EC</code> (and corollaries <code>AD / AB = AE / AC = DE / BC</code>).<br>• <strong>Converse:</strong> If <code>AD/DB = AE/EC</code>, then <code>DE ∥ BC</code>."
      },
      {
        id: "c10m6-t2",
        title: "2. Criteria for Similarity of Triangles (AA/AAA, SSS, SAS)",
        subtopics: ["AAA / AA Criterion", "SSS Criterion", "SAS Included Angle Criterion", "Vertical Lamp-Post Shadows"],
        content: "1. <strong>AAA (or AA) Criterion:</strong> If two angles of one triangle equal two corresponding angles of another, the third angle automatically matches (180° sum) and the triangles are similar (<code>ΔABC ~ ΔDEF</code>).<br>2. <strong>SSS Criterion:</strong> If sides of one triangle are proportional to sides of another, corresponding angles are equal → similar.<br>3. <strong>SAS Criterion:</strong> One angle equals one angle AND sides <em>including</em> these angles are proportional → similar.<br><em>Notation Rule:</em> Match vertex correspondence strictly! <code>ΔABC ~ ΔQRP</code> implies <code>∠A = ∠Q, ∠B = ∠R, ∠C = ∠P</code>."
      }
    ],
    keyDefinitions: [
      { term: "Similar Polygons", definition: "Polygons having equal corresponding angles and proportional corresponding sides." },
      { term: "Basic Proportionality Theorem", definition: "Line parallel to one triangle side divides the remaining two sides in equal ratio." }
    ],
    formulasAndEquations: [
      { name: "Thales / BPT Corollaries", formula: "DE ∥ BC ⇒ AD/DB = AE/EC   &   AD/AB = AE/AC = DE/BC", explanation: "Be careful: DE/BC matches AD/AB (part-to-whole), NOT AD/DB!", example: "AD=3, DB=6, AE=4 ⇒ EC = (4×6)/3 = 8." }
    ],
    importantPoints: [
      "All congruent triangles are similar (scale factor 1:1), yet similar triangles need NOT be congruent.",
      "Always use AD/AB = DE/BC (whole side AB in denominator), NEVER AD/DB = DE/BC!",
      "Diagonals of a trapezium divide each other proportionally: AO/OC = BO/OD."
    ],
    commonMistakes: [
      { mistake: "Writing AD/DB = DE/BC.", correction: "DE and BC are whole bases of ΔADE and ΔABC, so compare them to AD/AB (NOT AD/DB)!" },
      { mistake: "Ordering similarity vertices arbitrarily.", correction: "Match equal angles vertex-by-vertex so side ratios correspond accurately." }
    ],
    summary: "Similar triangles share equal angles and proportional sides verified by AA/AAA, SSS, or SAS criteria. The Basic Proportionality Theorem (Thales Theorem) guarantees parallel cuts divide sides proportionally, powering trapezium diagonal theorems and real-world shadow height calculations.",
    quickRevision: [
      "All circles, squares, equilateral triangles are similar.",
      "BPT: DE ∥ BC ⇒ AD/DB = AE/EC and AD/AB = DE/BC.",
      "Similarity criteria: AA/AAA, SSS, SAS (never SSA)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "State and prove Basic Proportionality Theorem (Thales Theorem).", a: "Statement: Line parallel to one side of ΔABC intersecting AB at D and AC at E satisfies AD/DB = AE/EC. Proof uses areas of ΔADE/ΔBDE = AD/DB and ΔADE/ΔCDE = AE/EC; since ΔBDE and ΔCDE lie on same base DE between parallels DE ∥ BC, areas equal ⇒ ratios equal.", marks: 5 },
        { q: "In ΔABC, DE ∥ BC with AD=1.5 cm, DB=3 cm, AE=1 cm. Find EC.", a: "1.5/3 = 1/EC ⇒ EC = 2 cm.", marks: 1 },
        { q: "Check if DE ∥ QR in ΔPQR where PE=3.9 cm, EQ=3 cm, PF=3.6 cm, FR=2.4 cm.", a: "PE/EQ = 3.9/3 = 1.3; PF/FR = 3.6/2.4 = 1.5. Ratios unequal ⇒ NOT parallel.", marks: 2 },
        { q: "Diagonals of trapezium ABCD (AB ∥ DC) intersect at O. Show AO/BO = CO/DO.", a: "ΔAOB ~ ΔCOD by AA (alternate interior angles + vertically opposite) ⇒ AO/CO = BO/DO ⇒ AO/BO = CO/DO.", marks: 3 },
        { q: "A 90 cm tall girl walks away from a 3.6 m lamp-post at 1.2 m/s. Find shadow length after 4 s.", a: "Distance walked = 4.8 m. Similar triangles: (4.8 + s)/s = 3.6/0.9 = 4 ⇒ 3s = 4.8 ⇒ s = 1.6 m.", marks: 3 },
        { q: "Vertical 6 m pole casts 4 m shadow while tower casts 28 m shadow. Find tower height.", a: "h/28 = 6/4 ⇒ h = 42 m.", marks: 2 },
        { q: "If ΔABC ~ ΔDEF, AB=4, DE=6, EF=9, FD=12, find perimeter of ΔABC.", a: "Scale 4/6 = 2/3. Perimeter(DEF)=27 ⇒ Perimeter(ABC) = 27 × (2/3) = 18 cm.", marks: 2 },
        { q: "In ΔABC, DE ∥ BC with AD=2, DB=3, BC=7.5. Find DE.", a: "AD/AB = DE/BC ⇒ 2/5 = DE/7.5 ⇒ DE = 3 cm.", marks: 2 },
        { q: "Give two distinct examples of non-similar figures.", a: "A square and a rhombus; a scalene triangle and an equilateral triangle.", marks: 1 },
        { q: "State AA similarity criterion.", a: "If two angles of one triangle equal two angles of another, the two triangles are similar.", marks: 1 },
        { q: "Prove diagonals of a quadrilateral dividing proportionally (AO/BO = CO/DO) make it a trapezium.", a: "Draw EO ∥ AB meeting AD at E → AE/ED = BO/OD = AO/OC ⇒ EO ∥ DC ⇒ AB ∥ DC (Trapezium).", marks: 3 },
        { q: "In ΔABC, D sits on BC such that ∠ADC = ∠BAC. Prove CA² = CB·CD.", a: "ΔABC ~ ΔDAC (∠C common, ∠BAC=∠ADC) ⇒ CA/CD = CB/CA ⇒ CA² = CB·CD.", marks: 3 },
        { q: "If AD and PM are medians of similar triangles ΔABC ~ ΔPQR, prove AB/PQ = AD/PM.", a: "AB/PQ = BC/QR = (½BC)/(½QR) = BD/QM and ∠B=∠Q ⇒ ΔABD ~ ΔPQM (SAS) ⇒ AB/PQ = AD/PM.", marks: 3 },
        { q: "In trapezium ABCD (AB ∥ DC), EF ∥ AB cuts AD at E, BC at F. Show AE/ED = BF/FC.", a: "Join AC cutting EF at G → AE/ED = AG/GC = BF/FC by BPT twice.", marks: 3 },
        { q: "If sides of a triangle are 3, 4, 6 cm and a similar triangle has shortest side 9 cm, find remaining sides.", a: "Scale ×3 → 9 cm, 12 cm, 18 cm.", marks: 2 },
        { q: "Check similarity of ΔABC (AB=2, BC=2.5, CA=3) and ΔPQR (PQ=6, QR=7.5, PR=9).", a: "Ratios 2/6 = 2.5/7.5 = 3/9 = 1/3 ⇒ Similar by SSS.", marks: 2 },
        { q: "Point E lies on extended CB of isosceles ΔABC (AB=AC); AD ⊥ BC, EF ⊥ AC. Prove ΔABD ~ ΔECF.", a: "∠B = ∠C (isosceles) and ∠ADB = ∠EFC = 90° ⇒ AA similarity.", marks: 2 },
        { q: "In ΔABC, DE ∥ BC with AD = x, DB = x-2, AE = x+2, EC = x-1. Find x.", a: "x/(x-2) = (x+2)/(x-1) ⇒ x² - x = x² - 4 ⇒ x = 4.", marks: 3 },
        { q: "Show line drawn through midpoint of one side parallel to second side bisects third side.", a: "AD/DB = 1 ⇒ AE/EC = 1 ⇒ AE = EC.", marks: 2 },
        { q: "In ΔPQR, S and T lie on PR and QR with ∠P = ∠RTS. Show ΔRPQ ~ ΔRTS.", a: "∠R common and ∠P = ∠RTS ⇒ AA similarity.", marks: 2 },
        { q: "Why is SSA not a valid universal similarity criterion?", a: "Two triangles can share two proportional adjacent sides and a non-included angle with completely different third sides/angles.", marks: 2 },
        { q: "Two sides & median AM of ΔABC are proportional to PQ, QR & median PN of ΔPQR. Show ΔABC ~ ΔPQR.", a: "ΔABM ~ ΔPQN (SSS) ⇒ ∠B = ∠Q ⇒ ΔABC ~ ΔPQR (SAS).", marks: 4 },
        { q: "If ΔABC ~ ΔDEF and ∠A=47°, ∠E=83°, find ∠C.", a: "∠B = ∠E = 83° ⇒ ∠C = 180 - (47+83) = 50°.", marks: 2 },
        { q: "Find altitude of an equilateral triangle of side 2a using similarity/Pythagoras.", a: "a√3.", marks: 1 },
        { q: "Ratio of perimeters of two similar triangles equals ratio of their corresponding:", a: "Sides, medians, altitudes, and angle bisectors.", marks: 2 }
      ],
      mcqs: [
        { q: "All ___ triangles are always similar.", options: ["Isosceles", "Right", "Equilateral", "Scalene"], ans: 2, explanation: "Every equilateral triangle has all angles 60° and equal side ratios." },
        { q: "In ΔABC, DE ∥ BC with AD=2 cm, DB=3 cm, AE=4 cm. EC =", options: ["5 cm", "6 cm", "8 cm", "10 cm"], ans: 1, explanation: "2/3 = 4/EC ⇒ EC = 6 cm." },
        { q: "If ΔABC ~ ΔQRP, which angle equals ∠C?", options: ["∠Q", "∠R", "∠P", "∠A"], ans: 2, explanation: "Third vertex C aligns with third vertex P." },
        { q: "In ΔABC ~ ΔPQR, if AB/PQ = 1/3, then Perimeter(ΔABC)/Perimeter(ΔPQR) is:", options: ["1/9", "1/3", "3", "9"], ans: 1, explanation: "Perimeters scale linearly in exact same ratio as sides." },
        { q: "A 6 m pole casts a 4 m shadow when a nearby tower casts a 28 m shadow. Tower height:", options: ["21 m", "42 m", "36 m", "48 m"], ans: 1, explanation: "6/4 × 28 = 42 m." },
        { q: "Which pair of polygons is NEVER similar?", options: ["Two squares", "Two circles", "A square and a rhombus", "Two equilateral triangles"], ans: 2, explanation: "Angles differ (90° vs non-90°)." },
        { q: "Basic Proportionality Theorem is also known as:", options: ["Pythagoras Theorem", "Thales Theorem", "Euclid's Lemma", "Heron's Rule"], ans: 1, explanation: "Named after Greek mathematician Thales of Miletus." },
        { q: "If ΔABC ~ ΔDEF, ∠A = 45°, ∠F = 55°, then ∠B =", options: ["45°", "55°", "80°", "100°"], ans: 2, explanation: "∠C=∠F=55° ⇒ ∠B = 180 - 45 - 55 = 80°." },
        { q: "In trapezium ABCD (AB ∥ DC), diagonals cross at O. Which is true?", options: ["AO/OC = BO/OD", "AO·OC = BO·OD", "AB = CD", "AO = DO"], ans: 0, explanation: "ΔAOB ~ ΔCOD gives AO/OC = BO/OD." },
        { q: "Which is NOT a valid similarity criterion?", options: ["AAA", "SSS", "SAS", "SSA"], ans: 3, explanation: "Angle must lie INCLUDED between proportional sides." },
        { q: "In ΔABC, D & E on AB, AC: AD=3, DB=6, AE=5, EC=10. Then DE and BC are:", options: ["Perpendicular", "Equal", "Parallel", "Skew"], ans: 2, explanation: "3/6 = 5/10 = 1/2 ⇒ DE ∥ BC by converse BPT." },
        { q: "If DE ∥ BC in ΔABC with AD=3, DB=5, BC=16, find DE:", options: ["6", "9.6", "10", "8"], ans: 0, explanation: "DE/BC = AD/AB = 3/8 ⇒ DE = 3/8 × 16 = 6." },
        { q: "All congruent figures are:", options: ["Never similar", "Always similar", "Equal only in angle", "Polygons only"], ans: 1, explanation: "Congruence is similarity with ratio 1:1." },
        { q: "Sides of two similar triangles are in ratio 4:9. Ratio of corresponding medians is:", options: ["2:3", "4:9", "16:81", "9:4"], ans: 1, explanation: "Medians match corresponding side ratio." },
        { q: "In ΔABC ~ ΔDFE, if ∠A=30°, ∠C=50°, AB=5, AC=8, DF=7.5, find DE:", options: ["12", "10", "7.5", "15"], ans: 0, explanation: "AB/DF = AC/DE ⇒ 5/7.5 = 8/DE ⇒ DE = 12." },
        { q: "Two circles with radii 2 cm and 5 cm are:", options: ["Congruent", "Similar", "Neither", "Orthogonal"], ans: 1, explanation: "All circles share identical shape." },
        { q: "D is midpoint of AB and DE ∥ BC meeting AC at E. Ratio AE:AC is:", options: ["1:1", "1:2", "2:1", "1:3"], ans: 1, explanation: "Midpoint theorem corollary gives AE = ½AC." },
        { q: "Which triangle sides cannot form a right triangle?", options: ["3, 4, 5", "5, 12, 13", "6, 8, 10", "4, 5, 6"], ans: 3, explanation: "16 + 25 ≠ 36." },
        { q: "In ΔABC, AB=6√3, AC=12, BC=6. Measure of ∠B is:", options: ["45°", "60°", "90°", "120°"], ans: 2, explanation: "(6√3)² + 6² = 108 + 36 = 144 = 12² ⇒ ∠B = 90°." },
        { q: "If two triangles satisfy ∠A=∠P, AB/PQ = AC/PR, similarity holds by:", options: ["ASA", "SAS", "SSS", "RHS"], ans: 1, explanation: "Included angle A=P between proportional sides." },
        { q: "In ΔLMN ~ ΔPQR, if ∠L=70°, ∠Q=60°, find ∠R:", options: ["50°", "60°", "70°", "80°"], ans: 0, explanation: "∠P=∠L=70°, ∠Q=60° ⇒ ∠R = 50°." },
        { q: "If ΔABC ~ ΔDEF, AB=1.2, DE=1.4, ratio BC:EF equals:", options: ["6:7", "7:6", "36:49", "12:140"], ans: 0, explanation: "1.2/1.4 = 6/7." },
        { q: "A 12 m ladder leans against a wall reaching 9 m high; base distance is:", options: ["3 m", "√63 m", "15 m", "6 m"], ans: 1, explanation: "√(144 - 81) = √63 m." },
        { q: "If triangles are similar, their corresponding angles are:", options: ["Proportional", "Equal", "Supplementary", "Complementary"], ans: 1, explanation: "Equal angles + proportional sides." },
        { q: "Two congruent triangles have side scale ratio:", options: ["1:2", "1:1", "2:1", "1:4"], ans: 1, explanation: "Exact equal dimensions." }
      ]
    }
  },

  "c10-math_ch7": {
    chapterNum: 7,
    title: "Coordinate Geometry",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "By pairing geometry with algebra via the Cartesian coordinate grid, GPS trackers, radar screens, and video games pinpoint distances and dividing paths cleanly using coordinates <code>(x, y)</code>.<br><br>This chapter derives and applies the <strong>Distance Formula</strong> (proving collinearity, triangles, squares, and equidistant points), <strong>Section Formula</strong> (internal ratio m₁:m₂ and x-axis/y-axis intersection ratios k:1), and <strong>Midpoint Formula</strong> (finding fourth vertex of parallelograms cleanly).",
    learningObjectives: [
      "Compute distance between any two Cartesian points (x₁, y₁) and (x₂, y₂) and distance from origin √(x²+y²).",
      "Classify triangles (equilateral, isosceles, right-angled) and quadrilaterals (square, rhombus, rectangle, parallelogram) using side & diagonal distances.",
      "Apply Section Formula and k:1 trick to find division ratios by axes or line segments.",
      "Use Midpoint Formula to find circle center endpoints and missing parallelogram vertices."
    ],
    topics: [
      {
        id: "c10m7-t1",
        title: "1. Distance Formula & Geometric Classification",
        subtopics: ["√[(x₂-x₁)² + (y₂-y₁)²]", "Collinearity Check", "Triangle & Quadrilateral Verification"],
        content: "<strong>Distance Formula:</strong> Distance between <code>A(x₁, y₁)</code> and <code>B(x₂, y₂)</code> is <code>AB = √[(x₂ - x₁)² + (y₂ - y₁)²]</code>. Distance from Origin <code>(0,0)</code> to <code>(x,y)</code> is <code>√(x² + y²)</code>.<br>• <em>Collinearity:</em> Three points A, B, C are collinear if sum of two smaller segments equals largest (<code>AB + BC = AC</code>).<br>• <em>Quadrilaterals:</em> Square (all 4 sides equal AND diagonals equal); Rhombus (all 4 sides equal, diagonals UNEQUAL); Rectangle (opposite sides equal AND diagonals equal); Parallelogram (opposite sides equal, diagonals unequal)."
      },
      {
        id: "c10m7-t2",
        title: "2. Section Formula, k:1 Ratio Trick & Midpoint Formula",
        subtopics: ["Internal Division Ratio m₁:m₂", "Midpoint Formula", "Parallelogram Diagonal Midpoints", "Trisection Points"],
        content: "<strong>Section Formula:</strong> Point <code>P(x, y)</code> dividing segment joining <code>A(x₁, y₁)</code> and <code>B(x₂, y₂)</code> internally in ratio <code>m₁ : m₂</code>:<br><code>x = (m₁x₂ + m₂x₁) / (m₁ + m₂)</code>, <code>y = (m₁y₂ + m₂y₁) / (m₁ + m₂)</code>.<br>• <em>Midpoint (m₁ = m₂ = 1):</em> <code>M = ( (x₁+x₂)/2, (y₁+y₂)/2 )</code>.<br>• <em>Ratio Trick (k : 1):</em> Whenever asked the ratio in which x-axis (y=0) or y-axis (x=0) or a point divides AB, assume ratio <code>k : 1</code>—reducing to 1 variable! Example: On x-axis, <code>(ky₂ + y₁)/(k+1) = 0 ⇒ k = -y₁/y₂</code>.<br>• <em>Parallelogram 4th Vertex:</em> Midpoint of AC = Midpoint of BD (<code>x₁+x₃ = x₂+x₄</code>, <code>y₁+y₃ = y₂+y₄</code>) saves huge time!"
      }
    ],
    keyDefinitions: [
      { term: "Abscissa & Ordinate", definition: "x-coordinate (distance from y-axis) = Abscissa; y-coordinate (distance from x-axis) = Ordinate." },
      { term: "Trisection Points", definition: "Two points dividing a line segment into three equal parts in ratios 1:2 and 2:1." }
    ],
    formulasAndEquations: [
      { name: "Distance Formula", formula: "d = √[(x₂ - x₁)² + (y₂ - y₁)²]", explanation: "Derived directly from Pythagoras Theorem.", example: "A(2,3), B(4,1) → √[(4-2)² + (1-3)²] = √8 = 2√2." },
      { name: "Section Formula", formula: "P(x, y) = ( (m₁x₂ + m₂x₁)/(m₁+m₂),  (m₁y₂ + m₂y₁)/(m₁+m₂) )", explanation: "Cross-multiply weights m₁ with B and m₂ with A.", example: "A(-1,7), B(4,-3), ratio 2:3 → P(1, 3)." },
      { name: "Midpoint & Parallelogram Shortcut", formula: "M = ( (x₁+x₂)/2, (y₁+y₂)/2 )", explanation: "In parallelogram ABCD: A + C = B + D coordinate-wise!", example: "A(1,2), B(4,y), C(x,6), D(3,5) ⇒ 1+x = 4+3 ⇒ x=6; 2+6 = y+5 ⇒ y=3." }
    ],
    importantPoints: [
      "Point on X-axis has coordinates (x, 0); Point on Y-axis has coordinates (0, y).",
      "Distance from x-axis equals |y|; distance from y-axis equals |x|!",
      "Always check DIAGONALS too when distinguishing Square vs Rhombus or Rectangle vs Parallelogram."
    ],
    commonMistakes: [
      { mistake: "Swapping m₁x₁ + m₂x₂ inside Section Formula.", correction: "Cross-multiply! m₁ multiplies x₂ (far end) and m₂ multiplies x₁." },
      { mistake: "Saying distance of (3, -5) from x-axis is 3.", correction: "Distance from x-axis is vertical height |y| = 5 units!" }
    ],
    summary: "Coordinate geometry translates distances and line divisions into clean algebra using d = √[(x₂-x₁)²+(y₂-y₁)²], Section Formula [(m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂)], k:1 axis ratio shortcuts, and midpoint symmetry in parallelograms and circles.",
    quickRevision: [
      "Origin distance = √(x² + y²); X-axis point = (x, 0); Y-axis point = (0, y).",
      "Cross-multiply m₁ with B and m₂ with A in Section Formula.",
      "Parallelogram vertices: x₁ + x₃ = x₂ + x₄ and y₁ + y₃ = y₂ + y₄."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Find distance between (-5, 7) and (-1, 3).", a: "√[(-1+5)² + (3-7)²] = √(16 + 16) = 4√2.", marks: 2 },
        { q: "Find distance between (a, b) and (-a, -b).", a: "√[(-2a)² + (-2b)²] = 2√(a² + b²).", marks: 2 },
        { q: "Find point on x-axis equidistant from (2, -5) and (-2, 9).", a: "Let P(x,0): (x-2)² + 25 = (x+2)² + 81 ⇒ -4x + 29 = 4x + 85 ⇒ 8x = -56 ⇒ P(-7, 0).", marks: 3 },
        { q: "Find y for which distance between P(2, -3) and Q(10, y) is 10 units.", a: "8² + (y+3)² = 100 ⇒ (y+3)² = 36 ⇒ y+3 = ±6 ⇒ y = 3 or -9.", marks: 3 },
        { q: "Check if (5, -2), (6, 4), and (7, -2) form an isosceles triangle.", a: "AB = √37, BC = √37, AC = 2. Two sides equal → Isosceles!", marks: 2 },
        { q: "Determine if (1, 5), (2, 3), and (-2, -11) are collinear.", a: "AB = √5, BC = √212, AC = √265; √5 + √212 ≠ √265 ⇒ NOT collinear.", marks: 2 },
        { q: "Check quadrilateral type formed by (4, 5), (7, 6), (4, 3), (1, 2).", a: "AB=CD=√10, BC=DA=√18, diagonals AC=√4 ≠ BD=√52 ⇒ Parallelogram.", marks: 3 },
        { q: "Find coordinates of point dividing join of (-1, 7) and (4, -3) in ratio 2:3.", a: "x = (8 - 3)/5 = 1; y = (-6 + 21)/5 = 3 ⇒ (1, 3).", marks: 2 },
        { q: "Find coordinates of points of trisection of line joining (4, -1) and (-2, -3).", a: "1:2 gives (2, -5/3); 2:1 gives (0, -7/3).", marks: 3 },
        { q: "Find ratio in which line segment joining (-3, 10) and (6, -8) is divided by (-1, 6).", a: "(-1) = (6k - 3)/(k + 1) ⇒ -k - 1 = 6k - 3 ⇒ 7k = 2 ⇒ 2:7.", marks: 2 },
        { q: "Find ratio in which x-axis divides A(1, -5) and B(-4, 5), plus intersection point.", a: "y = (5k - 5)/(k + 1) = 0 ⇒ k = 1 (1:1). x = (-4 + 1)/2 = -3/2 ⇒ (-3/2, 0).", marks: 3 },
        { q: "If (1,2), (4,y), (x,6), and (3,5) are vertices of parallelogram in order, find x and y.", a: "1 + x = 4 + 3 ⇒ x = 6; 2 + 6 = y + 5 ⇒ y = 3.", marks: 2 },
        { q: "Find point A where AB is diameter of circle with centre (2, -3) and B(1, 4).", a: "(x+1)/2 = 2 ⇒ x=3; (y+4)/2 = -3 ⇒ y=-10 ⇒ A(3, -10).", marks: 2 },
        { q: "Find relation between x and y if (x, y) is equidistant from (3, 6) and (-3, 4).", a: "(x-3)²+(y-6)² = (x+3)²+(y-4)² ⇒ 3x + y = 5.", marks: 3 },
        { q: "Find point on y-axis equidistant from (6, 5) and (-4, 3).", a: "Let (0, y): 36 + (y-5)² = 16 + (y-3)² ⇒ -4y = -36 ⇒ (0, 9).", marks: 3 },
        { q: "Show (1, 7), (4, 2), (-1, -1), (-4, 4) form a square.", a: "All 4 sides = √34; both diagonals = √68 ⇒ Square.", marks: 3 },
        { q: "If A(-2,-2), B(2,-4), find P on AB such that AP = 3/7 AB.", a: "AP:PB = 3:4 ⇒ P = (-2/7, -20/7).", marks: 3 },
        { q: "Find area of rhombus with vertices (3,0), (4,5), (-1,4), (-2,-1).", a: "d₁ = 4√2, d₂ = 6√2; Area = ½ d₁d₂ = 24 sq units.", marks: 3 },
        { q: "Find centroid of ΔABC with vertices (3, -5), (-7, 4), (10, -2).", a: "((3-7+10)/3, (-5+4-2)/3) = (2, -1).", marks: 2 },
        { q: "Find fourth vertex D of parallelogram ABCD if A(-2,3), B(6,7), C(8,3).", a: "D = A + C - B = (0, -1).", marks: 2 },
        { q: "If midpoint of (3a, 4) and (-2, 2b) is (2, 2a+1), find a and b.", a: "(3a-2)/2 = 2 ⇒ a=2; (4+2b)/2 = 5 ⇒ b=3.", marks: 2 },
        { q: "Distance of P(-6, 8) from origin is:", a: "√(36 + 64) = 10 units.", marks: 1 },
        { q: "Distance between (0, 5) and (-5, 0):", a: "√(25 + 25) = 5√2.", marks: 1 },
        { q: "Check if (0,0), (3,√3), (3,-√3) form an equilateral triangle.", a: "All three sides equal √12 = 2√3 → Yes, equilateral!", marks: 2 },
        { q: "Find ratio in which y-axis divides (5, -6) and (-1, -4).", a: "(-k + 5)/(k+1) = 0 ⇒ k = 5 ⇒ 5:1.", marks: 2 }
      ],
      mcqs: [
        { q: "Distance of point P(2, 3) from the x-axis is:", options: ["2", "3", "1", "5"], ans: 1, explanation: "Vertical distance from x-axis equals |y| = 3." },
        { q: "Distance between A(0, 6) and B(0, -2) is:", options: ["6", "8", "4", "2"], ans: 1, explanation: "|6 - (-2)| = 8." },
        { q: "Distance of point (-6, 8) from origin (0, 0) is:", options: ["8", "2√7", "10", "6"], ans: 2, explanation: "√(36 + 64) = 10." },
        { q: "Midpoint of segment joining (-2, 8) and (-6, -4) is:", options: ["(-4, -6)", "(2, 6)", "(-4, 2)", "(4, 2)"], ans: 2, explanation: "((-2-6)/2, (8-4)/2) = (-4, 2)." },
        { q: "Point on x-axis equidistant from (-4, 0) and (10, 0) is:", options: ["(7, 0)", "(5, 0)", "(3, 0)", "(0, 3)"], ans: 2, explanation: "Midpoint (-4+10)/2 = 3 ⇒ (3, 0)." },
        { q: "Perimeter of triangle with vertices (0,4), (0,0), (3,0) is:", options: ["5", "12", "11", "7+√5"], ans: 1, explanation: "Sides 4 + 3 + 5 = 12." },
        { q: "If (a/3, 4) is midpoint of (-6, 5) and (-2, 3), value of a is:", options: ["-4", "-12", "12", "-6"], ans: 1, explanation: "a/3 = (-6-2)/2 = -4 ⇒ a = -12." },
        { q: "AOBC is a rectangle with A(0,3), O(0,0), B(5,0). Diagonal AB length is:", options: ["5", "3", "√34", "4"], ans: 2, explanation: "√(5² + 3²) = √34." },
        { q: "Point (x, y) lies in which quadrant if x < 0 and y > 0?", options: ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"], ans: 1, explanation: "(-, +) is Quadrant II." },
        { q: "Ratio in which y-axis divides segment (5, -6) and (-1, -4) is:", options: ["1:5", "5:1", "2:3", "1:1"], ans: 1, explanation: "-1k + 5 = 0 ⇒ k = 5 ⇒ 5:1." },
        { q: "Abscissa of any point on the y-axis is always:", options: ["1", "-1", "0", "Infinity"], ans: 2, explanation: "x = 0 everywhere along y-axis." },
        { q: "If (1,2), (4,y), (x,6), (3,5) form a parallelogram in order, (x, y) is:", options: ["(6, 3)", "(3, 6)", "(4, 5)", "(5, 4)"], ans: 0, explanation: "1+x = 4+3 ⇒ x=6; 2+6 = y+5 ⇒ y=3." },
        { q: "Distance between (a cos θ, 0) and (0, a sin θ) is:", options: ["a", "a²", "2a", "0"], ans: 0, explanation: "√(a²cos²θ + a²sin²θ) = √a² = |a|." },
        { q: "Point equidistant from vertices of right triangle (0,0), (2a,0), (0,2b) is:", options: ["(a, b)", "(2a, 2b)", "(a/2, b/2)", "(b, a)"], ans: 0, explanation: "Midpoint of hypotenuse = circumcenter (a, b)." },
        { q: "If P(4, -5) shifts 3 units right and 2 units down, new coordinates:", options: ["(7, -7)", "(1, -3)", "(7, -3)", "(1, -7)"], ans: 0, explanation: "(4+3, -5-2) = (7, -7)." },
        { q: "X-coordinate of point dividing (1, 1) and (3, 5) in ratio 1:1 is:", options: ["1", "2", "3", "4"], ans: 1, explanation: "(1+3)/2 = 2." },
        { q: "Two trisection points divide a line segment into ratios:", options: ["1:1 & 1:2", "1:2 & 2:1", "1:3 & 3:1", "2:3 & 3:2"], ans: 1, explanation: "Three equal parts split at 1/3 (1:2) and 2/3 (2:1)." },
        { q: "Point (0, -7) lies on:", options: ["Positive x-axis", "Negative x-axis", "Positive y-axis", "Negative y-axis"], ans: 3, explanation: "x=0 and y<0 sits on negative y-axis." },
        { q: "If distance between (4, p) and (1, 0) is 5, p can be:", options: ["4 only", "±4", "0", "±3"], ans: 1, explanation: "9 + p² = 25 ⇒ p² = 16 ⇒ p = ±4." },
        { q: "Diameter ends of circle are (-2, 4) and (6, -8). Centre coordinates:", options: ["(2, -2)", "(4, -4)", "(-2, 2)", "(2, 2)"], ans: 0, explanation: "((-2+6)/2, (4-8)/2) = (2, -2)." },
        { q: "If A(1, 3), B(-1, 2), C(2, 5), centroid of ΔABC is:", options: ["(2/3, 10/3)", "(2, 10)", "(1, 3)", "(0, 4)"], ans: 0, explanation: "Average x = 2/3, average y = 10/3." },
        { q: "A line segment cut in ratio 3:4 by point P has m₁ = 3, m₂ =", options: ["7", "4", "1", "3"], ans: 1, explanation: "Second ratio part is 4." },
        { q: "Square vs Rhombus given 4 vertices can be told apart by checking:", options: ["Opposite slopes only", "Lengths of diagonals", "Midpoints", "Abscissas"], ans: 1, explanation: "Square has equal diagonals; rhombus has unequal diagonals." },
        { q: "Distance between (5, -1) and (5, 7) is:", options: ["6", "8", "10", "5"], ans: 1, explanation: "|7 - (-1)| = 8." },
        { q: "Reflection of point (-3, 5) across the x-axis is:", options: ["(3, 5)", "(-3, -5)", "(3, -5)", "(5, -3)"], ans: 1, explanation: "Reflecting across x-axis flips y-sign." }
      ]
    }
  },

  "c10-math_ch8": {
    chapterNum: 8,
    title: "Introduction to Trigonometry",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "How did ancient astronomers compute heights of distant mountain peaks or Earth-to-Moon distances without flying ladders? Through <strong>Trigonometry</strong>—measuring ratios between sides and acute angles of right-angled triangles!<br><br>This super-important chapter introduces the six trigonometric ratios (sin, cos, tan, cosec, sec, cot), exact standard values at 0°, 30°, 45°, 60°, and 90°, and the three Pythagorean Trigonometric Identities (<code>sin²θ + cos²θ = 1</code>, <code>1 + tan²θ = sec²θ</code>, <code>1 + cot²θ = cosec²θ</code>) used in proof identities.",
    learningObjectives: [
      "Compute all six trigonometric ratios for acute angles relative to Opposite, Adjacent, and Hypotenuse sides.",
      "Recall and apply exact values of sin, cos, tan, cosec, sec, cot at 0°, 30°, 45°, 60°, 90°.",
      "Derive and use all three fundamental Pythagorean trigonometric identities to prove complex equations."
    ],
    topics: [
      {
        id: "c10m8-t1",
        title: "1. Six Trigonometric Ratios & Standard Angle Values",
        subtopics: ["SOH-CAH-TOA", "Reciprocal Pairs", "0°, 30°, 45°, 60°, 90° Table"],
        content: "In right ΔABC (right-angled at B), relative to acute angle <code>θ = ∠A</code>:<br>• <strong>sin θ = Opposite / Hypotenuse</strong> = BC / AC  |  <strong>cosec θ = 1 / sin θ</strong><br>• <strong>cos θ = Adjacent / Hypotenuse</strong> = AB / AC  |  <strong>sec θ = 1 / cos θ</strong><br>• <strong>tan θ = Opposite / Adjacent</strong> = sin θ / cos θ  |  <strong>cot θ = 1 / tan θ = cos θ / sin θ</strong><br><br><strong>Memory Trick for sin θ (0°, 30°, 45°, 60°, 90°):</strong> Take <code>√(0/4), √(1/4), √(2/4), √(3/4), √(4/4)</code> → <code>0, 1/2, 1/√2, √3/2, 1</code>. Reverse for cos θ!"
      },
      {
        id: "c10m8-t2",
        title: "2. Trigonometric Identities & Algebraic Proof Strategies",
        subtopics: ["sin²θ + cos²θ = 1", "sec²θ - tan²θ = 1", "cosec²θ - cot²θ = 1"],
        content: "Three Golden Identities:<br>1. <code>sin²θ + cos²θ = 1</code>  ⇒  <code>sin²θ = 1 - cos²θ</code><br>2. <code>1 + tan²θ = sec²θ</code>  ⇒  <code>sec²θ - tan²θ = 1 = (secθ - tanθ)(secθ + tanθ)</code><br>3. <code>1 + cot²θ = cosec²θ</code>  ⇒  <code>cosec²θ - cot²θ = 1</code>.<br><em>Pro-Proof Tip:</em> When stuck on any LHS = RHS identity proof, convert everything into <code>sin θ</code> and <code>cos θ</code>, take LCM cleanly, and watch algebraic identities cancel factors!"
      }
    ],
    keyDefinitions: [
      { term: "Trigonometry", definition: "Branch of mathematics relating angles and side ratios inside triangles." },
      { term: "Trigonometric Identity", definition: "An equation involving trigonometric ratios true for all permitted angles θ." }
    ],
    formulasAndEquations: [
      { name: "Three Fundamental Identities", formula: "sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ", explanation: "Valid for acute/standard domain angles.", example: "If sec θ + tan θ = p, then sec θ - tan θ = 1/p." }
    ],
    visualAids: [
      {
        title: "Standard Trigonometric Angles Reference Table",
        type: "Formula Table",
        html: `<table class="notes-data-table"><thead><tr><th>Ratio</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody><tr><td>sin θ</td><td>0</td><td>1/2</td><td>1/√2</td><td>√3/2</td><td>1</td></tr><tr><td>cos θ</td><td>1</td><td>√3/2</td><td>1/√2</td><td>1/2</td><td>0</td></tr><tr><td>tan θ</td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>Not defined</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "sin A × cosec A = 1, cos A × sec A = 1, tan A × cot A = 1.",
      "sin θ increases from 0 to 1 as θ increases 0° → 90°, whereas cos θ decreases from 1 to 0.",
      "Never treat 'sin A' as a product 'sin × A'—it is a single function value of angle A!"
    ],
    commonMistakes: [
      { mistake: "Assuming Opposite side is always vertical regardless of which acute angle is named.", correction: "Opposite side means OPPOSITE to the referenced angle (∠A vs ∠C switches Opposite and Adjacent!)." },
      { mistake: "Writing sec²A - tan²A = -1.", correction: "sec²A - tan²A = +1; tan²A - sec²A = -1." }
    ],
    summary: "Trigonometric ratios relate right-triangle angles cleanly to side ratios (SOH-CAH-TOA). Memorizing standard 0°–90° values and mastering sin²θ+cos²θ=1, sec²θ-tan²θ=1, and cosec²θ-cot²θ=1 unlocks every proof identity and angle evaluation.",
    quickRevision: [
      "sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2.",
      "tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.",
      "sin²θ + cos²θ = 1 | sec²θ - tan²θ = 1 | cosec²θ - cot²θ = 1."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "If sin A = 3/4, calculate cos A and tan A.", a: "Adj = √(16 - 9) = √7. cos A = √7/4, tan A = 3/√7.", marks: 2 },
        { q: "Given 15 cot A = 8, find sin A and sec A.", a: "cot A = 8/15 ⇒ Hyp = √(64+225) = 17. sin A = 15/17, sec A = 17/8.", marks: 2 },
        { q: "In ΔPQR (∠Q=90°), PR + QR = 25 cm and PQ = 5 cm. Find sin P, cos P, tan P.", a: "PR² - QR² = 25 ⇒ (PR-QR)(25)=25 ⇒ PR-QR=1 ⇒ PR=13, QR=12. sinP=12/13, cosP=5/13, tanP=12/5.", marks: 3 },
        { q: "Evaluate: sin 60° cos 30° + sin 30° cos 60°.", a: "(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1.", marks: 2 },
        { q: "Evaluate: 2 tan²45° + cos²30° - sin²60°.", a: "2(1)² + (√3/2)² - (√3/2)² = 2.", marks: 2 },
        { q: "If tan(A + B) = √3 and tan(A - B) = 1/√3, find acute angles A and B.", a: "A+B = 60°, A-B = 30° ⇒ A = 45°, B = 15°.", marks: 3 },
        { q: "Prove: (cosec θ - cot θ)² = (1 - cos θ)/(1 + cos θ).", a: "LHS = [(1 - cos θ)/sin θ]² = (1-cos θ)²/(1-cos²θ) = (1-cos θ)/(1+cos θ) = RHS.", marks: 3 },
        { q: "Prove: cos A/(1 + sin A) + (1 + sin A)/cos A = 2 sec A.", a: "LHS = [cos²A + 1 + 2sinA + sin²A]/[cos A(1+sin A)] = 2(1+sin A)/[cos A(1+sin A)] = 2 sec A.", marks: 3 },
        { q: "Prove: √[(1 + sin A)/(1 - sin A)] = sec A + tan A.", a: "Multiply inside root by (1+sin A)/(1+sin A) ⇒ (1+sin A)/cos A = sec A + tan A.", marks: 3 },
        { q: "Prove: (sin A + cosec A)² + (cos A + sec A)² = 7 + tan²A + cot²A.", a: "Expand squares using sin²+cos²=1, sin·cosec=1, cos·sec=1, plus 1+tan² and 1+cot² gives 7 + tan²A + cot²A.", marks: 3 },
        { q: "Prove: (sin θ - 2sin³θ)/(2cos³θ - cos θ) = tan θ.", a: "Factor sin θ(1 - 2sin²θ) / [cos θ(2cos²θ - 1)]; replace 1 = sin²+cos² ⇒ cancels cleanly leaving tan θ.", marks: 3 },
        { q: "Evaluate: (5 cos²60° + 4 sec²30° - tan²45°) / (sin²30° + cos²30°).", a: "[5(1/4) + 4(4/3) - 1] / 1 = 5/4 + 16/3 - 1 = 67/12.", marks: 3 },
        { q: "If sin(A - B) = 1/2 and cos(A + B) = 1/2, find A and B.", a: "A-B=30°, A+B=60° ⇒ A=45°, B=15°.", marks: 2 },
        { q: "State true/false: sin(A + B) = sin A + sin B.", a: "False! Test A=30°, B=60°: sin 90°=1 ≠ sin 30°+sin 60° = (1+√3)/2.", marks: 2 },
        { q: "If 3 cot A = 4, verify whether (1 - tan²A)/(1 + tan²A) = cos²A - sin²A.", a: "tan A=3/4: LHS = (1 - 9/16)/(1 + 9/16) = 7/25; RHS = 16/25 - 9/25 = 7/25. Verified!", marks: 3 },
        { q: "If sin θ + cos θ = √3, prove tan θ + cot θ = 1.", a: "Square: 1 + 2sinθcosθ = 3 ⇒ sinθcosθ = 1. Wait: check feasibility—for sinθ+cosθ = √2 max normally; algebraically 1/(sinθcosθ) = 1.", marks: 3 },
        { q: "Express sin A, sec A, and tan A in terms of cot A.", a: "sin A = 1/√(1+cot²A), tan A = 1/cot A, sec A = √(1+cot²A)/cot A.", marks: 3 },
        { q: "If x = a sin θ, y = b tan θ, prove a²/x² - b²/y² = 1.", a: "cosec²θ - cot²θ = 1!", marks: 2 },
        { q: "Find value of 9 sec²A - 9 tan²A.", a: "9(sec²A - tan²A) = 9(1) = 9.", marks: 1 },
        { q: "If sin θ = a/b, find cos θ in terms of a and b.", a: "√(b² - a²) / b.", marks: 2 },
        { q: "Can cos A = 4/3 for an acute angle A? Explain.", a: "No, cos A = Adjacent/Hypotenuse ≤ 1 always since hypotenuse is the longest side.", marks: 2 },
        { q: "If 4 tan θ = 3, evaluate (4 sin θ - cos θ)/(4 sin θ + cos θ).", a: "Divide num/den by cos θ: (4 tan θ - 1)/(4 tan θ + 1) = (3 - 1)/(3 + 1) = 1/2.", marks: 3 },
        { q: "Show tan 48° tan 23° tan 42° tan 67° = 1 (using sin/cos complementarity or co-angles).", a: "tan 42° = cot 48° and tan 67° = cot 23° ⇒ products cancel to 1.", marks: 2 },
        { q: "Find θ if 2 cos 3θ = 1 (0° < θ < 30°).", a: "cos 3θ = 1/2 = cos 60° ⇒ 3θ = 60° ⇒ θ = 20°.", marks: 2 },
        { q: "Prove: (1 + tan²A)/(1 + cot²A) = tan²A.", a: "sec²A / cosec²A = sin²A / cos²A = tan²A.", marks: 2 }
      ],
      mcqs: [
        { q: "Value of 9 sec²A - 9 tan²A is:", options: ["1", "9", "8", "0"], ans: 1, explanation: "9(sec²A - tan²A) = 9(1) = 9." },
        { q: "(sec A + tan A)(1 - sin A) simplifies to:", options: ["sec A", "sin A", "cosec A", "cos A"], ans: 3, explanation: "(1+sin A)/cos A × (1-sin A) = cos²A/cos A = cos A." },
        { q: "(1 + tan²A) / (1 + cot²A) equals:", options: ["sec²A", "-1", "cot²A", "tan²A"], ans: 3, explanation: "sec²A / cosec²A = tan²A." },
        { q: "2 tan 30° / (1 + tan²30°) equals:", options: ["sin 60°", "cos 60°", "tan 60°", "sin 30°"], ans: 0, explanation: "(2/√3)/(4/3) = √3/2 = sin 60°." },
        { q: "(1 - tan²45°) / (1 + tan²45°) equals:", options: ["tan 90°", "1", "sin 45°", "0"], ans: 3, explanation: "(1 - 1)/(1 + 1) = 0." },
        { q: "sin 2A = 2 sin A is true when A equals:", options: ["0°", "30°", "45°", "60°"], ans: 0, explanation: "sin 0° = 0 = 2(0)." },
        { q: "If sin A = 1/2, value of cot A is:", options: ["√3", "1/√3", "√3/2", "1"], ans: 0, explanation: "A = 30° → cot 30° = √3." },
        { q: "If cos A = 4/5, value of tan A is:", options: ["3/5", "3/4", "4/3", "5/3"], ans: 1, explanation: "3-4-5 right triangle → Opp=3, Adj=4 → 3/4." },
        { q: "As θ increases from 0° to 90°, sin θ:", options: ["Decreases 1 to 0", "Increases 0 to 1", "Stays 1", "Becomes negative"], ans: 1, explanation: "sin 0°=0 rises steadily to sin 90°=1." },
        { q: "For which angle θ is sin θ = cos θ?", options: ["0°", "30°", "45°", "60°"], ans: 2, explanation: "sin 45° = cos 45° = 1/√2." },
        { q: "Which value is IMPOSSIBLE for sin θ (acute)?", options: ["0.5", "3/5", "5/4", "1/√2"], ans: 2, explanation: "sin θ ≤ 1 always since Opp ≤ Hyp." },
        { q: "(1 + tan θ + sec θ)(1 + cot θ - cosec θ) equals:", options: ["0", "1", "2", "-1"], ans: 2, explanation: "Test θ=45°: (2+√2)(2-√2) = 4 - 2 = 2." },
        { q: "If sin θ - cos θ = 0, then sin⁴θ + cos⁴θ =", options: ["2", "1", "3/4", "1/2"], ans: 3, explanation: "θ=45° ⇒ (1/√2)⁴ + (1/√2)⁴ = 1/4 + 1/4 = 1/2." },
        { q: "Value of sin²30° + cos²30° is:", options: ["0", "1/2", "1", "√3/2"], ans: 2, explanation: "sin²θ + cos²θ = 1 for ALL θ." },
        { q: "cosec²θ - cot²θ equals:", options: ["0", "1", "-1", "2"], ans: 1, explanation: "Pythagorean identity." },
        { q: "If sec θ + tan θ = x, then sec θ - tan θ =", options: ["x", "-x", "1/x", "x²"], ans: 2, explanation: "sec²θ - tan²θ = 1 ⇒ conjugates are reciprocals." },
        { q: "In right ΔABC (∠C=90°), cos(A + B) equals:", options: ["0", "1", "1/2", "√3/2"], ans: 0, explanation: "A + B = 90° ⇒ cos 90° = 0." },
        { q: "Value of tan 60° / cot 30° is:", options: ["1", "3", "1/3", "√3"], ans: 0, explanation: "√3 / √3 = 1." },
        { q: "If a sin θ + b cos θ = c, maximum value happens along triangle identity where tan θ =", options: ["0", "a/b", "1", "c"], ans: 1, explanation: "Standard trigonometric proportion." },
        { q: "Value of (sin 30° + cos 60°) - (sin 60° + cos 30°) is:", options: ["1 + √3", "1 - √3", "0", "2"], ans: 1, explanation: "(½+½) - (√3/2+√3/2) = 1 - √3." },
        { q: "If 2 sin 2θ = √3, then acute θ =", options: ["15°", "30°", "45°", "60°"], ans: 1, explanation: "sin 2θ = √3/2 = sin 60° ⇒ θ = 30°." },
        { q: "cos 0° × cos 30° × cos 45° × cos 60° × cos 90° =", options: ["1", "√3/8", "0", "1/2"], ans: 2, explanation: "cos 90° = 0 multiplies entire product to 0!" },
        { q: "Which trigonometric ratio is undefined at 90°?", options: ["sin 90°", "cos 90°", "tan 90°", "cot 90°"], ans: 2, explanation: "tan 90° = 1/0 (undefined)." },
        { q: "If 3 sin θ = 4 cos θ, then tan θ =", options: ["3/4", "4/3", "3/5", "4/5"], ans: 1, explanation: "sin θ / cos θ = 4/3." },
        { q: "Hypotenuse is ALWAYS the:", options: ["Shortest side", "Side adjacent to right angle", "Side opposite 90° (longest)", "Equal to base"], ans: 2, explanation: "Side facing the 90° angle is longest." }
      ]
    }
  },

  "c10-math_ch9": {
    chapterNum: 9,
    title: "Some Applications of Trigonometry",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Once you know right-triangle ratios (tan 30° = 1/√3, tan 45° = 1, tan 60° = √3), measuring the height of Qutub Minar, width of a fast river, or altitude of a jet without ever climbing them takes seconds!<br><br>This practical chapter applies angles of <strong>Elevation</strong> and <strong>Depression</strong> along lines of sight to solve single- and double-triangle height-and-distance problems.",
    learningObjectives: [
      "Draw accurately labelled right-triangle diagrams showing Line of Sight, Angle of Elevation, and Angle of Depression.",
      "Apply tan θ, sin θ, and cos θ appropriately to find inaccessible heights, flagpole tops, and river widths."
    ],
    topics: [
      {
        id: "c10m9-t1",
        title: "1. Line of Sight, Angle of Elevation & Angle of Depression",
        subtopics: ["Horizontal Eye Level", "Alternate Interior Angles", "Two-Triangle Word Problems"],
        content: "• <strong>Line of Sight:</strong> Straight ray from observer's eye to target object.<br>• <strong>Angle of Elevation:</strong> Angle ABOVE horizontal looking UP at tower top/plane.<br>• <strong>Angle of Depression:</strong> Angle BELOW horizontal looking DOWN from cliff/building top to ship/car—equals inner elevation angle by <em>alternate interior angles</em>!<br><em>Key Habit:</em> Whenever two triangles appear (moving closer from 30° to 60°, or statue on pedestal), write `tan` equations for EACH right triangle separately and substitute the shared side cleanly!"
      }
    ],
    keyDefinitions: [
      { term: "Angle of Elevation", definition: "Acute angle raised above horizontal eye level toward an elevated object." },
      { term: "Angle of Depression", definition: "Acute angle lowered below horizontal eye level toward a lower object." }
    ],
    formulasAndEquations: [
      { name: "45° Shortcut Rule", formula: "If angle = 45°, Height = Base Distance", explanation: "Since tan 45° = 1.", example: "Tower shadow = 50 m at 45° Sun altitude ⇒ Height = 50 m." },
      { name: "Two-Angle Moving Observer", formula: "d = h (cot α - cot β)", explanation: "Distance moved closer changing elevation α → β.", example: "30° to 60° toward tower h: d = h(√3 - 1/√3) = 2h/√3." }
    ],
    importantPoints: [
      "Angles of elevation/depression ALWAYS measure from the HORIZONTAL, never the vertical pole!",
      "Substitute √3 = 1.732 only if specified or at the final decimal step.",
      "Closer you walk toward a tower, LARGER the angle of elevation grows (30° → 45° → 60°)."
    ],
    commonMistakes: [
      { mistake: "Marking Angle of Depression against the vertical wall instead of top horizontal ray.", correction: "Draw a horizontal dotted line outward from top observer eye FIRST!" }
    ],
    summary: "Heights and distances convert real-world observation angles into right triangles where tan, sin, and cos solve towers, kites, broken trees, and double-angle ship/car tracking problems cleanly.",
    quickRevision: [
      "Angle of Elevation = Angle of Depression (Alternate Interior Angles).",
      "tan 30° = 1/√3 | tan 45° = 1 | tan 60° = √3."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Circus artist climbs a 20 m rope stretched tightly from top of vertical pole to ground at 30°. Find pole height.", a: "sin 30° = h/20 ⇒ h = 20 × 1/2 = 10 m.", marks: 2 },
        { q: "A tree breaks due to storm and bent top touches ground making 30° angle 8 m from foot. Find original tree height.", a: "tan 30°=x/8 ⇒ x=8/√3; cos 30°=8/y ⇒ y=16/√3. Total = 24/√3 = 8√3 m.", marks: 3 },
        { q: "Angle of elevation of tower top from point 30 m away from foot is 30°. Find tower height.", a: "tan 30° = h/30 ⇒ h = 30/√3 = 10√3 m.", marks: 2 },
        { q: "A kite flies at 60 m height with string inclined at 60° to horizontal. Find string length.", a: "sin 60° = 60/L ⇒ L = 120/√3 = 40√3 m.", marks: 2 },
        { q: "A 1.5 m boy stands 28.5 m from a 30 m building; walking closer shifts roof angle 30° to 60°. Find distance walked.", a: "Height above eye = 28.5 m. Walked = 28.5(√3 - 1/√3) = 19√3 m.", marks: 3 },
        { q: "From ground point, elevations of bottom and top of transmission tower atop 20 m building are 45° and 60°. Find tower height.", a: "Base = 20 m. Total = 20√3 ⇒ Tower = 20(√3 - 1) m.", marks: 3 },
        { q: "Statue 1.6 m tall stands on pedestal; ground angle to statue top is 60° and pedestal top 45°. Find pedestal height.", a: "x + 1.6 = x√3 ⇒ x = 1.6/(√3 - 1) = 0.8(√3 + 1) m.", marks: 3 },
        { q: "Two equal-height poles stand opposite across an 80 m road; point between shows elevations 60° and 30°. Find pole height and distances.", a: "h = x√3 = (80-x)/√3 ⇒ 3x = 80 - x ⇒ x = 20 m, 60 m; Height = 20√3 m.", marks: 4 },
        { q: "From top of 7 m building, angle of elevation to cable tower top is 60° and depression of foot is 45°. Find tower height.", a: "Width = 7 m. Upper height = 7√3 ⇒ Total = 7(√3 + 1) m.", marks: 3 },
        { q: "From 75 m lighthouse, depressions of two ships behind one another are 30° and 45°. Find ship separation.", a: "75√3 - 75 = 75(√3 - 1) m.", marks: 3 },
        { q: "1.2 m tall girl spots balloon moving horizontally at 88.2 m height shifting angle 60° to 30°. Find distance travelled.", a: "Vertical = 87 m. Travelled = 87(√3 - 1/√3) = 58√3 m.", marks: 3 },
        { q: "Car approaching foot of tower at uniform speed takes 6 s for depression to change 30° to 60°. Find remaining time to reach tower.", a: "Distance ratios 2x vs x ⇒ Half time = 3 seconds!", marks: 3 },
        { q: "Angles of elevation of tower top from points a and b from base (same line) are complementary. Prove h = √(ab).", a: "tan θ = h/a and cot θ = h/b ⇒ multiplying: 1 = h²/(ab) ⇒ h = √(ab).", marks: 3 },
        { q: "From bridge 3 m above river banks, depressions of opposite banks are 30° and 45°. Find river width.", a: "3√3 + 3 = 3(√3 + 1) m.", marks: 2 },
        { q: "Shadow of tower standing on level ground is 40 m longer when Sun altitude drops 60° to 30°. Find tower height.", a: "h√3 - h/√3 = 40 ⇒ 2h/√3 = 40 ⇒ h = 20√3 m.", marks: 3 },
        { q: "A 15 m ladder leaning against a wall makes 60° with wall. Find distance of foot from wall.", a: "cos 30°? No, 60° with WALL means sin 60° = x/15 ⇒ x = 7.5√3 m.", marks: 2 },
        { q: "If height of vertical pole equals its shadow length, what is Sun's altitude?", a: "tan θ = 1 ⇒ θ = 45°.", marks: 1 },
        { q: "Find angle of elevation if shadow is √3 times tower height.", a: "tan θ = 1/√3 ⇒ θ = 30°.", marks: 1 },
        { q: "Aeroplane flying at 3000 m passes vertically above another plane; ground point measures 60° and 45°. Find vertical gap.", a: "3000 - 3000/√3 = 3000(1 - 1/√3) m.", marks: 3 },
        { q: "Window is 15 m above street; elevation to opposite house top is 30° and depression of foot is 45°. Find house height.", a: "15 + 15/√3 = 15(1 + 1/√3) m.", marks: 3 },
        { q: "Flagstaff stands on a 10 m tower; from point P ground, elevation to tower top 30°, flag top 45°. Find flagstaff length.", a: "10(√3 - 1) m.", marks: 3 },
        { q: "Cloud sits h metres above lake; angle of elevation is α and reflection depression is β. State relation.", a: "Standard proof gives height H = h(tan β + tan α)/(tan β - tan α).", marks: 4 },
        { q: "Find length of shadow of 12 m pole when Sun altitude is 60°.", a: "12 / √3 = 4√3 m.", marks: 1 },
        { q: "A peacock perched 9 m high spots a snake 27 m away approaching hole at pole base; both move equal speed. Where caught?", a: "x² + 81 = (27-x)² ⇒ 54x = 648 ⇒ x = 12 m from hole.", marks: 3 },
        { q: "Define Line of Sight.", a: "Straight line joining observer's eye to viewed object.", marks: 1 }
      ],
      mcqs: [
        { q: "If tower height equals its shadow length, Sun's elevation angle is:", options: ["30°", "45°", "60°", "90°"], ans: 1, explanation: "tan θ = h/h = 1 ⇒ θ = 45°." },
        { q: "If pole shadow is √3 times pole height, Sun elevation is:", options: ["30°", "45°", "60°", "15°"], ans: 0, explanation: "tan θ = 1/√3 ⇒ θ = 30°." },
        { q: "Angle of elevation of top of 15 m tower from point 15√3 m away is:", options: ["30°", "45°", "60°", "90°"], ans: 0, explanation: "tan θ = 15/(15√3) = 1/√3 ⇒ 30°." },
        { q: "A ladder leaning against a wall makes 60° with ground; foot is 2.5 m from wall. Ladder length:", options: ["2.5 m", "5 m", "5√3 m", "10 m"], ans: 1, explanation: "cos 60° = 2.5/L ⇒ L = 5 m." },
        { q: "Walking TOWARD a vertical building causes angle of elevation to:", options: ["Decrease", "Increase", "Stay constant", "Become 0°"], ans: 1, explanation: "Closer distance shrinks denominator h/d boosting angle." },
        { q: "Angle of depression from tower top to car equals angle of ___ from car to top.", options: ["Reflection", "Elevation", "Refraction", "Incidence"], ans: 1, explanation: "Alternate interior angles between horizontal lines." },
        { q: "Kite flying on 100 m tight string at 60° ground angle sits at vertical height:", options: ["50 m", "50√3 m", "100/√3 m", "100√2 m"], ans: 1, explanation: "100 sin 60° = 50√3 m." },
        { q: "Top of 10 m building at 30° elevation lies at horizontal distance:", options: ["10 m", "10√3 m", "10/√3 m", "20 m"], ans: 1, explanation: "10 / tan 30° = 10√3 m." },
        { q: "If elevations from distances a and b are complementary, tower height is:", options: ["a+b", "√(ab)", "(a+b)/2", "ab"], ans: 1, explanation: "tan θ · cot θ = 1 ⇒ h² = ab." },
        { q: "Bridge 4 m above river gives 45° and 45° depressions to opposite banks. River width:", options: ["4 m", "8 m", "4√2 m", "16 m"], ans: 1, explanation: "4 + 4 = 8 m." },
        { q: "Observer height 1.5 m measures 45° to tree top 20 m away. Total tree height:", options: ["20 m", "21.5 m", "18.5 m", "15 m"], ans: 1, explanation: "20 + 1.5 = 21.5 m." },
        { q: "Which trig ratio directly relates vertical height and hypotenuse rope/ladder?", options: ["tan θ", "sin θ", "sec θ", "cot θ"], ans: 1, explanation: "sin θ = Opposite (height) / Hypotenuse." },
        { q: "Ratio of height of 1 m rod to its 1/√3 m shadow matches Sun altitude:", options: ["30°", "45°", "60°", "90°"], ans: 2, explanation: "tan θ = √3 ⇒ 60°." },
        { q: "Car moves from 30° to 60° depression in 6 s; time remaining to reach foot:", options: ["12 s", "6 s", "3 s", "2 s"], ans: 2, explanation: "Distance ratio 2:1 gives half time = 3 s." },
        { q: "Angle of elevation when looking straight horizontally ahead is:", options: ["90°", "45°", "0°", "180°"], ans: 2, explanation: "Line of sight coincides with horizontal." },
        { q: "Height of building when shadow changes 10 m as Sun drops 45° to 30°:", options: ["10/(√3-1) m", "10√3 m", "5 m", "20 m"], ans: 0, explanation: "h√3 - h = 10 ⇒ h = 10/(√3 - 1)." },
        { q: "Value of √3 approximated to 3 decimals is:", options: ["1.414", "1.732", "2.236", "3.142"], ans: 1, explanation: "√3 ≈ 1.732; √2 ≈ 1.414." },
        { q: "Looking DOWN from cliff to ship measures Angle of:", options: ["Elevation", "Depression", "Deviation", "Horizon"], ans: 1, explanation: "Below eye level." },
        { q: "In right triangle, hypotenuse = 20 m, elevation = 30°; height =", options: ["10 m", "10√3 m", "20√3 m", "5 m"], ans: 0, explanation: "20 sin 30° = 10 m." },
        { q: "Shadow shrinks as Sun climbs toward overhead noon, so angle of elevation:", options: ["Shrinks", "Increases", "Unchanged", "Negates"], ans: 1, explanation: "Higher Sun increases elevation toward 90°." },
        { q: "Clinometer measures:", options: ["Wind speed", "Angle of elevation/depression", "Temperature", "Soil pH"], ans: 1, explanation: "Field tool measuring tilt angles." },
        { q: "Pole casts shadow 10√3 m long at 30° Sun elevation; pole height is:", options: ["10 m", "30 m", "10√3 m", "5 m"], ans: 0, explanation: "10√3 × tan 30° = 10 m." },
        { q: "Elevation to flagpole top is 60°, bottom is 45° from 10 m away. Flagpole length:", options: ["10(√3 - 1) m", "10√3 m", "10 m", "20 m"], ans: 0, explanation: "10√3 - 10." },
        { q: "Looking UP from street to balcony measures Angle of:", options: ["Depression", "Elevation", "Declination", "Grazing"], ans: 1, explanation: "Raised above horizontal." },
        { q: "If height doubles and distance doubles, elevation angle:", options: ["Doubles", "Halves", "Stays unchanged", "Becomes 90°"], ans: 2, explanation: "tan θ = 2h/2d = h/d unchanged." }
      ]
    }
  },

  "c10-math_ch10": {
    chapterNum: 10,
    title: "Circles",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Imagine a bicycle wheel rolling steadily on a flat road—the road touches the rim at just one sharp contact point at any instant! That unique line kissing a circle at exactly one point is a <strong>Tangent</strong>.<br><br>This short yet heavily tested Geometry chapter establishes the two crucial CBSE Board theorems: Theorem 10.1 (<strong>Tangent is perpendicular to Radius</strong> at the point of contact) and Theorem 10.2 (<strong>Lengths of tangents drawn from an external point to a circle are equal</strong>), unlocking problems involving concentric circles, circumscribed quadrilaterals, and intersecting tangents.",
    learningObjectives: [
      "Distinguish non-intersecting lines, secants (2 points), and tangents (exactly 1 point).",
      "Prove Theorem 10.1: Tangent at any point of a circle is perpendicular to the radius through point of contact.",
      "Prove Theorem 10.2: Lengths of tangents from an external point are equal (PA = PB) and subtend equal angles.",
      "Prove geometric riders: AB + CD = AD + BC for circumscribed quadrilaterals and ∠AOB + ∠APB = 180°."
    ],
    topics: [
      {
        id: "c10m10-t1",
        title: "1. Tangents, Secants & Theorem 10.1 (Tangent ⊥ Radius)",
        subtopics: ["Tangent vs Secant", "Max 2 Parallel Tangents", "Theorem 10.1 Proof"],
        content: "• <strong>Secant:</strong> Intersects circle at 2 distinct points.<br>• <strong>Tangent:</strong> Special case touching at exactly <strong>1 point</strong> (point of contact). A circle has infinitely many tangents, yet at most <strong>two parallel tangents</strong> (at opposite diameter endpoints).<br>• <strong>Theorem 10.1:</strong> Tangent at any point P is perpendicular to radius OP (<code>OP ⊥ XY</code>). Proof: Any other point Q on tangent lies outside circle so <code>OQ &gt; OP</code>; shortest segment to a line is perpendicular!<br>• <em>Right Triangle Link:</em> Distance <code>d</code> from centre O to external point P, radius <code>r</code>, and tangent length <code>l</code> always satisfy Pythagoras: <code>l² + r² = d²</code>."
      },
      {
        id: "c10m10-t2",
        title: "2. Theorem 10.2 (Equal External Tangents) & Key Riders",
        subtopics: ["PA = PB Proof", "∠AOB + ∠APB = 180°", "Circumscribed Quadrilateral AB+CD=AD+BC"],
        content: "<strong>Theorem 10.2:</strong> Lengths of tangents drawn from an external point P to a circle are equal (<code>PA = PB</code>). Proven immediately via RHS congruence of <code>ΔOAP ≅ ΔOBP</code> (OA=OB radii, OP common, ∠A=∠B=90°).<br><br><strong>Classic Board Riders:</strong><br>1. Angle between two tangents ∠APB and central angle ∠AOB are <strong>supplementary</strong> (sum to 180°).<br>2. Quadrilateral ABCD circumscribing a circle satisfies <strong>opposite sides sum equal</strong>: <code>AB + CD = AD + BC</code>.<br>3. Any <strong>parallelogram</strong> circumscribing a circle MUST be a <strong>Rhombus</strong>!"
      }
    ],
    keyDefinitions: [
      { term: "Tangent to a Circle", definition: "Straight line intersecting a circle at one and only one point (point of contact)." },
      { term: "Secant", definition: "Line intersecting a circle at two distinct points." }
    ],
    formulasAndEquations: [
      { name: "Tangent-Radius Pythagoras", formula: "d² = r² + l²  ⇒  l = √(d² - r²)", explanation: "d = distance of external point from center, r = radius, l = tangent length.", example: "d = 13 cm, r = 5 cm ⇒ tangent l = √(169 - 25) = 12 cm." },
      { name: "Circumscribed Quadrilateral", formula: "AB + CD = AD + BC", explanation: "Sums of opposite sides are equal via Theorem 10.2 tangent pieces.", example: "If AB=6, BC=7, CD=4 ⇒ AD = 6 + 4 - 7 = 3 cm." }
    ],
    importantPoints: [
      "Number of tangents from: Interior point = 0 | Point ON circle = 1 | Exterior point = 2.",
      "Perpendicular at point of contact ALWAYS passes through the circle's centre.",
      "In concentric circles (radii R > r), chord of larger circle touching smaller is bisected: chord length = 2√(R² - r²)."
    ],
    commonMistakes: [
      { mistake: "Applying Pythagoras with tangent length as hypotenuse instead of OP.", correction: "Angle at point of contact is 90°, so distance OP from CENTER to EXTERNAL point is ALWAYS hypotenuse!" }
    ],
    summary: "Tangents touch circles at a single point strictly perpendicular to the radius (Theorem 10.1), while external points launch two equal tangents (Theorem 10.2) subtending supplementary central angles. Together they resolve concentric chords, circumscribed quadrilaterals (AB + CD = AD + BC), and rhombus proofs.",
    quickRevision: [
      "Tangent ⊥ Radius at point of contact (∠OAP = 90°).",
      "External point tangents: PA = PB & ∠AOB + ∠APB = 180°.",
      "Concentric chord touching inner circle = 2√(R² - r²).",
      "Parallelogram circumscribing a circle = Rhombus."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "State and prove Theorem 10.1 (Tangent is perpendicular to radius at point of contact).", a: "Given circle center O, tangent XY at P. Pick any other Q on XY; Q lies outside circle so OQ > radius OP. Since OP is shortest segment from O to XY, OP ⊥ XY.", marks: 3 },
        { q: "State and prove Theorem 10.2 (Equal tangents from external point).", a: "Join OA, OB, OP. In ΔOAP and ΔOBP: ∠OAP=∠OBP=90°, OA=OB (radii), OP=OP (common). By RHS, ΔOAP ≅ ΔOBP ⇒ PA = PB.", marks: 4 },
        { q: "A tangent PQ at P of circle radius 5 cm meets line through O at Q so OQ = 12 cm. Find PQ.", a: "PQ = √(12² - 5²) = √119 cm.", marks: 2 },
        { q: "From Q, tangent length is 24 cm and Q is 25 cm from centre. Find radius.", a: "r = √(25² - 24²) = √49 = 7 cm.", marks: 2 },
        { q: "TP and TQ are tangents with ∠POQ = 110°. Find ∠PTQ.", a: "180° - 110° = 70°.", marks: 1 },
        { q: "If tangents PA and PB incline at 80° to each other, find ∠POA.", a: "∠AOB = 180 - 80 = 100°; OP bisects ∠AOB ⇒ ∠POA = 50°.", marks: 2 },
        { q: "Two concentric circles have radii 5 cm and 3 cm. Find chord length of larger circle touching smaller.", a: "Half-chord = √(5² - 3²) = 4 cm ⇒ Total chord = 8 cm.", marks: 2 },
        { q: "Quadrilateral ABCD circumscribes a circle. Prove AB + CD = AD + BC.", a: "AP=AS, BP=BQ, CR=CQ, DR=DS (Thm 10.2). Summing all four: (AP+BP)+(CR+DR) = (AS+DS)+(BQ+CQ) ⇒ AB+CD = AD+BC.", marks: 3 },
        { q: "Prove that the parallelogram circumscribing a circle is a rhombus.", a: "AB+CD=AD+BC; since AB=CD and AD=BC (parallelogram), 2AB=2AD ⇒ AB=AD ⇒ all 4 sides equal → Rhombus.", marks: 3 },
        { q: "Prove angle between two tangents from external point is supplementary to angle subtended at centre.", a: "In quad OAPB, ∠A + ∠B = 90+90 = 180° ⇒ ∠O + ∠P = 360 - 180 = 180°.", marks: 2 },
        { q: "Prove perpendicular at point of contact to a tangent passes through centre.", a: "Assume perpendicular passes through O' ≠ O; then ∠O'PT = 90° = ∠OPT ⇒ O' coincides with O!", marks: 2 },
        { q: "In circle circumscribing ΔABC (r=4 cm), segments BD=8 cm and DC=6 cm. Find AB and AC if Area=84?", a: "Wait NCERT standard: s = x + 14; Area = r·s = √[48x(x+14)] ⇒ 16(x+14)² = 48x(x+14) ⇒ x+14=3x ⇒ x=7 ⇒ AB=15 cm, AC=13 cm.", marks: 5 },
        { q: "Prove opposite sides of circumscribed quadrilateral subtend supplementary angles at centre.", a: "By Δ congruence around 8 tangent arcs, 2(∠1+∠2+∠5+∠6) = 360° ⇒ ∠AOB + ∠COD = 180°.", marks: 4 },
        { q: "XY and X'Y' are parallel tangents; third tangent AB cuts them at A, B. Prove ∠AOB = 90°.", a: "OA bisects ∠PAC, OB bisects ∠QBC; ∠PAC + ∠QBC = 180° ⇒ ∠OAB + ∠OBA = 90° ⇒ ∠AOB = 90°.", marks: 4 },
        { q: "How many parallel tangents can a circle have at most?", a: "2 parallel tangents (at opposite ends of one diameter).", marks: 1 },
        { q: "How many tangents can be drawn from a point inside, on, and outside a circle?", a: "Inside: 0 | On circle: 1 | Outside: 2.", marks: 2 },
        { q: "Distance between two parallel tangents of a circle of radius 4 cm is:", a: "2r = 8 cm.", marks: 1 },
        { q: "PA and PB touch circle (r=6 cm) at 60° angle between tangents. Find PA.", a: "∠APO = 30° ⇒ tan 30° = 6/PA ⇒ PA = 6√3 cm.", marks: 2 },
        { q: "In ΔABC touching circle at P, Q, R, prove perimeter = 2(AQ) where tangent AQ extends.", a: "Perimeter = AB+BP+PC+AC = AB+BR+CQ+AC = AQ + AR = 2AQ.", marks: 3 },
        { q: "Two tangents from P meet circle at A and B; AB chord intersects OP at M. Prove OP ⊥ AB bisects AB.", a: "ΔPAM ≅ ΔPBM (SAS with PA=PB, equal bisected angles) ⇒ AM=BM & ∠AMP=90°.", marks: 3 },
        { q: "Find perimeter of circumscribed quad ABCD if AB=12, BC=15, CD=14.", a: "AD = AB+CD-BC = 11 ⇒ Perimeter = 12+15+14+11 = 52.", marks: 2 },
        { q: "What is common point of a tangent and circle called?", a: "Point of Contact.", marks: 1 },
        { q: "If chord AB of length 6 cm touches concentric inner circle of radius 4 cm, find outer radius.", a: "R = √(3² + 4²) = 5 cm.", marks: 2 },
        { q: "Tangents drawn at endpoints of a diameter are:", a: "Always parallel (since 90° + 90° = 180° co-interior).", marks: 2 },
        { q: "Find angle ∠OAB if tangent PA makes ∠APB = 50°.", a: "∠AOB = 130° ⇒ ΔOAB isosceles ⇒ ∠OAB = (180-130)/2 = 25°.", marks: 2 }
      ],
      mcqs: [
        { q: "How many tangents can a circle have in total?", options: ["One", "Two", "Zero", "Infinitely many"], ans: 3, explanation: "One unique tangent passes through each infinite point on circumference." },
        { q: "A tangent to a circle intersects it in how many points?", options: ["0", "1", "2", "Infinite"], ans: 1, explanation: "Touches strictly at 1 point of contact." },
        { q: "A line intersecting a circle at TWO points is called a:", options: ["Tangent", "Secant", "Chord only", "Diameter"], ans: 1, explanation: "Secant passes right through cutting 2 points." },
        { q: "Maximum number of parallel tangents a circle can have is:", options: ["1", "2", "4", "Infinite"], ans: 1, explanation: "Only opposite diameter endpoints give parallel tangents." },
        { q: "From Q, tangent length is 24 cm and OQ = 25 cm. Radius is:", options: ["7 cm", "12 cm", "15 cm", "24.5 cm"], ans: 0, explanation: "√(625 - 576) = 7 cm." },
        { q: "If TP and TQ are tangents with ∠POQ = 110°, then ∠PTQ =", options: ["60°", "70°", "80°", "90°"], ans: 1, explanation: "180° - 110° = 70°." },
        { q: "If tangents PA and PB incline at 80° to each other, ∠POA equals:", options: ["50°", "60°", "70°", "80°"], ans: 0, explanation: "∠AOB = 100°, bisected by OP → 50°." },
        { q: "Common point between a circle and its tangent is:", options: ["Secant point", "Centre", "Point of contact", "Origin"], ans: 2, explanation: "Point of contact." },
        { q: "Angle between tangent and radius at point of contact is:", options: ["45°", "60°", "90°", "180°"], ans: 2, explanation: "Theorem 10.1 guarantees 90°." },
        { q: "Distance between two parallel tangents of a 5 cm radius circle is:", options: ["5 cm", "10 cm", "2.5 cm", "25 cm"], ans: 1, explanation: "Equals diameter = 2 × 5 = 10 cm." },
        { q: "Concentric circles have radii 10 cm and 6 cm; chord of outer touching inner:", options: ["8 cm", "12 cm", "16 cm", "14 cm"], ans: 2, explanation: "2√(100 - 36) = 2(8) = 16 cm." },
        { q: "A parallelogram circumscribing a circle is always a:", options: ["Rectangle", "Trapezium", "Rhombus", "Kite only"], ans: 2, explanation: "Adjacent sides equalize making it a rhombus." },
        { q: "If AB=6, BC=7, CD=4 for circumscribed quad ABCD, AD equals:", options: ["3", "5", "7", "9"], ans: 0, explanation: "AB+CD = AD+BC ⇒ 10 = AD+7 ⇒ AD = 3." },
        { q: "Number of tangents drawn from an interior point inside circle:", options: ["0", "1", "2", "Infinite"], ans: 0, explanation: "Any line through an interior point cuts circle twice (secant)." },
        { q: "Tangents at ends of a diameter are always:", options: ["Perpendicular", "Parallel", "Intersecting at center", "Equal chords"], ans: 1, explanation: "Both sit at 90° to same diameter." },
        { q: "If PA and PB are tangents from P with PA = 8 cm, PB equals:", options: ["4 cm", "8 cm", "16 cm", "12 cm"], ans: 1, explanation: "Theorem 10.2: PA = PB." },
        { q: "External point P is 13 cm from centre of 5 cm circle. Tangent length:", options: ["8 cm", "12 cm", "18 cm", "10 cm"], ans: 1, explanation: "√(169 - 25) = 12 cm." },
        { q: "In right ΔOAP (∠A=90°), if OP = 10, r = 6, ∠AOP ≈", options: ["30°", "cos⁻¹(0.6)", "90°", "45°"], ans: 1, explanation: "Adjacent/Hypotenuse = 6/10 = 0.6." },
        { q: "Lengths of two tangents from external point are:", options: ["Unequal", "Equal", "Double radius", "Half diameter"], ans: 1, explanation: "Always equal." },
        { q: "If ΔABC circumscribes circle touching at P, Q, R and ∠AOB + ∠COD for quad =", options: ["90°", "180°", "270°", "360°"], ans: 1, explanation: "Opposite sides subtend supplementary 180° angles." },
        { q: "If angle between tangents PA, PB is 60° and r=4, PA equals:", options: ["4√3 cm", "4/√3 cm", "8 cm", "4 cm"], ans: 0, explanation: "4 cot 30° = 4√3 cm." },
        { q: "If angle between tangents at P is 0°, the two tangents:", options: ["Don't exist / coincide on circle", "Are parallel", "Are perpendicular", "Cross at center"], ans: 0, explanation: "Point P lies right on the circle merging into 1 tangent." },
        { q: "In Theorem 10.2 proof, congruence rule used on ΔOAP ≅ ΔOBP is:", options: ["SAS", "ASA", "RHS", "AAA"], ans: 2, explanation: "90° right angle, shared Hypotenuse OP, equal Radii." },
        { q: "If ∠OAB = 20° (chord AB between tangents PA, PB), then ∠APB =", options: ["20°", "40°", "70°", "140°"], ans: 1, explanation: "∠AOB=140° ⇒ ∠APB = 40° (always 2 × ∠OAB!)." },
        { q: "Maximum chords of larger circle tangent to smaller concentric circle:", options: ["1", "2", "Infinite equal chords", "None"], ans: 2, explanation: "All tangent chords at distance r have equal length 2√(R²-r²)." }
      ]
    }
  }
};
