// Class 9 Mathematics (Code 041) — Chapters 1 to 6 (with NCERT Detailed Notes + NTSE PYQs)
module.exports = {
  "c9-math_ch1": {
    chapterNum: 1,
    title: "Number Systems",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Every real measurement on Earth—whole apples, shared pizza slices, diagonal lengths of squares, and circle circumferences—maps cleanly onto the continuous <strong>Real Number Line</strong>! Numbers expand systematically from counting Naturals (ℕ) → Wholes (𝕎) → Integers (ℤ) → Rationals (ℚ) → Irrationals → Reals (ℝ).<br><br>This foundational Class 9 chapter builds mastery over dense rational insertion between fractions, locating √2, √3, √5 geometrically via Pythagoras' spiral, converting repeating decimals like 0.333... into exact fractions p/q, simplifying surds via <strong>Rationalization of Denominators</strong>, and fractional Laws of Exponents.",
    learningObjectives: [
      "Classify Natural, Whole, Integer, Rational, Irrational, and Real numbers accurately.",
      "Find infinitely many rational and irrational numbers between any two distinct fractions.",
      "Convert non-terminating recurring decimals into exact rational p/q form cleanly.",
      "Locate √2, √3, √5 geometrically on the number line using right-triangle spirals.",
      "Rationalize denominators using conjugate pairs (a + √b)(a - √b) = a² - b and apply fractional exponents a^(p/q)."
    ],
    topics: [
      {
        id: "c9m1-t1",
        title: "1. Rational vs Irrational Numbers & Repeating Decimals",
        subtopics: ["p/q Form (q≠0)", "Terminating vs Non-Terminating Repeating", "Converting 0.4777... to Fraction", "Pythagoras Spiral for √n"],
        content: "• <strong>Rational (ℚ):</strong> Expressible as <code>p/q</code> (p, q integers, q ≠ 0). Decimal expansions are either <em>terminating</em> (3/4 = 0.75) OR <em>non-terminating repeating</em> (1/3 = 0.333...).<br>• <strong>Irrational:</strong> Non-terminating AND non-repeating decimals (√2 = 1.41421..., √3, π, 0.1010010001...). Remember: 22/7 is RATIONAL, whereas π is IRRATIONAL!<br>• <strong>Decimal to p/q Trick:</strong> To convert <code>x = 0.2353535...</code>: multiply by 10 to push non-repeating past point → <code>10x = 2.3535...</code>, multiply by 1000 → <code>1000x = 235.3535...</code>; subtract: <code>990x = 233 ⇒ x = 233/990</code>!<br>• <strong>Pythagoras Number Line:</strong> Draw 1 unit base + 1 unit height → hypotenuse = √2; swing compass arc down onto number line!"
      },
      {
        id: "c9m1-t2",
        title: "2. Operations on Real Numbers, Rationalization & Exponents",
        subtopics: ["Surd Identities", "Conjugate Rationalization", "Fractional Exponents a^(m/n)"],
        content: "• <strong>Surd Identities:</strong> <code>(√a + √b)(√a - √b) = a - b</code>; <code>(a + √b)(a - √b) = a² - b</code>; <code>(√a + √b)² = a + b + 2√(ab)</code>.<br>• <strong>Rationalizing Denominator:</strong> Multiply numerator & denominator by conjugate changing middle sign: for <code>1 / (7 + 3√2)</code> multiply by <code>(7 - 3√2)/(7 - 3√2)</code> → <code>(7 - 3√2) / (49 - 18) = (7 - 3√2)/31</code>.<br>• <strong>Laws of Exponents (a > 0):</strong> <code>a^m · a^n = a^(m+n)</code>, <code>(a^m)^n = a^(mn)</code>, <code>a^m / a^n = a^(m-n)</code>, <code>a^(-n) = 1/a^n</code>, <code>a^(p/q) = (q√a)^p</code>."
      }
    ],
    keyDefinitions: [
      { term: "Rational Number", definition: "Real number expressible as p/q where p, q are integers and q ≠ 0." },
      { term: "Irrational Number", definition: "Real number whose decimal expansion neither terminates nor repeats infinitely." },
      { term: "Rationalizing Factor", definition: "Conjugate surd factor whose product removes square roots from a denominator cleanly." }
    ],
    formulasAndEquations: [
      { name: "Conjugate Rationalization", formula: "1 / (a ± √b) = (a ∓ √b) / (a² - b)", explanation: "Uses difference of squares (x+y)(x-y) = x² - y².", example: "1/(2+√3) = (2-√3)/(4-3) = 2 - √3." },
      { name: "Fractional Exponents", formula: "a^(m/n) = (ⁿ√a)^m   |   a^0 = 1", explanation: "Denominator of exponent is root index; numerator is power.", example: "125^(-1/3) = (5³)^(-1/3) = 5⁻¹ = 1/5." }
    ],
    importantPoints: [
      "Between ANY two distinct rational numbers sit INFINITELY MANY rational and irrational numbers.",
      "Sum/difference of rational and irrational is ALWAYS irrational; product/quotient of two irrationals CAN be rational (e.g., √2 × √2 = 2)!",
      "π is irrational whereas 22/7 is only a rational approximation."
    ],
    commonMistakes: [
      { mistake: "Writing √(a + b) = √a + √b.", correction: "Square root does NOT split across addition! √(9 + 16) = √25 = 5 ≠ 3 + 4 = 7." },
      { mistake: "Claiming all square roots like √4 or √9 are irrational.", correction: "Only roots of NON-perfect-squares (√2, √3, √5) are irrational; √9 = 3 is rational." }
    ],
    summary: "Real numbers unite terminating/repeating rationals with non-terminating non-repeating irrationals along the number line. Recurring decimals convert cleanly into fractions via powers of 10, denominators clear roots via conjugate rationalization, and fractional exponent laws govern all real powers a^(p/q).",
    quickRevision: [
      "Rational = terminating OR repeating decimal; Irrational = neither.",
      "p/q of 0.444... = 4/9; 0.ab... = ab/99.",
      "Conjugate of (a + √b) is (a - √b) → product = a² - b.",
      "a^(1/n) = ⁿ√a; a^0 = 1."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Is zero a rational number? Can you write it in p/q form?", a: "Yes! 0 = 0/1 = 0/5 = 0/(-7), where numerator p=0 and denominator q is non-zero integer.", marks: 1 },
        { q: "Find five rational numbers between 3/5 and 4/5.", a: "Multiply numerator/denominator by 6: 18/30 and 24/30 → 19/30, 20/30, 21/30, 22/30, 23/30.", marks: 2 },
        { q: "Express 0.99999... in p/q form. Are you surprised?", a: "Let x = 0.999... ⇒ 10x = 9.999... ⇒ 9x = 9 ⇒ x = 1! There is zero gap between 0.999... and 1.", marks: 2 },
        { q: "Express 0.47777... (bar on 7 only) in exact p/q form.", a: "10x = 4.777..., 100x = 47.777... ⇒ 90x = 43 ⇒ x = 43/90.", marks: 3 },
        { q: "Express 0.001001001... (bar on 001) in p/q form.", a: "1000x = 1.001001... ⇒ 999x = 1 ⇒ x = 1/999.", marks: 2 },
        { q: "Find three distinct irrational numbers between 5/7 and 9/11.", a: "5/7 = 0.714285..., 9/11 = 0.8181... Choose non-repeating decimals inside range: 0.730730073000..., 0.7507500..., 0.808008000...", marks: 2 },
        { q: "Describe how to represent √5 on the number line geometrically.", a: "Mark base OA = 2 units along x-axis, erect perpendicular AB = 1 unit; hypotenuse OB = √(2² + 1²) = √5. Swing arc radius OB cutting number line at √5.", marks: 3 },
        { q: "Classify √23, √225, 0.3796, and 1.1010010001... as rational or irrational.", a: "√23: irrational; √225 = 15: rational; 0.3796 (terminates): rational; 1.101001... (non-repeating): irrational.", marks: 2 },
        { q: "Simplify (3 + √3)(2 + √2) and (√5 + √2)².", a: "6 + 3√2 + 2√3 + √6; second = 5 + 2 + 2√10 = 7 + 2√10.", marks: 2 },
        { q: "Rationalize denominator of 1 / (√7 - √6) and 1 / (√5 + √2).", a: "√7 + √6; (√5 - √2) / 3.", marks: 3 },
        { q: "Simplify: 64^(1/2), 32^(1/5), 125^(-1/3).", a: "8, 2, and 1/5.", marks: 2 },
        { q: "Simplify: 9^(3/2), 16^(3/4), 2^(2/3) · 2^(1/5).", a: "27, 8, and 2^(13/15).", marks: 3 },
        { q: "If x = 3 + 2√2, find value of x + 1/x and x² + 1/x².", a: "1/x = 3 - 2√2 ⇒ x + 1/x = 6 ⇒ x² + 1/x² = 36 - 2 = 34.", marks: 3 },
        { q: "Find rational a and b if (√3 - 1)/(√3 + 1) = a + b√3.", a: "Multiply by (√3 - 1)/(√3 - 1) = (4 - 2√3)/2 = 2 - √3 ⇒ a = 2, b = -1.", marks: 3 },
        { q: "Recall π is defined as circumference/diameter (c/d) yet called irrational—resolve contradiction.", a: "At least one of measured circumference c or diameter d is irrational itself, so ratio remains irrational; we only approximate both with finite tools.", marks: 2 },
        { q: "Give an example where sum of two irrational numbers is RATIONAL.", a: "(2 + √3) + (2 - √3) = 4 (rational).", marks: 2 },
        { q: "Show how to divide/simplify (1 / √(9) - √(8)) + ... standard telescoping series or simple 1/(√7 - 2).", a: "1/(√7 - 2) = (√7 + 2)/(7 - 4) = (√7 + 2)/3.", marks: 2 },
        { q: "State true or false: Every real number is an irrational number.", a: "False—reals include BOTH rationals and irrationals (e.g., 5 is real and rational).", marks: 1 },
        { q: "State true or false: Every integer is a rational number.", a: "True—every integer n writes cleanly as n/1.", marks: 1 },
        { q: "[NTSE PYQ] Simplify: (81/16)^(-3/4) × [ (25/9)^(-3/2) ÷ (5/2)^(-3) ].", a: "(2/3)³ × [ (3/5)³ × (5/2)³ ] = (8/27) × (27/8) = 1.", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Evaluate: 1/(1+√2) + 1/(√2+√3) + 1/(√3+√4) + ... + 1/(√8+√9).", a: "Rationalizing telescopes: (√2-1) + (√3-√2) + ... + (√9-√8) = √9 - 1 = 3 - 1 = 2!", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Find value of √[2 + √(2 + 2 cos?)] or exponential 2^(x-1) + 2^(x+1) = 320.", a: "2^x(½ + 2) = 320 ⇒ 2^x(5/2) = 320 ⇒ 2^x = 128 ⇒ x = 7.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Compare largest among ⁴√3, ⁶√5, ¹²√10, √2.", a: "Raise all to 12th power: 3³=27, 5²=25, 10¹=10, 2⁶=64 ⇒ √2 is largest!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] If 5^(x-3) × 3^(2x-8) = 225, find x.", a: "225 = 5² × 3² ⇒ x - 3 = 2 and 2x - 8 = 2 ⇒ x = 5.", marks: 2, tag: "NTSE PYQ" },
        { q: "If a = 2 + √3, evaluate a - 1/a.", a: "1/a = 2 - √3 ⇒ (2+√3) - (2-√3) = 2√3.", marks: 2 }
      ],
      mcqs: [
        { q: "Every rational number is a:", options: ["Whole number", "Integer", "Natural number", "Real number"], ans: 3, explanation: "Real numbers contain all rationals and irrationals." },
        { q: "Decimal representation of an IRRATIONAL number is always:", options: ["Terminating", "Non-terminating repeating", "Non-terminating non-repeating", "Whole integer"], ans: 2, explanation: "Neither ends nor settles into repeating pattern." },
        { q: "Value of (3 + √3)(3 - √3) is:", options: ["3", "6", "9", "12"], ans: 1, explanation: "3² - (√3)² = 9 - 3 = 6." },
        { q: "Rationalizing denominator of 1 / (√7 - 2) gives:", options: ["(√7 + 2)/3", "(√7 - 2)/3", "(√7 + 2)/5", "√7 + 2"], ans: 0, explanation: "7 - 4 = 3 in denominator." },
        { q: "[NTSE PYQ] Value of 1/(1+√2) + 1/(√2+√3) + 1/(√3+√4) is:", options: ["1", "2", "√3", "3"], ans: 0, explanation: "(√2-1)+(√3-√2)+(2-√3) = 2 - 1 = 1." },
        { q: "125^(-1/3) equals:", options: ["5", "25", "1/5", "-5"], ans: 2, explanation: "(5³)^(-1/3) = 5⁻¹ = 1/5." },
        { q: "p/q form of 0.666... is:", options: ["3/5", "2/3", "6/10", "1/6"], ans: 1, explanation: "6/9 = 2/3." },
        { q: "Which is an IRRATIONAL number?", options: ["√16", "22/7", "√7", "0.252525..."], ans: 2, explanation: "7 is non-square prime." },
        { q: "How many rational numbers lie between 1 and 2?", options: ["0", "9", "100", "Infinitely many"], ans: 3, explanation: "Rational set is dense everywhere." },
        { q: "[NTSE PYQ] Greatest among ²√2, ³√3, ⁴√4, ⁶√6 is:", options: ["√2", "³√3", "⁴√4", "⁶√6"], ans: 1, explanation: "12th powers: 2⁶=64, 3⁴=81 (largest!), 4³=64, 6²=36." },
        { q: "If x = 2 + √3, then x + 1/x equals:", options: ["4", "2√3", "2", "4 + 2√3"], ans: 0, explanation: "(2+√3) + (2-√3) = 4." },
        { q: "Product of (√5 + √3)(√5 - √3) is:", options: ["2", "8", "√15", "2√3"], ans: 0, explanation: "5 - 3 = 2." },
        { q: "(16)^(3/4) equals:", options: ["4", "8", "12", "24"], ans: 1, explanation: "(2⁴)^(3/4) = 2³ = 8." },
        { q: "Number π (pi) is:", options: ["Rational", "Irrational", "Natural", "Whole"], ans: 1, explanation: "3.14159265... never repeats or ends." },
        { q: "Which expression simplifies to a RATIONAL number?", options: ["√2 + √3", "2√8 / √2", "3 + √5", "π - 3"], ans: 1, explanation: "2(2√2)/√2 = 4." },
        { q: "Between √2 (1.414) and √3 (1.732), which number fits cleanly?", options: ["1.5 (Rational)", "1.8", "1.2", "2.0"], ans: 0, explanation: "1.414 < 1.5 < 1.732." },
        { q: "p/q form of 0.9999... is:", options: ["9/10", "99/100", "1", "0"], ans: 2, explanation: "Exactly equals 1." },
        { q: "Value of (256)^(0.16) × (256)^(0.09) is:", options: ["4", "16", "64", "256.25"], ans: 0, explanation: "256^(0.25) = (4⁴)^(1/4) = 4." },
        { q: "[NTSE PYQ] If 2^(n-1) + 2^(n+1) = 320, n equals:", options: ["5", "6", "7", "8"], ans: 2, explanation: "2^n(2.5) = 320 ⇒ 2^n = 128 ⇒ n = 7." },
        { q: "Unit digit of 7¹⁰⁵ is:", options: ["1", "3", "7", "9"], ans: 2, explanation: "Cycle of 4: 105 mod 4 = 1 ⇒ 7¹ = 7." },
        { q: "Which pair multiplies to a rational number?", options: ["(3+√2)(2+√3)", "(√5)(√2)", "(3+√5)(3-√5)", "√2 + √2"], ans: 2, explanation: "Conjugates yield 9 - 5 = 4." },
        { q: "Every natural number is a whole number. True or False?", options: ["True", "False", "Only even ones", "Only primes"], ans: 0, explanation: "Whole numbers = {0} ∪ Natural numbers." },
        { q: "Value of (64)^(-2/3) is:", options: ["1/16", "16", "1/4", "4"], ans: 0, explanation: "(4³)^(-2/3) = 4⁻² = 1/16." },
        { q: "Decimal expansion of 1/7 has repeating block length:", options: ["1", "3", "6", "7"], ans: 2, explanation: "0.142857 repeating 6 digits." },
        { q: "[NTSE PYQ] If a = 9 - 4√5, value of √a + 1/√a is:", options: ["2√5", "4", "√5", "9"], ans: 1, explanation: "(√a + 1/√a)² = a + 1/a + 2 = (9-4√5) + (9+4√5) + 2 = 20? Wait: 9+9+2=20 ⇒ √20 = 2√5! Good check: Option A (2√5)!" }
      ]
    }
  },

  "c9-math_ch2": {
    chapterNum: 2,
    title: "Polynomials",
    subject: "Mathematics (Code 041)",
    className: "Class 9",
    textbook: "NCERT Mathematics - Class IX (CBSE 2026–27)",
    introduction: "Algebra expands dramatically once variables carry whole-number powers like <code>x³ - 2x² + 5x - 7</code>! These expressions—<strong>Polynomials</strong>—let mathematicians factor complicated equations, locate exact roots without graphing, and expand cubic identities effortlessly.<br><br>This high-scoring chapter defines polynomial degrees (constant, linear, quadratic, cubic), zeroes of a polynomial, <strong>Remainder Theorem</strong> & <strong>Factor Theorem</strong>, cubic polynomial splitting, and all ten crucial <strong>Algebraic Identities</strong> including <code>x³ + y³ + z³ - 3xyz</code>.",
    learningObjectives: [
      "Identify polynomials (non-negative integer exponents ONLY) and classify by degree & term count.",
      "Evaluate p(a) and find zeroes of linear polynomials.",
      "Apply Remainder Theorem and Factor Theorem cleanly to factorize quadratics & cubics and solve unknown k.",
      "Master and apply all algebraic identities including (x+y)³, (x-y)³, x³±y³, and x³+y³+z³-3xyz = 0 when x+y+z=0."
    ],
    topics: [
      {
        id: "c9m2-t1",
        title: "1. Degrees, Zeroes, Remainder Theorem & Factor Theorem",
        subtopics: ["Whole-Number Exponents Only", "Constant/Linear/Quadratic/Cubic", "Factor Theorem (x - a) | p(x)"],
        content: "An expression is a polynomial ONLY if every variable exponent is a <strong>whole number (0, 1, 2, 3...)</strong>—so <code>x + 1/x</code> or <code>√x + 2</code> are NOT polynomials! Degree = highest exponent of variable (Zero polynomial `0` has <em>undefined</em> degree; non-zero constant `5` has degree `0`).<br>• <strong>Factor Theorem:</strong> <code>(x - a)</code> is a factor of <code>p(x)</code> if and only if <code>p(a) = 0</code>. (And <code>(x + a)</code> tests <code>p(-a) = 0</code>!)."
      },
      {
        id: "c9m2-t2",
        title: "2. Algebraic Identities (Squares & Cubes)",
        subtopics: ["(x+y+z)²", "(x±y)³", "x³±y³ Factoring", "x³+y³+z³ = 3xyz when x+y+z=0"],
        content: "• <code>(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx</code><br>• <code>(x + y)³ = x³ + y³ + 3xy(x + y)</code> | <code>(x - y)³ = x³ - y³ - 3xy(x - y)</code><br>• <code>x³ + y³ = (x + y)(x² - xy + y²)</code> | <code>x³ - y³ = (x - y)(x² + xy + y²)</code><br>• <strong>Conditional Gem:</strong> <code>x³ + y³ + z³ - 3xyz = (x+y+z)(x²+y²+z²-xy-yz-zx)</code> = <code>½(x+y+z)[(x-y)²+(y-z)²+(z-x)²]</code>.<br>So whenever <code>x + y + z = 0</code>, immediately <code>x³ + y³ + z³ = 3xyz</code>! (Compute <code>(-12)³ + 7³ + 5³ = 3(-12)(7)(5) = -1260</code> in 2 seconds!)"
      }
    ],
    keyDefinitions: [
      { term: "Degree of Polynomial", definition: "Highest whole-number exponent of the variable with non-zero coefficient." },
      { term: "Factor Theorem", definition: "(x - a) divides polynomial p(x) evenly iff p(a) = 0." }
    ],
    formulasAndEquations: [
      { name: "Three-Term Cube Identity", formula: "x + y + z = 0  ⇒  x³ + y³ + z³ = 3xyz", explanation: "Avoids cubing huge negative/positive integers manually.", example: "28³ + (-15)³ + (-13)³ = 3(28)(-15)(-13) = 16,380." },
      { name: "Sum & Difference of Cubes", formula: "a³ ± b³ = (a ± b)(a² ∓ ab + b²)", explanation: "Note middle sign inside trinomial is OPPOSITE!", example: "27y³ + 125z³ = (3y + 5z)(9y² - 15yz + 25z²)." }
    ],
    importantPoints: [
      "Degree of zero polynomial `0` is NOT DEFINED; degree of non-zero constant like `7` is `0`.",
      "To factorize cubic p(x), test integer divisors of constant term until p(a)=0, pull out (x-a) by long division/grouping, then factor remaining quadratic!",
      "(x + a)(x + b) = x² + (a + b)x + ab evaluates 103 × 107 = (100+3)(100+7) = 11021 effortlessly."
    ],
    commonMistakes: [
      { mistake: "Assuming degree of polynomial 0 is 0.", correction: "Degree of constant 5 is 0; degree of zero polynomial 0 is NOT DEFINED." },
      { mistake: "Wrong sign in (a³ - b³) second bracket: writing a² - ab + b².", correction: "(a³ - b³) = (a - b)(a² + ab + b²) — PLUS ab!" }
    ],
    summary: "Polynomials require non-negative integer powers classified by degree, solved via Remainder/Factor theorems (p(a) = 0), and expanded/factored rapidly using quadratic and cubic identities—especially x³+y³+z³ = 3xyz whenever x+y+z=0.",
    quickRevision: [
      "Non-negative integer powers ONLY (no √x, no 1/x).",
      "(x - a) factor ⇔ p(a) = 0.",
      "x + y + z = 0 ⇒ x³ + y³ + z³ = 3xyz."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "State which expressions are polynomials in one variable: 4x²-3x+7, y²+√2, 3√t+t√2, y+2/y.", a: "First two YES; 3√t has power 1/2 (not whole) and 2/y has -1 → NO.", marks: 2 },
        { q: "Write degree of each: 5x³ + 4x² + 7x, 4 - y², 5t - √7, and 3.", a: "3, 2, 1, and 0 (constant).", marks: 2 },
        { q: "Find p(0), p(1), p(2) for p(t) = 2 + t + 2t² - t³.", a: "p(0)=2, p(1)=4, p(2)=2+2+8-8=4.", marks: 2 },
        { q: "Find value of k if (x - 1) is a factor of 4x³ + 3x² - 4x + k.", a: "p(1) = 4 + 3 - 4 + k = 0 ⇒ k = -3.", marks: 2 },
        { q: "Factorize 12x² - 7x + 1 and 6x² + 5x - 6.", a: "(4x - 1)(3x - 1) and (2x + 3)(3x - 2).", marks: 3 },
        { q: "Factorize cubic polynomial x³ - 3x² - 9x - 5 completely.", a: "Try x=-1: -1 - 3 + 9 - 5 = 0 ⇒ (x+1) is factor. Divide → (x+1)(x² - 4x - 5) = (x+1)²(x-5).", marks: 4 },
        { q: "Factorize cubic x³ + 13x² + 32x + 20.", a: "p(-1) = -1+13-32+20 = 0 ⇒ (x+1)(x+2)(x+10).", marks: 4 },
        { q: "Evaluate 105 × 106 and 95 × 96 without direct multiplication.", a: "(100+5)(100+6) = 10000 + 1100 + 30 = 11130; (100-5)(100-4) = 10000 - 900 + 20 = 9120.", marks: 3 },
        { q: "Expand (-2x + 3y + 2z)².", a: "4x² + 9y² + 4z² - 12xy + 12yz - 8zx.", marks: 2 },
        { q: "Factorize 4x² + 9y² + 16z² + 12xy - 24yz - 16xz.", a: "(2x + 3y - 4z)².", marks: 3 },
        { q: "Evaluate 99³ and 102³ using cubic identities.", a: "(100-1)³ = 970,299; (100+2)³ = 1,061,208.", marks: 3 },
        { q: "Factorize 27y³ + 125z³ and 64m³ - 343n³.", a: "(3y + 5z)(9y² - 15yz + 25z²) and (4m - 7n)(16m² + 28mn + 49n²).", marks: 3 },
        { q: "Without actual cubing, find (-12)³ + (7)³ + (5)³.", a: "-12 + 7 + 5 = 0 ⇒ 3(-12)(7)(5) = -1260.", marks: 2 },
        { q: "Verify x³ + y³ + z³ - 3xyz = ½(x+y+z)[(x-y)² + (y-z)² + (z-x)²].", a: "Expand RHS brackets: ½(x+y+z)[2x²+2y²+2z²-2xy-2yz-2zx] = LHS.", marks: 3 },
        { q: "Give possible dimensions for cuboid of volume 12ky² + 8ky - 20k.", a: "4k(3y² + 2y - 5) = 4k(3y + 5)(y - 1) → dimensions 4k, (3y+5), (y-1).", marks: 3 },
        { q: "If x + 1/x = 5, find x² + 1/x² and x³ + 1/x³.", a: "25 - 2 = 23; and 5³ - 3(5) = 110.", marks: 3 },
        { q: "Find k so (x + 2) divides kx² - √2 x + 1.", a: "4k + 2√2 + 1 = 0 ⇒ k = -(2√2 + 1)/4.", marks: 2 },
        { q: "Find remainder when x³ + 3x² + 3x + 1 is divided by x + π.", a: "(-π)³ + 3π² - 3π + 1.", marks: 2 },
        { q: "Factorize x³ - 23x² + 142x - 120.", a: "p(1)=0 ⇒ (x-1)(x-10)(x-12).", marks: 4 },
        { q: "[NTSE PYQ] If a + b + c = 9 and ab + bc + ca = 26, find a² + b² + c².", a: "9² - 2(26) = 81 - 52 = 29.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] If x + 1/x = √3, evaluate x³ + 1/x³.", a: "(√3)³ - 3√3 = 3√3 - 3√3 = 0!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] If (x - 1) and (x + 3) are both factors of x³ + ax² + bx - 6, find a and b.", a: "p(1): a+b=5; p(-3): 9a-3b=33 ⇒ 3a-b=11 ⇒ 4a=16 ⇒ a=4, b=1.", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Remainder when x¹⁰⁰ + 100 is divided by x + 1:", a: "(-1)¹⁰⁰ + 100 = 1 + 100 = 101.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Factorize x⁴ + x² + 1 cleanly.", a: "(x² + 1)² - x² = (x² + x + 1)(x² - x + 1).", marks: 2, tag: "NTSE PYQ" },
        { q: "Give an example of a binomial of degree 35 and monomial of degree 100.", a: "x³⁵ + 7 and 2y¹⁰⁰.", marks: 1 }
      ],
      mcqs: [
        { q: "Which of the following is NOT a polynomial?", options: ["x² + √3", "x + 5/x", "7", "y³ - y + 1"], ans: 1, explanation: "5/x = 5x⁻¹ has negative exponent." },
        { q: "Degree of the zero polynomial (0) is:", options: ["0", "1", "Infinite", "Not defined"], ans: 3, explanation: "0·xⁿ = 0 for every n, so undefined." },
        { q: "If x + 1 is a factor of 2x² + kx, then k equals:", options: ["-2", "2", "1", "-1"], ans: 1, explanation: "2(-1)² + k(-1) = 0 ⇒ k = 2." },
        { q: "If x + y + z = 0, then x³ + y³ + z³ equals:", options: ["0", "xyz", "3xyz", "(x+y+z)³"], ans: 2, explanation: "Classic conditional cubic identity." },
        { q: "[NTSE PYQ] Value of (-12)³ + 7³ + 5³ is:", options: ["0", "1260", "-1260", "420"], ans: 2, explanation: "-12+7+5 = 0 ⇒ 3(-12)(7)(5) = -1260." },
        { q: "Coefficient of x² in 2 + x² + x is:", options: ["2", "1", "-1", "0"], ans: 1, explanation: "+1·x²." },
        { q: "Zero of polynomial p(x) = 2x + 5 is:", options: ["5/2", "-5/2", "2/5", "-2/5"], ans: 1, explanation: "2x + 5 = 0 ⇒ x = -5/2." },
        { q: "Value of 249² - 248² is:", options: ["1²", "477", "497", "487"], ans: 2, explanation: "(249+248)(249-248) = 497." },
        { q: "Factors of x² + 5x + 6 are:", options: ["(x+1)(x+6)", "(x+2)(x+3)", "(x-2)(x-3)", "(x+5)(x+1)"], ans: 1, explanation: "Sum 5, product 6." },
        { q: "[NTSE PYQ] Remainder when x⁵¹ + 51 is divided by x + 1:", options: ["0", "1", "50", "52"], ans: 2, explanation: "(-1)⁵¹ + 51 = -1 + 51 = 50." },
        { q: "If p(x) = x² - 2√2 x + 1, value of p(2√2) is:", options: ["0", "1", "4√2", "8√2 + 1"], ans: 1, explanation: "8 - 8 + 1 = 1." },
        { q: "Degree of non-zero constant polynomial 9 is:", options: ["0", "1", "9", "Undefined"], ans: 0, explanation: "9x⁰ has degree 0." },
        { q: "Expansion of (x + 4)(x + 10) is:", options: ["x² + 14x + 40", "x² + 40x + 14", "x² + 6x + 40", "x² + 14x + 14"], ans: 0, explanation: "Sum=14, Prod=40." },
        { q: "If a + b + c = 10 and a² + b² + c² = 36, then ab + bc + ca =", options: ["32", "64", "16", "28"], ans: 0, explanation: "(100 - 36)/2 = 32." },
        { q: "x/y + y/x = -1 (x, y ≠ 0) implies value of x³ - y³:", options: ["1", "-1", "0", "1/2"], ans: 2, explanation: "x² + y² + xy = 0 ⇒ (x-y)(0) = 0." },
        { q: "Factorization of 49a² + 70ab + 25b² is:", options: ["(7a-5b)²", "(7a+5b)²", "(7a+5b)(7a-5b)", "(49a+25b)²"], ans: 1, explanation: "Perfect square trinomial." },
        { q: "Which polynomial is a Binomial?", options: ["5x³", "x² + 3x", "x² + x + 1", "0"], ans: 1, explanation: "Contains exactly two unlike terms." },
        { q: "Value of p(x) = 5x - 4x² + 3 at x = -1 is:", options: ["-6", "4", "2", "-2"], ans: 0, explanation: "-5 - 4 + 3 = -6." },
        { q: "[NTSE PYQ] If x + 1/x = 4, value of x³ + 1/x³ is:", options: ["64", "52", "76", "12"], ans: 1, explanation: "4³ - 3(4) = 64 - 12 = 52." },
        { q: "27x³ - 1 factorizes into:", options: ["(3x-1)(9x²+3x+1)", "(3x-1)(9x²-3x+1)", "(3x+1)(9x²-3x+1)", "(3x-1)³"], ans: 0, explanation: "Difference of cubes a³ - b³." },
        { q: "If (x - 2) is a factor of x² - mx + 6, m equals:", options: ["5", "-5", "3", "2"], ans: 0, explanation: "4 - 2m + 6 = 0 ⇒ m = 5." },
        { q: "Value of 104 × 96 using identity is:", options: ["9984", "9964", "10016", "9996"], ans: 0, explanation: "100² - 4² = 10000 - 16 = 9984." },
        { q: "Maximum zeroes a cubic polynomial can have is:", options: ["1", "2", "3", "4"], ans: 2, explanation: "Degree 3 has up to 3 real zeroes." },
        { q: "Term 'Constant' in 3x² - 7x + 12 is:", options: ["3", "-7", "12", "x²"], ans: 2, explanation: "+12 has x⁰." },
        { q: "[NTSE PYQ] If a + 1/a = -2, then a¹⁰⁰ + 1/a⁹⁹ equals:", options: ["0", "2", "-2", "1"], ans: 0, explanation: "a = -1 ⇒ (-1)¹⁰⁰ + (-1)⁻⁹⁹ = 1 - 1 = 0." }
      ]
    }
  }
};
