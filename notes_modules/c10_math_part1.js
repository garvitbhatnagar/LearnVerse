// Class 10 Mathematics (Code 041) — Chapters 1 to 7
module.exports = {
  "c10-math_ch1": {
    chapterNum: 1,
    title: "Real Numbers",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Real numbers combine every rational fraction and irrational decimal smoothly along a continuous number line. Behind everyday encryption, prime factorization, and fraction simplification sits a timeless mathematical bedrock: the <strong>Fundamental Theorem of Arithmetic</strong>.<br><br>This opening Class 10 Mathematics chapter proves every composite integer factors uniquely into primes, uses prime powers to compute HCF and LCM instantaneously (plus the key relation <code>HCF × LCM = a × b</code>), and applies proof by contradiction to establish irrationality of numbers like √2, √3, √5, and 3 + 2√5.",
    learningObjectives: [
      "State and apply the Fundamental Theorem of Arithmetic to find prime factorizations.",
      "Compute HCF and LCM using prime powers and apply HCF(a,b) × LCM(a,b) = a × b.",
      "Determine whether composite expressions like 7×11×13 + 13 are composite, and whether 6ⁿ can end with digit 0.",
      "Prove irrationality of √2, √3, √5 and mixed expressions (3 + 2√5) rigorously by contradiction."
    ],
    topics: [
      {
        id: "c10m1-t1",
        title: "1. Fundamental Theorem of Arithmetic, HCF & LCM",
        subtopics: ["Unique Prime Factorization", "HCF = Lowest Power of Common Primes", "LCM = Highest Power of All Primes", "HCF × LCM = a × b"],
        content: "<strong>Fundamental Theorem of Arithmetic:</strong> Every composite number can be expressed (factorized) as a product of primes, and this factorization is <strong>unique</strong> apart from the order in which prime factors occur.<br><br><strong>HCF & LCM Method:</strong><br>• <em>HCF(a, b):</em> Product of the <strong>smallest power</strong> of each <em>common prime factor</em>.<br>• <em>LCM(a, b):</em> Product of the <strong>greatest power</strong> of <em>each prime factor</em> involved.<br><em>Worked Example:</em> Find HCF & LCM of 96 and 404.<br>96 = 2⁵ × 3¹, 404 = 2² × 101¹.<br>HCF = 2² = <strong>4</strong>. Using <code>HCF × LCM = a × b</code>: LCM = (96 × 404)/4 = <strong>9696</strong>. (<em>Caution:</em> <code>HCF × LCM = a×b×c</code> does NOT hold for three numbers!)"
      },
      {
        id: "c10m1-t2",
        title: "2. Ending with Digit Zero & Proving Irrationality",
        subtopics: ["Can 4ⁿ or 6ⁿ end in 0?", "Theorem: p | a² ⇒ p | a", "Contradiction Proofs for √2, √3, √5"],
        content: "<strong>Digit Zero Rule:</strong> Any number ending in digit <code>0</code> must be divisible by 10 = <strong>2 × 5</strong>. Since 6ⁿ = (2 × 3)ⁿ lacks prime factor 5, by uniqueness of FTA 6ⁿ can NEVER end with 0 for any natural n.<br><br><strong>Irrationality Proof Template (e.g., √5):</strong><br>Suppose √5 is rational → √5 = a/b (a, b coprime integers, b ≠ 0). Squaring: 5b² = a² → 5 divides a² → by Fundamental Theorem prime lemma, 5 divides a. Let a = 5c → 5b² = 25c² → b² = 5c² → 5 divides b. Thus a and b share common factor 5, contradicting coprime assumption! Hence √5 is irrational.<br>For <code>3 + 2√5 = p/q</code>, isolate <code>√5 = (p - 3q)/(2q)</code>; RHS is rational while LHS √5 is irrational → Contradiction!"
      }
    ],
    keyDefinitions: [
      { term: "Fundamental Theorem of Arithmetic", definition: "Every composite integer decomposes uniquely into a product of prime numbers ignoring factor order." },
      { term: "Coprime Integers", definition: "Two integers whose Highest Common Factor (HCF) equals exactly 1." },
      { term: "Rational vs Irrational", definition: "Rational = expressible as p/q (q≠0); Irrational = non-terminating, non-repeating decimal like √2, π." }
    ],
    formulasAndEquations: [
      { name: "Two-Number HCF-LCM Identity", formula: "HCF(a, b) × LCM(a, b) = a × b", explanation: "Valid ONLY for two positive integers a and b.", example: "HCF(26,91)=13 → LCM = (26×91)/13 = 182." },
      { name: "Prime Divisibility Lemma", formula: "If prime p divides a², then p divides a", explanation: "Crucial backbone of √p irrationality proofs.", example: "If 3 divides a², 3 divides a." }
    ],
    importantPoints: [
      "1 is neither prime nor composite; 2 is the smallest and ONLY even prime number.",
      "HCF always divides LCM cleanly without remainder.",
      "Product of non-zero rational and irrational is ALWAYS irrational."
    ],
    commonMistakes: [
      { mistake: "Applying HCF × LCM = a × b × c for three numbers.", correction: "HCF(a,b,c) × LCM(a,b,c) ≠ a·b·c in general! Works reliably for 2 numbers only." },
      { mistake: "Writing p/q in √5 proof without declaring p and q coprime.", correction: "Coprime (no common factor besides 1) is mandatory to derive the contradiction." }
    ],
    summary: "The Fundamental Theorem of Arithmetic guarantees unique prime factorization for every composite integer, powering prime-exponent HCF/LCM calculations and digit-zero divisibility tests (requiring factors 2 and 5). Paired with contradiction proofs, the theorem rigorously proves irrationality of √p and combined surd expressions.",
    quickRevision: [
      "HCF = smallest power of common primes | LCM = highest power of every prime.",
      "HCF(a,b) × LCM(a,b) = a × b (2 numbers only).",
      "Ending in 0 requires BOTH primes 2 and 5 in prime factorization."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "State the Fundamental Theorem of Arithmetic.", a: "Every composite number can be expressed as a product of primes uniquely, apart from the order in which the prime factors occur.", marks: 2 },
        { q: "Find HCF and LCM of 26 and 91 and verify HCF × LCM = product.", a: "26 = 2 × 13; 91 = 7 × 13. HCF = 13, LCM = 2 × 7 × 13 = 182. Check: 13 × 182 = 2366 = 26 × 91.", marks: 3 },
        { q: "Given HCF(306, 657) = 9, find LCM(306, 657).", a: "LCM = (306 × 657) / 9 = 34 × 657 = 22,338.", marks: 2 },
        { q: "Check whether 6ⁿ can end with the digit 0 for any natural number n.", a: "If 6ⁿ ends in 0 it must be divisible by 5. Since 6ⁿ = (2 × 3)ⁿ contains only primes 2 and 3 (by uniqueness of FTA), it lacks factor 5 and can never end with 0.", marks: 3 },
        { q: "Explain why 7 × 11 × 13 + 13 is a composite number.", a: "Factor out 13: 13 × (7 × 11 + 1) = 13 × 78 = 13 × 2 × 3 × 13. Having more than two factors makes it composite.", marks: 2 },
        { q: "Prove √5 is irrational.", a: "Assume √5 = a/b (coprime). 5b² = a² ⇒ 5|a. Let a=5c ⇒ 5b²=25c² ⇒ b²=5c² ⇒ 5|b. Contradicts coprime assumption; hence √5 is irrational.", marks: 3 },
        { q: "Prove 3 + 2√5 is irrational given √5 is irrational.", a: "Suppose 3 + 2√5 = a/b (rational). Then √5 = (a - 3b)/(2b), making √5 equal a rational RHS—contradicting irrationality of √5.", marks: 3 },
        { q: "Sonia takes 18 min and Ravi takes 12 min around a circular field. When do they meet at start again?", a: "LCM(18, 12) = 2² × 3² = 36 minutes.", marks: 2 },
        { q: "Find HCF and LCM of 12, 15, and 21 by prime factorization.", a: "12=2²×3, 15=3×5, 21=3×7 → HCF = 3; LCM = 4×3×5×7 = 420.", marks: 2 },
        { q: "Three bells toll at intervals of 9, 12, 15 minutes. After tolling together, when next?", a: "LCM(9, 12, 15) = 180 minutes = 3 hours.", marks: 2 },
        { q: "Find greatest number dividing 70 and 125 leaving remainders 5 and 8 respectively.", a: "Required number divides (70-5)=65 and (125-8)=117. HCF(65, 117) = 13.", marks: 3 },
        { q: "Find smallest number divisible cleanly by all integers from 1 to 10.", a: "LCM(1..10) = 2³ × 3² × 5 × 7 = 2520.", marks: 2 },
        { q: "Can two numbers have HCF = 18 and LCM = 380? Give reason.", a: "No, because HCF must always divide LCM cleanly; 380 / 18 leaves remainder 2.", marks: 2 },
        { q: "Explain why 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 is composite.", a: "5 × (7×6×4×3×2×1 + 1) = 5 × 1009, having factor 5 besides 1 and itself.", marks: 2 },
        { q: "Prove √2 is irrational.", a: "Assume √2 = a/b (coprime) ⇒ a²=2b² ⇒ 2|a ⇒ a=2k ⇒ b²=2k² ⇒ 2|b. Contradicts coprime.", marks: 3 },
        { q: "Find largest tile size (square) paving a 15.17 m × 9.02 m room completely.", a: "Convert to cm: 1517 = 37×41; 902 = 2×11×41. Side = HCF(1517, 902) = 41 cm.", marks: 3 },
        { q: "Prime factorize 3825.", a: "3825 = 3² × 5² × 17.", marks: 2 },
        { q: "Sum of rational and irrational number is always what? Illustrate.", a: "Always irrational (e.g., 2 + √3 cannot be p/q without making √3 rational).", marks: 2 },
        { q: "Show product (√3 + √5)(√3 - √5) is rational.", a: "3 - 5 = -2, an integer/rational!", marks: 1 },
        { q: "Find HCF of smallest composite number (4) and smallest prime number (2).", a: "HCF(4, 2) = 2.", marks: 1 },
        { q: "If a = x³y² and b = xy³ (x, y primes), find HCF(a,b) and LCM(a,b).", a: "HCF = x¹y² = xy²; LCM = x³y³.", marks: 2 },
        { q: "Why can't 12ⁿ end with 0 or 5 for any natural n?", a: "12ⁿ = (2² × 3)ⁿ lacks prime factor 5 completely.", marks: 2 },
        { q: "Prove 1/√2 is irrational.", a: "If 1/√2 = p/q ⇒ √2 = q/p (rational), contradicting √2 irrational.", marks: 2 },
        { q: "Determine minimum books required in a library shared equally among 32 and 36 students.", a: "LCM(32, 36) = 32 × 9 = 288 books.", marks: 2 },
        { q: "In an army parade of 616 marching behind 32 band members, find maximum columns.", a: "HCF(616, 32) = 8 columns.", marks: 2 }
      ],
      mcqs: [
        { q: "HCF of smallest composite number (4) and smallest prime number (2) is:", options: ["1", "2", "4", "8"], ans: 1, explanation: "4 = 2², 2 = 2¹ → HCF = 2." },
        { q: "If a = p³q⁴ and b = p²q³ (p, q primes), HCF(a, b) is:", options: ["pq", "p²q³", "p³q⁴", "p⁵q⁷"], ans: 1, explanation: "Take lowest powers: p²q³." },
        { q: "Which expression CANNOT end with digit 0 for any natural n?", options: ["10ⁿ", "20ⁿ", "6ⁿ", "(2×5)ⁿ"], ans: 2, explanation: "6ⁿ = 2ⁿ × 3ⁿ misses prime factor 5." },
        { q: "HCF(12, 21) = 3; LCM(12, 21) is:", options: ["42", "84", "252", "126"], ans: 1, explanation: "(12 × 21)/3 = 84." },
        { q: "Product of a non-zero rational and an irrational number is:", options: ["Always rational", "Always irrational", "Zero", "Integer"], ans: 1, explanation: "e.g., 2√3 remains irrational." },
        { q: "Smallest integer cleanly divisible by 1 to 10 is:", options: ["100", "504", "2520", "1260"], ans: 2, explanation: "LCM(1..10) = 2520." },
        { q: "Sum of exponents of prime factors in 196 is:", options: ["2", "3", "4", "5"], ans: 2, explanation: "196 = 2² × 7² → 2 + 2 = 4." },
        { q: "Can HCF = 16 and LCM = 380 coexist for two numbers?", options: ["Yes", "No, 16 doesn't divide 380", "Always", "Only if odd"], ans: 1, explanation: "HCF must divide LCM cleanly." },
        { q: "Which number is irrational?", options: ["√4", "0.333...", "√5", "22/7"], ans: 2, explanation: "5 is prime so √5 is non-terminating non-repeating." },
        { q: "Total factors of any prime number equals:", options: ["1", "2", "3", "Infinite"], ans: 1, explanation: "1 and the number itself only." },
        { q: "HCF(a, b) × LCM(a, b) equals:", options: ["a + b", "a × b", "a / b", "a² - b²"], ans: 1, explanation: "Fundamental 2-number product theorem." },
        { q: "7 × 11 × 13 + 13 is:", options: ["Prime", "Composite", "Irrational", "Negative"], ans: 1, explanation: "Factors into 13 × 78." },
        { q: "Number π (pi) is:", options: ["Rational", "Irrational", "Integer", "Whole"], ans: 1, explanation: "22/7 is an approximation; π itself is irrational." },
        { q: "Prime factorization of 156 is:", options: ["2 × 3 × 26", "2² × 3 × 13", "4 × 39", "2 × 6 × 13"], ans: 1, explanation: "All factors must be prime: 2² × 3 × 13." },
        { q: "Two consecutive positive integers always have HCF equal to:", options: ["0", "1", "2", "Product"], ans: 1, explanation: "Adjacent integers are always coprime." },
        { q: "HCF of two distinct prime numbers p and q is:", options: ["pq", "p", "1", "0"], ans: 2, explanation: "Primes share only 1." },
        { q: "LCM of two distinct prime numbers p and q is:", options: ["1", "p + q", "p × q", "p/q"], ans: 2, explanation: "Coprime LCM is their product." },
        { q: "(√2 + √3)(√2 - √3) evaluates to:", options: ["Irrational", "-1 (Rational)", "5", "√6"], ans: 1, explanation: "2 - 3 = -1 (rational)." },
        { q: "If HCF(252, 594) = 18, LCM(252, 594) is:", options: ["8316", "4158", "149688", "3300"], ans: 0, explanation: "(252 × 594)/18 = 14 × 594 = 8316." },
        { q: "Square of any odd integer minus 1 is always divisible by:", options: ["8", "5", "7", "11"], ans: 0, explanation: "(2k+1)² - 1 = 4k(k+1), multiple of 8." },
        { q: "Value of p² - 1 for any prime p > 3 is divisible by:", options: ["24", "15", "7", "11"], ans: 0, explanation: "Primes >3 are 6k±1; (6k±1)² - 1 is multiple of 24." },
        { q: "Only even prime number is:", options: ["0", "2", "4", "6"], ans: 1, explanation: "2 divides only by 1 and 2." },
        { q: "If a=18, b=24, ratio LCM:HCF equals:", options: ["6:1", "12:1", "4:1", "3:1"], ans: 1, explanation: "HCF=6, LCM=72 → 72:6 = 12:1." },
        { q: "If √p is irrational, then p must be:", options: ["Perfect square", "Non-square positive integer", "Zero", "Negative"], ans: 1, explanation: "Square roots of non-squares are irrational." },
        { q: "5 - √3 is:", options: ["Rational", "Irrational", "Integer", "Natural"], ans: 1, explanation: "Difference of rational and irrational stays irrational." }
      ]
    }
  },

  "c10-math_ch2": {
    chapterNum: 2,
    title: "Polynomials",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Parabolic bridges, rocket trajectories, and cost optimization models all rely on polynomials—algebraic expressions combining non-negative integer powers of variables. A graph shows instantly how many real zeroes exist simply by counting crossings along the x-axis!<br><br>This chapter develops geometric understanding of zeroes for linear and quadratic polynomials, derives Vieta's exact formulas linking zeroes (α, β) to quadratic coefficients (a, b, c), and reconstructs quadratic polynomials directly from sum and product of zeroes.",
    learningObjectives: [
      "Identify zeroes of a polynomial y = p(x) geometrically as x-coordinates where the curve intersects the x-axis.",
      "State maximum number of zeroes for degree n polynomials (linear ≤ 1, quadratic ≤ 2, cubic ≤ 3).",
      "Derive and verify relationships α + β = -b/a and αβ = c/a for quadratic polynomials ax² + bx + c.",
      "Form quadratic polynomials cleanly using k[x² - (α + β)x + αβ] and evaluate symmetric expressions like α² + β² or 1/α + 1/β."
    ],
    topics: [
      {
        id: "c10m2-t1",
        title: "1. Geometrical Meaning of Zeroes of y = p(x)",
        subtopics: ["Linear Straight Lines", "Quadratic Parabolas", "Counting x-axis Crossings"],
        content: "A real number <em>k</em> is a <strong>zero</strong> of polynomial p(x) if <code>p(k) = 0</code>. Geometrically, zeroes are the <strong>x-coordinates</strong> of points where the graph <code>y = p(x)</code> cuts or touches the <strong>x-axis</strong>.<br>• <em>Linear (ax + b):</em> Straight line cutting x-axis once at <code>(-b/a, 0)</code> → 1 zero.<br>• <em>Quadratic (ax² + bx + c, a ≠ 0):</em> U-shaped <strong>Parabola</strong> (opens upward if <code>a &gt; 0</code>, downward if <code>a &lt; 0</code>). Can cut x-axis at 2 distinct points (2 zeroes), touch tangentially at 1 point (2 equal zeroes), or float completely above/below x-axis (0 real zeroes)."
      },
      {
        id: "c10m2-t2",
        title: "2. Zeroes–Coefficient Relations & Forming Quadratics",
        subtopics: ["Sum α + β = -b/a", "Product αβ = c/a", "Reconstruction Formula", "Symmetric Identities"],
        content: "For quadratic <code>p(x) = ax² + bx + c</code> with zeroes <code>α</code> and <code>β</code>:<br>• <strong>Sum of zeroes:</strong> <code>α + β = -b / a = -(coeff. of x) / (coeff. of x²)</code><br>• <strong>Product of zeroes:</strong> <code>αβ = c / a = (constant term) / (coeff. of x²)</code><br><br><strong>Forming Quadratic:</strong> <code>p(x) = k [ x² - (α + β)x + αβ ]</code> (for non-zero real constant k).<br><strong>Handy Symmetric Tricks:</strong><br>• <code>α² + β² = (α + β)² - 2αβ</code><br>• <code>1/α + 1/β = (α + β) / (αβ)</code><br>• <code>(α - β)² = (α + β)² - 4αβ</code>."
      }
    ],
    keyDefinitions: [
      { term: "Zero of a Polynomial", definition: "Any input x = k making p(k) = 0; corresponds to x-intercepts on graph y = p(x)." },
      { term: "Parabola", definition: "Symmetrical U-shaped curve graphed by every quadratic polynomial ax² + bx + c (a ≠ 0)." }
    ],
    formulasAndEquations: [
      { name: "Sum & Product of Zeroes", formula: "α + β = -b/a   |   αβ = c/a", explanation: "For ax² + bx + c.", example: "2x² - 8x + 6: α + β = 8/2 = 4; αβ = 6/2 = 3." },
      { name: "Quadratic Reconstruction", formula: "p(x) = k [ x² - (Sum)x + (Product) ]", explanation: "Builds polynomial directly from α+β and αβ.", example: "Sum=1/4, Prod=-1 → 4x² - x - 4." }
    ],
    importantPoints: [
      "Number of real zeroes of y = p(x) equals intersections with the X-AXIS (not y-axis!).",
      "A quadratic polynomial has AT MOST 2 real zeroes (can have 0, 1, or 2).",
      "If zeroes are equal and opposite in sign (α = -β), then b = 0; if reciprocals (α = 1/β), then c = a!"
    ],
    commonMistakes: [
      { mistake: "Counting intersections with the y-axis too when counting zeroes of y = p(x).", correction: "Count ONLY intersections/touches along the horizontal x-axis." },
      { mistake: "Missing negative sign in α + β = -b/a or x² - (Sum)x + Product.", correction: "Remember MINUS for Sum of zeroes, PLUS for Product." }
    ],
    summary: "Geometrically, zeroes of y = p(x) appear wherever its curve crosses or touches the x-axis—yielding up to 2 zeroes for a quadratic parabola. Algebraically, zeroes α, β obey α + β = -b/a and αβ = c/a, letting us verify factors, solve symmetric identities, and construct polynomials via k[x² - (Sum)x + Product].",
    quickRevision: [
      "Zeroes = x-axis intersections of y = p(x).",
      "α + β = -b/a | αβ = c/a.",
      "Equal & opposite zeroes ⇒ b = 0; Reciprocal zeroes ⇒ c = a.",
      "p(x) = k[x² - (α+β)x + αβ]."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Find zeroes of x² - 2x - 8 and verify relation with coefficients.", a: "x² - 4x + 2x - 8 = (x-4)(x+2) → zeroes 4, -2. Sum: 4 + (-2) = 2 = -(-2)/1. Product: 4(-2) = -8 = -8/1.", marks: 3 },
        { q: "Find zeroes of 4u² + 8u and verify coefficients relation.", a: "4u(u + 2) = 0 → zeroes 0, -2. Sum = -2 = -8/4; Product = 0 = 0/4.", marks: 2 },
        { q: "Find zeroes of t² - 15 and verify.", a: "(t - √15)(t + √15) = 0 → zeroes ±√15. Sum = 0 = -0/1; Product = -15 = -15/1.", marks: 2 },
        { q: "Find a quadratic polynomial whose sum and product of zeroes are 1/4 and -1.", a: "k[x² - (1/4)x - 1]; taking k = 4 gives 4x² - x - 4.", marks: 2 },
        { q: "Find a quadratic polynomial with sum = √2 and product = 1/3.", a: "k[x² - √2 x + 1/3]; taking k = 3 gives 3x² - 3√2 x + 1.", marks: 2 },
        { q: "If one zero of (k-1)x² + kx + 1 is -3, find k.", a: "(k-1)(9) - 3k + 1 = 0 ⇒ 9k - 9 - 3k + 1 = 0 ⇒ 6k = 8 ⇒ k = 4/3.", marks: 2 },
        { q: "If α, β are zeroes of 2x² + 5x + k satisfying α² + β² + αβ = 21/4, find k.", a: "α+β = -5/2, αβ = k/2. (α+β)² - αβ = 25/4 - k/2 = 21/4 ⇒ k/2 = 1 ⇒ k = 2.", marks: 3 },
        { q: "If one zero of 5x² + 13x + k is reciprocal of the other, find k.", a: "Product α(1/α) = k/5 ⇒ 1 = k/5 ⇒ k = 5.", marks: 2 },
        { q: "If zeroes of x² + (a+1)x + b are 2 and -3, find a and b.", a: "Sum: 2+(-3) = -1 = -(a+1) ⇒ a = 0. Product: 2(-3) = -6 = b ⇒ b = -6.", marks: 2 },
        { q: "If α, β are zeroes of x² - p(x+1) - c, show (α+1)(β+1) = 1 - c.", a: "x² - px - (p+c) → α+β = p, αβ = -(p+c). (α+1)(β+1) = αβ + α + β + 1 = -p - c + p + 1 = 1 - c.", marks: 3 },
        { q: "Form a quadratic polynomial whose zeroes are 3 + √2 and 3 - √2.", a: "Sum = 6; Product = 9 - 2 = 7. Polynomial: x² - 6x + 7.", marks: 2 },
        { q: "Why does parabola ax² + bx + c open downward when a < 0?", a: "For large |x|, negative ax² dominates pulling y toward -∞.", marks: 1 },
        { q: "For y = p(x) graph cutting x-axis 3 times and y-axis once, how many zeroes?", a: "3 zeroes (only x-axis intersections count).", marks: 1 },
        { q: "If α, β are zeroes of 6x² + x - 2, evaluate α/β + β/α.", a: "α+β = -1/6, αβ = -1/3. (α²+β²)/(αβ) = [(1/36) + 2/3] / (-1/3) = (25/36) × (-3) = -25/12.", marks: 3 },
        { q: "Can x² + 1 = 0 have any real zero? Explain geometrically.", a: "No; y = x² + 1 stays strictly ≥ 1 above the x-axis never touching it.", marks: 2 },
        { q: "Find value of k so zeroes of 3x² - kx + 6 sum to 3.", a: "Sum = -(-k)/3 = k/3 = 3 ⇒ k = 9.", marks: 2 },
        { q: "If zeroes of x² - kx + 8 differ by 2, find k.", a: "(α-β)² = (α+β)² - 4αβ ⇒ 4 = k² - 32 ⇒ k² = 36 ⇒ k = ±6.", marks: 3 },
        { q: "Write a quadratic polynomial with zeroes -2 and 5. How many such polynomials exist?", a: "k(x² - 3x - 10). Infinitely many (for any non-zero constant k)!", marks: 2 },
        { q: "Verify -1/2 is a zero of 2x² + 3x + 1 and find other zero.", a: "2(1/4) - 3/2 + 1 = 0. Product = 1/2 ⇒ other zero = (1/2)/(-1/2) = -1.", marks: 2 },
        { q: "If α, β are zeroes of x² - 5x + 4, compute 1/α + 1/β - 2αβ.", a: "α+β=5, αβ=4 ⇒ 5/4 - 8 = -27/4.", marks: 2 },
        { q: "Is √x + 3 a polynomial? Why?", a: "No, exponent of x is 1/2 (not a whole number).", marks: 1 },
        { q: "Find polynomial whose zeroes are double those of 2x² - 5x + 2.", a: "Old sum=5/2, prod=1 → New sum=5, prod=4 ⇒ x² - 5x + 4.", marks: 3 },
        { q: "State condition on a, b, c for parabola y = ax²+bx+c to touch x-axis at 1 point.", a: "Discriminant b² - 4ac = 0.", marks: 2 },
        { q: "Find quadratic polynomial with zeroes 0 and 5.", a: "x² - 5x.", marks: 1 },
        { q: "If α and β are zeroes of x² + x - 2, find 1/α - 1/β.", a: "(β - α)/(αβ); α=-2, β=1 ⇒ ±3/2.", marks: 2 }
      ],
      mcqs: [
        { q: "Quadratic polynomial whose zeroes are -3 and 4 is:", options: ["x² - x - 12", "x² + x + 12", "x²/2 - x/2 - 6", "Both A and C"], ans: 3, explanation: "Any non-zero multiple k(x² - x - 12) shares exact same zeroes." },
        { q: "If zeroes of x² + (a+1)x + b are 2 and -3, then:", options: ["a=-7, b=-1", "a=5, b=-1", "a=2, b=-6", "a=0, b=-6"], ans: 3, explanation: "Sum -1 = -(a+1) ⇒ a=0; Product = -6 = b." },
        { q: "Maximum number of zeroes of a quadratic polynomial is:", options: ["1", "2", "3", "0"], ans: 1, explanation: "Degree 2 holds at most 2 real roots." },
        { q: "If one zero of ax² + bx + c is 0, then:", options: ["a = 0", "b = 0", "c = 0", "b² = 4ac"], ans: 2, explanation: "p(0) = c = 0." },
        { q: "If one zero of 2x² - 3x + k is reciprocal of the other, k equals:", options: ["1", "2", "3", "-2"], ans: 1, explanation: "Product = k/2 = 1 ⇒ k = 2." },
        { q: "Shape of graph of y = ax² + bx + c (a ≠ 0) is a:", options: ["Straight line", "Circle", "Parabola", "Ellipse"], ans: 2, explanation: "Quadratic functions trace parabolas." },
        { q: "Graph y = x² + 5 cuts the x-axis at how many points?", options: ["0", "1", "2", "5"], ans: 0, explanation: "x² + 5 ≥ 5 always positive, zero real roots." },
        { q: "Number of polynomials having zeroes -2 and 5 is:", options: ["1", "2", "3", "More than 3 (Infinite)"], ans: 3, explanation: "k(x² - 3x - 10) works for every k ≠ 0." },
        { q: "Sum of zeroes of 3x² - 6x + 4 is:", options: ["-2", "2", "4/3", "-4/3"], ans: 1, explanation: "-(-6)/3 = +2." },
        { q: "Product of zeroes of 3x² - 6x + 4 is:", options: ["2", "-2", "4/3", "3/4"], ans: 2, explanation: "c/a = 4/3." },
        { q: "If zeroes are equal in magnitude and opposite in sign in ax²+bx+c:", options: ["a = 0", "b = 0", "c = 0", "a = c"], ans: 1, explanation: "α + (-α) = 0 = -b/a ⇒ b = 0." },
        { q: "If α, β are zeroes of x² - 5x + 6, value of 1/α + 1/β is:", options: ["5/6", "6/5", "-5/6", "1/6"], ans: 0, explanation: "(α+β)/(αβ) = 5/6." },
        { q: "Degree of a constant non-zero polynomial like p(x) = 7 is:", options: ["1", "0", "7", "Undefined"], ans: 1, explanation: "7x⁰ has degree 0." },
        { q: "Which is NOT a polynomial?", options: ["x² + 2", "x + 1/x", "√2 x + 5", "x³"], ans: 1, explanation: "1/x = x⁻¹ has negative exponent." },
        { q: "If graph cuts x-axis at (-2,0), (0,0), (3,0), polynomial has ___ zeroes.", options: ["1", "2", "3", "4"], ans: 2, explanation: "Three x-intercepts = 3 zeroes." },
        { q: "If one zero of x² + 3x + k is 2, k equals:", options: ["10", "-10", "5", "-5"], ans: 1, explanation: "4 + 6 + k = 0 ⇒ k = -10." },
        { q: "Parabola y = -2x² + 4x + 1 opens:", options: ["Upward", "Downward", "Left", "Right"], ans: 1, explanation: "Negative leading coefficient a = -2 opens downward." },
        { q: "Zero of linear polynomial ax + b (a ≠ 0) is:", options: ["b/a", "-b/a", "-a/b", "a/b"], ans: 1, explanation: "ax + b = 0 ⇒ x = -b/a." },
        { q: "Zeroes of x² - 9 are:", options: ["3 only", "-3 only", "3 and -3", "9 and -9"], ans: 2, explanation: "(x-3)(x+3) = 0." },
        { q: "If sum = 0 and product = √5, quadratic polynomial is:", options: ["x² + √5", "x² - √5", "x² + √5 x", "√5 x² + 1"], ans: 0, explanation: "x² - 0x + √5." },
        { q: "Both zeroes of x² + 99x + 127 are:", options: ["Positive", "Negative", "One pos, one neg", "Equal"], ans: 1, explanation: "Product +127 (same sign) & Sum -99 ⇒ both negative." },
        { q: "If α, β are zeroes of x² - 1, then α + β is:", options: ["1", "-1", "0", "2"], ans: 2, explanation: "No x term ⇒ b = 0." },
        { q: "For 4x² - 4x + 1, sum and product are:", options: ["1, 1/4", "-1, 1/4", "1/4, 1", "4, 1"], ans: 0, explanation: "-(-4)/4 = 1; c/a = 1/4." },
        { q: "Minimum value of x² + 4x + 9 occurs at vertex where:", options: ["y = 5", "y = 9", "y = 0", "y = -4"], ans: 0, explanation: "(x+2)² + 5 ≥ 5." },
        { q: "If p(2) = 0, then a factor of p(x) is:", options: ["x + 2", "x - 2", "2x", "x - 1/2"], ans: 1, explanation: "Factor theorem: p(k)=0 ⇒ (x-k) divides p(x)." }
      ]
    }
  },

  "c10-math_ch3": {
    chapterNum: 3,
    title: "Pair of Linear Equations in Two Variables",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Two unknown quantities constrained by two simultaneous conditions—like ticket pricing for adults vs children, boat speeds upstream vs downstream, or two-digit reversed numbers—translate directly into a <strong>Pair of Linear Equations in Two Variables</strong>: <code>a₁x + b₁y + c₁ = 0</code> and <code>a₂x + b₂y + c₂ = 0</code>.<br><br>This chapter explores geometric line intersections vs coefficient ratios (Intersecting, Coincident, Parallel), Substitution and Elimination solving methods, and high-yield word problem techniques.",
    learningObjectives: [
      "Identify intersecting (unique), coincident (infinite), and parallel (no solution) line pairs using coefficient ratios.",
      "Classify systems cleanly into Consistent vs Inconsistent.",
      "Solve linear systems graphically, by Substitution, and by Elimination.",
      "Translate real-life word problems (upstream/downstream boats, ages, fractions, 2-digit numbers) into linear pairs."
    ],
    topics: [
      {
        id: "c10m3-t1",
        title: "1. Graphical Behaviour & Coefficient Ratio Conditions",
        subtopics: ["Consistent vs Inconsistent", "Intersecting, Coincident, Parallel Ratios"],
        content: "Comparing ratios of <code>a₁x + b₁y + c₁ = 0</code> and <code>a₂x + b₂y + c₂ = 0</code>:<br>1. <code>a₁/a₂ ≠ b₁/b₂</code> → <strong>Intersecting lines</strong> → Exactly 1 Unique Solution (<strong>Consistent</strong>).<br>2. <code>a₁/a₂ = b₁/b₂ = c₁/c₂</code> → <strong>Coincident (overlapping) lines</strong> → Infinitely many solutions (<strong>Dependent Consistent</strong>).<br>3. <code>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</code> → <strong>Parallel lines</strong> → No Solution (<strong>Inconsistent</strong>)."
      },
      {
        id: "c10m3-t2",
        title: "2. Algebraic Methods: Substitution & Elimination",
        subtopics: ["Substitution Steps", "Elimination Coefficients", "Special Symmetric Equations"],
        content: "• <strong>Substitution:</strong> Express y in terms of x from Eq(1) and substitute into Eq(2) to solve for x, then back-substitute.<br>• <strong>Elimination:</strong> Multiply equations by constants to equalize x or y coefficients, then add/subtract to eliminate one variable.<br>• <strong>Symmetric Cross Equations (e.g., 152x - 378y = -74; -378x + 152y = -604):</strong> Add both equations once and subtract once to get simple <code>x+y</code> and <code>x-y</code> equations immediately!"
      }
    ],
    keyDefinitions: [
      { term: "Consistent System", definition: "Pair of linear equations having at least one solution (unique OR infinitely many)." },
      { term: "Inconsistent System", definition: "Parallel lines pair sharing zero common points (no solution)." }
    ],
    formulasAndEquations: [
      { name: "Consistency Ratio Summary", formula: "Unique: a₁/a₂ ≠ b₁/b₂ | Infinite: a₁/a₂ = b₁/b₂ = c₁/c₂ | None: a₁/a₂ = b₁/b₂ ≠ c₁/c₂", explanation: "Determines number of solutions without graphing.", example: "2x+3y=7 and 4x+6y=10: 2/4 = 3/6 ≠ 7/10 ⇒ Parallel (No Solution)." }
    ],
    importantPoints: [
      "A two-digit number with tens digit x and units digit y is 10x + y; reversed is 10y + x.",
      "Always write constants c₁ and c₂ on the SAME side before comparing ratios!"
    ],
    commonMistakes: [
      { mistake: "Comparing c₁ on LHS with c₂ on RHS flipping sign.", correction: "Shift BOTH constants to LHS (or both to RHS) before checking c₁/c₂." }
    ],
    summary: "Two linear equations graph as intersecting, parallel, or overlapping lines governed cleanly by ratios a₁/a₂, b₁/b₂, and c₁/c₂. Substitution and Elimination solve real-world systems spanning fixed-charge taxis, two-digit reversals, ages, and fractions.",
    quickRevision: [
      "Unique solution: a₁/a₂ ≠ b₁/b₂ | No solution: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Infinite: all equal.",
      "Two-digit number = 10x + y; reversed = 10y + x."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Check whether 5x - 4y + 8 = 0 and 7x + 6y - 9 = 0 intersect, coincide, or run parallel.", a: "a₁/a₂ = 5/7, b₁/b₂ = -4/6 = -2/3. Since 5/7 ≠ -2/3, lines intersect at a unique point (Consistent).", marks: 2 },
        { q: "For what value of k will kx + 3y - (k-3) = 0 and 12x + ky - k = 0 have infinitely many solutions?", a: "k/12 = 3/k = (k-3)/k ⇒ k² = 36 ⇒ k = ±6; checking 3/6 = (6-3)/6 = 1/2 works for k = 6 only.", marks: 3 },
        { q: "For what value of p does 4x + py + 8 = 0 and 2x + 2y + 2 = 0 have a unique solution?", a: "4/2 ≠ p/2 ⇒ p ≠ 4.", marks: 2 },
        { q: "Solve x + y = 14 and x - y = 4 by substitution.", a: "Adding gives 2x = 18 ⇒ x = 9, y = 5.", marks: 2 },
        { q: "Solve 3x - 5y - 4 = 0 and 9x = 2y + 7 by elimination.", a: "Multiply Eq1 by 3: 9x - 15y = 12; Eq2: 9x - 2y = 7. Subtract: -13y = 5 ⇒ y = -5/13, x = 9/13.", marks: 3 },
        { q: "Taxi charges consist of fixed charge plus charge per km. For 10 km ₹105 and 15 km ₹155. Find fixed + rate/km.", a: "x + 10y = 105, x + 15y = 155 ⇒ 5y = 50 ⇒ y = ₹10/km, fixed x = ₹5.", marks: 3 },
        { q: "Sum of digits of a two-digit number is 9; nine times the number equals twice the reversed number. Find it.", a: "x + y = 9; 9(10x+y) = 2(10y+x) ⇒ 88x = 11y ⇒ y = 8x. Thus x=1, y=8 → Number = 18.", marks: 3 },
        { q: "A fraction becomes 9/11 if 2 added to both numerator & denominator; if 3 added it becomes 5/6. Find it.", a: "11x - 9y = -4; 6x - 5y = -3 ⇒ Solving gives x = 7, y = 9 → 7/9.", marks: 3 },
        { q: "5 years hence Jacob's age will be 3x his son; 5 years ago he was 7x. Find present ages.", a: "x + 5 = 3(y + 5); x - 5 = 7(y - 5). Solving: y = 10, x = 40 years.", marks: 3 },
        { q: "Solve 2x + 3y = 11 and 2x - 4y = -24, hence find m for y = mx + 3.", a: "Subtract: 7y = 35 ⇒ y = 5, x = -2. Then 5 = -2m + 3 ⇒ m = -1.", marks: 3 },
        { q: "Find k for which 3x + y = 1 and (2k-1)x + (k-1)y = 2k + 1 have NO solution.", a: "3/(2k-1) = 1/(k-1) ≠ 1/(2k+1) ⇒ 3k - 3 = 2k - 1 ⇒ k = 2.", marks: 3 },
        { q: "Larger of two supplementary angles exceeds smaller by 18°. Find them.", a: "x + y = 180, x - y = 18 ⇒ x = 99°, y = 81°.", marks: 2 },
        { q: "Meena withdrew ₹2000 in ₹50 and ₹100 notes totalling 25 notes. Count each.", a: "x + y = 25; 50x + 100y = 2000 ⇒ x + 2y = 40 ⇒ y = 15 (₹100 notes), x = 10 (₹50 notes).", marks: 3 },
        { q: "Half perimeter of rectangular garden whose length is 4 m more than width is 36 m. Find dimensions.", a: "l + w = 36, l - w = 4 ⇒ l = 20 m, w = 16 m.", marks: 2 },
        { q: "Find vertices of triangle formed by x - y + 1 = 0, 3x + 2y - 12 = 0, and x-axis.", a: "(-1, 0), (4, 0), and (2, 3).", marks: 3 },
        { q: "Solve 152x - 378y = -74 and -378x + 152y = -604.", a: "Add: -226(x+y) = -678 ⇒ x+y = 3. Subtract: 530(x-y) = 530 ⇒ x-y = 1 ⇒ x = 2, y = 1.", marks: 3 },
        { q: "Given 2x + 3y - 8 = 0, write one intersecting, one parallel, and one coincident line.", a: "Intersecting: 3x+2y-7=0; Parallel: 2x+3y-12=0; Coincident: 4x+6y-16=0.", marks: 3 },
        { q: "Check consistency of 3/2 x + 5/3 y = 7 and 9x - 10y = 14.", a: "(3/2)/9 = 1/6 ≠ (5/3)/(-10) = -1/6 ⇒ Intersecting (Consistent).", marks: 2 },
        { q: "Students stand in rows: +3 per row gives 1 fewer row; -3 per row gives 2 more rows. Find total students.", a: "(r-1)(s+3)=rs ⇒ 3r - s = 3; (r+2)(s-3)=rs ⇒ -3r + 2s = 6 ⇒ s = 9, r = 4 ⇒ 36 students.", marks: 3 },
        { q: "In cyclic quadrilateral ABCD, ∠A=4y+20, ∠B=3y-5, ∠C=-4x, ∠D=-7x+5. Find angles.", a: "Opposite angles sum 180°: solving gives x = -15, y = 25 ⇒ ∠A=120°, ∠B=70°, ∠C=60°, ∠D=110°.", marks: 3 },
        { q: "Solve ax + by = a - b and bx - ay = a + b.", a: "Multiply first by a, second by b and add: (a²+b²)x = a²+b² ⇒ x = 1, y = -1.", marks: 3 },
        { q: "What does graphical parallel lines mean for solutions?", a: "Zero common points—inconsistent system with no solution.", marks: 1 },
        { q: "If x=a, y=b solves x - y = 2 and x + y = 4, find a and b.", a: "a = 3, b = 1.", marks: 1 },
        { q: "Write standard general form of pair of linear equations in two variables.", a: "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 where a₁²+b₁²≠0, a₂²+b₂²≠0.", marks: 1 },
        { q: "When a library charges fixed fee for first 3 days plus daily extra: Saritha paid ₹27 (7 days), Susy ₹21 (5 days).", a: "x + 4y = 27; x + 2y = 21 ⇒ 2y = 6 ⇒ y = ₹3/day, fixed x = ₹15.", marks: 3 }
      ],
      mcqs: [
        { q: "Lines 6x - 3y + 10 = 0 and 2x - y + 9 = 0 are:", options: ["Intersecting", "Coincident", "Parallel", "Perpendicular"], ans: 2, explanation: "6/2 = -3/-1 = 3 ≠ 10/9 ⇒ Parallel." },
        { q: "A pair of linear equations is CONSISTENT if the lines are:", options: ["Parallel", "Intersecting or Coincident", "Always vertical", "Skew"], ans: 1, explanation: "At least one solution exists." },
        { q: "Value of k for which kx + 2y = 5 and 3x + y = 1 have unique solution is:", options: ["k = 6", "k ≠ 6", "k = 3", "k = 0"], ans: 1, explanation: "k/3 ≠ 2/1 ⇒ k ≠ 6." },
        { q: "Value of c for which cx - y = 2 and 6x - 2y = 3 have infinitely many solutions:", options: ["c = 3", "c = -3", "c = 6", "No value exists"], ans: 3, explanation: "-1/-2 = 1/2 ≠ 2/3, so c/6 cannot match 2/3 AND 1/2 simultaneously!" },
        { q: "Graph of x = 4 is a straight line parallel to:", options: ["x-axis", "y-axis", "Line x=y", "Origin"], ans: 1, explanation: "x=4 runs vertically parallel to y-axis." },
        { q: "Number of solutions of 2x + 3y = 7 and 4x + 6y = 14 is:", options: ["Zero", "One", "Two", "Infinitely many"], ans: 3, explanation: "2/4 = 3/6 = 7/14 = 1/2 (Coincident)." },
        { q: "Solution of x + y = 10 and x - y = 2 is:", options: ["x=6, y=4", "x=4, y=6", "x=8, y=2", "x=5, y=5"], ans: 0, explanation: "Add: 2x = 12 ⇒ x=6, y=4." },
        { q: "Lines x = a and y = b intersect at:", options: ["(b, a)", "(a, b)", "(0, a)", "(b, 0)"], ans: 1, explanation: "x equals a and y equals b at (a, b)." },
        { q: "Two-digit number with tens digit x and units digit y is:", options: ["xy", "10y + x", "10x + y", "x + y"], ans: 2, explanation: "Place value 10x + y." },
        { q: "Sum of two numbers is 27 and difference is 5; larger number is:", options: ["11", "16", "22", "14"], ans: 1, explanation: "(27 + 5)/2 = 16." },
        { q: "Point (3, 4) lies on 3y = ax + 7; value of a is:", options: ["5/3", "3/5", "2", "1"], ans: 0, explanation: "12 = 3a + 7 ⇒ 3a = 5 ⇒ a = 5/3." },
        { q: "System 3x + 2y = 5 and 2x - 3y = 7 is:", options: ["Inconsistent", "Consistent with unique solution", "Coincident", "Undefined"], ans: 1, explanation: "3/2 ≠ -2/3." },
        { q: "If lines 3x + 2ky = 2 and 2x + 5y + 1 = 0 are parallel, k =", options: ["-5/4", "15/4", "2/5", "3/2"], ans: 1, explanation: "3/2 = 2k/5 ⇒ 4k = 15 ⇒ k = 15/4." },
        { q: "Area bounded by x = 0, y = 0, and 3x + 4y = 12 is:", options: ["12 sq u", "6 sq u", "24 sq u", "4 sq u"], ans: 1, explanation: "Right triangle with intercepts 4 and 3: ½×4×3 = 6." },
        { q: "If 217x + 131y = 913 and 131x + 217y = 827, then x + y =", options: ["5", "6", "7", "8"], ans: 0, explanation: "Adding gives 348(x+y) = 1740 ⇒ x+y = 5." },
        { q: "Two numbers in ratio 5:6 lose ratio to 4:5 when 8 subtracted. Larger number is:", options: ["40", "48", "32", "54"], ans: 1, explanation: "Unit difference = 8 ⇒ 6×8 = 48." },
        { q: "If x=2, y=3 satisfies 2x + y = k, k equals:", options: ["5", "7", "8", "12"], ans: 1, explanation: "4 + 3 = 7." },
        { q: "Which ordered pair lies on y = 2x - 3?", options: ["(1, 1)", "(2, 1)", "(0, 3)", "(3, 0)"], ans: 1, explanation: "2(2) - 3 = 1." },
        { q: "Graph of x + y = 0 passes through:", options: ["(1, 1)", "Origin (0, 0)", "(0, 1)", "(1, 0)"], ans: 1, explanation: "0 + 0 = 0." },
        { q: "If 17x - 19y = 53 and 19x - 17y = 55, value of x + y is:", options: ["1", "-1", "2", "3"], ans: 0, explanation: "Subtracting: -2x - 2y = -2 ⇒ x + y = 1." },
        { q: "An inconsistent pair of linear equations shows graphically as:", options: ["Intersecting lines", "Parallel lines", "Overlapping lines", "Curves"], ans: 1, explanation: "Parallel lines never meet." },
        { q: "Age problem: Father is 3x son now; after 12 yrs he is 2x son. Son's age now:", options: ["10", "12", "14", "16"], ans: 1, explanation: "3y + 12 = 2(y + 12) ⇒ y = 12." },
        { q: "If x/2 + y/3 = 2 and x - y = 1, x equals:", options: ["1", "2", "14/5", "3"], ans: 2, explanation: "3x + 2(x-1) = 12 ⇒ 5x = 14 ⇒ x = 14/5." },
        { q: "Condition a₁/a₂ = b₁/b₂ ≠ c₁/c₂ indicates:", options: ["Unique solution", "Infinite solutions", "No solution", "Equal intercepts"], ans: 2, explanation: "Parallel lines have identical slope but different intercepts." },
        { q: "Every solution (x, y) of a linear equation represents:", options: ["A point ON its graph line", "Origin only", "Slope", "A triangle"], ans: 0, explanation: "Coordinate geometry correspondence." }
      ]
    }
  },

  "c10-math_ch4": {
    chapterNum: 4,
    title: "Quadratic Equations",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Whenever an unknown quantity multiplies by itself—such as optimizing garden areas, finding speeds of late trains, or computing projectile flight times—you obtain a second-degree equation <code>ax² + bx + c = 0 (a ≠ 0)</code> called a <strong>Quadratic Equation</strong>.<br><br>This essential algebra chapter covers standard form checks, middle-term splitting factorisation, the universal <strong>Quadratic Formula (Sridharacharya Formula)</strong>, and using the <strong>Discriminant (D = b² - 4ac)</strong> to classify roots cleanly as real distinct, real equal, or non-real.",
    learningObjectives: [
      "Identify quadratic equations by expanding and checking highest power equals 2 (a ≠ 0).",
      "Solve quadratic equations accurately by factorisation (splitting the middle term).",
      "Apply Quadratic Formula x = (-b ± √D) / 2a reliably including surd and fractional coefficients.",
      "Determine nature of roots via Discriminant D = b² - 4ac and solve parameter-k equal-root problems.",
      "Solve word problems involving train speed/time, pipe rates, consecutive integers, and right triangles."
    ],
    topics: [
      {
        id: "c10m4-t1",
        title: "1. Standard Form, Factorisation & Quadratic Formula",
        subtopics: ["Standard Form ax²+bx+c=0", "Splitting Middle Term", "Quadratic Formula"],
        content: "<strong>Standard Form:</strong> <code>ax² + bx + c = 0</code> where a, b, c ∈ ℝ and <code>a ≠ 0</code>.<br>• <em>Factorisation:</em> Split middle term <code>bx</code> into <code>mx + nx</code> such that <code>m + n = b</code> and <code>m × n = a × c</code>. Example: <code>2x² - 5x + 3 = 0</code> → split -5x into -2x - 3x → <code>(2x - 3)(x - 1) = 0</code> → <code>x = 3/2, 1</code>.<br>• <em>Quadratic Formula:</em> <code>x = [ -b ± √(b² - 4ac) ] / 2a</code> works universally whenever real roots exist (<code>b² - 4ac ≥ 0</code>)."
      },
      {
        id: "c10m4-t2",
        title: "2. Discriminant & Nature of Roots",
        subtopics: ["D > 0 (Two Distinct Real)", "D = 0 (Two Equal Real)", "D < 0 (No Real Roots)"],
        content: "The expression <strong>D = b² - 4ac</strong> is called the <strong>Discriminant</strong>:<br>1. <code>D &gt; 0</code> → Two distinct real roots.<br>2. <code>D = 0</code> → Two equal real roots (<code>x = -b/2a, -b/2a</code>).<br>3. <code>D &lt; 0</code> → No real roots.<br><em>Exam Favourite:</em> For <code>kx(x - 2) + 6 = 0</code> to have two equal roots → <code>kx² - 2kx + 6 = 0</code> → set <code>D = (-2k)² - 4(k)(6) = 4k² - 24k = 0</code> → <code>k = 6</code> (reject <code>k = 0</code> because x² disappears!)."
      }
    ],
    keyDefinitions: [
      { term: "Quadratic Equation", definition: "Second-degree polynomial equation ax² + bx + c = 0 with leading coefficient a ≠ 0." },
      { term: "Discriminant (D)", definition: "Value D = b² - 4ac governing whether roots are distinct, equal, or imaginary." }
    ],
    formulasAndEquations: [
      { name: "Quadratic (Sridharacharya) Formula", formula: "x = ( -b ± √(b² - 4ac) ) / (2a)", explanation: "Discriminant D = b² - 4ac.", example: "x² - 7x + 12 = 0 ⇒ D = 49 - 48 = 1 ⇒ x = (7 ± 1)/2 = 4, 3." },
      { name: "Equal Roots Condition", formula: "b² - 4ac = 0  (with a ≠ 0)", explanation: "Always verify leading coefficient a ≠ 0!", example: "2x² + kx + 3 = 0 ⇒ k² - 24 = 0 ⇒ k = ±2√6." }
    ],
    importantPoints: [
      "Always discard k = 0 if k sits in the x² coefficient during equal-root questions!",
      "Discard negative values when solving physical quantities like age, speed, or rectangle length.",
      "Time difference equation pattern: t_slow - t_fast = D/v - D/(v + Δv) = Δt."
    ],
    commonMistakes: [
      { mistake: "Accepting k = 0 in kx² - 2kx + 6 = 0 for equal roots.", correction: "If k=0, x² vanishes and 6=0 becomes false! Only k=6 is valid." },
      { mistake: "Forgetting 2a divides BOTH -b and ±√D.", correction: "Place entire numerator (-b ± √D) over 2a." }
    ],
    summary: "Quadratic equations ax² + bx + c = 0 (a ≠ 0) solve cleanly via middle-term splitting or Sridharacharya's formula (-b ± √D)/2a. The discriminant D = b² - 4ac instantly determines whether roots are distinct (D > 0), equal (D = 0), or non-real (D < 0), resolving speed-time, pipe-rate, and geometric word problems.",
    quickRevision: [
      "D = b² - 4ac | D > 0 (2 distinct real), D = 0 (equal real), D < 0 (no real).",
      "x = (-b ± √D) / 2a.",
      "Verify a ≠ 0 before confirming equal-root parameters."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Check whether (x - 2)² + 1 = 2x - 3 is a quadratic equation.", a: "x² - 4x + 5 = 2x - 3 ⇒ x² - 6x + 8 = 0. Since degree is 2 (a=1≠0), YES it is quadratic.", marks: 2 },
        { q: "Solve 2x² + x - 6 = 0 by factorisation.", a: "2x² + 4x - 3x - 6 = (2x-3)(x+2) = 0 ⇒ x = 3/2, -2.", marks: 2 },
        { q: "Solve √2 x² + 7x + 5√2 = 0 by factorisation.", a: "Split 7x = 2x + 5x: √2 x(x + √2) + 5(x + √2) = 0 ⇒ x = -√2, -5/√2.", marks: 3 },
        { q: "Solve 100x² - 20x + 1 = 0 by factorisation.", a: "(10x - 1)² = 0 ⇒ x = 1/10, 1/10 (equal roots).", marks: 2 },
        { q: "Find two consecutive positive integers whose squares sum to 365.", a: "x² + (x+1)² = 365 ⇒ x² + x - 182 = 0 ⇒ (x+14)(x-13)=0 ⇒ 13 and 14.", marks: 3 },
        { q: "Altitude of a right triangle is 7 cm less than base; hypotenuse is 13 cm. Find other two sides.", a: "x² + (x-7)² = 169 ⇒ x² - 7x - 60 = 0 ⇒ x = 12 cm, altitude = 5 cm.", marks: 3 },
        { q: "Solve 1/(x+4) - 1/(x-7) = 11/30 (x ≠ -4, 7).", a: "-11 / [(x+4)(x-7)] = 11/30 ⇒ x² - 3x - 28 = -30 ⇒ x² - 3x + 2 = 0 ⇒ x = 1, 2.", marks: 3 },
        { q: "Find nature of roots of 2x² - 6x + 3 = 0 and solve if real.", a: "D = 36 - 24 = 12 > 0 (two distinct real). x = (6 ± 2√3)/4 = (3 ± √3)/2.", marks: 3 },
        { q: "Find value(s) of k so kx(x - 2) + 6 = 0 has two equal roots.", a: "kx² - 2kx + 6 = 0. D = 4k² - 24k = 0 ⇒ k = 6 (reject k=0 since a≠0).", marks: 3 },
        { q: "A train travels 360 km at uniform speed; +5 km/h cuts time by 1 hour. Find speed.", a: "360/v - 360/(v+5) = 1 ⇒ v² + 5v - 1800 = 0 ⇒ (v+45)(v-40) = 0 ⇒ v = 40 km/h.", marks: 4 },
        { q: "Two water taps together fill a tank in 9⅜ hrs (75/8 hrs). Larger tap takes 10 hrs less than smaller. Find individual times.", a: "1/x + 1/(x-10) = 8/75 ⇒ 4x² - 115x + 375 = 0 ⇒ x = 25 hrs (smaller), 15 hrs (larger).", marks: 4 },
        { q: "Motorboat speed in still water is 18 km/h; takes 1 hr longer going 24 km upstream than downstream. Find stream speed.", a: "24/(18-x) - 24/(18+x) = 1 ⇒ x² + 48x - 324 = 0 ⇒ x = 6 km/h.", marks: 4 },
        { q: "Is it possible to design a rectangular mango grove of length twice breadth and area 800 m²?", a: "(2b)(b) = 800 ⇒ b² = 400 ⇒ b = 20 m, l = 40 m. Yes!", marks: 2 },
        { q: "Sum of ages of two friends is 20 yrs; 4 yrs ago product of ages was 48. Is this possible?", a: "(x-4)(16-x) = 48 ⇒ x² - 20x + 112 = 0. D = 400 - 448 = -48 < 0 → Not possible!", marks: 3 },
        { q: "Solve 3x² - 4√3 x + 4 = 0 using quadratic formula.", a: "D = 48 - 48 = 0 ⇒ x = 4√3 / 6 = 2/√3, 2/√3.", marks: 2 },
        { q: "Find k so 2x² + kx + 3 = 0 has equal real roots.", a: "k² - 24 = 0 ⇒ k = ±2√6.", marks: 2 },
        { q: "Sum of reciprocals of Rehman's ages 3 years ago and 5 years hence is 1/3. Find present age.", a: "1/(x-3) + 1/(x+5) = 1/3 ⇒ x² - 4x - 21 = 0 ⇒ x = 7 years.", marks: 3 },
        { q: "Find two numbers whose sum is 27 and product is 182.", a: "x(27-x) = 182 ⇒ x² - 27x + 182 = 0 ⇒ 13 and 14.", marks: 2 },
        { q: "Flight of 600 km slowed down by 200 km/h adding 30 min (1/2 hr). Find original duration.", a: "600/(v-200) - 600/v = 1/2 ⇒ v = 600 km/h ⇒ Duration = 1 hour.", marks: 4 },
        { q: "If -5 is a root of 2x² + px - 15 = 0 and p(x² + x) + k = 0 has equal roots, find k.", a: "50 - 5p - 15 = 0 ⇒ p = 7. Then 7x² + 7x + k = 0 ⇒ 49 - 28k = 0 ⇒ k = 7/4.", marks: 3 },
        { q: "Show (x² + 1)² - x² = 0 has NO real roots.", a: "x⁴ + x² + 1 = 0; t² + t + 1 = 0 has D = -3 < 0, plus x⁴+x²+1 ≥ 1 always!", marks: 2 },
        { q: "Solve 1/x - 1/(x-2) = 3.", a: "-2 / [x(x-2)] = 3 ⇒ 3x² - 6x + 2 = 0 ⇒ x = (3 ± √3)/3.", marks: 3 },
        { q: "Diagonal of rectangular field is 60 m more than shorter side; longer side is 30 m more than shorter. Find sides.", a: "(x+60)² = x² + (x+30)² ⇒ x² - 60x - 2700 = 0 ⇒ x = 90 m, length = 120 m.", marks: 3 },
        { q: "Check whether x(x+1) + 8 = (x+2)(x-2) is quadratic.", a: "x² + x + 8 = x² - 4 ⇒ x + 12 = 0 (linear, NOT quadratic).", marks: 1 },
        { q: "Difference of squares of two numbers is 180; square of smaller is 8x larger. Find numbers.", a: "x² - 8x - 180 = 0 ⇒ x = 18; smaller = ±12.", marks: 3 }
      ],
      mcqs: [
        { q: "Which of the following is NOT a quadratic equation?", options: ["(x-2)² = 2x - 3", "x² + 3x = (-1)(x - 3) - x²", "x² + 2x + 1 = x(x - 5)", "(x+1)² = 2(x-3)"], ans: 2, explanation: "In x² + 2x + 1 = x² - 5x, the x² terms cancel completely leaving 7x + 1 = 0 (linear)." },
        { q: "Equation 2x² - √5 x + 1 = 0 has:", options: ["Two distinct real roots", "Two equal real roots", "No real roots", "More than 2 roots"], ans: 2, explanation: "D = 5 - 8 = -3 < 0 ⇒ No real roots." },
        { q: "Roots of x² - 3x - 10 = 0 are:", options: ["5, -2", "-5, 2", "5, 2", "-5, -2"], ans: 0, explanation: "(x-5)(x+2) = 0." },
        { q: "Value(s) of k for which 2x² + kx + 2 = 0 has equal real roots:", options: ["4 only", "-4 only", "±4", "0"], ans: 2, explanation: "k² - 16 = 0 ⇒ k = ±4." },
        { q: "Discriminant of 3x² - 2x + 1/3 = 0 is:", options: ["1", "0", "-1", "4"], ans: 1, explanation: "4 - 4(3)(1/3) = 0." },
        { q: "If 1/2 is a root of x² + kx - 5/4 = 0, then k equals:", options: ["2", "-2", "1/4", "1/2"], ans: 0, explanation: "1/4 + k/2 - 5/4 = 0 ⇒ k/2 = 1 ⇒ k = 2." },
        { q: "Which equation has 2 as a root?", options: ["x² - 4x + 5 = 0", "x² + 3x - 12 = 0", "2x² - 7x + 6 = 0", "3x² - 6x - 2 = 0"], ans: 2, explanation: "2(4) - 14 + 6 = 0." },
        { q: "Equal roots occur when Discriminant D equals:", options: ["Positive", "Negative", "Zero", "1"], ans: 2, explanation: "b² - 4ac = 0 yields repeated root -b/2a." },
        { q: "If x² + 4x + k = 0 has real & distinct roots, then:", options: ["k < 4", "k > 4", "k = 4", "k ≥ 4"], ans: 0, explanation: "16 - 4k > 0 ⇒ k < 4." },
        { q: "Roots of x² - 0.04 = 0 are:", options: ["±0.2", "±0.02", "0.4", "2"], ans: 0, explanation: "0.2² = 0.04." },
        { q: "Maximum number of roots of a quadratic equation is:", options: ["1", "2", "3", "4"], ans: 1, explanation: "Degree 2 has at most 2 roots." },
        { q: "Quadratic formula is x = (-b ± √(b² - 4ac)) / :", options: ["a", "2a", "4a", "c"], ans: 1, explanation: "Denominator is always 2a." },
        { q: "If px² - 2√5 px + 15 = 0 has two equal roots, p =", options: ["0", "3", "5", "±3"], ans: 1, explanation: "20p² - 60p = 0 ⇒ p=3 (p≠0)." },
        { q: "Sum of a number and its reciprocal is 10/3; number is:", options: ["3 or 1/3", "2 or 1/2", "5 or 1/5", "4"], ans: 0, explanation: "3 + 1/3 = 10/3." },
        { q: "Value of √(6 + √(6 + √(6 + ...))) is:", options: ["4", "3", "-2", "6"], ans: 1, explanation: "x² = 6 + x ⇒ (x-3)(x+2)=0 ⇒ positive root 3." },
        { q: "Condition for no real roots of ax² + bx + c = 0 is:", options: ["b² > 4ac", "b² = 4ac", "b² < 4ac", "b = 0"], ans: 2, explanation: "D < 0 makes square root non-real." },
        { q: "If roots of x² - kx + 9 = 0 are equal and positive, k =", options: ["6", "-6", "±6", "3"], ans: 0, explanation: "k² = 36; positive root ⇒ k/2 > 0 ⇒ k = +6." },
        { q: "Area of rectangle is 528 m²; length is 1 more than twice breadth. Equation:", options: ["2x² + x - 528 = 0", "x² + 2x - 528 = 0", "2x² - x - 528 = 0", "x² - 528 = 0"], ans: 0, explanation: "x(2x+1) = 528." },
        { q: "Product of two consecutive integers is 306; smaller integer is:", options: ["16", "17", "18", "19"], ans: 1, explanation: "17 × 18 = 306." },
        { q: "Roots of 6x² - x - 2 = 0 are:", options: ["2/3, -1/2", "-2/3, 1/2", "3/2, -2", "1/3, -2"], ans: 0, explanation: "(3x-2)(2x+1) = 0." },
        { q: "If 3x² - 5x + 2 = 0 has roots α, β, then α + β =", options: ["5/3", "-5/3", "2/3", "3/5"], ans: 0, explanation: "-(-5)/3 = 5/3." },
        { q: "Which quadratic has sum of roots = 3 and product = -10?", options: ["x² - 3x - 10 = 0", "x² + 3x - 10 = 0", "x² - 10x + 3 = 0", "x² - 3x + 10 = 0"], ans: 0, explanation: "x² - (3)x + (-10) = 0." },
        { q: "Solving (x-3)² = 16 gives x =", options: ["7 only", "-1 only", "7 or -1", "4 or -4"], ans: 2, explanation: "x - 3 = ±4 ⇒ x = 7 or -1." },
        { q: "In standard form ax² + bx + c = 0, which CANNOT be zero?", options: ["a", "b", "c", "b and c"], ans: 0, explanation: "a = 0 collapses equation to linear." },
        { q: "Nature of roots of x² + x + 1 = 0 is:", options: ["Real distinct", "Equal", "No real roots", "Rational"], ans: 2, explanation: "D = 1 - 4 = -3 < 0." }
      ]
    }
  },

  "c10-math_ch5": {
    chapterNum: 5,
    title: "Arithmetic Progressions (AP)",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Patterns adding a constant step—monthly salary increments, stacked logs losing 1 log per row, staircase heights, or savings growing ₹50 every week—form an <strong>Arithmetic Progression (AP)</strong>.<br><br>This chapter derives the general nth term formula <code>aₙ = a + (n - 1)d</code>, nth term from the end, and Gauss's fast sum formula <code>Sₙ = (n/2)[2a + (n - 1)d]</code> alongside real-life word problems.",
    learningObjectives: [
      "Identify whether a given sequence forms an AP by checking constant common difference d = aₙ₊₁ - aₙ.",
      "Compute any nth term from beginning or end using aₙ = a + (n - 1)d.",
      "Calculate sum of first n terms Sₙ using both (n/2)[2a + (n-1)d] and (n/2)(a + l).",
      "Recover aₙ from Sₙ using aₙ = Sₙ - Sₙ₋₁."
    ],
    topics: [
      {
        id: "c10m5-t1",
        title: "1. Common Difference & General nth Term",
        subtopics: ["First term a, Common difference d", "aₙ = a + (n-1)d", "Three Numbers in AP"],
        content: "An AP is <code>a, a+d, a+2d, ...</code> where <strong>common difference d</strong> = <code>a₂ - a₁ = a₃ - a₂</code> (can be positive, negative, or zero!).<br>• <strong>General nth term:</strong> <code>aₙ = a + (n - 1)d</code>.<br>• <strong>nth term from the END:</strong> <code>l - (n - 1)d</code> where l is last term.<br>• <em>Three numbers in AP:</em> choose <code>a - d, a, a + d</code> (sum immediately eliminates d!).<br>• <em>2-digit/3-digit multiples:</em> Find first & last multiples in range, then solve <code>aₙ = l</code> for count <code>n</code>."
      },
      {
        id: "c10m5-t2",
        title: "2. Sum of First n Terms (Sₙ) & Sₙ - Sₙ₋₁ Relation",
        subtopics: ["Sₙ = n/2 [2a + (n-1)d]", "Sₙ = n/2 (a + l)", "Finding aₙ from Sₙ"],
        content: "• <strong>Sum of n terms:</strong> <code>Sₙ = (n / 2) [ 2a + (n - 1)d ]</code> OR <code>Sₙ = (n / 2) (a + l)</code> when last term <code>l</code> is known.<br>• <strong>Special Sum of first n natural numbers:</strong> <code>1 + 2 + ... + n = n(n + 1)/2</code>.<br>• <strong>Recovering nth term from Sₙ:</strong> <code>a₁ = S₁</code>; for <code>n ≥ 2</code>, <code>aₙ = Sₙ - Sₙ₋₁</code>."
      }
    ],
    keyDefinitions: [
      { term: "Arithmetic Progression (AP)", definition: "Sequence where each term after the first adds a fixed constant (common difference d) to the previous." },
      { term: "Common Difference (d)", definition: "Fixed difference aₙ₊₁ - aₙ between consecutive terms (positive, negative, or zero)." }
    ],
    formulasAndEquations: [
      { name: "nth Term Formula", formula: "aₙ = a + (n - 1)d", explanation: "a = first term, d = common difference, n = term position.", example: "AP 2, 7, 12... → a₁₀ = 2 + 9(5) = 47." },
      { name: "Sum of n Terms", formula: "Sₙ = (n/2)[2a + (n-1)d] = (n/2)(a + l)", explanation: "Use second form whenever last term l is given.", example: "First 100 positive integers: (100/2)(1+100) = 5050." },
      { name: "nth Term from Sum", formula: "aₙ = Sₙ - Sₙ₋₁", explanation: "Extracts individual term directly from sum expression.", example: "If Sₙ = 4n - n², a₁ = S₁ = 3, S₂ = 4 → a₂ = 4 - 3 = 1." }
    ],
    importantPoints: [
      "Value of term position n MUST always be a positive integer (1, 2, 3...)—fractional or negative n proves a target number is NOT in the AP.",
      "Always test d = a₂ - a₁ AND a₃ - a₂ before declaring a list an AP.",
      "If 2x, (x+10), (3x+2) are in AP, middle term satisfies 2b = a + c!"
    ],
    commonMistakes: [
      { mistake: "Using aₙ = a + nd instead of a + (n-1)d.", correction: "n-th term adds d only (n - 1) times!" },
      { mistake: "Accepting fractional n = 54.6 as '55th term' when checking membership.", correction: "n MUST be an exact positive whole number." }
    ],
    summary: "Arithmetic Progressions add fixed step d each term, modeled by aₙ = a + (n - 1)d and summed instantly via Sₙ = (n/2)[2a + (n - 1)d] = (n/2)(a + l). Checking whole-number n, applying 2b = a + c for three AP terms, and recovering terms via Sₙ - Sₙ₋₁ solve all counting, stacking, and installment applications.",
    quickRevision: [
      "d = a₂ - a₁; 3 terms in AP: a + c = 2b.",
      "aₙ = a + (n-1)d | From end: l - (n-1)d.",
      "Sₙ = (n/2)[2a + (n-1)d] = (n/2)(a + l).",
      "aₙ = Sₙ - Sₙ₋₁."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Find 30th term of AP: 10, 7, 4, ...", a: "a = 10, d = -3. a₃₀ = 10 + 29(-3) = 10 - 87 = -77.", marks: 2 },
        { q: "Which term of AP: 3, 8, 13, 18, ... is 78?", a: "3 + (n-1)5 = 78 ⇒ 5(n-1) = 75 ⇒ n = 16th term.", marks: 2 },
        { q: "Check whether -150 is a term of AP: 11, 8, 5, 2, ...", a: "11 + (n-1)(-3) = -150 ⇒ -3(n-1) = -161 ⇒ n = 54⅔ (not integer) → No!", marks: 2 },
        { q: "Find 31st term of an AP whose 11th term is 38 and 16th term is 73.", a: "a+10d=38, a+15d=73 ⇒ 5d=35 ⇒ d=7, a=-32. a₃₁ = -32 + 30(7) = 178.", marks: 3 },
        { q: "How many 3-digit numbers are divisible by 7?", a: "First = 105, last = 994. 105 + (n-1)7 = 994 ⇒ 7(n-1) = 889 ⇒ n = 128.", marks: 3 },
        { q: "Find 20th term from the LAST term of AP: 3, 8, 13, ..., 253.", a: "l - (n-1)d = 253 - 19(5) = 253 - 95 = 158.", marks: 2 },
        { q: "For what value of n are nth terms of two APs 63, 65, 67... and 3, 10, 17... equal?", a: "63 + (n-1)2 = 3 + (n-1)7 ⇒ 60 = 5(n-1) ⇒ n = 13.", marks: 3 },
        { q: "Find sum of first 22 terms of AP: 8, 3, -2, ...", a: "a=8, d=-5. S₂₂ = 11[16 + 21(-5)] = 11(-89) = -979.", marks: 2 },
        { q: "How many terms of AP: 9, 17, 25, ... give a sum of 636?", a: "(n/2)[18 + 8(n-1)] = 636 ⇒ 4n² + 5n - 636 = 0 ⇒ n = 12 (reject negative).", marks: 3 },
        { q: "Find sum of odd numbers between 0 and 50.", a: "1, 3, ..., 49 (25 terms). S = (25/2)(1 + 49) = 625.", marks: 2 },
        { q: "200 logs stacked 20 bottom, 19 next, 18 next... Find rows and top-row logs.", a: "(n/2)[40 + (n-1)(-1)] = 200 ⇒ n² - 41n + 400 = 0 ⇒ n=16 (reject 25 since 20-24=-4 logs!). Top row = 20 - 15 = 5 logs.", marks: 4 },
        { q: "If Sₙ = 4n - n², find first term, S₂, second term, 10th term, and nth term.", a: "a₁=S₁=3; S₂=4 ⇒ a₂=1 (d=-2). a₁₀ = 3 + 9(-2) = -15. aₙ = 5 - 2n.", marks: 3 },
        { q: "If p-th term is q and q-th term is p, prove (p+q)-th term is 0.", a: "Subtracting equations gives d = -1, a = p + q - 1 ⇒ a_{p+q} = (p+q-1) + (p+q-1)(-1) = 0.", marks: 3 },
        { q: "Determine AP whose 3rd term is 5 and 7th term is 9.", a: "4d = 4 ⇒ d = 1, a = 3 → 3, 4, 5, 6, ...", marks: 2 },
        { q: "Which term of AP: 121, 117, 113, ... is its first negative term?", a: "121 + (n-1)(-4) < 0 ⇒ 4n > 125 ⇒ n > 31.25 ⇒ 32nd term (-3).", marks: 3 },
        { q: "Find middle term(s) of AP: 7, 13, 19, ..., 241.", a: "7 + (n-1)6 = 241 ⇒ n = 40 (even) → 20th = 121 and 21st = 127.", marks: 3 },
        { q: "If 7 times 7th term equals 11 times 11th term, show 18th term is 0.", a: "7(a+6d) = 11(a+10d) ⇒ 4a + 68d = 0 ⇒ a + 17d = 0 ⇒ a₁₈ = 0.", marks: 3 },
        { q: "Divide 32 into four AP parts such that product of extremes to means is 7:15.", a: "Choose a-3d, a-d, a+d, a+3d ⇒ 4a=32 ⇒ a=8; (64-9d²)/(64-d²) = 7/15 ⇒ d=±2 → 2, 6, 10, 14.", marks: 4 },
        { q: "Find value of x if 2x, x + 10, 3x + 2 are three consecutive AP terms.", a: "2(x + 10) = 2x + 3x + 2 ⇒ 2x + 20 = 5x + 2 ⇒ x = 6.", marks: 2 },
        { q: "Find sum of first 15 multiples of 8.", a: "S₁₅ = (15/2)[16 + 14(8)] = (15/2)(128) = 960.", marks: 2 },
        { q: "Contract penalty starts ₹200 Day 1 rising ₹50/day. Penalty for 30 days delay?", a: "S₃₀ = 15[400 + 29(50)] = 15(1850) = ₹27,750.", marks: 3 },
        { q: "Check if √2, √8, √18, √32... is an AP; write next term.", a: "√2, 2√2, 3√2, 4√2... Yes! d = √2; next = 5√2 = √50.", marks: 2 },
        { q: "First term = 5, last term = 45, sum = 400. Find n and d.", a: "(n/2)(5+45) = 400 ⇒ n = 16. 5 + 15d = 45 ⇒ d = 8/3.", marks: 3 },
        { q: "Potato race: bucket 5 m from 1st potato, potatoes 3 m apart (10 potatoes). Total distance?", a: "2(5 + 8 + 11 + ... 10 terms) = 2 × 5[10 + 27] = 370 m.", marks: 3 },
        { q: "Sum of 4th and 8th terms is 24; sum of 6th and 10th terms is 44. Find AP.", a: "2a+10d=24, 2a+14d=44 ⇒ 4d=20 ⇒ d=5, a=-13 → -13, -8, -3...", marks: 3 }
      ],
      mcqs: [
        { q: "30th term of AP: 10, 7, 4, ... is:", options: ["97", "77", "-77", "-87"], ans: 2, explanation: "10 + 29(-3) = -77." },
        { q: "11th term of AP: -3, -1/2, 2, ... is:", options: ["28", "22", "-38", "-48½"], ans: 1, explanation: "d = 2.5; -3 + 10(2.5) = 22." },
        { q: "In an AP, if d = -4, n = 7, aₙ = 4, then a is:", options: ["6", "7", "20", "28"], ans: 3, explanation: "a + 6(-4) = 4 ⇒ a = 28." },
        { q: "Common difference of AP 1/p, (1-p)/p, (1-2p)/p, ... is:", options: ["p", "-p", "-1", "1"], ans: 2, explanation: "(1-p)/p - 1/p = -p/p = -1." },
        { q: "Sum of first n positive odd integers (1 + 3 + 5 + ... ) is:", options: ["n(n+1)", "n²", "n² + 1", "2n"], ans: 1, explanation: "(n/2)[2 + 2(n-1)] = n²." },
        { q: "Which term of AP 21, 42, 63, 84, ... is 210?", options: ["9th", "10th", "11th", "12th"], ans: 1, explanation: "21 × 10 = 210." },
        { q: "If p-1, p+3, 3p-1 are in AP, value of p is:", options: ["4", "-4", "2", "-2"], ans: 0, explanation: "2(p+3) = (p-1) + (3p-1) ⇒ 2p+6 = 4p-2 ⇒ 2p=8 ⇒ p=4." },
        { q: "Next term of AP √18, √50, √98, ... is:", options: ["√128", "√140", "√162", "√200"], ans: 2, explanation: "3√2, 5√2, 7√2 → next 9√2 = √162." },
        { q: "If nth term of an AP is 2n + 1, sum of first 3 terms is:", options: ["6n+3", "15", "12", "21"], ans: 1, explanation: "3 + 5 + 7 = 15." },
        { q: "Number of 2-digit numbers divisible by 3 is:", options: ["29", "30", "31", "33"], ans: 1, explanation: "12 to 99: (99-12)/3 + 1 = 30." },
        { q: "Sum of first 16 terms of 10, 6, 2, ... is:", options: ["-320", "320", "-352", "-400"], ans: 0, explanation: "8[20 + 15(-4)] = 8(-40) = -320." },
        { q: "If aₙ = 3n + 4, common difference d equals:", options: ["7", "4", "3", "1"], ans: 2, explanation: "Coefficient of n gives d = 3." },
        { q: "If Sₙ = 3n² + 5n, common difference d is:", options: ["3", "5", "6", "8"], ans: 2, explanation: "S₁=8, S₂=22 → a₂=14 → d = 14 - 8 = 6 (twice coeff of n²)." },
        { q: "First negative term of 25, 22, 19, ... is:", options: ["9th", "10th", "11th", "8th"], ans: 1, explanation: "25 - 3(n-1) < 0 ⇒ n > 9.33 ⇒ 10th term (-2)." },
        { q: "20th term from end of 3, 8, 13, ..., 253 is:", options: ["153", "158", "163", "148"], ans: 1, explanation: "253 - 19(5) = 158." },
        { q: "If a=7, d=0, n=100, then a₁₀₀ =", options: ["0", "700", "7", "107"], ans: 2, explanation: "Zero common difference keeps every term 7." },
        { q: "Sum of first 100 natural numbers 1 + 2 + ... + 100 equals:", options: ["5000", "5050", "5500", "10100"], ans: 1, explanation: "100×101/2 = 5050." },
        { q: "If 5 times 5th term equals 8 times 8th term, 13th term is:", options: ["1", "0", "13", "-1"], ans: 1, explanation: "5a+20d = 8a+56d ⇒ 3a+36d=0 ⇒ a+12d=0." },
        { q: "For AP a=3, l=57, n=10, S₁₀ =", options: ["600", "300", "285", "315"], ans: 1, explanation: "5 × (3 + 57) = 300." },
        { q: "Common difference of -5, -1, 3, 7, ... is:", options: ["-4", "4", "-6", "6"], ans: 1, explanation: "-1 - (-5) = +4." },
        { q: "Which list is NOT an AP?", options: ["2, 4, 6, 8", "1, 1, 2, 3, 5", "10, 5, 0, -5", "√3, 2√3, 3√3"], ans: 1, explanation: "Fibonacci 1,1,2,3 has non-constant differences." },
        { q: "Middle term of 6, 13, 20, ..., 216 is:", options: ["104", "111", "118", "97"], ans: 1, explanation: "6 + 7(n-1) = 216 ⇒ n=31; 16th term = 6 + 15(7) = 111." },
        { q: "If a₁₈ - a₁₄ = 32, common difference d =", options: ["4", "8", "-8", "16"], ans: 1, explanation: "4d = 32 ⇒ d = 8." },
        { q: "If k, 2k-1, 2k+1 are in AP, k =", options: ["2", "3", "-3", "6"], ans: 1, explanation: "2(2k-1) = 3k+1 ⇒ 4k-2 = 3k+1 ⇒ k = 3." },
        { q: "Value of a₁₀ - a₅ for AP with d = 6 is:", options: ["6", "15", "30", "36"], ans: 2, explanation: "5d = 5 × 6 = 30." }
      ]
    }
  }
};
