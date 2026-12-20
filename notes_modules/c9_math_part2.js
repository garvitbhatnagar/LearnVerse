// Class 9 Mathematics (Code 041) — Chapters 7 to 11 (with NCERT Detailed Notes + NTSE PYQs)
module.exports = {
  "c9-math_ch7": {
    chapterNum: 7,
    title: "Quadrilaterals",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Four straight line segments enclose a <strong>Quadrilateral</strong> whose four angles always sum to <strong>360°</strong>. Specializing parallel sides, equal edges, and right corners yields Trapeziums, Parallelograms, Rectangles, Rhombuses, and Squares!<br><br>This essential geometry chapter proves all foundational <strong>Parallelogram Theorems</strong> (diagonal splits into congruent triangles, opposite sides/angles equal, diagonals bisect each other) alongside the celebrated <strong>Midpoint Theorem</strong> and its converse.",
    learningObjectives: [
      "Classify Trapeziums, Parallelograms, Rectangles, Rhombuses, Squares, and Kites cleanly.",
      "Prove opposite sides & opposite angles of a parallelogram are equal and diagonals bisect each other.",
      "Prove conditions turning a parallelogram into a Rectangle (equal diagonals) or Rhombus (perpendicular diagonals).",
      "Prove and apply the Midpoint Theorem (EF ∥ BC and EF = ½BC) and its Converse."
    ],
    topics: [
      {
        id: "c9m7-t1",
        title: "1. Parallelogram Properties & Special Quadrilaterals",
        subtopics: ["Angle Sum 360°", "5 Parallelogram Theorems", "Rectangle vs Rhombus vs Square"],
        content: "• <strong>Parallelogram Theorems:</strong> (1) Diagonal splits it into two congruent triangles; (2) Opposite sides are equal (and converse); (3) Opposite angles are equal (and converse); (4) Adjacent angles are supplementary (180°); (5) Diagonals <strong>bisect each other</strong> (and converse).<br>• <strong>Special Cases:</strong> Parallelogram with ONE 90° angle or EQUAL diagonals → <strong>Rectangle</strong>; Parallelogram with adjacent sides equal or diagonals perpendicular (90°) → <strong>Rhombus</strong>; Equal AND perpendicular diagonals → <strong>Square</strong>!"
      },
      {
        id: "c9m7-t2",
        title: "2. The Midpoint Theorem & Converse",
        subtopics: ["EF ∥ BC & EF = ½BC", "Medial Triangle Perimeter", "Varignon Quadrilateral"],
        content: "<strong>Midpoint Theorem (Theorem 8.8):</strong> The line segment joining the midpoints of any two sides of a triangle is <strong>parallel to the third side and half of it</strong> (<code>EF ∥ BC</code> and <code>EF = ½BC</code>).<br><strong>Converse (8.9):</strong> A line drawn through the midpoint of one side parallel to a second side <strong>bisects the third side</strong>.<br><em>Gem Result:</em> Joining midpoints of the four sides of ANY arbitrary quadrilateral always forms a <strong>Parallelogram</strong> (Varignon's Theorem); joining midpoints of a Rectangle forms a <strong>Rhombus</strong>; joining midpoints of a Rhombus forms a <strong>Rectangle</strong>!"
      }
    ],
    keyDefinitions: [
      { term: "Parallelogram", definition: "Quadrilateral with both pairs of opposite sides parallel." },
      { term: "Midpoint Theorem", definition: "Segment connecting midpoints of two triangle sides is parallel to and half the length of the third side." }
    ],
    formulasAndEquations: [
      { name: "Midpoint Theorem", formula: "E, F midpoints of AB, AC  ⇒  EF ∥ BC  and  EF = ½ BC", explanation: "Splits triangle into 4 congruent quarters.", example: "BC = 14 cm ⇒ EF = 7 cm." }
    ],
    importantPoints: [
      "Every Square is a Rectangle, a Rhombus, and a Parallelogram—yet a Rectangle/Rhombus need NOT be a Square.",
      "Joining midpoints of sides of: General Quad → Parallelogram; Rectangle → Rhombus; Rhombus → Rectangle; Square → Square!",
      "Bisectors of adjacent parallelogram angles always meet at 90°."
    ],
    commonMistakes: [
      { mistake: "Saying diagonals of ANY parallelogram bisect its corner angles or meet at 90°.", correction: "Diagonals bisect angles and meet at 90° ONLY in a Rhombus/Square!" }
    ],
    summary: "Parallelograms guarantee equal opposite sides/angles and bisecting diagonals, narrowing into Rectangles (90°/equal diagonals), Rhombuses (perpendicular diagonals), and Squares. The Midpoint Theorem pairs half-length parallel segments solving midpoint quadrilaterals cleanly.",
    quickRevision: [
      "Parallelogram: opp sides/angles equal, diagonals bisect.",
      "Equal diagonals = Rectangle | Perpendicular diagonals = Rhombus | Both = Square.",
      "Midpoints joined in: Quad → ||gm | Rect → Rhombus | Rhombus → Rect."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Angles of a quadrilateral are in ratio 3 : 5 : 9 : 13. Find all four angles.", a: "30x = 360 ⇒ x = 12° → 36°, 60°, 108°, 156°.", marks: 2 },
        { q: "Show that if diagonals of a quadrilateral bisect each other at right angles, then it is a rhombus.", a: "Diagonals bisect ⇒ parallelogram; 90° crossing + SAS on adjacent ΔAOB & ΔAOD ⇒ AB = AD ⇒ Rhombus.", marks: 3 },
        { q: "Show that diagonals of a square are equal and bisect each other at right angles.", a: "Compare ΔABC ≅ ΔBAD (SAS) for equal diagonals; compare ΔAOB & ΔAOD (SSS) for 90° bisection.", marks: 4 },
        { q: "Diagonal AC of parallelogram ABCD bisects ∠A. Show it bisects ∠C and ABCD is a rhombus.", a: "Alternate angles give ∠DAC=∠BCA & ∠BAC=∠DCA ⇒ ∠BAC=∠BCA ⇒ AB=BC ⇒ Rhombus.", marks: 3 },
        { q: "Prove Midpoint Theorem: Line joining midpoints of AB and AC is parallel to BC and half BC.", a: "Extend EF to D with FD=EF, join CD ⇒ ΔAEF ≅ ΔCDF (SAS) ⇒ CD ∥ AB & CD=AE=EB ⇒ BCDE is parallelogram ⇒ ED ∥ BC & EF = ½BC.", marks: 4 },
        { q: "ABCD is a quadrilateral; P, Q, R, S are midpoints of sides AB, BC, CD, DA. Show PQRS is a parallelogram.", a: "Join AC: PQ ∥ AC & PQ=½AC; SR ∥ AC & SR=½AC ⇒ PQ ∥ SR and PQ=SR ⇒ Parallelogram.", marks: 3 },
        { q: "Show quadrilateral formed by joining midpoints of a rhombus is a rectangle.", a: "Varignon gives ||gm; rhombus diagonals meet at 90° ⇒ ||gm interior corner = 90° ⇒ Rectangle.", marks: 3 },
        { q: "Show quadrilateral formed by joining midpoints of a rectangle is a rhombus.", a: "Rectangle diagonals AC = BD ⇒ half-sides PQ = QR = RS = SP ⇒ Rhombus.", marks: 3 },
        { q: "In parallelogram ABCD, P and Q sit on diagonal BD with DP = BQ. Show APCQ is a parallelogram.", a: "Triangles ΔAPD ≅ ΔCQB and ΔAQB ≅ ΔCPD give AP=CQ, AQ=CP ⇒ APCQ is parallelogram.", marks: 4 },
        { q: "Prove bisectors of angles of a parallelogram enclose a rectangle.", a: "Adjacent angle bisectors sum ½(180°)=90° at all 4 vertices ⇒ Rectangle.", marks: 3 },
        { q: "ABCD is a trapezium (AB ∥ DC), BD is diagonal, E is midpoint of AD; line through E ∥ AB meets BC at F. Show F bisects BC.", a: "EF cuts BD at G (midpoint by converse midpoint thm) ⇒ GF ∥ DC from G bisects BC.", marks: 3 },
        { q: "In ΔABC (∠C=90°), line through midpoint M of AB parallel to BC cuts AC at D. Show D bisects AC, MD ⊥ AC, and CM = MA = ½AB.", a: "Converse Midpoint gives AD=DC; co-interior gives 90°; SAS gives CM=MA=½AB.", marks: 4 },
        { q: "In ||gm ABCD, consecutive angles are (3x - 4)° and (3x + 16)°. Find x and angles.", a: "6x + 12 = 180 ⇒ x = 28 ⇒ 80° and 100°.", marks: 2 },
        { q: "If diagonals of a parallelogram are equal, show it is a rectangle.", a: "ΔABC ≅ ΔDCB (SSS) ⇒ ∠B = ∠C; co-interior B+C=180° ⇒ 90° ⇒ Rectangle.", marks: 3 },
        { q: "Two parallel lines l, m cut by transversals; show quadrilateral formed by bisectors of interior angles is rectangle.", a: "Adjacent halves sum 90° ⇒ all corners 90°.", marks: 3 },
        { q: "In ΔABC, D, E, F are midpoints of sides. Show ΔABC divides into 4 congruent triangles.", a: "All 3 mid-segments create 3 parallelograms whose diagonals split ΔABC into 4 congruent triangles.", marks: 3 },
        { q: "Why is every square a rhombus yet not every rhombus a square?", a: "Square always has 4 equal sides (rhombus) PLUS 90° corners; a slanted rhombus lacks 90° angles.", marks: 2 },
        { q: "Opposite angles of ||gm are (3x - 2)° and (50 - x)°. Find all four angles.", a: "3x - 2 = 50 - x ⇒ 4x = 52 ⇒ x = 13 ⇒ 37°, 143°, 37°, 143°.", marks: 2 },
        { q: "Diagonals of rectangle ABCD meet at O; if ∠OAB = 35°, find ∠AOD.", a: "OA=OB ⇒ ∠OBA=35° ⇒ ∠AOB=110° ⇒ ∠AOD = 70°.", marks: 2 },
        { q: "[NTSE PYQ] Side of rhombus is 10 cm and one diagonal is 12 cm. Find other diagonal & area.", a: "Half-diagonal 6 ⇒ half other = √(10²-6²)=8 ⇒ d₂=16 cm; Area = ½×12×16 = 96 cm².", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] In ||gm ABCD, if AB = 12 cm and altitude to AB is 6 cm, while AD = 8 cm, find altitude to AD.", a: "12 × 6 = 8 × h ⇒ h = 9 cm.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Perimeter of medial triangle formed by midpoints of ΔABC (perimeter 36 cm):", a: "½ × 36 = 18 cm.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Can a quadrilateral have three obtuse angles > 90°?", a: "Yes! E.g. 95° + 95° + 95° + 75° = 360°.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] In trapezium ABCD (AB ∥ CD), AB = 20, CD = 12; find segment joining midpoints of diagonals.", a: "½ |AB - CD| = ½(20 - 12) = 4 cm.", marks: 2, tag: "NTSE PYQ" },
        { q: "Sum of four exterior angles of any convex quadrilateral is:", a: "360°.", marks: 1 }
      ],
      mcqs: [
        { q: "Bisectors of adjacent angles of a parallelogram always intersect at:", options: ["45°", "60°", "90°", "180°"], ans: 2, explanation: "Adjacent angles sum 180° ⇒ halves sum 90°." },
        { q: "Joining midpoints of the four sides of a RECTANGLE yields a:", options: ["Rectangle", "Square", "Rhombus", "Trapezium"], ans: 2, explanation: "Equal diagonals give equal half-sides ⇒ Rhombus." },
        { q: "Joining midpoints of the four sides of a RHOMBUS yields a:", options: ["Rhombus", "Rectangle", "Kite", "Trapezium"], ans: 1, explanation: "Perpendicular diagonals give 90° interior corners ⇒ Rectangle." },
        { q: "Diagonals of which quadrilateral bisect each other at 90° AND are equal?", options: ["Parallelogram", "Rectangle", "Rhombus", "Square"], ans: 3, explanation: "Square combines both perpendicularity and equality." },
        { q: "[NTSE PYQ] Side of a rhombus is 13 cm and one diagonal is 10 cm; second diagonal is:", options: ["12 cm", "24 cm", "26 cm", "18 cm"], ans: 1, explanation: "2√(13² - 5²) = 2(12) = 24 cm." },
        { q: "In ΔABC, D & E are midpoints of AB & AC. If DE = 5.5 cm, BC =", options: ["5.5 cm", "11 cm", "2.75 cm", "16.5 cm"], ans: 1, explanation: "BC = 2 × DE = 11 cm." },
        { q: "Angles of quadrilateral are 75°, 90°, 75°. Fourth angle:", options: ["90°", "105°", "120°", "115°"], ans: 2, explanation: "360 - 240 = 120°." },
        { q: "Which statement is FALSE?", options: ["Every square is a rectangle", "Every rhombus is a parallelogram", "Every rectangle is a square", "Every square is a rhombus"], ans: 2, explanation: "Rectangles need not have all four sides equal." },
        { q: "Diagonals do NOT necessarily bisect each other in a:", options: ["Parallelogram", "Rectangle", "Rhombus", "Trapezium"], ans: 3, explanation: "Trapezium diagonals divide proportionally, rarely bisecting." },
        { q: "[NTSE PYQ] Joining midpoints of ANY arbitrary quadrilateral always creates a:", options: ["Square", "Rhombus", "Parallelogram", "Rectangle"], ans: 2, explanation: "Varignon's Theorem." },
        { q: "If ∠A = 65° in parallelogram ABCD, find ∠B and ∠C:", options: ["115°, 65°", "65°, 115°", "115°, 115°", "65°, 65°"], ans: 0, explanation: "Adjacent supplementary 115°; opposite equal 65°." },
        { q: "Ratio of area of ΔDEF (midpoints of ΔABC) to ΔABC is:", options: ["1:2", "1:3", "1:4", "1:6"], ans: 2, explanation: "Splits into 4 congruent triangles." },
        { q: "Diagonals of a Kite intersect at:", options: ["60°", "45°", "90°", "120°"], ans: 2, explanation: "Kite diagonals are perpendicular." },
        { q: "Diagonal AC bisects ∠A in ||gm ABCD; then ABCD MUST be a:", options: ["Trapezium", "Rhombus", "Rectangle", "Kite only"], ans: 1, explanation: "Adjacent sides equalize → Rhombus." },
        { q: "Line through midpoint of AB parallel to BC cuts AC at E. Ratio AE:EC =", options: ["1:2", "2:1", "1:1", "1:3"], ans: 2, explanation: "Converse Midpoint Theorem: E bisects AC." },
        { q: "In rectangle ABCD, AC = 10 cm, diagonals meet at O. Length of OD:", options: ["10 cm", "5 cm", "20 cm", "2.5 cm"], ans: 1, explanation: "Equal diagonals bisect → ½(10) = 5 cm." },
        { q: "In ||gm ABCD, bisectors of ALL four angles form inside a:", options: ["Rhombus", "Rectangle", "Trapezium", "Kite"], ans: 1, explanation: "90° intersections enclose a rectangle." },
        { q: "Sum of interior angles of any quadrilateral equals:", options: ["180°", "270°", "360°", "540°"], ans: 2, explanation: "2 triangles × 180° = 360°." },
        { q: "[NTSE PYQ] In trapezium (AB ∥ CD) with AB=18, CD=10, line joining midpoints of non-parallel sides is:", options: ["4 cm", "14 cm", "8 cm", "28 cm"], ans: 1, explanation: "Median of trapezium = (18 + 10)/2 = 14 cm." },
        { q: "Consecutive angles of ||gm are in ratio 1:2; smaller angle is:", options: ["45°", "60°", "90°", "120°"], ans: 1, explanation: "3k=180 ⇒ 60°." },
        { q: "If three angles of quad are 110°, 80°, 60°, fourth angle is:", options: ["90°", "100°", "110°", "120°"], ans: 2, explanation: "360 - 250 = 110°." },
        { q: "Diagonals of a parallelogram ALWAYS:", options: ["Are equal", "Bisect each other", "Are perpendicular", "Bisect corner angles"], ans: 1, explanation: "Theorem 8.6." },
        { q: "Maximum acute angles possible inside a convex quadrilateral:", options: ["1", "2", "3", "4"], ans: 2, explanation: "E.g., 89°+89°+89°+93° = 360° (3 acute!)." },
        { q: "In ||gm ABCD, if AB = 8, perimeter = 26, then AD =", options: ["5", "18", "13", "9"], ans: 0, explanation: "26/2 - 8 = 5." },
        { q: "[NTSE PYQ] A diagonal of rectangle makes 25° with one side. Acute angle between diagonals:", options: ["25°", "50°", "65°", "130°"], ans: 1, explanation: "Exterior angle of isosceles ΔOAB = 25° + 25° = 50°." }
      ]
    }
  },

  "c9-math_ch8": {
    chapterNum: 8,
    title: "Circles",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Wheels, gears, clock dials, and planetary orbits rely on the most symmetric curve in mathematics—the <strong>Circle</strong>! Every chord, arc, and inscribed quadrilateral obeys astonishingly crisp angular symmetries.<br><br>This high-weightage Geometry chapter proves all major Circle Theorems: Equal chords subtend equal central angles, Perpendicular from centre bisects a chord, Equal chords are equidistant from centre, <strong>Angle at Centre = 2 × Angle at Circumference</strong>, Angles in Same Segment are equal, Angle in a Semicircle = 90°, and Opposite angles of a <strong>Cyclic Quadrilateral sum to 180°</strong>.",
    learningObjectives: [
      "Prove equal chords subtend equal central angles and lie equidistant from the centre.",
      "Apply perpendicular-from-centre bisection (r² = d² + (L/2)²) to two-circle chord distance problems.",
      "Prove Angle subtended by an arc at centre is DOUBLE the angle subtended at the remaining circle.",
      "Apply Angles in Same Segment equal, Semicircle angle = 90°, and Cyclic Quad opposite sum = 180°."
    ],
    topics: [
      {
        id: "c9m8-t1",
        title: "1. Chords, Centre Perpendiculars & Equidistant Chords",
        subtopics: ["Equal Chords ↔ Equal Angles", "Centre Perpendicular Bisects Chord", "Equidistant Chords = Equal", "Intersecting Circles Line of Centres"],
        content: "• <strong>Chord Bisection (Thm 9.3):</strong> Perpendicular drawn from centre O to chord AB <strong>bisects</strong> AB (<code>AM = MB</code>), giving Pythagoras relation <code>r² = OM² + (AB/2)²</code>.<br>• <strong>Equidistant Chords (Thm 9.5):</strong> Chords equidistant from centre are equal in length (and equal chords sit at equal distance from centre).<br>• <em>Three non-collinear points</em> determine ONE unique circle!"
      },
      {
        id: "c9m8-t2",
        title: "2. Central vs Inscribed Angles & Cyclic Quadrilaterals",
        subtopics: ["∠AOB = 2∠ACB", "Same Segment Angles Equal", "Semicircle = 90°", "Cyclic Quad Opposite Sum = 180°"],
        content: "• <strong>Degree Measure Theorem (Thm 9.7):</strong> Angle subtended by an arc at centre O is <strong>double</strong> the angle subtended by it at any point on remaining circle: <code>∠AOB = 2 × ∠ACB</code>.<br>• <strong>Same Segment Equality:</strong> Angles in the same circular segment are equal.<br>• <strong>Angle in Semicircle:</strong> Diameter always subtends <strong>90°</strong> on circumference.<br>• <strong>Cyclic Quadrilateral:</strong> All 4 vertices sit on one circle → opposite angles sum to <strong>180°</strong> (<code>∠A + ∠C = 180°</code>), AND any <strong>exterior angle equals interior opposite angle</strong>! A cyclic parallelogram is always a <strong>Rectangle</strong>."
      }
    ],
    keyDefinitions: [
      { term: "Chord & Diameter", definition: "Segment joining any two points on circle; longest chord passing through centre is Diameter." },
      { term: "Cyclic Quadrilateral", definition: "Four-sided polygon whose all four vertices lie on a common circle; opposite angles total 180°." }
    ],
    formulasAndEquations: [
      { name: "Central-Inscribed Angle Rule", formula: "∠AOB = 2 × ∠ACB", explanation: "Centre angle doubles remaining circumference angle on same arc.", example: "If ∠ACB = 40°, ∠AOB = 80°." },
      { name: "Chord-Radius Pythagoras", formula: "r² = d² + (L / 2)²", explanation: "d = perpendicular distance from centre, L = chord length.", example: "r = 5, d = 3 ⇒ L/2 = 4 ⇒ Chord L = 8 cm." }
    ],
    importantPoints: [
      "Remember to use REFLEX ∠AOB (>180°) when arc ACB exceeds a semicircle!",
      "If diagonals of a cyclic quadrilateral are diameters, it MUST be a Rectangle.",
      "An isosceles trapezium (non-parallel sides equal) is ALWAYS cyclic!"
    ],
    commonMistakes: [
      { mistake: "Assuming opposite angles of ANY inscribed shape equal each other instead of summing to 180°.", correction: "Cyclic quad opposite angles SUM to 180° (supplementary), equal only at 90°." },
      { mistake: "Doubling chord length instead of using half-chord L/2 in r² = d² + (L/2)².", correction: "Perpendicular bisects chord → use half chord!" }
    ],
    summary: "Circle geometry connects chord symmetry (centre perpendicular bisects chords; equal chords equidistant) with angular laws—central angle doubles inscribed angle, semicircle spans 90°, same-segment angles match, and cyclic quadrilateral opposite angles sum to 180°.",
    quickRevision: [
      "Perpendicular from centre bisects chord (r² = d² + (L/2)²).",
      "∠Centre = 2 × ∠Circumference | Semicircle angle = 90°.",
      "Cyclic Quad opposite angles = 180° | Cyclic parallelogram = Rectangle."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Prove perpendicular from centre of a circle to a chord bisects the chord.", a: "In right ΔOAM & ΔOBM: ∠OMA=∠OMB=90°, OA=OB (radii), OM=OM ⇒ RHS ⇒ AM=BM.", marks: 3 },
        { q: "Prove equal chords of a circle are equidistant from the centre.", a: "Drop perpendiculars OL, OM bisecting equal chords AB=CD ⇒ AL=CM, OA=OC ⇒ RHS ΔOAL≅ΔOCM ⇒ OL=OM.", marks: 3 },
        { q: "Two circles of radii 5 cm and 3 cm intersect at two points with centre distance 4 cm. Find length of common chord.", a: "5² = 3² + 4² ⇒ angle at 3-cm centre = 90° ⇒ common chord = 2 × 3 = 6 cm!", marks: 3 },
        { q: "If two equal chords of a circle intersect within the circle, prove segments of one equal corresponding segments of other.", a: "Drop OM⊥AB, ON⊥CD ⇒ OM=ON ⇒ ΔOME≅ΔONE (RHS) ⇒ ME=NE; add/subtract equal halves AM=CN ⇒ AE=CE, BE=DE.", marks: 4 },
        { q: "Prove Angle subtended by an arc at centre is double angle subtended at remaining circumference.", a: "Join CO extending to D; exterior ∠AOD = ∠OAC + ∠OCA = 2∠OCA; similarly ∠BOD = 2∠OCB ⇒ ∠AOB = 2∠ACB.", marks: 4 },
        { q: "A, B, C sit on circle center O with ∠BOC = 30°, ∠AOB = 60°. D lies outside arc ABC. Find ∠ADC.", a: "∠AOC = 90° ⇒ ∠ADC = ½(90°) = 45°.", marks: 2 },
        { q: "Chord of circle equals radius of circle. Find angles subtended on minor arc and major arc.", a: "Central ΔOAB is equilateral ⇒ ∠AOB = 60° ⇒ Major arc angle = 30°, Minor arc (cyclic) = 180 - 30 = 150°.", marks: 3 },
        { q: "In circle, ∠PQR = 100° where P, Q, R lie on circle center O. Find ∠OPR.", a: "Reflex ∠POR = 200° ⇒ obtuse interior ∠POR = 160° ⇒ ΔOPR isosceles ⇒ ∠OPR = (180 - 160)/2 = 10°.", marks: 3 },
        { q: "In figure, ∠ABC = 69°, ∠ACB = 31°. Find ∠BDC in same segment.", a: "∠BAC = 180 - 100 = 80° ⇒ ∠BDC = ∠BAC = 80°.", marks: 2 },
        { q: "A, B, C, D lie on circle; AC and BD meet at E with ∠BEC = 130° and ∠ECD = 20°. Find ∠BAC.", a: "Exterior ∠BEC = ∠CDE + 20° ⇒ ∠BDC = 110° ⇒ ∠BAC = ∠BDC = 110°.", marks: 2 },
        { q: "ABCD is cyclic quad; diagonals meet at E. If ∠DBC = 70° and ∠BAC = 30°, find ∠BCD; if AB = BC find ∠ECD.", a: "∠CAD = ∠DBC = 70° ⇒ ∠DAB = 100° ⇒ ∠BCD = 80°. If AB=BC ⇒ ∠BCA=30° ⇒ ∠ECD = 50°.", marks: 4 },
        { q: "Prove a cyclic parallelogram is always a rectangle.", a: "In ||gm, opp angles equal (∠A=∠C); cyclic adds ∠A+∠C=180° ⇒ 2∠A=180° ⇒ 90° ⇒ Rectangle.", marks: 3 },
        { q: "If non-parallel sides of a trapezium are equal, prove it is cyclic.", a: "Draw DE ∥ CB meeting AB at E: EBCD is ||gm ⇒ DE=CB=AD ⇒ ∠A=∠DEA=∠B ⇒ ∠B+∠D=180° ⇒ Cyclic.", marks: 4 },
        { q: "Two circles intersect at B and C. Two line segments ABD and PBQ pass through B. Prove ∠ACP = ∠QCD.", a: "Same segment: ∠ACP = ∠ABP = ∠QBD (VOA) = ∠QCD.", marks: 3 },
        { q: "Three girls Reshma, Salma, Mandip sit on 5 m circle; R-S = 6 m, S-M = 6 m. Find distance R-M.", a: "Right-kite area ½(OS)(RM) = ½(6)(4) ⇒ 2.5 RM = 12 ⇒ RM = 9.6 m!", marks: 4 },
        { q: "Circular park radius 20 m; Ankur, Syed, David sit equally spaced on boundary. Find telephone string length.", a: "Equilateral side = r√3 = 20√3 m.", marks: 3 },
        { q: "Parallel chords 6 cm and 8 cm lie on same side of centre in 5 cm radius circle. Find distance between them.", a: "d₁ = √(25-9)=4, d₂ = √(25-16)=3 ⇒ Distance = 4 - 3 = 1 cm.", marks: 3 },
        { q: "How many circles pass through 1 point, 2 points, and 3 non-collinear points?", a: "1 point: infinite; 2 points: infinite; 3 non-collinear points: strictly ONE.", marks: 2 },
        { q: "If diameter of a circle bisects two chords, prove chords are parallel.", a: "Perpendiculars on same diameter make 90° + 90° ⇒ alternate/co-interior parallel.", marks: 2 },
        { q: "[NTSE PYQ] Cyclic quad ABCD has AB = diameter; if ∠ADC = 130°, find ∠BAC.", a: "∠B = 180-130 = 50°; ∠ACB = 90° (semicircle) ⇒ ∠BAC = 40°.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Two chords AB=10 cm and CD=24 cm lie parallel on OPPOSITE sides of centre in 13 cm circle. Distance between them:", a: "d₁ = √(169-25)=12, d₂ = √(169-144)=5 ⇒ Opposite sides = 12 + 5 = 17 cm!", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Prove exterior angle of cyclic quadrilateral equals interior opposite angle.", a: "∠A + ∠C = 180° and ∠C + ∠ext = 180° ⇒ ∠ext = ∠A.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] In cyclic quad, ∠A = 2x+4, ∠C = 4x-64. Find x.", a: "6x - 60 = 180 ⇒ x = 40.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Angle inscribed in minor segment is always:", a: "Obtuse (> 90°).", marks: 1, tag: "NTSE PYQ" },
        { q: "Why can't three collinear points lie on a single circle?", a: "Perpendicular bisectors of collinear chords run parallel and never intersect at a finite centre.", marks: 2 }
      ],
      mcqs: [
        { q: "Angle subtended by diameter in a semi-circle is always:", options: ["45°", "60°", "90°", "180°"], ans: 2, explanation: "Half of straight central angle 180° = 90°." },
        { q: "Sum of opposite angles of a cyclic quadrilateral is:", options: ["90°", "180°", "270°", "360°"], ans: 1, explanation: "Always supplementary (180°)." },
        { q: "Number of unique circles passing through THREE non-collinear points is:", options: ["Zero", "One", "Two", "Infinitely many"], ans: 1, explanation: "Circumcircle of triangle is unique." },
        { q: "Chord length 16 cm sits 6 cm from centre. Radius of circle is:", options: ["8 cm", "10 cm", "12 cm", "14 cm"], ans: 1, explanation: "√(8² + 6²) = 10 cm." },
        { q: "[NTSE PYQ] Cyclic parallelogram MUST always be a:", options: ["Rhombus", "Square only", "Rectangle", "Kite"], ans: 2, explanation: "Equal opposite angles summing to 180° = 90° corners." },
        { q: "Angle at centre is 130°; angle subtended on remaining arc is:", options: ["130°", "260°", "65°", "50°"], ans: 2, explanation: "Half of 130° = 65°." },
        { q: "Angles lying in the SAME circular segment are:", options: ["Supplementary", "Complementary", "Equal", "Unequal"], ans: 2, explanation: "Both equal half the same central arc." },
        { q: "Longest chord of any circle is its:", options: ["Radius", "Secant", "Diameter", "Arc"], ans: 2, explanation: "Diameter passes through center = 2r." },
        { q: "In cyclic quad ABCD, if ∠A = 75°, then ∠C =", options: ["75°", "105°", "115°", "285°"], ans: 1, explanation: "180 - 75 = 105°." },
        { q: "[NTSE PYQ] Equal chord of length r subtends angle at MAJOR arc:", options: ["60°", "30°", "150°", "120°"], ans: 1, explanation: "Equilateral central triangle 60° → half = 30°." },
        { q: "Angle in a MINOR segment of a circle is always:", options: ["Acute", "Right", "Obtuse", "Straight"], ans: 2, explanation: "Half of >180° reflex central angle > 90°." },
        { q: "Perpendicular dropped from centre onto chord:", options: ["Triples chord", "Bisects chord", "Meets tangent", "Halves radius"], ans: 1, explanation: "Theorem 9.3." },
        { q: "Chords equidistant from centre of same circle are:", options: ["Parallel", "Perpendicular", "Equal in length", "Halves"], ans: 2, explanation: "Theorem 9.5." },
        { q: "AB is chord = 12 cm in circle r = 10 cm; distance from centre:", options: ["6 cm", "8 cm", "4 cm", "10 cm"], ans: 1, explanation: "√(10² - 6²) = 8 cm." },
        { q: "Isosceles trapezium is always:", options: ["Square", "Cyclic", "Rhombus", "Equilateral"], ans: 1, explanation: "Opposite angles sum to 180°." },
        { q: "If ∠OAB = 35° in ΔOAB (O centre), ∠AOB equals:", options: ["35°", "70°", "110°", "145°"], ans: 2, explanation: "OA=OB ⇒ ∠OBA=35° ⇒ ∠AOB = 180-70 = 110°." },
        { q: "If ∠AOB = 100° and C lies on minor arc AB, ∠ACB equals:", options: ["50°", "100°", "130°", "80°"], ans: 2, explanation: "Reflex 260° / 2 = 130°!" },
        { q: "Exterior angle of cyclic quad equals interior:", options: ["Adjacent angle", "Opposite angle", "Right angle", "Complement"], ans: 1, explanation: "Supplementary twice cancels out." },
        { q: "[NTSE PYQ] Parallel chords 6 cm & 8 cm on SAME side of 5 cm circle sit apart by:", options: ["7 cm", "1 cm", "2 cm", "5 cm"], ans: 1, explanation: "4 - 3 = 1 cm." },
        { q: "Two circles intersect at A & B; line joining centres:", options: ["Runs parallel to AB", "Is perpendicular bisector of common chord AB", "Meets outside", "Bisects radii only"], ans: 1, explanation: "Symmetric kite geometry." },
        { q: "Diameter of circle radius 7.5 cm is:", options: ["15 cm", "3.75 cm", "22.5 cm", "30 cm"], ans: 0, explanation: "2 × 7.5 = 15 cm." },
        { q: "If chords AB=CD subtend 70° at centre for AB, CD subtends:", options: ["35°", "70°", "140°", "110°"], ans: 1, explanation: "Equal chords subtend equal central angles." },
        { q: "How many circles can pass through two fixed points A and B?", options: ["1", "2", "0", "Infinitely many"], ans: 3, explanation: "Centres lie along perpendicular bisector of AB." },
        { q: "In cyclic quad, if one diagonal is diameter, angle facing it is:", options: ["45°", "90°", "120°", "60°"], ans: 1, explanation: "Angle in semicircle = 90°." },
        { q: "[NTSE PYQ] Three vertices of equilateral Δ sit on circle r=10 cm; side length is:", options: ["10 cm", "10√2 cm", "10√3 cm", "20 cm"], ans: 2, explanation: "R = a/√3 ⇒ a = 10√3 cm." }
      ]
    }
  },

  "c9-math_ch9": {
    chapterNum: 9,
    title: "Heron's Formula",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "When a land surveyor measures a triangular park's three outer borders (say 50 m, 80 m, 120 m) without knowing any perpendicular height, <code>½ × base × height</code> gets stuck! Ancient Alexandrian engineer <strong>Heron</strong> solved this cleanly using ONLY the three side lengths <code>a, b, c</code>!<br><br>This short high-scoring chapter teaches Semi-perimeter <code>s = (a+b+c)/2</code>, <strong>Heron's Area Formula</strong> <code>√[s(s-a)(s-b)(s-c)]</code>, equilateral area shortcut <code>(√3/4)a²</code>, and finding unknown heights of scalene triangles.",
    learningObjectives: [
      "Calculate Semi-perimeter s = (a + b + c)/2 cleanly.",
      "Apply Heron's Formula √[s(s-a)(s-b)(s-c)] without needing altitude.",
      "Solve side-ratio perimeter problems and find perpendicular heights using Area = ½ × base × h."
    ],
    topics: [
      {
        id: "c9m9-t1",
        title: "1. Heron's Formula & Area Calculations",
        subtopics: ["Semi-perimeter s", "Heron's Formula", "Equilateral (√3/4)a²", "Finding Altitude"],
        content: "• <strong>Semi-perimeter (s):</strong> <code>s = (a + b + c) / 2</code>.<br>• <strong>Area of Triangle:</strong> <code>Area = √[ s(s - a)(s - b)(s - c) ]</code>.<br>• <em>Equilateral triangle side a:</em> <code>Area = (√3 / 4) a²</code> (perimeter P ⇒ a = P/3).<br>• <em>Prime-Factor Trick inside Square Root:</em> NEVER multiply all four factors into a giant number first! Factor each factor cleanly into pairs inside the square root and pull pairs outside!"
      }
    ],
    keyDefinitions: [
      { term: "Semi-perimeter (s)", definition: "Half of total perimeter of a triangle: s = (a + b + c)/2." }
    ],
    formulasAndEquations: [
      { name: "Heron's Formula", formula: "Area = √[ s(s - a)(s - b)(s - c) ],   s = (a + b + c)/2", explanation: "Applies universally to ALL triangles given 3 sides.", example: "Sides 3, 4, 5 ⇒ s=6 ⇒ √(6×3×2×1) = √36 = 6." },
      { name: "Equilateral Triangle Area", formula: "Area = (√3 / 4) × a²", explanation: "Shortcut derived directly from Heron's formula.", example: "a = 10 cm ⇒ 25√3 cm²." }
    ],
    importantPoints: [
      "Factor terms inside √[...] instead of multiplying four numbers into huge digits.",
      "To find altitude onto longest side b: equate ½ × b × h = Heron Area."
    ],
    commonMistakes: [
      { mistake: "Using full Perimeter P instead of Semi-perimeter s = P/2.", correction: "Divide perimeter by 2 FIRST!" }
    ],
    summary: "Heron's formula computes exact areas of any triangle purely from side lengths a, b, c via semi-perimeter s = (a+b+c)/2, simplifying factor pairs under the square root and uncovering unknown triangle altitudes.",
    quickRevision: [
      "s = (a+b+c)/2 | Area = √[s(s-a)(s-b)(s-c)].",
      "Equilateral Area = (√3/4)a².",
      "Factor inside √[...] rather than big multiplication."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Traffic signal board says 'SCHOOL AHEAD' on an equilateral triangle side 'a'. Derive area via Heron's formula; find area if perimeter = 180 cm.", a: "s=3a/2 ⇒ √[(3a/2)(a/2)³] = (√3/4)a². P=180 ⇒ a=60 ⇒ Area = 900√3 cm².", marks: 3 },
        { q: "Triangular flyover walls have sides 122 m, 22 m, 120 m. Find ad rent for 3 months at ₹5000/m² per year.", a: "s=132 ⇒ √(132×10×110×12) = 1320 m². Rent = 1320 × 5000 × (3/12) = ₹16,50,000.", marks: 3 },
        { q: "Slide park wall sides are 15 m, 11 m, 6 m. Find painted message area.", a: "s=16 ⇒ √(16×1×5×10) = 20√2 m².", marks: 2 },
        { q: "Find area of triangle with two sides 18 cm, 10 cm and perimeter 42 cm.", a: "c = 42 - 28 = 14 cm; s=21 ⇒ √(21×3×11×7) = 21√11 cm².", marks: 2 },
        { q: "Sides of triangle are in ratio 12 : 17 : 25 and perimeter is 540 cm. Find area.", a: "54k=540 ⇒ k=10 ⇒ 120, 170, 250; s=270 ⇒ 9000 cm².", marks: 3 },
        { q: "Isosceles triangle has perimeter 30 cm and equal sides 12 cm each. Find area.", a: "Base = 6 cm; s=15 ⇒ √(15×3×3×9) = 9√15 cm².", marks: 2 },
        { q: "Triangle and parallelogram share same base 28 cm and equal area; triangle sides are 26, 28, 30 cm. Find parallelogram height.", a: "s=42 ⇒ Area=336 cm². 28 × h = 336 ⇒ h = 12 cm.", marks: 3 },
        { q: "Find shortest altitude of triangle with sides 35 cm, 54 cm, 61 cm.", a: "s=75 ⇒ Area = 420√5 cm². Shortest altitude sits on longest side 61 ⇒ h = 2(420√5)/61 = 840√5/61 cm.", marks: 3 },
        { q: "Find area of right triangle with hypotenuse 13 cm and one leg 5 cm using Heron's.", a: "Other leg=12; s=15 ⇒ √(15×10×3×2) = 30 cm².", marks: 2 },
        { q: "If each side of a triangle doubles, by what percentage does its area increase?", a: "Area scales 2² = 4 times ⇒ +300% increase!", marks: 2 },
        { q: "Area of equilateral triangle is 16√3 cm². Find its perimeter.", a: "(√3/4)a² = 16√3 ⇒ a = 8 ⇒ Perimeter = 24 cm.", marks: 2 },
        { q: "Perimeter of triangular field is 450 m with sides in ratio 13 : 12 : 5. Find area.", a: "Sides 195, 180, 75 (5-12-13 right!) ⇒ ½ × 180 × 75 = 6750 m².", marks: 3 },
        { q: "Find area of triangle sides 13 cm, 14 cm, 15 cm.", a: "s=21 ⇒ √(21×8×7×6) = 84 cm².", marks: 2 },
        { q: "Umbrella has 10 triangular pieces (50, 50, 20 cm) in 2 colours. Find cloth per colour.", a: "1 piece s=60 ⇒ √(60×10×10×40) = 200√6 cm². 5 pieces = 1000√6 cm².", marks: 3 },
        { q: "Rhombus-shaped green field has side 30 m and longer diagonal 48 m. How much grass area per cow for 18 cows?", a: "Two triangles (30,30,48): s=54 ⇒ Area=432 each ⇒ Total 864 m² / 18 = 48 m²/cow.", marks: 4 },
        { q: "Find area of kite made of square (diagonal 32 cm) plus bottom isosceles (6, 6, 8 cm).", a: "Two 16×16 triangles = 512 cm²; bottom triangle s=10 ⇒ 8√5 ≈ 17.9 cm² (split three shades).", marks: 3 },
        { q: "Find altitude corresponding to side 52 cm in triangle 52, 56, 60 cm.", a: "s=84 ⇒ Area = 1344 cm² ⇒ h = 2688 / 52 = 51.69 cm.", marks: 3 },
        { q: "If s - a = 5, s - b = 10, s - c = 1, find semi-perimeter and area.", a: "Sum = 3s - 2s = s = 16! Area = √(16×5×10×1) = 20√2.", marks: 2 },
        { q: "Cost of levelling triangular ground (50, 65, 65 m) at ₹7/m²:", a: "s=90 ⇒ Area = 1500 m² ⇒ ₹10,500.", marks: 2 },
        { q: "[NTSE PYQ] If perimeter of an equilateral triangle numerically equals its area, find side length.", a: "3a = (√3/4)a² ⇒ a = 12/√3 = 4√3 units.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Triangle sides 7, 24, 25 cm: radius of circumcircle is:", a: "7² + 24² = 25² (right triangle) ⇒ Hypotenuse/2 = 12.5 cm.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] In triangle sides 13, 14, 15, find altitude onto side 14.", a: "Area = 84 ⇒ ½(14)h = 84 ⇒ h = 12 cm.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Sides of triangle increase 100% each; new area becomes ___% of old.", a: "400% (triples increase = +300%).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Length of hypotenuse of isosceles right triangle with area 8 cm²:", a: "½x² = 8 ⇒ x = 4 ⇒ Hyp = 4√2 cm.", marks: 2, tag: "NTSE PYQ" },
        { q: "Can Heron's formula yield √(negative)? Explain.", a: "No, by triangle inequality (a+b>c) all three terms (s-a), (s-b), (s-c) stay strictly positive.", marks: 2 }
      ],
      mcqs: [
        { q: "Heron's formula for area of triangle with semi-perimeter s is:", options: ["√[s(s+a)(s+b)(s+c)]", "√[s(s-a)(s-b)(s-c)]", "s(s-a)(s-b)", "½ s(s-a)"], ans: 1, explanation: "Standard Heron formula." },
        { q: "Area of equilateral triangle of side 'a' is:", options: ["(√3/2)a²", "(√3/4)a²", "(√3/2)a", "a²/4"], ans: 1, explanation: "Half × a × (√3/2 a) = (√3/4)a²." },
        { q: "Semi-perimeter of triangle with sides 12 cm, 16 cm, 20 cm is:", options: ["48 cm", "24 cm", "12 cm", "36 cm"], ans: 1, explanation: "(12 + 16 + 20)/2 = 24 cm." },
        { q: "If each side of a triangle doubles, its area:", options: ["Doubles", "Triples", "Quadruples (increases 300%)", "Increases 100%"], ans: 2, explanation: "Scale 2² = 4× old area." },
        { q: "[NTSE PYQ] Area of triangle with sides 13 cm, 14 cm, 15 cm is:", options: ["42 cm²", "84 cm²", "91 cm²", "168 cm²"], ans: 1, explanation: "s=21 ⇒ √(21×8×7×6) = 84 cm²." },
        { q: "Height of equilateral triangle of side 6 cm is:", options: ["3 cm", "3√3 cm", "6√3 cm", "9 cm"], ans: 1, explanation: "(√3/2) × 6 = 3√3 cm." },
        { q: "Area of equilateral triangle of side 2√3 cm is:", options: ["5.196 cm² (3√3)", "6 cm²", "4√3 cm²", "12 cm²"], ans: 0, explanation: "(√3/4) × 12 = 3√3 ≈ 5.196 cm²." },
        { q: "Perimeter of equilateral triangle is 60 m; area is:", options: ["10√3", "15√3", "20√3", "100√3 m²"], ans: 3, explanation: "a=20 ⇒ (√3/4)(400) = 100√3 m²." },
        { q: "Sides of triangle are 35, 54, 61 cm; longest altitude falls on side:", options: ["35 cm (shortest)", "54 cm", "61 cm (longest)", "Equal"], ans: 0, explanation: "Area = ½ × base × h ⇒ smallest base gives tallest height!" },
        { q: "[NTSE PYQ] If s - a = 6, s - b = 8, s - c = 10, semi-perimeter s equals:", options: ["12", "24", "48", "18"], ans: 1, explanation: "(s-a)+(s-b)+(s-c) = 3s - (a+b+c) = s = 24." },
        { q: "Area of isosceles right triangle with equal leg 8 cm:", options: ["32 cm²", "64 cm²", "16 cm²", "48 cm²"], ans: 0, explanation: "½ × 8 × 8 = 32 cm²." },
        { q: "If sides ratio is 3 : 4 : 5 and perimeter = 48 cm, area is:", options: ["96 cm²", "48 cm²", "192 cm²", "120 cm²"], ans: 0, explanation: "12, 16, 20 right triangle ⇒ ½ × 12 × 16 = 96." },
        { q: "Area of equilateral triangle is 16√3 cm²; side length is:", options: ["4 cm", "8 cm", "16 cm", "6 cm"], ans: 1, explanation: "a² = 64 ⇒ a = 8 cm." },
        { q: "Sides are 50, 65, 65 m; semi-perimeter s =", options: ["90 m", "180 m", "85 m", "100 m"], ans: 0, explanation: "180 / 2 = 90 m." },
        { q: "Right triangle base 12 cm, hypotenuse 13 cm; area:", options: ["30 cm²", "60 cm²", "78 cm²", "65 cm²"], ans: 0, explanation: "Height = 5 ⇒ ½ × 12 × 5 = 30 cm²." },
        { q: "Area of triangle with equal sides 5 cm and base 8 cm:", options: ["12 cm²", "20 cm²", "24 cm²", "10 cm²"], ans: 0, explanation: "Height √(5²-4²)=3 ⇒ ½ × 8 × 3 = 12 cm²." },
        { q: "Heron lived in:", options: ["Athens", "Alexandria (Egypt)", "Rome", "Babylon"], ans: 1, explanation: "Hero of Alexandria, 1st century CE." },
        { q: "Unit of area when sides are measured in metres:", options: ["m", "m²", "m³", "cm"], ans: 1, explanation: "Square metres." },
        { q: "[NTSE PYQ] Perimeter of equilateral Δ is numerically equal to its area; side length:", options: ["2", "4", "4√3", "2√3"], ans: 2, explanation: "3a = (√3/4)a² ⇒ a = 12/√3 = 4√3." },
        { q: "If two sides of triangle are 8 & 11 cm and perimeter = 32 cm, third side:", options: ["13 cm", "15 cm", "11 cm", "10 cm"], ans: 0, explanation: "32 - 19 = 13 cm." },
        { q: "Area of square diagonal 10 cm:", options: ["100 cm²", "50 cm²", "25 cm²", "200 cm²"], ans: 1, explanation: "½ d² = 50 cm²." },
        { q: "If area of ΔABC = 48 cm² and base = 12 cm, altitude:", options: ["4 cm", "8 cm", "6 cm", "12 cm"], ans: 1, explanation: "2 × 48 / 12 = 8 cm." },
        { q: "Sides 9, 10, 11 cm have area:", options: ["30√2 cm²", "45 cm²", "15√2 cm²", "90 cm²"], ans: 0, explanation: "s=15 ⇒ √(15×6×5×4) = 30√2." },
        { q: "Which expression is ALWAYS positive for valid triangle a, b, c?", options: ["a - b - c", "s - a", "a - s", "s - P"], ans: 1, explanation: "s > each side individually." },
        { q: "[NTSE PYQ] Ratio of area of square on hypotenuse of right triangle to sum of squares on two legs:", options: ["1:2", "2:1", "1:1", "4:1"], ans: 2, explanation: "c² = a² + b² (Pythagoras!)." }
      ]
    }
  },

  "c9-math_ch10": {
    chapterNum: 10,
    title: "Surface Areas and Volumes",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Under the revised CBSE NCERT curriculum, Class 9 focuses deeply on curved 3D solids: <strong>Right Circular Cones</strong>, <strong>Spheres</strong>, and <strong>Hemispheres</strong>! From ice-cream cones and conical circus tents to weather balloons and hemispherical domes, computing paint area and volume capacity cleanly matters everywhere.<br><br>This chapter covers Slant Height <code>l = √(r² + h²)</code>, Cone CSA/TSA/Volume, and Sphere & Hemisphere Surface Areas and Volumes including density-mass conversions.",
    learningObjectives: [
      "Compute Slant Height l = √(r² + h²), Curved Surface Area (πrl), TSA (πr(l+r)), and Volume (⅓πr²h) of a Right Circular Cone.",
      "Compute Surface Area (4πr²) and Volume (4/3 πr³) of a Sphere.",
      "Distinguish Hemisphere CSA (2πr²) vs solid TSA (3πr²) and Volume (2/3 πr³)."
    ],
    topics: [
      {
        id: "c9m10-t1",
        title: "1. Right Circular Cone, Sphere & Hemisphere",
        subtopics: ["Cone CSA, TSA & ⅓πr²h", "Sphere 4πr² & 4/3 πr³", "Hemisphere 2πr² vs 3πr²"],
        content: "• <strong>Cone:</strong> Vertical height <code>h</code>, base radius <code>r</code>, slant height <code>l = √(r² + h²)</code>.<br>  <code>CSA = π r l</code> | <code>TSA = π r(l + r)</code> | <code>Volume = ⅓ π r² h</code>.<br>• <strong>Sphere:</strong> <code>SA = 4 π r²</code> | <code>Volume = (4/3) π r³</code>.<br>• <strong>Hemisphere:</strong> <code>CSA = 2 π r²</code> | <code>TSA = 3 π r²</code> (curved + flat circle!) | <code>Volume = (2/3) π r³</code>.<br><em>Capacity:</em> <code>1000 cm³ = 1 Litre</code>; <code>1 m³ = 1000 Litres</code>."
      }
    ],
    keyDefinitions: [
      { term: "Slant Height (l)", definition: "Distance along the sloped surface of a cone from apex to circular edge: √(r² + h²)." }
    ],
    formulasAndEquations: [
      { name: "Right Circular Cone", formula: "l = √(r²+h²) | CSA = πrl | TSA = πr(l+r) | V = ⅓πr²h", explanation: "Tent canvas uses CSA (no floor); conical heap uses Volume.", example: "r=6, h=8 ⇒ l=10 ⇒ CSA = 60π, V = 96π." },
      { name: "Sphere & Hemisphere", formula: "Sphere: 4πr², (4/3)πr³ | Hemi: 2πr²(CSA), 3πr²(TSA), (2/3)πr³", explanation: "Earth-Moon diameter ratio 4:1 ⇒ Volume ratio 64:1.", example: "r=7 cm ⇒ Sphere SA = 616 cm²." }
    ],
    importantPoints: [
      "Revolving a right triangle about one leg forms a cone whose height equals the FIXED spin axis leg!",
      "1 m³ = 1000 Litres; 1000 cm³ = 1 Litre.",
      "Conical tent canvas uses CSA ONLY (no base floor)."
    ],
    commonMistakes: [
      { mistake: "Using vertical height h inside πrl instead of slant height l.", correction: "Compute l = √(r² + h²) FIRST for Cone CSA!" },
      { mistake: "Using 2πr² instead of 3πr² for solid Hemisphere TSA.", correction: "Hollow bowl = 2πr²; Solid cut sphere = 3πr²." }
    ],
    summary: "Three-dimensional curved mensuration covers Right Circular Cones (l²=r²+h², πrl, ⅓πr²h), Spheres (4πr², 4/3 πr³), and Hemispheres (2πr²/3πr², 2/3 πr³), bridging surface painting, canvas sizing, and litre capacity calculations.",
    quickRevision: [
      "Cone: l = √(r²+h²), CSA = πrl, V = ⅓πr²h.",
      "Sphere: SA = 4πr², V = (4/3)πr³.",
      "Hemisphere: CSA = 2πr², TSA = 3πr², V = (2/3)πr³."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Diameter of base of a cone is 10.5 cm and slant height is 10 cm. Find curved surface area.", a: "r = 5.25 cm ⇒ CSA = (22/7) × 5.25 × 10 = 165 cm².", marks: 2 },
        { q: "Find total surface area of a cone with slant height 21 m and base diameter 24 m.", a: "r = 12 m ⇒ TSA = (22/7)×12×(21+12) = 1244.57 m².", marks: 2 },
        { q: "CSA of a cone is 308 cm² and slant height is 14 cm. Find radius and TSA.", a: "(22/7)×r×14 = 308 ⇒ r = 7 cm. TSA = 308 + 154 = 462 cm².", marks: 3 },
        { q: "Conical tent is 10 m high and base radius 24 m. Find slant height and canvas cost at ₹70/m².", a: "l = √(24²+10²) = 26 m. Area = (22/7)×24×26 m² ⇒ Cost = 22×24×26×10 = ₹1,37,280.", marks: 3 },
        { q: "What length of tarpaulin 3 m wide will make a conical tent 8 m high, base radius 6 m (add 20 cm wastage, π=3.14)?", a: "l = 10 m ⇒ CSA = 3.14×6×10 = 188.4 m². Length = 188.4/3 = 62.8 m + 0.2 m = 63 m.", marks: 3 },
        { q: "Jokester's cap is cone r = 7 cm, h = 24 cm. Find sheet needed for 10 caps.", a: "l = 25 ⇒ 10 × (22/7)×7×25 = 5500 cm².", marks: 2 },
        { q: "Find total surface area of a hemisphere of radius 10 cm (π=3.14).", a: "3 × 3.14 × 100 = 942 cm².", marks: 2 },
        { q: "Radius of spherical balloon increases 7 cm to 14 cm when pumped. Find ratio of surface areas.", a: "(7/14)² = 1 : 4.", marks: 2 },
        { q: "Hemispherical bowl of brass has inner diameter 10.5 cm. Find tin-plating cost inside at ₹16 per 100 cm².", a: "2πr² = 173.25 cm² ⇒ Cost = ₹27.72.", marks: 3 },
        { q: "Moon diameter is ~1/4th Earth diameter. Find ratio of their surface areas and volumes.", a: "SA ratio = (1/4)² = 1 : 16; Volume ratio = (1/4)³ = 1 : 64.", marks: 2 },
        { q: "Hollow spherical shell/dome cost ₹4989.60 whitewashing inside at ₹20/m². Find inner surface area and volume.", a: "Area = 249.48 m² ⇒ r = 6.3 m ⇒ Volume = 523.9 m³.", marks: 4 },
        { q: "27 solid iron spheres each radius r melt into 1 big sphere radius R'. Find R' and ratio of SA.", a: "R'³ = 27r³ ⇒ R' = 3r; SA ratio = 1 : 9.", marks: 3 },
        { q: "Right triangle sides 5, 12, 13 cm revolves about 12 cm side. Find cone volume.", a: "r=5, h=12 ⇒ V = ⅓π(25)(12) = 100π cm³.", marks: 2 },
        { q: "If right triangle 5, 12, 13 revolves about 5 cm side, find ratio of volumes to previous case.", a: "V₂ = ⅓π(144)(5) = 240π ⇒ 100π : 240π = 5 : 12.", marks: 3 },
        { q: "Conical pit diameter 3.5 m is 12 m deep. Capacity in kilolitres?", a: "V = ⅓(22/7)(1.75)²(12) = 38.5 m³ = 38.5 kL.", marks: 3 },
        { q: "Wheat heap cone has diameter 10.5 m, height 3 m. Find volume and canvas needed to cover.", a: "r=5.25 ⇒ V = 86.625 m³; l ≈ 6.05 m ⇒ CSA ≈ 99.825 m².", marks: 3 },
        { q: "Find amount of water displaced by solid spherical ball diameter 28 cm.", a: "r=14 ⇒ (4/3)(22/7)(14³) = 11498⅔ cm³.", marks: 2 },
        { q: "Capsule of medicine sphere diameter 3.5 mm. How much medicine fills it?", a: "r=1.75 ⇒ (4/3)(22/7)(1.75)³ = 22.46 mm³.", marks: 2 },
        { q: "Find radius of sphere whose surface area is 154 cm².", a: "4(22/7)r² = 154 ⇒ r² = 49/4 ⇒ r = 3.5 cm.", marks: 2 },
        { q: "[NTSE PYQ] Cube, sphere, and cone? Wait: ratio of volume of cube to inscribed sphere inside it:", a: "6 : π (a³ : (4/3)π(a/2)³ = 6/π).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Radius of cone halves and height doubles; its volume:", a: "⅓π(r/2)²(2h) = ½ V (halves!).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Hemispherical bowl radius 9 cm full of liquid fills small cylindrical bottles (d=3 cm, h=4 cm). Count bottles.", a: "(2/3)π(729) / [π(1.5)²(4)] = 486 / 9 = 54 bottles.", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] If Surface Area of sphere increases by 44%, percentage radius increase is:", a: "r² scales 1.44 ⇒ r scales 1.2 ⇒ +20%!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Metallic spheres of radii 6, 8, 10 cm melt into single big sphere. Find new radius.", a: "6³+8³+10³ = 216+512+1000 = 1728 ⇒ R = ³√1728 = 12 cm!", marks: 2, tag: "NTSE PYQ" },
        { q: "Find volume of cone radius 3.5 cm, height 12 cm.", a: "⅓(22/7)(12.25)(12) = 154 cm³.", marks: 2 }
      ],
      mcqs: [
        { q: "Formula for Total Surface Area of solid hemisphere radius r is:", options: ["2πr²", "3πr²", "4πr²", "(2/3)πr³"], ans: 1, explanation: "2πr² curved + πr² flat base = 3πr²." },
        { q: "Slant height of cone with height 24 cm and radius 7 cm is:", options: ["31 cm", "25 cm", "17 cm", "26 cm"], ans: 1, explanation: "√(576 + 49) = 25 cm." },
        { q: "Volume of a cone of radius r and height h is:", options: ["πr²h", "⅓πr²h", "⅔πr²h", "πrl"], ans: 1, explanation: "One-third matching cylinder." },
        { q: "Surface area of a sphere of radius r is:", options: ["2πr²", "3πr²", "4πr²", "(4/3)πr³"], ans: 2, explanation: "4 times area of great circle." },
        { q: "[NTSE PYQ] Three solid spheres of radii 6, 8, 10 cm melt into one large sphere of radius:", options: ["12 cm", "14 cm", "16 cm", "24 cm"], ans: 0, explanation: "6³+8³+10³ = 1728 = 12³." },
        { q: "If sphere radius doubles, its surface area becomes:", options: ["2 times", "4 times", "8 times", "16 times"], ans: 1, explanation: "2² = 4×." },
        { q: "If sphere radius doubles, its volume becomes:", options: ["2 times", "4 times", "8 times", "16 times"], ans: 2, explanation: "2³ = 8×." },
        { q: "Curved surface area of cone r=7 cm, l=10 cm:", options: ["110 cm²", "220 cm²", "440 cm²", "154 cm²"], ans: 1, explanation: "(22/7) × 7 × 10 = 220 cm²." },
        { q: "Ratio of volumes of two spheres whose surface areas are in ratio 4 : 9:", options: ["2:3", "8:27", "16:81", "4:9"], ans: 1, explanation: "Radii 2:3 ⇒ Volumes 2³:3³ = 8:27." },
        { q: "[NTSE PYQ] If cone height and radius both double, cone volume becomes:", options: ["2 times", "4 times", "6 times", "8 times"], ans: 3, explanation: "(2)² × (2) = 8 times." },
        { q: "1 Kilolitre (kL) equals:", options: ["100 Litres", "1 m³ (1000 L)", "100 cm³", "10 m³"], ans: 1, explanation: "1000 Litres = 1 cubic metre." },
        { q: "Canvas required for conical tent depends on:", options: ["TSA of cone", "CSA of cone", "Volume of cone", "Base area only"], ans: 1, explanation: "Open circular base doesn't use tent cloth." },
        { q: "Volume of hemisphere of radius 3 cm (in terms of π) is:", options: ["9π", "18π", "27π", "36π"], ans: 1, explanation: "(2/3)π(27) = 18π cm³." },
        { q: "Surface area of sphere is 616 cm². Diameter is:", options: ["7 cm", "14 cm", "28 cm", "21 cm"], ans: 1, explanation: "r=7 ⇒ Diameter = 14 cm." },
        { q: "Cone and hemisphere share equal base r and equal volume. Ratio of cone height h to r:", options: ["1:2", "2:1", "3:2", "1:1"], ans: 1, explanation: "⅓πr²h = (2/3)πr³ ⇒ h = 2r ⇒ 2:1." },
        { q: "If slant height of cone is l and radius is r, TSA =", options: ["πrl", "πr(l + r)", "2πr(l + r)", "⅓πr²l"], ans: 1, explanation: "πrl + πr² = πr(l + r)." },
        { q: "64 small drops radius r coalesce into 1 big sphere radius R; R/r =", options: ["2", "4", "8", "16"], ans: 1, explanation: "³√64 = 4." },
        { q: "Curved surface area of hollow open hemisphere radius 7 cm:", options: ["154 cm²", "308 cm²", "462 cm²", "616 cm²"], ans: 1, explanation: "2(22/7)(49) = 308 cm²." },
        { q: "[NTSE PYQ] Radius of sphere increases by 10%. Percentage volume increase:", options: ["21%", "30%", "33.1%", "10%"], ans: 2, explanation: "1.1³ = 1.331 → +33.1%." },
        { q: "Right triangle 3, 4, 5 spun about 3 cm side gives cone with radius:", options: ["3 cm", "4 cm", "5 cm", "12 cm"], ans: 1, explanation: "Rotating 4 cm leg traces base radius 4 cm." },
        { q: "Volume of sphere equals 36π cm³; radius is:", options: ["3 cm", "6 cm", "9 cm", "2 cm"], ans: 0, explanation: "(4/3)r³ = 36 ⇒ r³ = 27 ⇒ 3." },
        { q: "If cone radius halves and height quadruples, volume:", options: ["Halves", "Doubles", "Remains unchanged", "Quadruples"], ans: 2, explanation: "(½)² × 4 = ¼ × 4 = 1." },
        { q: "Lateral slant edge l, radius r, height h satisfy:", options: ["l² = r² - h²", "l² = r² + h²", "h² = r² + l²", "l = r + h"], ans: 1, explanation: "Right triangle hypotenuse = l." },
        { q: "Capacity of conical cup r = 3 cm, h = 7 cm:", options: ["66 cm³", "198 cm³", "132 cm³", "22 cm³"], ans: 0, explanation: "⅓(22/7)(9)(7) = 66 cm³." },
        { q: "[NTSE PYQ] Ratio of surface area of sphere to CSA of tightly circumscribing cylinder (h = 2r):", options: ["1:2", "2:1", "1:1", "4:3"], ans: 2, explanation: "4πr² : 2πr(2r) = 1 : 1 (Archimedes' Tomb!)." }
      ]
    }
  },

  "c9-math_ch11": {
    chapterNum: 11,
    title: "Statistics",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Numbers hidden inside thick government spreadsheets pop to instant visual clarity once plotted! Under NCERT's rationalized Class 9 syllabus, Statistics focuses cleanly on <strong>Graphical Representation of Data</strong>.<br><br>This practical chapter teaches selecting and constructing <strong>Bar Graphs</strong> (categorical data with equal gaps), <strong>Histograms</strong> (continuous grouped data—PLUS adjusting rectangle heights carefully whenever class widths are UNEQUAL!), and <strong>Frequency Polygons</strong> (plotting Class Marks vs Frequency).",
    learningObjectives: [
      "Construct and interpret Bar Graphs for discrete categories with uniform bar widths and spacing.",
      "Construct Histograms for continuous uniform intervals—and adjust heights proportionally via Adjusted Frequency = (Frequency / Class Width) × Min Width when widths vary!",
      "Construct Frequency Polygons using Class Marks = (Upper + Lower)/2 anchored cleanly to zero-frequency flanking intervals."
    ],
    topics: [
      {
        id: "c9m11-t1",
        title: "1. Bar Graphs, Histograms (Equal & Unequal Widths) & Frequency Polygons",
        subtopics: ["Kink Symbol on Axis", "Adjusted Frequency Height Rule", "Class Marks & Frequency Polygon"],
        content: "• <strong>Bar Graph:</strong> Rectangular bars of uniform width separated by equal gaps (for discrete categories like sports, states, birth months).<br>• <strong>Histogram:</strong> Adjacent touching rectangles with ZERO gaps for continuous grouped class intervals. Always make discontinuous gaps (e.g., 127–135, 136–144) continuous first (±0.5)!<br>  - <strong>Unequal Widths Rule (Crucial!):</strong> In a histogram, <em>Area</em>—not just height!—represents frequency. When class widths vary (say 10, 10, 20, 30), compute:<br>  <code>Adjusted Frequency (Height) = (Class Frequency / Class Width) × Minimum Class Width</code>.<br>• <strong>Frequency Polygon:</strong> Joins midpoints (<strong>Class Marks</strong>) of consecutive intervals with straight lines, anchored at both ends to imaginary zero-frequency class marks on the horizontal axis!"
      }
    ],
    keyDefinitions: [
      { term: "Histogram", definition: "Graphical representation of continuous grouped frequencies using adjacent rectangles whose areas match frequencies." },
      { term: "Frequency Polygon", definition: "Closed multi-segment polygon connecting (Class Mark, Frequency) coordinates closed to zero at flanking marks." }
    ],
    formulasAndEquations: [
      { name: "Adjusted Height for Unequal Histogram", formula: "Adjusted Frequency = (Frequency / Class Width) × Minimum Width", explanation: "Ensures rectangle area stays proportional to frequency.", example: "Min width=10; class 30–50 (width 20) has freq 16 ⇒ Height = (16/20)×10 = 8!" },
      { name: "Class Mark", formula: "xᵢ = (Lower Limit + Upper Limit) / 2", explanation: "Horizontal coordinate for Frequency Polygons.", example: "Class 140–150 ⇒ Class mark = 145." }
    ],
    importantPoints: [
      "Use a jagged kink (zig-zag break) on the horizontal axis whenever the first interval doesn't start at 0!",
      "Bar graphs have equal gaps; Histograms have ZERO gaps!",
      "Frequency Polygons excel when comparing TWO distributions (e.g., Section A vs Section B marks) on the exact same graph."
    ],
    commonMistakes: [
      { mistake: "Plotting raw frequencies directly as bar heights in an unequal-width histogram.", correction: "Must scale height inversely by width using Adjusted Frequency = (f / width) × min_width!" },
      { mistake: "Leaving gaps between bars in a continuous Histogram.", correction: "Histograms touch edge-to-edge across continuous boundaries." }
    ],
    summary: "Class 9 Statistics visualizes data across three core graphs: spaced Bar Graphs for discrete categories, continuous gap-free Histograms (scaling bar heights proportionally when widths differ), and Class-Mark Frequency Polygons comparing overlapping score distributions cleanly.",
    quickRevision: [
      "Bar Graph = Gaps between bars | Histogram = No gaps (continuous).",
      "Unequal width height = (f / width) × min_width.",
      "Class mark = (Upper + Lower)/2."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Distinguish cleanly between a Bar Graph and a Histogram (3 points).", a: "Bar graph plots discrete categorical data with equal gaps between bars (width arbitrary). Histogram plots continuous numerical intervals touching side-by-side with no gaps, where area represents frequency.", marks: 3 },
        { q: "Why do we adjust heights when class intervals in a histogram have unequal widths?", a: "Because histogram bar AREA represents frequency; wider intervals must be scaled proportionally down by (Frequency / Width) × Min_Width so visual comparison isn't distorted.", marks: 2 },
        { q: "Given 0–20(7), 20–30(10), 30–40(10), 40–50(20), 50–70(15), 70–100(8): compute adjusted histogram heights.", a: "Min width = 10. 0–20: (7/20)×10=3.5; 20–30: 10; 30–40: 10; 40–50: 20; 50–70: (15/20)×10=7.5; 70–100: (8/30)×10=2.67.", marks: 4 },
        { q: "Define Class Mark and find class marks of 140–150, 150–160, 160–170.", a: "(Upper + Lower)/2 → 145, 155, 165.", marks: 2 },
        { q: "How do you close both ends of a Frequency Polygon properly on the X-axis?", a: "Plot imaginary zero-frequency class marks one full width BEFORE the first interval and one width AFTER the last interval so the polygon sits closed on the X-axis.", marks: 2 },
        { q: "Adjust leaf lengths 118–126, 127–135, 136–144 to continuous intervals for a histogram.", a: "117.5–126.5, 126.5–135.5, 135.5–144.5 (class width = 9).", marks: 2 },
        { q: "When is a Frequency Polygon preferable over a Histogram?", a: "When comparing TWO or more datasets (e.g., two school sections or male vs female literacy) cleanly on a single pair of axes.", marks: 2 },
        { q: "What is the purpose of a kink (zig-zag break) near Origin on a graph axis?", a: "Indicates omitted lower numerical scale values (e.g., jumping cleanly from 0 to 117.5) without wasting graph space.", marks: 2 },
        { q: "Given runs per ball bins 1–6(2), 7–12(1), 13–18(8): write true continuous limits.", a: "0.5–6.5, 6.5–12.5, 12.5–18.5 (width = 6).", marks: 2 },
        { q: "If class mark is 15 and class width is 10, find the continuous class interval.", a: "15 ± 5 → 10–20.", marks: 2 },
        { q: "Why does area of frequency polygon always equal area of underlying histogram?", a: "Cut-off triangular tips above histogram corners exactly match missing triangles beside adjacent columns by congruence.", marks: 2 },
        { q: "Give two real-life datasets suitable for Bar Graph vs two for Histogram.", a: "Bar Graph: Monthly family expense heads, State assembly seat counts. Histogram: Heights of 100 students, Neon bulb lifetimes.", marks: 2 },
        { q: "Explain Class Limit vs True Class Boundary.", a: "In 11–20, 21–30, Limits are 11 & 20; True Boundaries sit halfway across the 1-unit gap at 10.5 & 20.5.", marks: 2 },
        { q: "Compute adjusted height for interval 6–8(44), 8–12(8) if min width is 2.", a: "6–8: 44; 8–12: (8/4)×2 = 4.", marks: 2 },
        { q: "Find range of dataset: 32, 41, 28, 54, 35, 26, 23, 33, 38, 40.", a: "Max - Min = 54 - 23 = 31.", marks: 1 },
        { q: "In surname letter count table: 1–4(6), 4–6(30), 6–8(44), 8–12(16), 12–20(4): identify width with max frequency vs max height.", a: "6–8 has both max freq (44) and max height (44, min width=2). 8–12 width=4 adjusts to 8.", marks: 3 },
        { q: "If midpoints are 5, 15, 25, 35, write the corresponding continuous classes.", a: "0–10, 10–20, 20–30, 30–40.", marks: 2 },
        { q: "Why are overlapping class boundaries like 10–20, 20–30 handled by counting boundary 20 in UPPER class 20–30?", a: "Standard CBSE/NCERT convention counts upper limit strictly exclusive (10 ≤ x < 20) and lower limit inclusive.", marks: 2 },
        { q: "What is Tally Marks grouping in blocks of 5 called?", a: "Four vertical strokes crossed diagonally by fifth stroke making counting fast and error-free.", marks: 1 },
        { q: "[NTSE PYQ] Mean of 5 numbers is 18; excluding one number drops mean to 16. Excluded number is:", a: "5(18) - 4(16) = 90 - 64 = 26.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Median of first 10 prime numbers (2,3,5,7,11,13,17,19,23,29):", a: "(5th + 6th)/2 = (11 + 13)/2 = 12.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Mean of n observations is x̄; if 1st adds 1, 2nd adds 2... nth adds n, new Mean:", a: "x̄ + (n + 1)/2.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Class mark of class interval is 10 and width is 6; upper limit is:", a: "10 + 3 = 13 (interval 7–13).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Sum of deviations of 10 numbers around their mean 50 is:", a: "Always 0!", marks: 1, tag: "NTSE PYQ" },
        { q: "Distinguish Primary Data from Secondary Data.", a: "Primary: collected first-hand directly by investigator; Secondary: sourced from published records/census reports.", marks: 2 }
      ],
      mcqs: [
        { q: "In a Histogram, the area of each rectangle is directly proportional to:", options: ["Class mark", "Class frequency", "Class size only", "Cumulative frequency"], ans: 1, explanation: "Equal width makes height proportional; unequal width adjusts height so Area ∝ Frequency." },
        { q: "Class mark of interval 90–120 is:", options: ["90", "120", "105", "30"], ans: 2, explanation: "(90 + 120)/2 = 105." },
        { q: "Which graph plots categorical discrete items with equal empty gaps between bars?", options: ["Histogram", "Frequency polygon", "Bar graph", "Ogive"], ans: 2, explanation: "Bar graph uses spaced vertical/horizontal bars." },
        { q: "Which graph is best for comparing marks of two sections on the same axes?", options: ["Bar graph", "Frequency Polygon", "Pie chart", "Stem plot"], ans: 1, explanation: "Overlapping polygons compare smoothly without clutter." },
        { q: "[NTSE PYQ] In an unequal-width histogram, class 40–60 has freq 16 while min width = 10. Plotted height:", options: ["16", "8", "32", "4"], ans: 1, explanation: "(16 / 20) × 10 = 8." },
        { q: "True lower limit of 11–20 in discontinuous 1–10, 11–20, 21–30 is:", options: ["11", "10.5", "10", "11.5"], ans: 1, explanation: "Midpoint between 10 and 11." },
        { q: "If class mark = 25 and class width = 10, class interval is:", options: ["20–30", "15–25", "25–35", "10–30"], ans: 0, explanation: "25 - 5 to 25 + 5 = 20–30." },
        { q: "Observation 20 in continuous intervals 10–20 and 20–30 is counted inside:", options: ["10–20", "20–30", "Both", "Neither"], ans: 1, explanation: "Upper limit 20 is excluded from 10–20, included in 20–30." },
        { q: "Range of 25, 18, 20, 22, 16, 6, 17, 15, 12, 30, 32, 10, 19, 8, 11, 20 is:", options: ["26", "24", "18", "32"], ans: 0, explanation: "Max 32 - Min 6 = 26." },
        { q: "[NTSE PYQ] Mean of 10 numbers is 20; if 5 is subtracted from every number, new mean is:", options: ["15", "25", "18", "10"], ans: 0, explanation: "20 - 5 = 15." },
        { q: "Zig-zag break near axis origin (Kink) signifies:", options: ["Zero data", "Omitted lower gap before first scale mark", "Error", "Infinite values"], ans: 1, explanation: "Compresses empty lower axis cleanly." },
        { q: "Frequency Polygon vertices plot (Class Mark, ___):", options: ["Class Width", "Class Frequency", "Cumulative Count", "Upper Limit"], ans: 1, explanation: "Vertical y equals class frequency." },
        { q: "Total area of a closed Frequency Polygon compared to its Histogram is:", options: ["Larger", "Smaller", "Equal", "Double"], ans: 2, explanation: "Symmetric triangle cutoffs cancel exactly." },
        { q: "Width of continuous class 15.5–25.5 is:", options: ["9", "10", "11", "20.5"], ans: 1, explanation: "25.5 - 15.5 = 10." },
        { q: "Data gathered directly first-hand via survey/measurement is:", options: ["Secondary data", "Primary data", "Grouped noise", "Class mark"], ans: 1, explanation: "Collected personally by investigator." },
        { q: "In Histogram, bars must sit:", options: ["With 1 cm gaps", "Touching edge-to-edge (no gaps)", "Only horizontally", "Sorted tallest-first"], ans: 1, explanation: "Continuous intervals touch seamlessly." },
        { q: "If min width = 5 and interval 10–25 (width 15) has frequency 24, adjusted height:", options: ["24", "8", "12", "72"], ans: 1, explanation: "(24 / 15) × 5 = 8." },
        { q: "Upper limit of class if lower limit is 10 and class mark is 17.5:", options: ["20", "25", "27.5", "30"], ans: 1, explanation: "(10 + U)/2 = 17.5 ⇒ U = 25." },
        { q: "[NTSE PYQ] Mean of first five natural cubes (1³, 2³, 3³, 4³, 5³) is:", options: ["25", "45", "35", "55"], ans: 1, explanation: "(1+8+27+64+125)/5 = 225/5 = 45." },
        { q: "To close a frequency polygon of 0–10, 10–20, 20–30, right anchor point sits at:", options: ["25", "30", "35 (with freq 0)", "40"], ans: 2, explanation: "Next imaginary interval 30–40 midpoint = 35." },
        { q: "Tally mark bundle representing 5 uses how many vertical + diagonal strokes?", options: ["5 vertical", "4 vertical + 1 diagonal", "3 + 2", "1 circle"], ans: 1, explanation: "Standard 4 + 1 slash gate." },
        { q: "Which data best suits a Bar Graph rather than Histogram?", options: ["Student exam weights", "Favourite cricket teams of 50 fans", "Bulb lifetimes", "Speed histogram"], ans: 1, explanation: "Nominal categories without numerical continuity." },
        { q: "Midpoint of 0–10 is:", options: ["0", "5", "10", "2.5"], ans: 1, explanation: "(0+10)/2 = 5." },
        { q: "If class width doubles for same frequency in an unequal histogram, plotted height:", options: ["Doubles", "Halves", "Stays equal", "Quadruples"], ans: 1, explanation: "Height scales inversely with class width." },
        { q: "[NTSE PYQ] Mode of 14, 25, 14, 28, 18, 17, 18, 14, 23, 22, 14, 18 is:", options: ["18", "14", "28", "25"], ans: 1, explanation: "14 occurs 4 times (most frequent)." }
      ]
    }
  }
};
