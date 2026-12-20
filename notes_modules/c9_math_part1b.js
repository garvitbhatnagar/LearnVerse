// Class 9 Mathematics (Code 041) — Chapters 3 to 6 (with NCERT Detailed Notes + NTSE PYQs)
module.exports = {
  "c9-math_ch3": {
    chapterNum: 3,
    title: "Coordinate Geometry",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "How do air-traffic radars pinpoint a plane's exact location on a screen, or how do you describe one specific desk inside a rectangular classroom? French mathematician René Descartes solved this forever by inventing the <strong>Cartesian Plane</strong>—two perpendicular number lines intersecting at Origin (0, 0)!<br><br>This crisp Class 9 chapter introduces Cartesian axes (horizontal X-axis, vertical Y-axis), four Quadrants with exact sign rules, Abscissa (x-coordinate) vs Ordinate (y-coordinate), plotting points cleanly, and axis distances.",
    learningObjectives: [
      "Define Origin (0,0), horizontal X-axis, vertical Y-axis, and the four Quadrants I–IV.",
      "Identify Abscissa and Ordinate of any point (x, y) and determine its Quadrant by sign alone.",
      "Read perpendicular distances of P(x, y) from the X-axis (|y|) and Y-axis (|x|).",
      "Recognize that points on X-axis take form (x, 0) and on Y-axis take form (0, y)."
    ],
    topics: [
      {
        id: "c9m3-t1",
        title: "1. Cartesian System, Quadrants & Plotting Ordered Pairs",
        subtopics: ["Origin (0, 0)", "Abscissa vs Ordinate", "Four Quadrant Signs (+,+), (-,+), (-,-), (+,-)", "Axis Points"],
        content: "• Two perpendicular axes divide the plane into 4 counter-clockwise <strong>Quadrants</strong>: I <code>(+, +)</code>, II <code>(-, +)</code>, III <code>(-, -)</code>, IV <code>(+, -)</code>.<br>• <strong>Ordered Pair (x, y):</strong> <code>x</code> = <strong>Abscissa</strong> (perpendicular distance from Y-axis); <code>y</code> = <strong>Ordinate</strong> (perpendicular distance from X-axis). Since order matters, <code>(3, 5) ≠ (5, 3)</code>!<br>• Any point on X-axis has <code>y = 0 → (x, 0)</code>; on Y-axis has <code>x = 0 → (0, y)</code>; Origin is <code>(0, 0)</code>."
      }
    ],
    keyDefinitions: [
      { term: "Abscissa & Ordinate", definition: "x-coordinate = distance from Y-axis; y-coordinate = distance from X-axis." },
      { term: "Origin", definition: "Intersection point (0, 0) of perpendicular X and Y axes." }
    ],
    formulasAndEquations: [
      { name: "Axis Distance Rule", formula: "Distance from X-axis = |y|   |   Distance from Y-axis = |x|", explanation: "Distance is always positive (non-negative).", example: "Point (-4, 7) is 7 units from X-axis and 4 units from Y-axis." }
    ],
    visualAids: [
      {
        title: "Sign Convention Across Quadrants",
        type: "Reference Table",
        html: `<table class="notes-data-table"><thead><tr><th>Quadrant</th><th>Signs (x, y)</th><th>Example</th></tr></thead><tbody><tr><td>Quadrant I</td><td>(+, +)</td><td>(4, 5)</td></tr><tr><td>Quadrant II</td><td>(-, +)</td><td>(-3, 6)</td></tr><tr><td>Quadrant III</td><td>(-, -)</td><td>(-2, -5)</td></tr><tr><td>Quadrant IV</td><td>(+, -)</td><td>(5, -4)</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Abscissa is ALWAYS positive on the right of Y-axis and negative on the left.",
      "Ordered pairs (x, y) and (y, x) coincide ONLY when x = y (e.g., (3, 3)).",
      "If x = 0 and y ≠ 0, point lies strictly ON the Y-axis—not in any quadrant!"
    ],
    commonMistakes: [
      { mistake: "Swapping distance from X-axis with the x-coordinate.", correction: "Height above X-axis is the Y-coordinate (Ordinate)!" }
    ],
    summary: "Descartes' Cartesian plane maps every planar location onto unique ordered pairs (x, y) classified across four signed quadrants, where |y| measures height from X-axis and |x| measures distance from Y-axis.",
    quickRevision: [
      "I (+,+), II (-,+), III (-,-), IV (+,-).",
      "X-axis point = (x, 0); Y-axis point = (0, y); Origin = (0, 0).",
      "Distance from X-axis = |y|; from Y-axis = |x|."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "What are the names of horizontal and vertical lines drawn to locate any point in Cartesian plane?", a: "Horizontal line = X-axis; Vertical line = Y-axis.", marks: 1 },
        { q: "What is the name of each part of the plane formed by these two perpendicular lines?", a: "Quadrants (four parts: I, II, III, IV counter-clockwise).", marks: 1 },
        { q: "Write coordinates of the Origin where both axes intersect.", a: "(0, 0).", marks: 1 },
        { q: "In which quadrant or on which axis do (-2, 4), (3, -1), (-1, 0), (1, 2), and (-3, -5) lie?", a: "(-2,4): Q-II; (3,-1): Q-IV; (-1,0): Negative X-axis; (1,2): Q-I; (-3,-5): Q-III.", marks: 3 },
        { q: "Find perpendicular distance of point P(-5, -8) from X-axis and Y-axis.", a: "From X-axis = 8 units; From Y-axis = 5 units.", marks: 2 },
        { q: "Plot/identify shape formed joining (1,1), (1,5), (6,5), (6,1).", a: "Rectangle of length 5 and breadth 4 (Area = 20 sq units).", marks: 2 },
        { q: "If abscissa is -3 and ordinate is 7, write coordinates and quadrant.", a: "(-3, 7) in Quadrant II.", marks: 1 },
        { q: "Write coordinates of a point lying on Y-axis 6 units below Origin.", a: "(0, -6).", marks: 1 },
        { q: "When does ordered pair (x, y) equal (y, x)?", a: "Only when x = y.", marks: 1 },
        { q: "What is sum of abscissa of (4, -3) and ordinate of (-5, 8)?", a: "4 + 8 = 12.", marks: 2 },
        { q: "Find perimeter of square with two adjacent corners (0,0) and (4,0) in Q-I.", a: "Side = 4 ⇒ Perimeter = 16 units.", marks: 2 },
        { q: "Where do all points with equal abscissa and ordinate (x = y) lie?", a: "On straight diagonal line passing through Origin across Q-I and Q-III.", marks: 2 },
        { q: "If P(a, b) lies in Quadrant IV, state signs of a and b.", a: "a > 0 (positive), b < 0 (negative).", marks: 1 },
        { q: "Find area of triangle formed by (0,0), (4,0), and (0,3).", a: "½ × 4 × 3 = 6 sq units.", marks: 2 },
        { q: "If point (x+2, 4) = (5, y-1), find x and y.", a: "x = 3, y = 5.", marks: 2 },
        { q: "State coordinates of mirror image of (3, -4) across (a) X-axis and (b) Y-axis.", a: "(a) (3, 4); (b) (-3, -4).", marks: 2 },
        { q: "Distance between (2, 3) and (2, -5) along vertical line:", a: "|3 - (-5)| = 8 units.", marks: 1 },
        { q: "Why does point (0, 5) NOT lie in Quadrant I?", a: "Points lying directly ON coordinate axes do not belong to any quadrant interior.", marks: 2 },
        { q: "Which coordinate equals 0 everywhere on Y-axis?", a: "Abscissa (x = 0).", marks: 1 },
        { q: "[NTSE PYQ] Find area of quadrilateral formed by (1, 0), (5, 0), (5, 3), (1, 3).", a: "Rectangle 4 × 3 = 12 sq units.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Point P lies 5 units left of Y-axis and 3 units above X-axis. Coordinates?", a: "(-5, 3) in Q-II.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Mirror image of (-4, 6) across Origin (0,0) is:", a: "(4, -6).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Find distance between (-3, 0) and (5, 0).", a: "5 - (-3) = 8 units.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Points (2, 0), (2, 4), (2, -3) lie on a line parallel to:", a: "Y-axis (line x = 2).", marks: 1, tag: "NTSE PYQ" },
        { q: "Who founded Cartesian Coordinate Geometry?", a: "French mathematician René Descartes (1637).", marks: 1 }
      ],
      mcqs: [
        { q: "Point (-3, 5) lies in which quadrant?", options: ["I", "II", "III", "IV"], ans: 1, explanation: "Negative x, Positive y = Q-II." },
        { q: "Abscissa of all points lying on the Y-axis is:", options: ["1", "-1", "0", "Any number"], ans: 2, explanation: "x = 0 everywhere on Y-axis." },
        { q: "Perpendicular distance of point P(4, 3) from X-axis is:", options: ["4", "3", "5", "7"], ans: 1, explanation: "Ordinate y = 3 measures height from X-axis." },
        { q: "Coordinates of Origin are:", options: ["(1, 1)", "(0, 1)", "(0, 0)", "(1, 0)"], ans: 2, explanation: "Axes meet at (0, 0)." },
        { q: "[NTSE PYQ] Image of point (-2, 5) reflected in the X-axis is:", options: ["(2, 5)", "(-2, -5)", "(2, -5)", "(5, -2)"], ans: 1, explanation: "Flipping over X-axis negates y-sign." },
        { q: "Signs of x and y in Quadrant III are:", options: ["(+, +)", "(-, +)", "(-, -)", "(+, -)"], ans: 2, explanation: "Both left of Y-axis and below X-axis." },
        { q: "Point (0, -7) lies:", options: ["On X-axis", "In Q-III", "In Q-IV", "On negative Y-axis"], ans: 3, explanation: "x=0 puts it directly on Y-axis." },
        { q: "Ordinate of point (-6, -2) is:", options: ["-6", "-2", "6", "2"], ans: 1, explanation: "Second value y = -2." },
        { q: "Sum of abscissa of (3, -4) and ordinate of (-2, 5) is:", options: ["8", "-6", "1", "3"], ans: 0, explanation: "3 + 5 = 8." },
        { q: "[NTSE PYQ] Area of triangle formed by (0,0), (5,0), and (0,4) is:", options: ["20", "10", "9", "4.5"], ans: 1, explanation: "½ × 5 × 4 = 10 sq units." },
        { q: "Points A(3, 2), B(3, -5), C(3, 8) all lie parallel to:", options: ["X-axis", "Y-axis", "Origin", "Diagonal"], ans: 1, explanation: "Constant x = 3 runs parallel to Y-axis." },
        { q: "If P(a, b) lies in Q-II, then a < 0 and b:", options: ["< 0", "> 0", "= 0", "Undefined"], ans: 1, explanation: "Ordinate b is positive in Q-II." },
        { q: "Distance between (0, 4) and (0, -6) is:", options: ["2", "10", "-2", "24"], ans: 1, explanation: "4 - (-6) = 10." },
        { q: "If (x, y) = (y, x), then definitely:", options: ["x = -y", "x = y", "x = 0", "y = 1"], ans: 1, explanation: "Identical coordinates required." },
        { q: "A point lies 4 units right of Y-axis on X-axis. Its coordinates:", options: ["(0, 4)", "(4, 0)", "(4, 4)", "(-4, 0)"], ans: 1, explanation: "(4, 0)." },
        { q: "In (-7, 0), the point sits on:", options: ["Q-II", "Q-III", "Negative X-axis", "Y-axis"], ans: 2, explanation: "y = 0, negative x." },
        { q: "Distance of (-5, 12) from Origin is:", options: ["7", "13", "17", "12"], ans: 1, explanation: "√(25 + 144) = 13." },
        { q: "Quadrant where abscissa > 0 and ordinate < 0:", options: ["I", "II", "III", "IV"], ans: 3, explanation: "(+, -) is Quadrant IV." },
        { q: "[NTSE PYQ] Image of (4, -3) reflected across Y-axis is:", options: ["(4, 3)", "(-4, -3)", "(-4, 3)", "(-3, 4)"], ans: 1, explanation: "Flipping across Y-axis negates x-sign." },
        { q: "If abscissa is 0 and ordinate is negative, point lies on:", options: ["Negative X-axis", "Positive Y-axis", "Negative Y-axis", "Q-IV"], ans: 2, explanation: "(0, -y) on negative Y-axis." },
        { q: "Plotting (2, 0), (6, 0), (6, 4), (2, 4) traces a:", options: ["Triangle", "Square of side 4", "Trapezium", "Rhombus only"], ans: 1, explanation: "4×4 orthogonal square." },
        { q: "Distance of (6, -9) from Y-axis equals:", options: ["9", "6", "-6", "15"], ans: 1, explanation: "|x| = 6." },
        { q: "Cartesian system was named after:", options: ["Euclid", "Pythagoras", "René Descartes", "Gauss"], ans: 2, explanation: "Latinized Cartesius → Cartesian." },
        { q: "Points with BOTH coordinates negative sit inside:", options: ["Q-I", "Q-II", "Q-III", "Q-IV"], ans: 2, explanation: "(-, -) = Q-III." },
        { q: "[NTSE PYQ] Midpoint between (2, 6) and (8, 2) is:", options: ["(5, 4)", "(6, 4)", "(4, 5)", "(10, 8)"], ans: 0, explanation: "((2+8)/2, (6+2)/2) = (5, 4)." }
      ]
    }
  },

  "c9-math_ch4": {
    chapterNum: 4,
    title: "Linear Equations in Two Variables",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "In a cricket match, two batters scored 176 runs together—written cleanly as <code>x + y = 176</code>! Unlike single-variable equations holding a unique root, one linear equation in two variables <code>ax + by + c = 0</code> holds <strong>infinitely many ordered-pair solutions</strong> tracing a straight line!<br><br>This algebra chapter establishes standard form <code>ax + by + c = 0</code>, generating ordered solution pairs cleanly, plotting straight-line graphs, and recognizing horizontal (<code>y = k</code>) and vertical (<code>x = k</code>) equations.",
    learningObjectives: [
      "Express linear equations in standard form ax + by + c = 0 and identify constants a, b, c.",
      "Explain why ax + by + c = 0 possesses infinitely many solutions (x, y).",
      "Compute exact ordered-pair solutions and substitute given roots to find unknown constants like k.",
      "Describe graphs of y = mx, x = k (parallel to Y-axis), and y = k (parallel to X-axis)."
    ],
    topics: [
      {
        id: "c9m4-t1",
        title: "1. Standard Form, Infinite Solutions & Straight-Line Graphs",
        subtopics: ["ax + by + c = 0", "Finding Four Solutions", "Lines Parallel to Axes"],
        content: "• <strong>Standard Form:</strong> <code>ax + by + c = 0</code> (a, b, c real, a and b not both zero). Example: <code>2x = -5y</code> writes as <code>2x + 5y + 0 = 0</code> (a=2, b=5, c=0).<br>• <strong>Infinite Solutions:</strong> Pick any convenient value of <code>x</code> (0, 1, 2...) and solve for <code>y</code>—infinitely many valid pairs lie as points along ONE straight line!<br>• <strong>Axis Lines:</strong> Equation of X-axis is <code>y = 0</code>; Y-axis is <code>x = 0</code>. Line <code>y = k</code> runs parallel to X-axis; line <code>x = k</code> runs parallel to Y-axis; <code>y = mx</code> ALWAYS passes through Origin <code>(0, 0)</code>."
      }
    ],
    keyDefinitions: [
      { term: "Linear Equation in 2 Variables", definition: "Equation reducible to ax + by + c = 0 where highest variable power is 1 and a, b not both zero." }
    ],
    formulasAndEquations: [
      { name: "Standard Form & Intercepts", formula: "ax + by + c = 0", explanation: "X-intercept sets y=0; Y-intercept sets x=0.", example: "2x + 3y = 12 meets X-axis at (6, 0) and Y-axis at (0, 4)." }
    ],
    importantPoints: [
      "Every point ON the plotted straight line satisfies the equation, and every solution lies ON the line.",
      "Equation of X-axis is y = 0; equation of Y-axis is x = 0.",
      "To convert Fahrenheit/Celsius: F = (9/5)C + 32 meets numerical equality at -40° (-40°F = -40°C)!"
    ],
    commonMistakes: [
      { mistake: "Forgetting sign when moving RHS constant to LHS for standard form.", correction: "In 2x = -5y, moving -5y left becomes 2x + 5y + 0 = 0 (c = 0)." },
      { mistake: "Confusing x = 3 as parallel to X-axis.", correction: "x = 3 runs VERTICALLY parallel to Y-axis!" }
    ],
    summary: "Linear equations ax + by + c = 0 generate infinitely many ordered pairs tracing straight geometric lines—with y = k parallel to X-axis, x = k parallel to Y-axis, and y = mx passing cleanly through the origin.",
    quickRevision: [
      "ax + by + c = 0 has infinitely many solutions.",
      "X-axis: y = 0 | Y-axis: x = 0 | y = mx passes through (0, 0).",
      "-40°C equals -40°F in F = (9/5)C + 32."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Cost of a notebook is twice the cost of a pen. Write a linear equation in two variables.", a: "Let notebook = ₹x, pen = ₹y ⇒ x = 2y ⇒ x - 2y = 0.", marks: 1 },
        { q: "Express 2x + 3y = 9.35̄ in standard form ax+by+c=0 and state a, b, c.", a: "2x + 3y - 9.35̄ = 0; a=2, b=3, c=-9.35̄.", marks: 2 },
        { q: "Express y - 2 = 0 in ax + by + c = 0 form.", a: "0x + 1y - 2 = 0 (a=0, b=1, c=-2).", marks: 1 },
        { q: "Find four distinct solutions for πx + y = 9.", a: "(0, 9), (1, 9 - π), (2, 9 - 2π), (-1, 9 + π).", marks: 2 },
        { q: "Check which of (0,2), (2,0), (4,0), (√2, 4√2) satisfy x - 2y = 4.", a: "(4, 0) gives 4 - 0 = 4 (Yes!); rest fail.", marks: 2 },
        { q: "Find value of k if x = 2, y = 1 is a solution of 2x + 3y = k.", a: "2(2) + 3(1) = 7 ⇒ k = 7.", marks: 2 },
        { q: "Give equations of two lines passing through (2, 14). How many more exist?", a: "7x - y = 0 and x + y = 16. Infinitely many lines pass through a single point!", marks: 2 },
        { q: "If point (3, 4) lies on graph of 3y = ax + 7, find a.", a: "3(4) = 3a + 7 ⇒ 3a = 5 ⇒ a = 5/3.", marks: 2 },
        { q: "Taxi fare in a city is ₹8 first km plus ₹5/km thereafter. Write linear equation for distance x, fare y.", a: "y = 8 + 5(x - 1) ⇒ 5x - y + 3 = 0.", marks: 2 },
        { q: "Yamini and Fatima together contributed ₹100 towards Prime Minister's Relief Fund. Write linear equation.", a: "x + y = 100.", marks: 1 },
        { q: "Given F = (9/5)C + 32: find temperature numerically equal in both Fahrenheit and Celsius.", a: "x = (9/5)x + 32 ⇒ -(4/5)x = 32 ⇒ x = -40°.", marks: 3 },
        { q: "Convert 30°C to Fahrenheit and 95°F to Celsius.", a: "30°C: 9/5(30)+32 = 86°F; 95°F: 5/9(95-32) = 35°C.", marks: 2 },
        { q: "Represent 2x + 9 = 0 geometrically in (a) one variable and (b) two variables.", a: "(a) Single dot x = -4.5 on number line; (b) Vertical line parallel to Y-axis at x = -4.5.", marks: 2 },
        { q: "Find coordinates where 3x + 4y = 12 cuts X-axis and Y-axis.", a: "X-axis (y=0): (4, 0); Y-axis (x=0): (0, 3).", marks: 2 },
        { q: "How many solutions does y = 3x + 5 have and why?", a: "Infinitely many—for every real x chosen, a unique y pairs along the endless line.", marks: 2 },
        { q: "If (2k - 1, k) solves 10x - 9y = 12, find k.", a: "10(2k-1) - 9k = 12 ⇒ 11k = 22 ⇒ k = 2.", marks: 2 },
        { q: "Find area of triangle enclosed by 2x + y = 6 and coordinate axes.", a: "Intercepts (3, 0) & (0, 6) ⇒ ½ × 3 × 6 = 9 sq units.", marks: 2 },
        { q: "State equation of a line parallel to X-axis 5 units below Origin.", a: "y = -5.", marks: 1 },
        { q: "Does (a, a) always lie on x - y = 0?", a: "Yes, a - a = 0 identically.", marks: 1 },
        { q: "[NTSE PYQ] Find k if line 2x + ky = 10 passes through midpoint of (2, 4) and (4, 0).", a: "Midpoint = (3, 2) ⇒ 2(3) + 2k = 10 ⇒ k = 2.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Area enclosed between x = 2, x = 5, y = 1, y = 4 is:", a: "(5-2) × (4-1) = 3 × 3 = 9 sq units.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] If (p, 2p + 1) lies on 3x + 2y = 16, find p.", a: "3p + 2(2p+1) = 16 ⇒ 7p = 14 ⇒ p = 2.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Graph of ax + by = 0 ALWAYS passes through:", a: "Origin (0, 0) since constant term c = 0.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Distance between parallel lines y = 4 and y = -3 is:", a: "4 - (-3) = 7 units.", marks: 1, tag: "NTSE PYQ" },
        { q: "For what c does ax + by + c = 0 pass through Origin?", a: "c = 0.", marks: 1 }
      ],
      mcqs: [
        { q: "Linear equation 2x - 5y = 7 has:", options: ["Unique solution", "Two solutions", "Infinitely many solutions", "No solution"], ans: 2, explanation: "Straight line holds infinite coordinate pairs." },
        { q: "Equation of X-axis is:", options: ["x = 0", "y = 0", "x = y", "x + y = 0"], ans: 1, explanation: "Ordinate y = 0 everywhere on X-axis." },
        { q: "Graph of linear equation x = 5 is a straight line parallel to:", options: ["X-axis", "Y-axis", "Origin", "y = x"], ans: 1, explanation: "Fixed x = 5 runs vertically parallel to Y-axis." },
        { q: "Any point on the line y = x is of the form:", options: ["(a, -a)", "(a, 0)", "(0, a)", "(a, a)"], ans: 3, explanation: "Equal coordinates (a, a)." },
        { q: "[NTSE PYQ] Temperature where Celsius and Fahrenheit thermometers read identical:", options: ["-32°", "-40°", "0°", "100°"], ans: 1, explanation: "-40°C = -40°F." },
        { q: "If (2, 0) is a solution of 2x + 3y = k, then k equals:", options: ["4", "6", "5", "2"], ans: 0, explanation: "2(2) + 3(0) = 4." },
        { q: "Line 3x + 4y = 12 meets Y-axis at:", options: ["(4, 0)", "(0, 4)", "(0, 3)", "(3, 0)"], ans: 2, explanation: "Set x=0 ⇒ 4y=12 ⇒ y=3." },
        { q: "Which point lies on the line x + 2y = 6?", options: ["(2, 2)", "(3, 2)", "(1, 2)", "(4, 2)"], ans: 0, explanation: "2 + 2(2) = 6." },
        { q: "Equation 5 = 2x written in standard form ax + by + c = 0 has b =", options: ["2", "5", "0", "-5"], ans: 2, explanation: "2x + 0y - 5 = 0." },
        { q: "[NTSE PYQ] Area enclosed by x = 0, y = 0, and 3x + 4y = 12 is:", options: ["12 sq u", "6 sq u", "24 sq u", "7 sq u"], ans: 1, explanation: "½ × 4 × 3 = 6." },
        { q: "Graph of y = 3x ALWAYS passes through:", options: ["(0, 3)", "(3, 0)", "(0, 0)", "(1, 1)"], ans: 2, explanation: "Zero constant c = 0 passes through Origin." },
        { q: "How many linear equations in x and y can be satisfied by x=1, y=2?", options: ["1", "2", "3", "Infinitely many"], ans: 3, explanation: "Infinite lines pivot around single point (1, 2)." },
        { q: "If (1, -2) satisfies ax - y = 5, then a =", options: ["3", "7", "-3", "5"], ans: 0, explanation: "a(1) - (-2) = 5 ⇒ a = 3." },
        { q: "Distance between parallel lines x = 3 and x = -4 is:", options: ["1", "7", "12", "-1"], ans: 1, explanation: "3 - (-4) = 7 units." },
        { q: "Which equation represents a line parallel to X-axis?", options: ["x = 4", "y = -2", "x + y = 2", "y = 2x"], ans: 1, explanation: "Constant y runs horizontally." },
        { q: "Point (a, -a) always satisfies:", options: ["x = y", "x + y = 0", "x = 0", "y = 0"], ans: 1, explanation: "a + (-a) = 0." },
        { q: "If x + 3y = 9 and x = 3, value of y is:", options: ["3", "2", "1", "0"], ans: 1, explanation: "3 + 3y = 9 ⇒ y = 2." },
        { q: "Standard form of x - y/5 - 10 = 0 gives coefficient b =", options: ["-1/5", "1/5", "-5", "10"], ans: 0, explanation: "Coefficient multiplying y." },
        { q: "[NTSE PYQ] Sum of x-intercept and y-intercept of 2x + 5y = 10 is:", options: ["7", "10", "5", "2"], ans: 0, explanation: "5 + 2 = 7." },
        { q: "In equation x = 7y, ratio x:y equals:", options: ["1:7", "7:1", "7:7", "0:7"], ans: 1, explanation: "x/y = 7/1." },
        { q: "Positive solutions of ax + by + c = 0 lie strictly in:", options: ["Q-I", "Q-II", "Q-III", "Q-IV"], ans: 0, explanation: "x > 0, y > 0 lies in Q-I." },
        { q: "Line cutting both axes at equal non-zero distance a has equation:", options: ["x + y = a", "x - y = a", "x = y", "y = ax"], ans: 0, explanation: "Passes through (a,0) and (0,a)." },
        { q: "At x = 2, y-value on graph 3x - y = 1 is:", options: ["5", "6", "7", "-5"], ans: 0, explanation: "6 - y = 1 ⇒ y = 5." },
        { q: "Which is NOT linear in two variables?", options: ["x + y = 5", "x² + y = 3", "3x = 4y", "x/2 + y/3 = 1"], ans: 1, explanation: "x² has degree 2." },
        { q: "[NTSE PYQ] For what k do (1, 1) and (3, 7) both lie on y = kx + c?", options: ["k = 3", "k = 2", "k = 4", "k = 1"], ans: 0, explanation: "Slope = (7-1)/(3-1) = 6/2 = 3." }
      ]
    }
  },

  "c9-math_ch5": {
    chapterNum: 5,
    title: "Lines and Angles",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Every carpenter framing doors, bridge engineer welding diagonal trusses, and architect laying parallel avenues relies on geometric rules of intersecting and parallel lines!<br><br>This core Geometry chapter builds airtight proof skills using Complementary (90°), Supplementary (180°), <strong>Linear Pair Axiom</strong>, <strong>Vertically Opposite Angles</strong> (proven equal!), and the <strong>Transversal–Parallel Lines Theorems</strong> (Corresponding, Alternate Interior, and Co-Interior supplementary angles).",
    learningObjectives: [
      "Classify Acute, Right, Obtuse, Straight, Reflex, Complementary, Supplementary, Adjacent, and Linear Pair angles.",
      "Apply Linear Pair Axiom and prove Vertically Opposite Angles equal.",
      "Analyze parallel lines cut by a transversal via Corresponding, Alternate Interior, and Co-interior (180°) theorems.",
      "Solve multi-angle riders by constructing helpful auxiliary parallel lines cleanly."
    ],
    topics: [
      {
        id: "c9m5-t1",
        title: "1. Angle Pairs, Linear Pair & Vertically Opposite Angles",
        subtopics: ["Linear Pair (Sum = 180°)", "Vertically Opposite Equal Theorem", "Angles Around a Point = 360°"],
        content: "• <strong>Complementary:</strong> sum = 90°. <strong>Supplementary:</strong> sum = 180°. <strong>Reflex angle:</strong> 180° &lt; θ &lt; 360°.<br>• <strong>Linear Pair Axiom:</strong> If a ray stands on a line, adjacent angles sum to <strong>180°</strong>. Conversely, if adjacent angles sum to 180°, their non-common arms form a straight line.<br>• <strong>Theorem 6.1:</strong> When two lines intersect, <strong>Vertically Opposite Angles are equal</strong> (proven cleanly using two linear pairs equating to 180°!)."
      },
      {
        id: "c9m5-t2",
        title: "2. Parallel Lines & a Transversal",
        subtopics: ["Corresponding Angles Equal", "Alternate Interior Angles Equal", "Co-interior Sum = 180°", "Lines Parallel to Same Line"],
        content: "When transversal <code>t</code> cuts two parallel lines <code>m ∥ n</code>:<br>1. <strong>Corresponding angles</strong> (F-shape) are EQUAL.<br>2. <strong>Alternate interior angles</strong> (Z-shape) are EQUAL.<br>3. <strong>Interior angles on same side of transversal (Co-interior / Allied, C-shape)</strong> are <strong>Supplementary (sum = 180°)</strong>!<br>• <em>Transitive Parallelism:</em> Lines parallel to the same line are parallel to each other. <em>Tip:</em> Whenever a zigzag vertex sits between two parallel lines (e.g., AB ∥ CD with kink P), draw a third line through P parallel to AB & CD!"
      }
    ],
    keyDefinitions: [
      { term: "Linear Pair", definition: "Pair of adjacent supplementary angles whose non-common arms form opposite rays along a straight line." },
      { term: "Transversal", definition: "Straight line intersecting two or more lines at distinct points." },
      { term: "Co-interior Angles", definition: "Consecutive interior angles lying on the same side of a transversal; sum = 180° when lines are parallel." }
    ],
    formulasAndEquations: [
      { name: "Complement & Supplement", formula: "Complement(x) = 90° - x   |   Supplement(x) = 180° - x", explanation: "Angle equal to its own complement is 45°; own supplement is 90°.", example: "Angle = 4 × complement ⇒ x = 4(90-x) ⇒ 5x=360 ⇒ 72°." }
    ],
    importantPoints: [
      "Sum of all angles around a single point = 360°.",
      "Bisectors of a Linear Pair ALWAYS meet at 90° (perpendicular)!",
      "If bisectors of alternate interior angles are parallel, then original lines are parallel."
    ],
    commonMistakes: [
      { mistake: "Saying co-interior angles are EQUAL for parallel lines.", correction: "Alternate & Corresponding are EQUAL; Co-interior angles SUM to 180°!" }
    ],
    summary: "Linear Pairs, vertically opposite equality, and transversal angle relationships (equal alternate/corresponding, 180° co-interior) provide the foundation for geometric reasoning and parallel-line angle construction proofs.",
    quickRevision: [
      "Linear Pair sum = 180°; Vertically Opposite = Equal; Full point = 360°.",
      "Parallel lines + Transversal: Alternate = Equal | Corresponding = Equal | Co-interior = 180°.",
      "Bisectors of Linear Pair = 90°."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Prove that if two lines intersect each other, the vertically opposite angles are equal.", a: "Lines AB, CD meet at O. ∠AOC + ∠AOD = 180° and ∠AOD + ∠BOD = 180° (Linear Pairs). Equating cancels ∠AOD ⇒ ∠AOC = ∠BOD.", marks: 3 },
        { q: "Lines AB and CD intersect at O. If ∠AOC + ∠BOE = 70° and ∠BOD = 40°, find ∠BOE and reflex ∠COE.", a: "∠AOC = ∠BOD = 40° ⇒ ∠BOE = 30°. ∠COE = 180 - 70 = 110° ⇒ Reflex ∠COE = 360 - 110 = 250°.", marks: 3 },
        { q: "Lines XY and MN intersect at O; ∠POY = 90° and a:b = 2:3. Find c.", a: "a+b = 90° ⇒ 5k=90 ⇒ k=18 ⇒ a=36°, b=54°. Since b+c = 180° (MN line) ⇒ c = 126°.", marks: 3 },
        { q: "Prove bisectors of a Linear Pair form a right angle (90°).", a: "∠AOC + ∠BOC = 180°; halves ½∠AOC + ½∠BOC = 90°.", marks: 2 },
        { q: "Ray OS stands on line POQ; OR and OT bisect ∠POS and ∠SOQ. Find ∠ROT if ∠POS = x.", a: "½x + ½(180 - x) = 90° always!", marks: 3 },
        { q: "If AB ∥ CD, CD ∥ EF, and y : z = 3 : 7, find x.", a: "x = z (alternate); y + z = 180° ⇒ 10k = 180 ⇒ k=18 ⇒ z = 126° ⇒ x = 126°.", marks: 3 },
        { q: "If AB ∥ CD, EF ⊥ CD and ∠GED = 126°, find ∠AGE, ∠GEF, and ∠FGE.", a: "∠AGE = ∠GED = 126°; ∠GEF = 126 - 90 = 36°; ∠FGE = 180 - 126 = 54°.", marks: 3 },
        { q: "PQ ∥ ST, ∠PQR = 110° and ∠RST = 130°. Find ∠QRS.", a: "Draw RX ∥ PQ ∥ ST through R: ∠QRX = 70°, ∠SRX = 50° ⇒ ∠QRS = 180 - 120 = 60°.", marks: 3 },
        { q: "Find an angle which is 30° more than its own complement.", a: "x = (90 - x) + 30 ⇒ 2x = 120 ⇒ x = 60°.", marks: 2 },
        { q: "Two complementary angles are in ratio 4:5. Find them.", a: "9k = 90 ⇒ k=10 ⇒ 40° and 50°.", marks: 1 },
        { q: "Prove that the sum of three angles of a triangle is 180° (Angle Sum Property).", a: "Draw line XY ∥ BC through vertex A. Alternate interior ∠XAB=∠B, ∠YAC=∠C; linear line XY gives ∠B+∠A+∠C=180°.", marks: 4 },
        { q: "If transversal cuts two lines such that bisectors of corresponding angles are parallel, prove lines are parallel.", a: "Bisectors parallel ⇒ halves of corresponding angles equal ⇒ full corresponding angles equal ⇒ lines parallel.", marks: 3 },
        { q: "Find reflex angle of 135°.", a: "360° - 135° = 225°.", marks: 1 },
        { q: "Five rays meet at point O forming angles x, 2x, 3x, 4x, 5x. Find x.", a: "15x = 360 ⇒ x = 24°.", marks: 2 },
        { q: "AB ∥ CD and transversal EF cuts at G, H. Bisectors of alternate angles form which figure? Prove parallel.", a: "Alternate halves equal ⇒ bisectors are parallel.", marks: 2 },
        { q: "An angle equals one-fifth of its supplement. Find it.", a: "x = (180 - x)/5 ⇒ 6x = 180 ⇒ x = 30°.", marks: 2 },
        { q: "If ∠1 = 3x - 10 and ∠2 = 2x + 30 are vertically opposite, find x and ∠1.", a: "3x - 10 = 2x + 30 ⇒ x = 40 ⇒ ∠1 = 110°.", marks: 2 },
        { q: "If two parallel lines are cut by transversal, prove bisectors of two co-interior angles meet at 90°.", a: "Co-interior sum 180° ⇒ halves sum 90° ⇒ third triangle angle = 90°.", marks: 3 },
        { q: "State condition under which lines parallel to same line relate to each other.", a: "Lines parallel to the same line are parallel to each other.", marks: 1 },
        { q: "[NTSE PYQ] In ΔABC, ∠B = 70°, ∠C = 40°; AD ⊥ BC and AE bisects ∠A. Find ∠DAE.", a: "Formula: ½|∠B - ∠C| = ½(70 - 40) = 15°!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Angle between hour hand and minute hand at 3:30 is:", a: "|30(3) - 5.5(30)| = |90 - 165| = 75°.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] How many lines can pass through two distinct points?", a: "Exactly ONE unique line.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Two parallel mirrors face each other; light strikes at 30° incidence. Angle of deviation per bounce:", a: "180 - 2(30) = 120°.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] In ΔABC, internal bisectors of ∠B and ∠C meet at O. Express ∠BOC in terms of ∠A.", a: "∠BOC = 90° + ½∠A.", marks: 2, tag: "NTSE PYQ" },
        { q: "State Exterior Angle Theorem of a triangle.", a: "If a triangle side is produced, exterior angle formed equals sum of the two interior opposite angles.", marks: 2 }
      ],
      mcqs: [
        { q: "Angle equal to its own complement is:", options: ["30°", "45°", "60°", "90°"], ans: 1, explanation: "45° + 45° = 90°." },
        { q: "Angle equal to its own supplement is:", options: ["45°", "90°", "120°", "180°"], ans: 1, explanation: "90° + 90° = 180°." },
        { q: "When two parallel lines are cut by a transversal, co-interior angles are:", options: ["Equal", "Complementary", "Supplementary (180°)", "Reflex"], ans: 2, explanation: "Same-side interior angles sum to 180°." },
        { q: "Vertically opposite angles formed by two intersecting lines are always:", options: ["Supplementary", "Complementary", "Equal", "Right angles"], ans: 2, explanation: "Theorem 6.1 guarantees equality." },
        { q: "[NTSE PYQ] In ΔABC, bisectors of ∠B and ∠C meet at O. If ∠A = 80°, ∠BOC =", options: ["100°", "120°", "130°", "140°"], ans: 2, explanation: "90° + 80°/2 = 130°." },
        { q: "Angle which is 4 times its supplement is:", options: ["36°", "144°", "120°", "135°"], ans: 1, explanation: "x = 4(180-x) ⇒ 5x=720 ⇒ 144°." },
        { q: "If two adjacent angles sum to 180°, their non-common arms form a:", options: ["Triangle", "Straight line (Linear Pair)", "Reflex angle", "Right angle"], ans: 1, explanation: "Converse of Linear Pair Axiom." },
        { q: "Bisectors of a linear pair always enclose an angle of:", options: ["45°", "60°", "90°", "180°"], ans: 2, explanation: "Half of 180° = 90°." },
        { q: "Sum of all angles around a single point is:", options: ["90°", "180°", "270°", "360°"], ans: 3, explanation: "Complete revolution = 360°." },
        { q: "[NTSE PYQ] Exterior angle of a triangle is 115° and one interior opposite angle is 45°. Other interior opposite angle:", options: ["60°", "70°", "80°", "115°"], ans: 1, explanation: "115 - 45 = 70°." },
        { q: "Angles of triangle are in ratio 2 : 3 : 4. Largest angle is:", options: ["40°", "60°", "80°", "100°"], ans: 2, explanation: "9k=180 ⇒ k=20 ⇒ 4×20 = 80°." },
        { q: "Reflex angle measure lies strictly between:", options: ["0° and 90°", "90° and 180°", "180° and 360°", "270° and 360°"], ans: 2, explanation: "More than 180°, less than 360°." },
        { q: "If 3x + 20° and 2x - 10° form a linear pair, x =", options: ["34°", "40°", "30°", "36°"], ans: 0, explanation: "5x + 10 = 180 ⇒ 5x = 170 ⇒ 34°." },
        { q: "Supplement of 105° is:", options: ["15°", "75°", "85°", "255°"], ans: 1, explanation: "180 - 105 = 75°." },
        { q: "Complement of 37° is:", options: ["143°", "53°", "63°", "43°"], ans: 1, explanation: "90 - 37 = 53°." },
        { q: "Alternate interior angles for parallel lines are:", options: ["Supplementary", "Complementary", "Equal", "Double each other"], ans: 2, explanation: "Z-shape equality." },
        { q: "If AB ∥ CD and CD ∥ EF, then AB and EF are:", options: ["Perpendicular", "Parallel", "Intersecting", "Coincident only"], ans: 1, explanation: "Parallelism is transitive." },
        { q: "External bisectors of ∠B and ∠C of ΔABC meet at O; ∠BOC =", options: ["90° + A/2", "90° - A/2", "180° - A", "2A"], ans: 1, explanation: "90° minus half apex angle." },
        { q: "[NTSE PYQ] Angle between clock hands at 4:00 sharp is:", options: ["90°", "120°", "150°", "60°"], ans: 1, explanation: "4 hours × 30° = 120°." },
        { q: "If a triangle angle equals sum of the other two, the triangle is:", options: ["Acute", "Obtuse", "Right-angled", "Equilateral"], ans: 2, explanation: "2A = 180° ⇒ A = 90°." },
        { q: "Minimum number of acute angles inside ANY triangle is:", options: ["0", "1", "2", "3"], ans: 2, explanation: "At least two angles must stay < 90°." },
        { q: "Can two obtuse angles form a triangle?", options: ["Yes", "No (sum > 180°)", "Only if right", "Only isosceles"], ans: 1, explanation: ">90° + >90° already exceeds 180°." },
        { q: "Difference between supplement and complement of an acute angle θ is ALWAYS:", options: ["45°", "90°", "180°", "2θ"], ans: 1, explanation: "(180 - θ) - (90 - θ) = 90°." },
        { q: "Corresponding angles match in shape resembling capital letter:", options: ["Z", "C", "F", "X"], ans: 2, explanation: "F-arms align corresponding angles." },
        { q: "[NTSE PYQ] In ΔABC, ∠A - ∠B = 33° and ∠B - ∠C = 18°. Value of ∠B:", options: ["37°", "55°", "88°", "45°"], ans: 1, explanation: "(B+33) + B + (B-18) = 180 ⇒ 3B = 165 ⇒ B = 55°." }
      ]
    }
  },

  "c9-math_ch6": {
    chapterNum: 6,
    title: "Triangles (Congruence Criteria)",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "When a bridge truss requires fifty identical triangular girders, every copy must match exactly in angles and side lengths—a geometric relationship called <strong>Congruence (≅)</strong>! Using five shortcut criteria, you never need to measure all six parts one by one.<br><br>This classic Euclidean proof chapter proves congruence via <strong>SAS, ASA, AAS, SSS, and RHS</strong> rules, demonstrates CPCTC (Corresponding Parts of Congruent Triangles), proves Isosceles Triangle theorems (angles opposite equal sides are equal!), and introduces triangle side-angle inequalities.",
    learningObjectives: [
      "Identify vertex-by-vertex correspondence in ΔABC ≅ ΔDEF and apply CPCTC.",
      "Apply SAS, ASA, AAS, SSS, and RHS congruence rules validly (and explain why AAA/SSA fail!).",
      "Prove and apply Isosceles Triangle theorems (AB = AC ⇔ ∠B = ∠C).",
      "Solve median, altitude, and perpendicular bisector geometric congruence riders."
    ],
    topics: [
      {
        id: "c9m6-t1",
        title: "1. Five Congruence Criteria & CPCTC",
        subtopics: ["SAS (Included Angle)", "ASA & AAS", "SSS & RHS (90° Hypotenuse Side)", "CPCTC"],
        content: "Two triangles are congruent (<code>≅</code>) if identical in shape AND size:<br>1. <strong>SAS:</strong> Two sides + <em>included</em> angle equal.<br>2. <strong>ASA:</strong> Two angles + <em>included</em> side equal.<br>3. <strong>AAS:</strong> Two angles + ANY corresponding non-included side equal (follows from 180° sum).<br>4. <strong>SSS:</strong> All three corresponding sides equal.<br>5. <strong>RHS:</strong> In right triangles, Right angle (90°) + Hypotenuse + one Side equal.<br><em>Non-rules:</em> <strong>AAA</strong> gives only Similarity (unequal scales!), and <strong>SSA</strong> fails generally.<br>Once proven <code>≅</code>, remaining matching sides/angles match by <strong>CPCTC</strong>."
      },
      {
        id: "c9m6-t2",
        title: "2. Isosceles Triangles & Triangle Inequalities",
        subtopics: ["Angles Opposite Equal Sides = Equal", "60° Equilateral Angles", "Sum of Two Sides > Third"],
        content: "• <strong>Theorem 7.2:</strong> Angles opposite equal sides of an isosceles triangle are equal (prove by drawing angle bisector of apex ∠A and SAS!).<br>• <strong>Converse (7.3):</strong> Sides opposite equal angles are equal → every equilateral triangle has all angles <code>60°</code>.<br>• <strong>Triangle Inequality Rules:</strong> Greater side faces greater angle; Sum of ANY two sides is strictly GREATER than third side (<code>a + b &gt; c</code>); perpendicular is the shortest segment from a point to a line."
      }
    ],
    keyDefinitions: [
      { term: "Congruent Triangles (≅)", definition: "Triangles superimposing identically with equal corresponding sides and equal corresponding angles." },
      { term: "CPCTC", definition: "Corresponding Parts of Congruent Triangles are Equal." }
    ],
    formulasAndEquations: [
      { name: "Triangle Existence Test", formula: "a + b > c   &   |a - b| < c", explanation: "Valid triangle iff sum of two shortest sides exceeds longest.", example: "Can 3, 4, 8 cm form a triangle? 3 + 4 = 7 < 8 → Impossible!" }
    ],
    importantPoints: [
      "Write vertex correspondence strictly: if ΔABC ≅ ΔPQR, then AB = PQ and ∠C = ∠R.",
      "Angle bisector / altitude / median from apex of an isosceles triangle are all the SAME single line!",
      "AAA guarantees similarity ONLY, never congruence!"
    ],
    commonMistakes: [
      { mistake: "Using SSA/ASS to declare congruence.", correction: "Angle MUST sit INCLUDED between the two equal sides for SAS!" },
      { mistake: "Assuming RHS works without matching HYPOTENUSE specifically.", correction: "H in RHS strictly stands for the side opposite 90°!" }
    ],
    summary: "Triangle congruence proves identical geometry via SAS, ASA, AAS, SSS, and RHS rules—enabling CPCTC deductions, isosceles angle-side symmetry, perpendicular altitude proofs, and triangle inequality checks (a + b > c).",
    quickRevision: [
      "Valid rules: SAS, ASA, AAS, SSS, RHS | Invalid: AAA, SSA.",
      "Isosceles AB = AC ⇔ ∠C = ∠B; Equilateral angles = 60° each.",
      "Sum of 2 shorter sides > longest side."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Prove angles opposite equal sides of an isosceles triangle are equal.", a: "In ΔABC (AB=AC), draw bisector AD of ∠A meeting BC at D. In ΔBAD & ΔCAD: AB=AC, ∠BAD=∠CAD, AD=AD ⇒ ΔBAD ≅ ΔCAD (SAS) ⇒ ∠B = ∠C (CPCTC).", marks: 3 },
        { q: "Prove every angle of an equilateral triangle is 60°.", a: "AB=BC ⇒ ∠C=∠A; BC=AC ⇒ ∠A=∠B. Thus ∠A=∠B=∠C = 180°/3 = 60°.", marks: 2 },
        { q: "AD and BC are equal perpendiculars to line segment AB. Show CD bisects AB.", a: "In ΔOBC & ΔOAD: ∠OBC=∠OAD=90°, ∠BOC=∠AOD (VOA), BC=AD ⇒ AAS congruence ⇒ OA=OB (CPCTC).", marks: 3 },
        { q: "Line l is bisector of ∠A, B sits on l, BP and BQ are perpendiculars to arms of ∠A. Show ΔAPB ≅ ΔAQB & BP = BQ.", a: "∠P=∠Q=90°, ∠PAB=∠QAB, AB=AB ⇒ AAS ⇒ BP = BQ.", marks: 3 },
        { q: "In ΔABC, AD is perpendicular bisector of BC. Show ΔABC is isosceles (AB = AC).", a: "BD=CD, ∠ADB=∠ADC=90°, AD=AD ⇒ ΔABD ≅ ΔACD (SAS) ⇒ AB = AC.", marks: 2 },
        { q: "ABC is isosceles with altitudes BE and CF drawn to equal sides AC and AB. Show BE = CF.", a: "In ΔABE & ΔACF: ∠A common, ∠AEB=∠AFC=90°, AB=AC ⇒ AAS ⇒ BE = CF.", marks: 3 },
        { q: "ABC and DBC are two isosceles triangles on same base BC (opposite sides). Show ∠ABD = ∠ACD.", a: "Join AD; SSS gives ΔABD ≅ ΔACD ⇒ ∠ABD = ∠ACD (or add equal base angles!).", marks: 2 },
        { q: "ΔABC is isosceles (AB = AC). BA extends to D such that AD = AB. Show ∠BCD is a right angle (90°).", a: "∠B=∠ACB and ∠D=∠ACD; inside ΔBCD: ∠B + (∠ACB+∠ACD) + ∠D = 180° ⇒ 2∠BCD = 180° ⇒ 90°.", marks: 3 },
        { q: "BE and CF are two equal altitudes of ΔABC. Using RHS, prove ΔABC is isosceles.", a: "In ΔBEC & ΔCFB: ∠E=∠F=90°, BC=CB (hypotenuse), BE=CF ⇒ RHS ⇒ ∠B=∠C ⇒ AB=AC.", marks: 3 },
        { q: "In right ΔABC (∠C=90°), M is midpoint of AB; C joins M to D with DM=CM. Show ΔAMC ≅ ΔBMD & CM = ½AB.", a: "SAS proves congruence ⇒ BD=AC, ∠B=∠A ⇒ ∠DBC=90° ⇒ ΔDBC ≅ ΔACB ⇒ CD=AB ⇒ CM = ½AB.", marks: 4 },
        { q: "Two sides AB, BC and median AM of ΔABC equal PQ, QR, median PN of ΔPQR. Prove ΔABM ≅ ΔPQN and ΔABC ≅ ΔPQR.", a: "BM=½BC=½QR=QN ⇒ SSS on ΔABM ≅ ΔPQN ⇒ ∠B=∠Q ⇒ SAS on ΔABC ≅ ΔPQR.", marks: 4 },
        { q: "Why is AAA not a valid congruence criterion?", a: "Two equilateral triangles of sides 3 cm and 6 cm share all 60° angles yet are completely different sizes (similar, not congruent).", marks: 2 },
        { q: "Check if triangles with sides 4 cm, 5 cm, and 10 cm can exist.", a: "4 + 5 = 9 < 10 → Impossible (sum of two sides must strictly exceed third).", marks: 1 },
        { q: "In quadrilateral ACBD, AC = AD and AB bisects ∠A. Show ΔABC ≅ ΔABD and compare BC vs BD.", a: "SAS gives ΔABC ≅ ΔABD ⇒ BC = BD (CPCTC).", marks: 2 },
        { q: "ABCD is quadrilateral with AD = BC and ∠DAB = ∠CBA. Prove ΔABD ≅ ΔBAC and BD = AC.", a: "AD=BC, ∠DAB=∠CBA, AB=BA ⇒ SAS ⇒ BD = AC & ∠ABD = ∠BAC.", marks: 3 },
        { q: "In ΔABC (∠A=90°, AB=AC), find ∠B and ∠C.", a: "∠B = ∠C = (180 - 90)/2 = 45°.", marks: 1 },
        { q: "Show that in a right-angled triangle, the hypotenuse is the longest side.", a: "∠B = 90° ⇒ ∠A + ∠C = 90° ⇒ ∠B > ∠A and ∠B > ∠C ⇒ opposite side AC > BC and AC > AB.", marks: 2 },
        { q: "If AB = QR, BC = PR, CA = PQ, write valid congruence symbolism.", a: "ΔABC ≅ ΔQRP.", marks: 2 },
        { q: "D is point on BC of ΔABC such that AD = AC. Compare AB vs AD.", a: "Exterior ∠ADC > ∠B; since AD=AC ⇒ ∠ACD=∠ADC > ∠B ⇒ side AB > AC = AD.", marks: 3 },
        { q: "[NTSE PYQ] In ΔABC, AB = 5 cm, BC = 8 cm. Which value CANNOT be AC?", a: "AC must satisfy (8-5) < AC < (8+5), i.e., 3 < AC < 13 cm (so 2 cm or 13 cm cannot work).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Number of triangles with integer sides and perimeter 7 cm:", a: "Sum = 7, longest < 3.5 ⇒ (3,3,1) and (3,2,2) → Only 2 triangles!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] O is interior point inside ΔABC; compare OA + OB + OC vs ½(AB + BC + CA).", a: "OA+OB>AB, OB+OC>BC, OC+OA>CA ⇒ summing gives 2(OA+OB+OC) > Perimeter ⇒ OA+OB+OC > ½ Perimeter!", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] In ΔABC, if ∠A=50° and AB=AC, find exterior angle at vertex B.", a: "∠B = (180-50)/2 = 65° ⇒ Exterior = 180 - 65 = 115°.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Sum of three altitudes of a triangle is always ___ than its perimeter.", a: "Less than perimeter (each altitude is shorter than adjacent oblique side).", marks: 2, tag: "NTSE PYQ" },
        { q: "Show difference of any two sides of a triangle is less than the third side.", a: "From b + c > a, subtracting b gives c > a - b.", marks: 2 }
      ],
      mcqs: [
        { q: "Which is NOT a valid criterion for congruence of triangles?", options: ["SAS", "ASA", "SSA", "SSS"], ans: 2, explanation: "Angle must sit between sides (SAS); SSA fails." },
        { q: "If AB = QR, BC = PR, and CA = PQ, then:", options: ["ΔABC ≅ ΔPQR", "ΔCBA ≅ ΔPRQ", "ΔBAC ≅ ΔRPQ", "ΔPQR ≅ ΔBCA"], ans: 1, explanation: "Match vertices: C↔P, B↔R, A↔Q ⇒ ΔCBA ≅ ΔPRQ." },
        { q: "In ΔABC, AB = AC and ∠B = 50°; then ∠C equals:", options: ["40°", "50°", "80°", "130°"], ans: 1, explanation: "Angles opposite equal sides are equal." },
        { q: "In ΔABC, BC = AB and ∠B = 80°; then ∠A equals:", options: ["80°", "40°", "50°", "100°"], ans: 2, explanation: "∠A = ∠C = (180 - 80)/2 = 50°." },
        { q: "[NTSE PYQ] Triangle has two sides 4 cm and 9 cm; third side x MUST satisfy:", options: ["5 < x < 13", "4 < x < 9", "x = 13", "x > 13"], ans: 0, explanation: "|a-b| < x < a+b ⇒ 5 < x < 13." },
        { q: "Every angle of an equilateral triangle measures:", options: ["45°", "60°", "90°", "120°"], ans: 1, explanation: "180° / 3 = 60°." },
        { q: "In right ΔABC (∠B=90°), longest side is:", options: ["AB", "BC", "AC (Hypotenuse)", "Depends on angle"], ans: 2, explanation: "Side opposite largest angle (90°) is longest." },
        { q: "In ΔPQR, ∠R = ∠P, QR = 4 cm, PR = 5 cm. Length of PQ is:", options: ["4 cm", "5 cm", "2 cm", "2.5 cm"], ans: 0, explanation: "Sides opposite equal angles equal ⇒ PQ = QR = 4 cm." },
        { q: "RHS congruence applies specifically to:", options: ["Acute triangles", "Obtuse triangles", "Right-angled triangles", "Equilateral only"], ans: 2, explanation: "R stands for Right angle (90°)." },
        { q: "[NTSE PYQ] Total triangles with integral sides having perimeter 9 cm:", options: ["2", "3", "4", "5"], ans: 1, explanation: "Longest side ≤ 4: (4,4,1), (4,3,2), (3,3,3) = 3 triangles." },
        { q: "If ΔABC ≅ ΔDEF, then by CPCTC:", options: ["∠B = ∠D", "AB = EF", "AC = DF", "BC = DE"], ans: 2, explanation: "1st & 3rd letters match: AC = DF." },
        { q: "In isosceles ΔABC (AB=AC), median AD to BC also serves as:", options: ["Altitude & ∠A bisector", "Hypotenuse", "Circumference", "Exterior angle"], ans: 0, explanation: "Symmetry merges median, altitude, and apex bisector." },
        { q: "Can lengths 5 cm, 6 cm, 11 cm build a triangle?", options: ["Yes", "No (5 + 6 is not > 11)", "Right triangle", "Isosceles"], ans: 1, explanation: "Must be STRICTLY greater than third side (collinear straight line!)." },
        { q: "AAA guarantees two triangles are always:", options: ["Congruent", "Similar", "Equal in area", "Right-angled"], ans: 1, explanation: "Same shape, arbitrary scale factor." },
        { q: "Sum of any two sides of ΔABC is always:", options: ["Equal to 3rd side", "Less than 3rd side", "Greater than 3rd side", "Zero"], ans: 2, explanation: "Triangle Inequality Theorem." },
        { q: "In ΔABC and ΔDEF, AB=FD and ∠A=∠D; SAS holds if:", options: ["BC = EF", "AC = DE", "AC = EF", "BC = DE"], ans: 1, explanation: "Sides including ∠A are AB, AC; including ∠D are DF, DE." },
        { q: "If altitudes BE and CF of ΔABC are equal, ΔABC MUST be:", options: ["Scalene", "Isosceles (AB = AC)", "Right only", "Obtuse"], ans: 1, explanation: "RHS gives ∠B = ∠C ⇒ AB = AC." },
        { q: "In ΔPQR, if PQ > PR, then:", options: ["∠Q > ∠R", "∠R > ∠Q", "∠P = 90°", "∠R = ∠Q"], ans: 1, explanation: "Greater side faces greater opposite angle." },
        { q: "[NTSE PYQ] Shortest distance from an external point P to line AB is along the:", options: ["45° slant", "Perpendicular segment", "Parallel ray", "Chord"], ans: 1, explanation: "Perpendicular is shortest!" },
        { q: "If ΔABC ≅ ΔFDE, AB=5, ∠B=40°, ∠A=80°, then ∠E & side FD:", options: ["60°, 5 cm", "40°, 5 cm", "80°, 5 cm", "60°, 10 cm"], ans: 0, explanation: "F↔A, D↔B, E↔C ⇒ FD=AB=5, ∠E=∠C=180-120=60°." },
        { q: "CPCTC stands for Corresponding Parts of Congruent Triangles are:", options: ["Concentric", "Complementary", "Congruent (Equal)", "Parallel"], ans: 2, explanation: "Equal in measure." },
        { q: "In right ΔABC (∠B=90°), M is midpoint of hypotenuse AC; then BM =", options: ["AC", "½ AC", "2 AC", "AB"], ans: 1, explanation: "Median to hypotenuse equals half hypotenuse." },
        { q: "If three sides of one triangle equal three sides of another, rule is:", options: ["SAS", "SSS", "RHS", "ASA"], ans: 1, explanation: "Side-Side-Side." },
        { q: "Difference of any two sides is ALWAYS ___ third side.", options: ["Greater than", "Less than", "Equal to", "Double"], ans: 1, explanation: "|a - b| < c." },
        { q: "[NTSE PYQ] In ΔABC, ∠A=100°, AB=AC. Bisectors of ∠B & ∠C meet at O; ∠BOC =", options: ["140°", "130°", "120°", "100°"], ans: 0, explanation: "90° + 100°/2 = 140°." }
      ]
    }
  }
};
