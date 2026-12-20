// Class 8 Mathematics — Chapters 1 to 3 (NCERT Detailed Notes + 25 Q&A + 25 MCQs)
module.exports = {
  "c8-math_ch1": {
    chapterNum: 1,
    title: "Rational Numbers",
    subject: "Mathematics",
    className: "Class 8",
    textbook: "NCERT Mathematics - Class VIII (CBSE 2026–27)",
    introduction: "Whole numbers subtract cleanly only into integers; integers divide cleanly only into <strong>Rational Numbers</strong> (<code>p/q</code>, where q ≠ 0)! Whether splitting ₹100 three ways or scaling baking ingredients by ¾, rational numbers obey elegant algebraic laws.<br><br>This opening Class 8 Mathematics chapter masters <strong>Closure, Commutativity, Associativity, and Distributivity</strong> across addition, subtraction, multiplication, and division; the special roles of <strong>0 (Additive Identity)</strong> and <strong>1 (Multiplicative Identity)</strong>; <strong>Additive vs Multiplicative Inverses</strong>; and plotting & finding infinitely many rationals between two fractions.",
    learningObjectives: [
      "Verify Closure, Commutativity, and Associativity properties of Rational Numbers across all four arithmetic operations.",
      "Apply Distributive Property a(b + c) = ab + ac to simplify lengthy fraction calculations cleanly.",
      "Distinguish Additive Inverse (-a/b, zero sum) from Multiplicative Inverse / Reciprocal (b/a, product 1).",
      "Recognize 0 has no reciprocal and find dense rational fractions between any two given fractions."
    ],
    topics: [
      {
        id: "c8m1-t1",
        title: "1. Algebraic Properties, Identity & Inverse Elements",
        subtopics: ["Closure & Commutativity", "Associativity", "Distributivity a(b+c)", "Additive vs Multiplicative Inverse"],
        content: "• <strong>Closure:</strong> Rational numbers are CLOSED under Addition, Subtraction, and Multiplication—and closed under Division EXCEPT dividing by <strong>0</strong> (<code>a/0</code> undefined!).<br>• <strong>Commutativity & Associativity:</strong> Hold for <strong>Addition and Multiplication</strong>, NEVER for Subtraction or Division (<code>2/3 - 1/2 ≠ 1/2 - 2/3</code>).<br>• <strong>Identities:</strong> <strong>0</strong> is the <em>Additive Identity</em> (<code>x + 0 = x</code>); <strong>1</strong> is the <em>Multiplicative Identity</em> (<code>x × 1 = x</code>).<br>• <strong>Inverses:</strong> <em>Additive Inverse</em> of <code>a/b</code> is <code>-a/b</code> (sum = 0); <em>Multiplicative Inverse (Reciprocal)</em> of <code>a/b</code> is <code>b/a</code> (product = 1; Note: <strong>0 has NO reciprocal</strong>; 1 and -1 equal their own reciprocals!).<br>• <strong>Distributivity:</strong> Factor common fraction via <code>a×b + a×c = a(b + c)</code>."
      }
    ],
    keyDefinitions: [
      { term: "Rational Number", definition: "Number expressible in p/q form where p and q are integers and q ≠ 0." },
      { term: "Additive vs Multiplicative Inverse", definition: "Additive inverse negates sign (sum=0); Multiplicative inverse flips numerator/denominator (product=1)." }
    ],
    formulasAndEquations: [
      { name: "Distributive Property", formula: "a(b + c) = ab + ac   |   a(b - c) = ab - ac", explanation: "Pulling out shared common factor speeds multi-term fractions.", example: "(7/5)×(-3/12) + (7/5)×(5/12) = (7/5)[2/12] = 7/30." },
      { name: "Mean Density Formula", formula: "Midpoint = (a + b) / 2", explanation: "Guaranteed halfway rational between any two rationals.", example: "Between 1/4 and 1/2 lies (3/4)/2 = 3/8." }
    ],
    importantPoints: [
      "Rational numbers 1 and -1 are the ONLY numbers equal to their own reciprocals.",
      "Zero (0) is the ONLY rational number equal to its own negative (additive inverse = 0) and having NO reciprocal!",
      "Between any two rationals lie infinitely many rationals."
    ],
    commonMistakes: [
      { mistake: "Flipping BOTH reciprocal AND negative sign when asked ONLY for Multiplicative Inverse.", correction: "Additive Inverse flips SIGN (-3/4 ↔ +3/4); Multiplicative Inverse flips FRACTION keeping sign (-3/4 ↔ -4/3)!" }
    ],
    summary: "Rational numbers (p/q, q≠0) close cleanly under +, -, × (and non-zero ÷), obey commutativity/associativity under + and ×, simplify via distributivity, hold additive identity 0 and multiplicative identity 1, and pair every non-zero element with opposite additive and reciprocal multiplicative inverses.",
    quickRevision: [
      "Closed under +, -, × (÷ undefined at 0). Commutative/Associative ONLY for + and ×.",
      "Additive Inverse of a/b = -a/b | Reciprocal of a/b = b/a (Keep sign!).",
      "Self-reciprocals = 1 and -1 | 0 has NO reciprocal."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Verify closure property of rational numbers under addition and subtraction for -2/3 and 5/4.", a: "Sum = 7/12 (rational); Difference = -23/12 (rational). Both stay inside ℚ.", marks: 2 },
        { q: "Why are rational numbers NOT closed under general division?", a: "Division by zero (e.g., 5 ÷ 0) is undefined; excluding zero restores closure.", marks: 2 },
        { q: "Using commutativity and distributivity, simplify: (-2/3)×(3/5) + 5/2 - (3/5)×(1/6).", a: "(3/5)(-2/3 - 1/6) + 5/2 = (3/5)(-5/6) + 5/2 = -1/2 + 5/2 = 2.", marks: 3 },
        { q: "Simplify using distributivity: (7/5) × (-3/12) + (7/5) × (5/12).", a: "(7/5)[(-3+5)/12] = (7/5)(1/6) = 7/30.", marks: 2 },
        { q: "Write additive inverse of: (a) 2/8, (b) -5/9, (c) -6/-5, (d) 2/-9.", a: "(a) -2/8 (-1/4), (b) +5/9, (c) -6/5 (since -6/-5 = +6/5!), (d) +2/9.", marks: 3 },
        { q: "Verify -(-x) = x for x = 11/15 and x = -13/17.", a: "-(-11/15) = 11/15; -(-(-13/17)) = -(13/17) = -13/17.", marks: 2 },
        { q: "Find multiplicative inverse (reciprocal) of: -13, -13/19, 1/5, and (-5/8)×(-3/7).", a: "-1/13, -19/13, 5, and reciprocal of 15/56 = 56/15.", marks: 3 },
        { q: "Name property illustrated by: (a) -4/5 × 1 = 1 × -4/5 = -4/5, (b) -13/17 × -2/7 = -2/7 × -13/17, (c) -19/29 × 29/-19 = 1.", a: "(a) Multiplicative Identity 1, (b) Commutativity of ×, (c) Multiplicative Inverse.", marks: 3 },
        { q: "Multiply 6/13 by the reciprocal of -7/16.", a: "(6/13) × (-16/7) = -96/91.", marks: 2 },
        { q: "Is 8/9 the multiplicative inverse of -1⅛? Why or why not?", a: "-1⅛ = -9/8. Product (8/9)(-9/8) = -1 ≠ +1 ⇒ NO!", marks: 2 },
        { q: "Is 0.3 the multiplicative inverse of 3⅓? Why?", a: "0.3 = 3/10; 3⅓ = 10/3. Product (3/10)(10/3) = +1 ⇒ YES!", marks: 2 },
        { q: "Write: (a) rational number with NO reciprocal, (b) numbers equal to own reciprocals, (c) rational equal to its negative.", a: "(a) 0; (b) 1 and -1; (c) 0.", marks: 3 },
        { q: "Find five rational numbers between -2 and 0.", a: "-1/2, -1/3, -1, -3/2, -5/3 (using -6/3 to 0/3).", marks: 2 },
        { q: "Find ten rational numbers between -2/5 and 1/2.", a: "Convert to /20: -8/20 to 10/20 → pick any 10 like -7/20, -6/20, ..., 2/20.", marks: 3 },
        { q: "Find three rational numbers between 1/4 and 1/2 using Mean method.", a: "3/8; then between 1/4 and 3/8 = 5/16; between 3/8 and 1/2 = 7/16.", marks: 3 },
        { q: "Explain why subtraction of rational numbers is NOT associative using an example.", a: "(1/2 - 1/3) - 1/4 = 1/6 - 1/4 = -1/12, whereas 1/2 - (1/3 - 1/4) = 1/2 - 1/12 = 5/12.", marks: 2 },
        { q: "Represent -5/6 and 7/4 on a number line.", a: "Divide 0 to -1 into 6 equal parts picking 5th tick left; divide each unit into 4 parts picking 7th tick right (1¾).", marks: 2 },
        { q: "Simplify (2/5)×(-3/7) - 1/14 - (3/7)×(3/5) using properties.", a: "(-3/7)(2/5 + 3/5) - 1/14 = -3/7 - 1/14 = -7/14 = -1/2.", marks: 3 },
        { q: "What property allows computing 1/3 × (6 × 4/3) as (1/3 × 6) × 4/3?", a: "Associativity of Multiplication.", marks: 1 },
        { q: "Sum of two rational numbers is -5; if one is -13/6, find other.", a: "-5 - (-13/6) = -30/6 + 13/6 = -17/6.", marks: 2 },
        { q: "Product of two rationals is -12/35; if one is 3/5, find other.", a: "(-12/35) ÷ (3/5) = (-12/35)×(5/3) = -4/7.", marks: 2 },
        { q: "Divide sum of 65/12 and 8/3 by their difference.", a: "(97/12) ÷ (33/12) = 97/33.", marks: 2 },
        { q: "Write five rational numbers greater than -2.", a: "-1, -1/2, 0, 1, 2.", marks: 1 },
        { q: "Why is 1 called the Multiplicative Identity for all rationals?", a: "Multiplying any rational number a by 1 returns the exact same a.", marks: 1 },
        { q: "Which integer sets sit completely inside Rational Numbers?", a: "All Natural Numbers (ℕ), Whole Numbers (𝕎), and Integers (ℤ) sit inside ℚ.", marks: 1 }
      ],
      mcqs: [
        { q: "Additive Identity for rational numbers is:", options: ["1", "-1", "0", "Infinity"], ans: 2, explanation: "Adding 0 leaves any number unchanged." },
        { q: "Multiplicative Identity for rational numbers is:", options: ["0", "1", "-1", "2"], ans: 1, explanation: "Multiplying by 1 leaves value unchanged." },
        { q: "Which rational number does NOT have a reciprocal?", options: ["1", "-1", "0", "1/2"], ans: 2, explanation: "1/0 is undefined." },
        { q: "Multiplicative inverse of -5/8 is:", options: ["5/8", "8/5", "-8/5", "0"], ans: 2, explanation: "Flip numerator and denominator keeping negative sign: (-5/8)(-8/5) = +1." },
        { q: "Additive inverse of -3/7 is:", options: ["7/3", "-7/3", "+3/7", "0"], ans: 2, explanation: "-3/7 + 3/7 = 0." },
        { q: "Rational numbers equal to their own reciprocals are:", options: ["0 and 1", "1 and -1", "0 and -1", "All integers"], ans: 1, explanation: "1/1 = 1 and 1/(-1) = -1." },
        { q: "Rational number equal to its own negative is:", options: ["1", "-1", "0", "1/2"], ans: 2, explanation: "-0 = 0." },
        { q: "Rational numbers are NOT closed under:", options: ["Addition", "Subtraction", "Multiplication", "Division (due to zero)"], ans: 3, explanation: "Dividing by 0 breaks closure." },
        { q: "How many rational numbers lie between 2/5 and 3/5?", options: ["0", "1", "10", "Infinitely many"], ans: 3, explanation: "Always infinite rationals between any two distinct numbers." },
        { q: "Property illustrated by a(b + c) = ab + ac is:", options: ["Closure", "Commutativity", "Distributivity", "Associativity"], ans: 2, explanation: "Distributive property over addition." },
        { q: "Value of (-6)/(-11) additive inverse is:", options: ["+6/11", "-6/11", "+11/6", "-11/6"], ans: 1, explanation: "(-6)/(-11) = +6/11, so additive inverse is -6/11." },
        { q: "Reciprocal of a negative rational number is ALWAYS:", options: ["Positive", "Negative", "Zero", "1"], ans: 1, explanation: "Sign remains negative so product equals +1." },
        { q: "Rational number midway between 1/3 and 1/2 is:", options: ["5/12", "1/6", "2/5", "5/6"], ans: 0, explanation: "½(1/3 + 1/2) = ½(5/6) = 5/12." },
        { q: "Which operation is NEITHER commutative NOR associative for rationals?", options: ["Addition", "Multiplication", "Subtraction & Division", "Both + and ×"], ans: 2, explanation: "a - b ≠ b - a and a ÷ b ≠ b ÷ a." },
        { q: "Product of a non-zero rational number and its reciprocal is always:", options: ["0", "1", "-1", "Its square"], ans: 1, explanation: "(a/b) × (b/a) = 1." },
        { q: "Sum of a rational number and its additive inverse is always:", options: ["1", "0", "-1", "2x"], ans: 1, explanation: "x + (-x) = 0." },
        { q: "If x + 0 = 0 + x = x, 0 acts as:", options: ["Multiplicative identity", "Additive identity", "Reciprocal", "Closure"], ans: 1, explanation: "Additive identity." },
        { q: "Multiply 3/4 by reciprocal of -9/16 gives:", options: ["-27/64", "-4/3", "+4/3", "3/4"], ans: 1, explanation: "(3/4) × (-16/9) = -4/3." },
        { q: "If a × b = 0, then:", options: ["Both must be 1", "At least one of a or b is 0", "Both are negative", "a = -b"], ans: 1, explanation: "Zero-product rule." },
        { q: "Which fraction represents 0.25?", options: ["1/2", "1/4", "1/5", "2/5"], ans: 1, explanation: "25/100 = 1/4." },
        { q: "Between -1 and 1 lies which integer?", options: ["2", "0", "-2", "None"], ans: 1, explanation: "0 sits midway." },
        { q: "Sum of 3/7 and -5/7 is:", options: ["8/7", "-2/7", "2/7", "-8/7"], ans: 1, explanation: "(3-5)/7 = -2/7." },
        { q: "Reciprocal of 1¾ (7/4) is:", options: ["4/7", "-4/7", "7/4", "1/4"], ans: 0, explanation: "Flip 7/4 to 4/7." },
        { q: "All integers are also rational numbers because any integer m equals:", options: ["m/0", "m/1", "0/m", "1/m"], ans: 1, explanation: "Denominator q = 1 ≠ 0." },
        { q: "Property used in (2/3 + 4/5) = (4/5 + 2/3) is:", options: ["Associativity", "Commutativity of Addition", "Closure", "Identity"], ans: 1, explanation: "Order swapped cleanly." }
      ]
    }
  },

  "c8-math_ch2": {
    chapterNum: 2,
    title: "Linear Equations in One Variable",
    subject: "Mathematics",
    className: "Class 8",
    textbook: "NCERT Mathematics - Class VIII (CBSE 2026–27)",
    introduction: "How do you solve puzzles like 'Find a number whose half minus 3 equals its third plus 5' without guessing forever? Represent the unknown cleanly with variable <code>x</code> inside a balanced <strong>Linear Equation in One Variable</strong>!<br><br>Under the rationalized Class 8 NCERT syllabus, this chapter focuses on equations with variables on BOTH sides (<code>2x - 3 = x + 2</code>), simplifying brackets and LCM fractional equations, cross-multiplication, and verifying solutions cleanly.",
    learningObjectives: [
      "Identify linear equations in one variable (degree strictly 1) and transpose variables across LHS/RHS cleanly.",
      "Clear fractional denominators rapidly using LCM of all denominators.",
      "Simplify distributive bracket equations and check solutions by substituting back into LHS = RHS."
    ],
    topics: [
      {
        id: "c8m2-t1",
        title: "1. Solving Equations with Variables on Both Sides & Reducing Linear Forms",
        subtopics: ["Transposition (+↔-, ×↔÷)", "Clearing Fractions via LCM", "Brackets Expansion", "Cross-Multiplication"],
        content: "• <strong>Transposition Rule:</strong> Crossing the <code>=</code> sign flips operation: <code>+</code> becomes <code>-</code>, <code>-</code> becomes <code>+</code>, multiplication <code>×</code> becomes division <code>÷</code>.<br>• <strong>Variables Both Sides:</strong> Move ALL x-terms to LHS and ALL constants to RHS. E.g., <code>5x + 9 = 5 + 3x</code> ⇒ <code>5x - 3x = 5 - 9</code> ⇒ <code>2x = -4 ⇒ x = -2</code>.<br>• <strong>LCM Trick for Fractions:</strong> Multiply EVERY term on both sides by the common denominator LCM! For <code>x/2 - 1/5 = x/3 + 1/4</code>, LCM(2,5,3,4) = <strong>60</strong> → <code>30x - 12 = 20x + 15 ⇒ 10x = 27 ⇒ x = 27/10</code>!<br>• <strong>Cross-Multiplication:</strong> <code>(ax+b)/(cx+d) = p/q</code> ⇒ <code>q(ax+b) = p(cx+d)</code>."
      }
    ],
    keyDefinitions: [
      { term: "Linear Equation (1 Variable)", definition: "Algebraic equality containing a single variable raised strictly to power 1 (e.g., ax + b = c)." },
      { term: "Transposition", definition: "Shifting a term across the equality sign while reversing its algebraic sign/operation." }
    ],
    formulasAndEquations: [
      { name: "Standard Solving Strategy", formula: "Expand Brackets → Multiply by LCM → Collect x on LHS, Constants on RHS → Divide by x-coeff", explanation: "Eliminates fractions & sign confusion cleanly.", example: "3(t-3) = 5(2t+1) ⇒ 3t-9 = 10t+5 ⇒ -7t = 14 ⇒ t = -2." }
    ],
    importantPoints: [
      "Multiplying negative signs outside brackets flips EVERY sign inside: -2(y - 9) = -2y + 18!",
      "Always verify answers by substituting back: LHS must equal RHS."
    ],
    commonMistakes: [
      { mistake: "Simplifying m - (m-1)/2 forgetting that the minus applies to BOTH m and -1 inside numerator!", correction: "Treat fraction numerator as a bracket: -(m - 1) = -m + 1!" }
    ],
    summary: "Linear equations with variables and fractions on both sides solve cleanly by expanding brackets carefully, multiplying through by LCM denominators, grouping variables on LHS via transposition, and verifying LHS = RHS.",
    quickRevision: [
      "Degree = 1 | Crossing '=' flips +↔- and ×↔÷.",
      "-(a - b)/2 = (-a + b)/2 (mind bracket signs!).",
      "Multiply every term by LCM to clear fractions fast."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Solve and check: 3x = 2x + 18.", a: "3x - 2x = 18 ⇒ x = 18. Check: 54 = 36 + 18 = 54.", marks: 1 },
        { q: "Solve and check: 5t - 3 = 3t - 5.", a: "2t = -2 ⇒ t = -1. Check: -8 = -8.", marks: 2 },
        { q: "Solve: 5x + 9 = 5 + 3x.", a: "2x = -4 ⇒ x = -2.", marks: 2 },
        { q: "Solve: 4z + 3 = 6 + 2z.", a: "2z = 3 ⇒ z = 3/2.", marks: 2 },
        { q: "Solve: 8x + 4 = 3(x - 1) + 7.", a: "8x + 4 = 3x + 4 ⇒ 5x = 0 ⇒ x = 0.", marks: 2 },
        { q: "Solve: x = (4/5)(x + 10).", a: "5x = 4x + 40 ⇒ x = 40.", marks: 2 },
        { q: "Solve: 2x/3 + 1 = 7x/15 + 3.", a: "Multiply by 15: 10x + 15 = 7x + 45 ⇒ 3x = 30 ⇒ x = 10.", marks: 2 },
        { q: "Solve: 2y + 5/3 = 26/3 - y.", a: "3y = 21/3 = 7 ⇒ y = 7/3.", marks: 2 },
        { q: "Solve: 3m = 5m - 8/5.", a: "2m = 8/5 ⇒ m = 4/5.", marks: 2 },
        { q: "Solve: x/2 - 1/5 = x/3 + 1/4.", a: "Multiply by 60: 30x - 12 = 20x + 15 ⇒ 10x = 27 ⇒ x = 27/10.", marks: 3 },
        { q: "Solve: n/2 - 3n/4 + 5n/6 = 21.", a: "LCM 12: (6n - 9n + 10n)/12 = 21 ⇒ 7n = 252 ⇒ n = 36.", marks: 3 },
        { q: "Solve: x + 7 - 8x/3 = 17/6 - 5x/2.", a: "LCM 6: 6x + 42 - 16x = 17 - 15x ⇒ 5x = -25 ⇒ x = -5.", marks: 3 },
        { q: "Solve: (x - 5)/3 = (x - 3)/5.", a: "5(x - 5) = 3(x - 3) ⇒ 5x - 25 = 3x - 9 ⇒ 2x = 16 ⇒ x = 8.", marks: 2 },
        { q: "Solve: (3t - 2)/4 - (2t + 3)/3 = 2/3 - t.", a: "LCM 12: 3(3t-2) - 4(2t+3) = 8 - 12t ⇒ t - 18 = 8 - 12t ⇒ 13t = 26 ⇒ t = 2.", marks: 3 },
        { q: "Solve: m - (m - 1)/2 = 1 - (m - 2)/3.", a: "LCM 6: 6m - 3m + 3 = 6 - 2m + 4 ⇒ 5m = 7 ⇒ m = 7/5.", marks: 3 },
        { q: "Solve: 3(t - 3) = 5(2t + 1).", a: "3t - 9 = 10t + 5 ⇒ -7t = 14 ⇒ t = -2.", marks: 2 },
        { q: "Solve: 15(y - 4) - 2(y - 9) + 5(y + 6) = 0.", a: "15y - 60 - 2y + 18 + 5y + 30 = 0 ⇒ 18y - 12 = 0 ⇒ y = 2/3.", marks: 3 },
        { q: "Solve: 3(5z - 7) - 2(9z - 11) = 4(8z - 13) - 17.", a: "-3z + 1 = 32z - 69 ⇒ 35z = 70 ⇒ z = 2.", marks: 3 },
        { q: "Solve: 0.25(4f - 3) = 0.05(10f - 9).", a: "f - 0.75 = 0.5f - 0.45 ⇒ 0.5f = 0.30 ⇒ f = 0.6.", marks: 3 },
        { q: "Check whether x = -3 solves 4x + 7 = 2x + 1.", a: "LHS = -12 + 7 = -5; RHS = -6 + 1 = -5 ⇒ Yes!", marks: 1 },
        { q: "Why is 3x² - 5 = 7 NOT a linear equation?", a: "Highest exponent of x is 2 (quadratic), not 1.", marks: 1 },
        { q: "If sum of three consecutive multiples of 8 is 888, find multiples.", a: "x + (x+8) + (x+16) = 888 ⇒ 3x = 864 ⇒ 288, 296, 304.", marks: 2 },
        { q: "Sum of two numbers is 95; one exceeds the other by 15. Find them.", a: "x + (x+15) = 95 ⇒ 2x = 80 ⇒ 40 and 55.", marks: 2 },
        { q: "Perimeter of rectangular swimming pool is 154 m; length is 2 m more than twice breadth. Find sides.", a: "2(2b + 2 + b) = 154 ⇒ 3b + 2 = 77 ⇒ b = 25 m, l = 52 m.", marks: 3 },
        { q: "Two numbers in ratio 5 : 3 differ by 18. Find numbers.", a: "5x - 3x = 18 ⇒ x = 9 ⇒ 45 and 27.", marks: 2 }
      ],
      mcqs: [
        { q: "Highest power of variable in a linear equation is always:", options: ["0", "1", "2", "3"], ans: 1, explanation: "Degree 1 defines linearity." },
        { q: "Solution of 2x - 3 = x + 2 is:", options: ["1", "3", "5", "-1"], ans: 2, explanation: "2x - x = 2 + 3 ⇒ x = 5." },
        { q: "If 3x + 5 = 20, value of x is:", options: ["3", "5", "15", "25/3"], ans: 1, explanation: "3x = 15 ⇒ x = 5." },
        { q: "If x/3 + 1 = 7/15, then x =", options: ["-8/5", "8/5", "-4/5", "2/5"], ans: 0, explanation: "x/3 = -8/15 ⇒ x = -8/5." },
        { q: "Which of the following is NOT a linear equation in one variable?", options: ["2x + 3 = 7", "5y = 10 - y", "x² + 1 = 5", "t/2 = 4"], ans: 2, explanation: "x² has degree 2." },
        { q: "Solution of 7x - 9 = 16 is:", options: ["7/25", "25/7", "1", "-1"], ans: 1, explanation: "7x = 25 ⇒ x = 25/7." },
        { q: "Transposing +7 across '=' turns it into:", options: ["+7", "-7", "÷ 7", "× 7"], ans: 1, explanation: "Addition shifts to subtraction." },
        { q: "If 4(x - 2) = 12, then x equals:", options: ["3", "5", "4", "10"], ans: 1, explanation: "x - 2 = 3 ⇒ x = 5." },
        { q: "Value of y in 1.6 = y / 1.5 is:", options: ["2.4", "1.06", "3.1", "0.1"], ans: 0, explanation: "1.6 × 1.5 = 2.4." },
        { q: "LCM needed to clear denominators in x/2 + x/3 + x/5 = 31 is:", options: ["10", "15", "30", "60"], ans: 2, explanation: "LCM(2, 3, 5) = 30." },
        { q: "If 5x/2 = 25/4, x equals:", options: ["5/2", "2/5", "125/8", "10"], ans: 0, explanation: "x = (25/4)×(2/5) = 5/2." },
        { q: "Number of solutions a linear equation in 1 variable holds is:", options: ["Zero", "Unique (One)", "Two", "Infinite"], ans: 1, explanation: "Always one exact unique root." },
        { q: "Solve -(m - 3) + 2 = 0 ⇒ m equals:", options: ["5", "-5", "1", "-1"], ans: 0, explanation: "-m + 3 + 2 = 0 ⇒ m = 5." },
        { q: "Sum of three consecutive integers is 51; middle integer is:", options: ["16", "17", "18", "19"], ans: 1, explanation: "51 / 3 = 17." },
        { q: "If 2/3 of a number is 18, the number is:", options: ["12", "27", "36", "54"], ans: 1, explanation: "18 × 3/2 = 27." },
        { q: "For 0.5x + 1 = 0.2x + 4, x =", options: ["5", "10", "15", "3"], ans: 1, explanation: "0.3x = 3 ⇒ x = 10." },
        { q: "Ratio of two numbers is 3:4 and sum is 56; smaller number:", options: ["21", "24", "32", "28"], ans: 1, explanation: "7k = 56 ⇒ k=8 ⇒ 3×8 = 24." },
        { q: "If 3(n - 5) = 21, value of n =", options: ["2", "7", "12", "8"], ans: 2, explanation: "n - 5 = 7 ⇒ n = 12." },
        { q: "Two complementary angles differ by 20°; larger angle:", options: ["35°", "55°", "70°", "100°"], ans: 1, explanation: "(90+20)/2 = 55°." },
        { q: "Root of 9x - 5 = 4x + 10 is:", options: ["1", "2", "3", "5"], ans: 2, explanation: "5x = 15 ⇒ x = 3." },
        { q: "Expanding -3(2x - 4) gives:", options: ["-6x - 12", "-6x + 12", "6x - 12", "-6x + 4"], ans: 1, explanation: "(-3)(-4) = +12." },
        { q: "Baichung's father is 26 yrs younger than grandfather and 29 yrs older than Baichung; ages sum 135. Baichung's age:", options: ["15", "17", "19", "21"], ans: 1, explanation: "(x) + (x+29) + (x+55) = 135 ⇒ 3x=51 ⇒ 17." },
        { q: "If (2x + 1)/(3x - 2) = 5/3, x =", options: ["13/9", "9/13", "7/9", "1"], ans: 0, explanation: "6x+3 = 15x-10 ⇒ 9x=13 ⇒ 13/9." },
        { q: "Fifteen years hence Ravi's age will be 4x his present age; present age:", options: ["3", "5", "6", "10"], ans: 1, explanation: "x + 15 = 4x ⇒ 3x = 15 ⇒ 5 yrs." },
        { q: "Check: if x = 2, value of 5x - 3 vs 3x + 1:", options: ["Both equal 7 (verified)", "Both equal 5", "Unequal", "Both 0"], ans: 0, explanation: "10-3 = 7 and 6+1 = 7." }
      ]
    }
  },

  "c8-math_ch3": {
    chapterNum: 3,
    title: "Squares and Square Roots",
    subject: "Mathematics",
    className: "Class 8",
    textbook: "NCERT Mathematics - Class VIII (CBSE 2026–27)",
    introduction: "Finding the area of a square tile (side × side) gives a <strong>Square Number</strong> (1, 4, 9, 16, 25...), while finding the tile's side from its area reverses the process via a <strong>Square Root (√)</strong>!<br><br>This fascinating number-theory chapter reveals unit-digit clues spotting non-squares instantly, sums of consecutive odd numbers (<code>1 + 3 + 5 = 3²</code>), <strong>Pythagorean Triplets</strong> (<code>2m, m²-1, m²+1</code>), finding smallest multipliers/divisors via <strong>Prime Factorisation</strong>, and computing exact or decimal square roots via <strong>Long Division</strong>!",
    learningObjectives: [
      "Identify impossible units digits (2, 3, 7, 8) and odd trailing zeroes proving a number is NOT a perfect square.",
      "Count non-square numbers lying between n² and (n+1)² as 2n, and compute Pythagorean Triplets via 2m, m²-1, m²+1.",
      "Compute square roots cleanly via Prime Factorisation (paired primes) and Long Division (including decimals)."
    ],
    topics: [
      {
        id: "c8m3-t1",
        title: "1. Properties of Square Numbers & Pythagorean Triplets",
        subtopics: ["Impossible Digits 2, 3, 7, 8", "Odd Number Sum = n²", "2n Numbers Between Squares", "Pythagorean Triplets"],
        content: "• <strong>Instant Non-Square Test:</strong> Any perfect square can ONLY end in <strong>0, 1, 4, 5, 6, or 9</strong> (with EVEN number of trailing zeroes!). Numbers ending in <strong>2, 3, 7, or 8</strong> or odd zeroes (like 4000) are NEVER perfect squares.<br>• <strong>Pattern Gems:</strong><br>  1. Sum of first <code>n</code> consecutive odd numbers = <code>n²</code> (<code>1+3+5+7 = 4² = 16</code>).<br>  2. Non-square integers strictly between <code>n²</code> and <code>(n+1)²</code> = <strong>2n</strong>!<br>  3. Square ending in 5 shortcut: <code>(a5)² = a(a+1) × 100 + 25</code> (e.g., <code>35² = (3×4)25 = 1225</code>!).<br>• <strong>Pythagorean Triplet:</strong> For any integer <code>m &gt; 1</code>, <code>(2m, m² - 1, m² + 1)</code> forms a right triangle triplet (e.g., <code>m=4 → 8, 15, 17</code>; also 3,4,5 and 6,8,10!)."
      },
      {
        id: "c8m3-t2",
        title: "2. Finding Square Roots (Prime Factorisation & Long Division)",
        subtopics: ["Pairing Prime Factors", "Smallest Multiply / Divide Problems", "Long Division Method (Bar Pairing from Right)"],
        content: "• <strong>Prime Factorisation:</strong> Group identical primes into pairs; multiply ONE prime from each pair. Any lone unpaired prime shows the exact smallest factor to <strong>multiply or divide</strong> by to achieve a perfect square!<br>• <strong>Long Division:</strong> Place bars over pairs of digits moving <strong>right to left</strong> (for decimals, pair outward left & right from the decimal point!). Bring down pairs together, double current quotient as new divisor prefix, and find exact matching digit. For "least number to subtract/add", remainder reveals subtraction while next square root minus number gives addition!"
      }
    ],
    keyDefinitions: [
      { term: "Square Root (√n)", definition: "Inverse of squaring: positive number x satisfying x² = n." },
      { term: "Pythagorean Triplet", definition: "Three positive integers (a, b, c) obeying a² + b² = c² (generated via 2m, m²-1, m²+1)." }
    ],
    formulasAndEquations: [
      { name: "Odd-Sum & Interval Formulas", formula: "1 + 3 + ... + (2n-1) = n²   |   Integers between n² and (n+1)² = 2n", explanation: "Verify 1+3+5=9=3²; between 9 and 16 sit 2(3)=6 numbers.", example: "Between 12² and 13² sit 2 × 12 = 24 non-squares." },
      { name: "Pythagorean Triplet Generator", formula: "(2m,  m² - 1,  m² + 1)   for m > 1", explanation: "(2m)² + (m²-1)² = (m²+1)².", example: "Given member 14 ⇒ 2m=14 ⇒ m=7 ⇒ Triplet: 14, 48, 50." }
    ],
    importantPoints: [
      "Square of an even number is ALWAYS even; square of an odd number is ALWAYS odd.",
      "Count digits in √n: if n has d digits, √n has d/2 (even d) or (d+1)/2 (odd d) digits!",
      "Pair decimal digits AWAY from the decimal point both left and right (e.g., 42.25 → 42 . 25; 7.29 → 7 . 29)."
    ],
    commonMistakes: [
      { mistake: "Pairing digits left-to-right in Long Division (pairing 729 as 72 and 9).", correction: "ALWAYS pair digits from RIGHT to LEFT: 7 and 29!" }
    ],
    summary: "Perfect squares avoid endings 2, 3, 7, 8 and odd zeroes, equal odd-number sums, sit 2n non-squares apart, and build Pythagorean triplets (2m, m²-1, m²+1). Square roots yield cleanly through prime factor pairing (revealing minimal multipliers/divisors) and right-to-left paired Long Division (revealing minimal add/subtract adjustments).",
    quickRevision: [
      "Impossible square last digits: 2, 3, 7, 8 (and odd trailing zeroes).",
      "Between n² and (n+1)² sit 2n non-squares.",
      "Triplet: 2m, m² - 1, m² + 1 | Pair Long Division RIGHT → LEFT."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Without calculating, state why 1057, 23453, 7928, and 64000 are NOT perfect squares.", a: "End in 7, 3, 8 (impossible square digits) and 64000 ends in odd (three) zeroes.", marks: 2 },
        { q: "What will be the unit digit of squares of 81, 272, 799, and 3853?", a: "1, 4, 1, and 9 respectively.", marks: 2 },
        { q: "How many non-square natural numbers lie between 12² and 13², and between 99² and 100²?", a: "2(12) = 24 and 2(99) = 198.", marks: 2 },
        { q: "Without adding, find sum of 1 + 3 + 5 + 7 + 9 + 11 + 13 + 15 + 17 + 19.", a: "Count = 10 odd numbers ⇒ 10² = 100.", marks: 2 },
        { q: "Express 49 and 121 as sums of consecutive odd numbers starting from 1.", a: "49 = 1+3+5+7+9+11+13 (7 terms); 121 = first 11 odd numbers up to 21.", marks: 2 },
        { q: "Express 19² as the sum of two consecutive integers.", a: "361 = 180 + 181.", marks: 2 },
        { q: "Write a Pythagorean Triplet whose smallest member is 8.", a: "Try 2m = 8 ⇒ m = 4 ⇒ (8, 15, 17). Also check m²-1=8⇒m=3 gives (6, 8, 10) where 6 is smallest.", marks: 2 },
        { q: "Write a Pythagorean Triplet whose one member is 14.", a: "2m = 14 ⇒ m = 7 ⇒ (14, 48, 50).", marks: 2 },
        { q: "Find square root of 100 and 169 by repeated subtraction of odd numbers.", a: "Subtract 1, 3, 5... until 0: 10 steps ⇒ 10; 13 steps ⇒ 13.", marks: 2 },
        { q: "Find square root of 7744 and 9604 by Prime Factorisation.", a: "7744 = 2⁶×11² ⇒ 8×11 = 88; 9604 = 2²×7⁴ ⇒ 2×49 = 98.", marks: 3 },
        { q: "Find smallest whole number by which 252 must be multiplied to get a perfect square, plus new root.", a: "252 = 2² × 3² × 7 ⇒ multiply by 7 ⇒ 1764, √1764 = 42.", marks: 3 },
        { q: "Find smallest whole number by which 2925 must be divided to get a perfect square.", a: "2925 = 3² × 5² × 13 ⇒ divide by 13 ⇒ 225, √225 = 15.", marks: 3 },
        { q: "2025 plants arranged in rows equal to number of plants per row. Find rows.", a: "√2025 = 45 rows.", marks: 2 },
        { q: "Find smallest square number divisible cleanly by 4, 9, and 10.", a: "LCM(4,9,10) = 180 = 2²×3²×5 ⇒ multiply by 5 = 900.", marks: 3 },
        { q: "Find number of digits in square root of 27225 and 390625 without calculation.", a: "27225 (5 digits) → (5+1)/2 = 3 digits; 390625 (6 digits) → 6/2 = 3 digits.", marks: 2 },
        { q: "Find square root of 529 and 3481 by Long Division.", a: "√529 = 23; √3481 = 59.", marks: 3 },
        { q: "Find square root of decimals 7.29 and 42.25 by Long Division.", a: "√7.29 = 2.7; √42.25 = 6.5.", marks: 3 },
        { q: "Find least number to be SUBTRACTED from 3250 to make it a perfect square.", a: "Long division gives 57² = 3249, remainder 1 ⇒ Subtract 1 (root = 57).", marks: 3 },
        { q: "Find least number to be ADDED to 1750 to make it a perfect square.", a: "41² < 1750 < 42² (1764). Add 1764 - 1750 = 14 (root = 42).", marks: 3 },
        { q: "Find greatest 4-digit number that is a perfect square.", a: "99² = 9801.", marks: 2 },
        { q: "Find smallest 4-digit perfect square.", a: "32² = 1024.", marks: 2 },
        { q: "Area of square field is 441 m². Find side length.", a: "√441 = 21 m.", marks: 1 },
        { q: "In right ΔABC (∠B=90°), AB = 6 cm, BC = 8 cm. Find AC.", a: "√(36 + 64) = 10 cm.", marks: 2 },
        { q: "Evaluate 65² rapidly without standard multiplication.", a: "6×7 = 42 → 4225.", marks: 1 },
        { q: "Find √(144/256) simplest form.", a: "12/16 = 3/4.", marks: 1 }
      ],
      mcqs: [
        { q: "Which of the following numbers CANNOT be a perfect square?", options: ["1024", "2025", "3047", "4900"], ans: 2, explanation: "Perfect squares never end in 7 (or 2, 3, 8)." },
        { q: "How many non-square integers lie between 9² and 10²?", options: ["9", "18", "19", "20"], ans: 1, explanation: "2 × 9 = 18." },
        { q: "Sum of first 8 consecutive odd numbers (1 + 3 + ... + 15) equals:", options: ["16", "64", "81", "49"], ans: 1, explanation: "8² = 64." },
        { q: "Square root of 42.25 is:", options: ["6.25", "6.5", "7.5", "5.5"], ans: 1, explanation: "65² = 4225 ⇒ 6.5." },
        { q: "Smallest multiplier making 180 a perfect square is:", options: ["2", "3", "5", "6"], ans: 2, explanation: "180 = 2²×3²×5 → needs one more 5." },
        { q: "Number of digits in square root of 390625 (6 digits) is:", options: ["2", "3", "4", "6"], ans: 1, explanation: "6 / 2 = 3 digits." },
        { q: "Unit digit of square of 1234 is:", options: ["2", "4", "6", "8"], ans: 2, explanation: "4² = 16 ends in 6." },
        { q: "Which is a valid Pythagorean Triplet?", options: ["(3, 4, 6)", "(5, 12, 13)", "(6, 7, 8)", "(2, 3, 4)"], ans: 1, explanation: "25 + 144 = 169 = 13²." },
        { q: "Greatest 4-digit perfect square is:", options: ["9999", "9801", "9900", "9604"], ans: 1, explanation: "99² = 9801." },
        { q: "Smallest 4-digit perfect square is:", options: ["1000", "1024", "1089", "1001"], ans: 1, explanation: "32² = 1024." },
        { q: "Square of an odd number is ALWAYS:", options: ["Even", "Odd", "Zero", "Negative"], ans: 1, explanation: "Odd × Odd = Odd." },
        { q: "Least number added to 520 to make a perfect square (23² = 529) is:", options: ["5", "9", "4", "16"], ans: 1, explanation: "529 - 520 = 9." },
        { q: "Pythagorean triplet generated by m = 5 via (2m, m²-1, m²+1) is:", options: ["(5, 24, 26)", "(10, 24, 26)", "(10, 25, 27)", "(5, 12, 13)"], ans: 1, explanation: "2(5)=10, 25-1=24, 25+1=26." },
        { q: "Square root of 0.09 is:", options: ["0.03", "0.3", "3", "0.003"], ans: 1, explanation: "0.3 × 0.3 = 0.09." },
        { q: "Perfect square ending with 6 must have its square root ending with:", options: ["2 or 8", "4 or 6", "3 or 7", "1 or 9"], ans: 1, explanation: "4²=16 and 6²=36." },
        { q: "Value of √(169) - √(144) is:", options: ["1", "2", "5", "25"], ans: 0, explanation: "13 - 12 = 1." },
        { q: "Square of 75 calculated mentally is:", options: ["4925", "5625", "6425", "5525"], ans: 1, explanation: "7 × 8 = 56 → 5625." },
        { q: "Number 1000 is NOT a perfect square because it has:", options: ["1 at start", "Odd (3) number of trailing zeroes", "Even digits", "Too big"], ans: 1, explanation: "Squares always hold EVEN counts of trailing zeroes." },
        { q: "Area of square garden is 256 m²; its perimeter is:", options: ["16 m", "32 m", "64 m", "128 m"], ans: 2, explanation: "Side=16 ⇒ 4×16 = 64 m." },
        { q: "Least divisor turning 200 into a perfect square is:", options: ["2", "4", "5", "10"], ans: 0, explanation: "200 / 2 = 100 (10²)." },
        { q: "11² = 121; 111² = 12321; 1111² =", options: ["1234321", "123454321", "123321", "111111"], ans: 0, explanation: "Symmetric palindromic climb to 4!" },
        { q: "Sum 1 + 3 + 5 + 7 + 9 + 11 equals:", options: ["25", "36", "49", "64"], ans: 1, explanation: "6² = 36." },
        { q: "Square root of 12.25 is:", options: ["3.5", "3.25", "4.5", "2.5"], ans: 0, explanation: "35² = 1225 ⇒ 3.5." },
        { q: "If √x = 12, then x equals:", options: ["24", "144", "6", "120"], ans: 1, explanation: "12² = 144." },
        { q: "Express 13² (169) as sum of two consecutive positive integers:", options: ["84 + 85", "80 + 89", "70 + 99", "83 + 86"], ans: 0, explanation: "(169-1)/2 = 84 and 85." }
      ]
    }
  }
};
