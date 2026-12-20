// Class 9 Science (Code 086) — Chapters 7 to 12 (with NCERT Detailed Notes + NTSE PYQs)
module.exports = {
  "c9-sci_ch7": {
    chapterNum: 7,
    title: "Motion",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "From orbiting planets and rushing trains to electrons inside wires, everything in our universe moves! Yet motion is always <strong>relative</strong>—a train passenger sits motionless beside their friend while speeding past trees outside.<br><br>This foundational Physics kinematics chapter contrasts scalar Distance vs vector Displacement, Speed vs Velocity, Acceleration, graphical interpretation of <strong>Distance–Time</strong> and <strong>Velocity–Time graphs</strong>, mathematical derivations of the three <strong>Equations of Motion</strong>, and Uniform Circular Motion (<code>v = 2πr/t</code>).",
    learningObjectives: [
      "Distinguish scalar Distance from vector Displacement along curved and round-trip paths.",
      "Compute Average Speed (total distance / total time) and Average Velocity cleanly.",
      "Interpret slopes and areas under Distance-Time (s-t) and Velocity-Time (v-t) graphs.",
      "Derive and apply v = u + at, s = ut + ½at², and v² - u² = 2as to uniformly accelerated motion.",
      "Explain why Uniform Circular Motion is an accelerated motion and compute orbital speed v = 2πr / t."
    ],
    topics: [
      {
        id: "c9s7-t1",
        title: "1. Distance, Displacement, Speed, Velocity & Acceleration",
        subtopics: ["Scalar vs Vector", "Round-Trip Zero Displacement", "Average Speed vs Average Velocity", "SI Units & 5/18 Conversion"],
        content: "• <strong>Distance:</strong> Total actual path length covered (scalar, always positive). <strong>Displacement:</strong> Shortest straight-line vector from initial to final position (can be positive, negative, or <strong>ZERO</strong> on returning to start!). Always <code>|Displacement| ≤ Distance</code>.<br>• <strong>Speed (m/s):</strong> Distance/time. Convert km/h to m/s multiplying by <code>5/18</code>! <strong>Average Speed</strong> = <code>Total Distance / Total Time</code> (if equal distances travel at v₁ and v₂, <code>v_avg = 2v₁v₂ / (v₁ + v₂)</code>!).<br>• <strong>Velocity (m/s):</strong> Displacement/time (vector—changes if magnitude OR direction changes). Uniform acceleration: <code>a = (v - u)/t</code> (m/s²)."
      },
      {
        id: "c9s7-t2",
        title: "2. Graphical Motion, Equations of Motion & Circular Motion",
        subtopics: ["s-t Slope = Velocity", "v-t Slope = Acceleration, Area = Displacement", "3 Equations of Motion", "Uniform Circular Motion"],
        content: "• <strong>s–t Graph:</strong> Slope gives speed/velocity. Horizontal line = at rest; straight inclined = uniform velocity; curved = accelerated.<br>• <strong>v–t Graph:</strong> Slope gives <strong>acceleration</strong>; total <strong>Area under v-t curve</strong> equals <strong>displacement</strong>!<br>• <strong>Three Equations of Motion (Constant a):</strong><br>  1. <code>v = u + at</code><br>  2. <code>s = ut + ½at²</code><br>  3. <code>v² - u² = 2as</code><br>• <strong>Uniform Circular Motion:</strong> Constant speed around a circle changes direction continuously at every tangent → <strong>accelerated motion</strong>! Speed: <code>v = 2πr / t</code>."
      }
    ],
    keyDefinitions: [
      { term: "Displacement", definition: "Shortest directed straight-line distance from initial position to final position." },
      { term: "Acceleration (a)", definition: "Rate of change of velocity with time: a = (v - u)/t; negative acceleration opposing motion is Retardation." },
      { term: "Uniform Circular Motion", definition: "Motion of an object along a circular path at constant speed yet continuously varying velocity direction." }
    ],
    formulasAndEquations: [
      { name: "Three Kinematic Equations", formula: "v = u + at  |  s = ut + ½at²  |  v² - u² = 2as", explanation: "Valid strictly for uniform (constant) acceleration.", example: "Train starts rest u=0, reaches 72 km/h (20 m/s) in 5 min (300s) → a = 1/15 m/s², s = 3 km." },
      { name: "Circular Speed", formula: "v = 2πr / t", explanation: "Circumference divided by 1 revolution period t.", example: "r = 42,250 km satellite orbiting in 24 h → v = 3.07 km/s." }
    ],
    visualAids: [
      {
        title: "Kinematics Graphs Decoding Table",
        type: "Graph Guide",
        html: `<table class="notes-data-table"><thead><tr><th>Graph</th><th>Shape</th><th>Slope Meaning</th><th>Area Meaning</th></tr></thead><tbody><tr><td>Distance – Time (s-t)</td><td>Horizontal line</td><td>Zero (Object at rest)</td><td>—</td></tr><tr><td>Distance – Time (s-t)</td><td>Straight diagonal</td><td>Constant Speed (Uniform)</td><td>—</td></tr><tr><td>Velocity – Time (v-t)</td><td>Horizontal line</td><td>Zero Acceleration (Uniform v)</td><td>Rectangle = Displacement (v×t)</td></tr><tr><td>Velocity – Time (v-t)</td><td>Straight upward slope</td><td>Constant Positive Acceleration</td><td>Triangle + Rectangle = Displacement</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Speedometer measures instantaneous speed; Odometer measures total distance travelled.",
      "Multiply km/h by 5/18 to get m/s cleanly (e.g., 36 km/h = 10 m/s; 72 km/h = 20 m/s).",
      "For an object starting from rest, u = 0; stopping with brakes gives v = 0 and negative a."
    ],
    commonMistakes: [
      { mistake: "Averaging two speeds simply as (v₁ + v₂)/2 for equal distances.", correction: "When going distance d at v₁ and returning same d at v₂, v_avg = 2v₁v₂ / (v₁ + v₂)!" },
      { mistake: "Mixing km/h with seconds directly inside v = u + at.", correction: "Convert ALL values to SI (metres and seconds) before plugging in!" }
    ],
    summary: "Kinematics describes motion via path-dependent scalar distance/speed and directed vector displacement/velocity/acceleration. Distance-time and velocity-time graphs extract slopes (velocity, acceleration) and enclosed areas (displacement), while v = u + at, s = ut + ½at², v² - u² = 2as, and circular v = 2πr/t resolve accelerated linear and orbital trajectories.",
    quickRevision: [
      "1 km/h = 5/18 m/s | Displacement ≤ Distance.",
      "v-t Slope = Acceleration | v-t Area = Displacement.",
      "v = u + at | s = ut + ½at² | v² - u² = 2as.",
      "Uniform Circular Motion IS accelerated (direction changes constantly)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Distinguish between Distance and Displacement (3 points).", a: "Distance is total path length, scalar, always positive when moving. Displacement is shortest initial-to-final straight line, vector, can be zero/negative.", marks: 3 },
        { q: "Farmer walks along a 10 m square field boundary in 40 s. Find magnitude of displacement after 2 min 20 s.", a: "140 s = 3.5 rounds → finishes diagonally opposite corner ⇒ Displacement = 10√2 = 14.14 m.", marks: 3 },
        { q: "Under what condition does magnitude of average velocity equal average speed?", a: "Only when the object moves strictly along a straight line in ONE fixed direction without turning back.", marks: 2 },
        { q: "What does the odometer of an automobile measure?", a: "Total distance travelled by the vehicle.", marks: 1 },
        { q: "During an experiment, a spaceship signal takes 5 min to reach ground at c = 3 × 10⁸ m/s. Find distance.", a: "300 s × 3 × 10⁸ = 9 × 10¹⁰ m.", marks: 2 },
        { q: "Bus slows from 80 km/h to 60 km/h in 5 s. Find acceleration.", a: "u=22.22 m/s, v=16.67 m/s ⇒ a = (16.67 - 22.22)/5 = -1.11 m/s².", marks: 2 },
        { q: "Train starting from rest reaches 40 km/h in 10 minutes. Find acceleration.", a: "v = 40×5/18 = 11.11 m/s, t = 600 s ⇒ a = 0.0185 m/s².", marks: 2 },
        { q: "What physical quantity is given by the area under a velocity-time graph?", a: "Total displacement (or distance in uniform one-way motion).", marks: 1 },
        { q: "Brakes applied to a car produce 6 m/s² retardation stopping in 2 s. Find stopping distance.", a: "u = -at = 12 m/s; s = 12(2) + ½(-6)(4) = 12 m.", marks: 3 },
        { q: "Abdul drives to school averaging 20 km/h and returns along same route at 30 km/h. Find total average speed.", a: "2(20)(30)/(20+30) = 1200/50 = 24 km/h.", marks: 3 },
        { q: "Motorboat accelerates from rest on a lake at 3.0 m/s² for 8.0 s. How far does it travel?", a: "s = 0 + ½(3)(64) = 96 m.", marks: 2 },
        { q: "Ball dropped gently from 20 m height accelerates at 10 m/s². With what velocity and when does it hit ground?", a: "v² = 2(10)(20) = 400 ⇒ v = 20 m/s; t = 20/10 = 2 s.", marks: 3 },
        { q: "Why is uniform circular motion called an accelerated motion?", a: "Though speed stays constant, velocity direction continuously changes along circle tangents, producing centripetal acceleration.", marks: 2 },
        { q: "Artificial satellite circles Earth in 42,250 km radius orbit every 24 hours. Find orbital speed.", a: "v = 2×3.14×42250 / 24 = 11,054 km/h ≈ 3.07 km/s.", marks: 2 },
        { q: "Derive first equation of motion v = u + at graphically from v-t plot.", a: "Slope of straight line AB = BD/AD = (v - u)/t = a ⇒ v = u + at.", marks: 3 },
        { q: "Derive s = ut + ½at² graphically from area of trapezium OABC under v-t curve.", a: "Area = Rectangle OADC (u×t) + Triangle ABD (½ t × at) = ut + ½at².", marks: 3 },
        { q: "Convert 54 km/h into m/s and 15 m/s into km/h.", a: "54 × 5/18 = 15 m/s; 15 × 18/5 = 54 km/h.", marks: 2 },
        { q: "What is uniform vs non-uniform acceleration?", a: "Uniform: velocity changes equally in equal time intervals (free fall). Non-uniform: velocity changes unequally (city traffic).", marks: 2 },
        { q: "Draw/describe s-t graph when a body is completely at rest.", a: "Straight line parallel to the horizontal Time axis.", marks: 1 },
        { q: "[NTSE PYQ] Particle moves along semicircular track of radius R from A to opposite B. Ratio of Distance to Displacement?", a: "Distance = πR; Displacement = 2R ⇒ Ratio = π : 2.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Car covers first half of TOTAL TIME at v₁ and second half time at v₂. Average speed?", a: "(v₁ + v₂)/2 (unlike equal distances which yield 2v₁v₂/(v₁+v₂)!).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Ratio of distances fallen in 1st, 2nd, and 3rd seconds from rest (Galileo's odd rule):", a: "s₁=½g(1), s₂-s₁=½g(3), s₃-s₂=½g(5) ⇒ 1 : 3 : 5.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Train 100 m long crosses a 200 m bridge at 54 km/h (15 m/s). Time taken?", a: "Total = 300 m / 15 m/s = 20 seconds.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] A stone thrown vertically up at 5 m/s decelerates at 10 m/s². Max height & rise time?", a: "t = 5/10 = 0.5 s; h = 25/(2×10) = 1.25 m.", marks: 2, tag: "NTSE PYQ" },
        { q: "Can displacement ever be greater than distance travelled?", a: "Never—a straight segment is the shortest path between two points, so |Displacement| ≤ Distance.", marks: 1 }
      ],
      mcqs: [
        { q: "Object travels round a circular track of radius r completing 1 full revolution. Displacement is:", options: ["2πr", "πr", "2r", "Zero"], ans: 3, explanation: "Returns to exact starting point ⇒ zero net displacement." },
        { q: "Area under a Velocity–Time (v–t) graph represents:", options: ["Acceleration", "Displacement", "Force", "Momentum"], ans: 1, explanation: "v × t dimensionally gives displacement." },
        { q: "Slope of a Distance–Time graph indicates:", options: ["Acceleration", "Speed", "Force", "Time"], ans: 1, explanation: "Δs / Δt = Speed." },
        { q: "72 km/h converted to m/s equals:", options: ["15 m/s", "20 m/s", "25 m/s", "10 m/s"], ans: 1, explanation: "72 × 5/18 = 20 m/s." },
        { q: "[NTSE PYQ] Particle covers half circle radius r. Ratio of Distance to Displacement is:", options: ["π : 1", "π : 2", "2 : π", "1 : 1"], ans: 1, explanation: "πr : 2r = π : 2." },
        { q: "If a car goes 40 km/h and returns same route at 60 km/h, average speed is:", options: ["50 km/h", "48 km/h", "45 km/h", "52 km/h"], ans: 1, explanation: "2(40)(60)/(40+60) = 4800/100 = 48 km/h." },
        { q: "In v = u + at, if u = 0 and a = 4 m/s², speed after 5 s is:", options: ["9 m/s", "20 m/s", "50 m/s", "4 m/s"], ans: 1, explanation: "0 + 4×5 = 20 m/s." },
        { q: "Negative acceleration opposing motion is called:", options: ["Gravity", "Retardation (Deceleration)", "Inertia", "Impulse"], ans: 1, explanation: "Velocity drops over time." },
        { q: "Uniform circular motion has constant:", options: ["Velocity", "Acceleration direction", "Speed", "Displacement"], ans: 2, explanation: "Direction continuously changes, speed stays uniform." },
        { q: "[NTSE PYQ] Body dropped from rest accelerates at 10 m/s². Distance covered in 3rd second alone:", options: ["45 m", "25 m", "20 m", "15 m"], ans: 1, explanation: "s₃ - s₂ = ½(10)(9) - ½(10)(4) = 45 - 20 = 25 m." },
        { q: "Slope of Velocity–Time graph measures:", options: ["Displacement", "Acceleration", "Average Speed", "Joule heat"], ans: 1, explanation: "Δv / Δt = Acceleration." },
        { q: "SI unit of acceleration is:", options: ["m/s", "m·s", "m/s²", "km/h"], ans: 2, explanation: "(m/s)/s = m/s²." },
        { q: "Odometer in a dashboard records:", options: ["Speed", "Distance", "RPM", "Fuel"], ans: 1, explanation: "Cumulative distance in kilometres." },
        { q: "When v–t graph is parallel to Time axis, acceleration is:", options: ["Constant positive", "Zero", "Infinite", "Negative"], ans: 1, explanation: "Constant velocity means Δv = 0." },
        { q: "Which quantity is a VECTOR?", options: ["Distance", "Speed", "Mass", "Displacement"], ans: 3, explanation: "Has both magnitude and direction." },
        { q: "Distance covered from rest with a = 2 m/s² in 4 s:", options: ["8 m", "16 m", "32 m", "4 m"], ans: 1, explanation: "½ × 2 × 4² = 16 m." },
        { q: "Suppose a boy enjoys a merry-go-round spinning at fixed 10 m/s; the boy is in:", options: ["Rest", "Uniform velocity", "Accelerated motion", "Zero force"], ans: 2, explanation: "Direction swings continuously → centripetal acceleration." },
        { q: "36 km/h equals how many m/s?", options: ["5", "10", "15", "20"], ans: 1, explanation: "36 × 5/18 = 10 m/s." },
        { q: "[NTSE PYQ] Ratio of average speed to magnitude of average velocity is always:", options: ["< 1", "= 1", "≥ 1", "= 0"], ans: 2, explanation: "Distance ≥ |Displacement| always." },
        { q: "Equations of motion apply strictly when:", options: ["Acceleration is constant", "Acceleration varies randomly", "Speed is zero", "Path is circular"], ans: 0, explanation: "Uniform linear acceleration only." },
        { q: "Car speeds up 18 to 36 km/h in 5 s. Acceleration is:", options: ["1 m/s²", "3.6 m/s²", "2 m/s²", "0.5 m/s²"], ans: 0, explanation: "(10 - 5)/5 = 1 m/s²." },
        { q: "Vertical free-fall acceleration ignores air resistance and equals:", options: ["0 m/s²", "9.8 m/s²", "3×10⁸ m/s²", "1 m/s²"], ans: 1, explanation: "Earth surface gravity g ≈ 9.8 m/s²." },
        { q: "At maximum height of vertically thrown ball, instantaneous velocity is:", options: ["Equal to u", "Zero", "9.8 m/s", "Negative"], ans: 1, explanation: "Pauses momentarily before falling downward." },
        { q: "Which graph cannot exist physically?", options: ["Negative velocity", "Double s–t values at one instant", "Horizontal s–t line", "Upward v–t slope"], ans: 1, explanation: "An object cannot occupy two positions at the exact same time." },
        { q: "[NTSE PYQ] Body covers 3 m East then 4 m North; displacement is:", options: ["7 m", "1 m", "5 m", "3.5 m"], ans: 2, explanation: "√(3² + 4²) = 5 m." }
      ]
    }
  },

  "c9-sci_ch8": {
    chapterNum: 8,
    title: "Force and Laws of Motion",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "For centuries before Galileo, people believed objects naturally stop unless continually pushed. Galileo proved friction hides the truth—objects move forever unless an unbalanced external force alters them! Sir Isaac Newton refined Galileo's insights into his three immortal <strong>Laws of Motion</strong>.<br><br>This chapter distinguishes Balanced vs Unbalanced forces, <strong>Inertia & Mass</strong> (1st Law), <strong>Momentum & Force</strong> (<code>F = ma</code>, 2nd Law explaining cricket catchers pulling hands back and seatbelts), and <strong>Action–Reaction Pairs</strong> (3rd Law explaining walking, rocket thrust, and rifle recoil).",
    learningObjectives: [
      "Distinguish balanced forces (zero net force, deformation possible) from unbalanced forces causing motion changes.",
      "State Newton's First Law (Law of Inertia) and explain inertia of rest, motion, and direction with mass relation.",
      "Derive F = ma from rate of change of momentum (2nd Law) and define 1 Newton.",
      "Apply Newton's Third Law (equal opposite action-reaction on TWO different bodies) to gun recoil & rockets."
    ],
    topics: [
      {
        id: "c9s8-t1",
        title: "1. Balanced/Unbalanced Forces & Newton's First Law (Inertia)",
        subtopics: ["Galileo's Inclined Plane", "Mass Measures Inertia", "Bus Passenger Jerks & Tree Shaking"],
        content: "• <strong>Balanced Forces</strong> sum to zero net force—cannot alter speed/direction (yet can squeeze a balloon!). <strong>Unbalanced Forces</strong> produce acceleration.<br>• <strong>Newton's First Law (Law of Inertia):</strong> Every body continues in its state of rest or uniform straight-line motion unless compelled by an external unbalanced force.<br>• <strong>Inertia</strong> is the natural resistance to velocity change; <strong>Mass is the quantitative measure of inertia</strong> (heavier stone has far more inertia than a football!). Examples: jerking backward when a bus starts suddenly (inertia of rest), lurching forward when brakes slam (inertia of motion, prevented by seatbelts!), beating a carpet dust falls due to rest inertia, bottom carrom coin shoots out while stack drops straight down."
      },
      {
        id: "c9s8-t2",
        title: "2. Second & Third Laws of Motion (F = ma & Recoil)",
        subtopics: ["Momentum p = mv", "Deriving F = m(v-u)/t = ma", "1 Newton", "Action-Reaction on Two Bodies"],
        content: "• <strong>Momentum (p = m × v):</strong> Quantity of motion (SI unit: <strong>kg·m/s</strong>). Both a slow heavy truck and a fast light bullet carry dangerous momentum!<br>• <strong>Newton's Second Law:</strong> Rate of change of momentum is directly proportional to applied unbalanced force in force direction:<br><code>F = Δp / t = (mv - mu) / t = m(v - u)/t = m × a</code> (SI unit: <strong>Newton N = 1 kg·m/s²</strong>).<br><em>Impulse cushioning:</em> A fielder lowers hands while catching a fast cricket ball to increase time <code>t</code>, slashing force <code>F = Δp/t</code> cleanly! Same logic governs high-jump sand/foam cushions and karate tiles.<br>• <strong>Newton's Third Law:</strong> To every action there is an equal and opposite reaction acting simultaneously on <strong>two DIFFERENT bodies</strong> (that's why they do NOT cancel each other!). Examples: gun recoil, walking forward pushing Earth back, swimmer pushing water back, escaping rocket exhaust lifting rocket."
      }
    ],
    keyDefinitions: [
      { term: "Inertia", definition: "Inherent property of matter resisting any change in its state of rest or uniform motion; measured by mass." },
      { term: "Momentum (p)", definition: "Product of mass and velocity (p = mv); vector quantity in kg·m/s." },
      { term: "1 Newton (1 N)", definition: "Force producing 1 m/s² acceleration in a 1 kg mass." }
    ],
    formulasAndEquations: [
      { name: "Momentum & Force", formula: "p = m·v   |   F = (mv - mu)/t = m·a", explanation: "1 N = 1 kg·m/s² = 10⁵ dynes (CGS).", example: "m=5 kg accelerated 2→7 m/s in 2 s: F = 5(5)/2 = 12.5 N." },
      { name: "Recoil Velocity (3rd Law Momentum Balance)", formula: "m_bullet · v_bullet + M_gun · V_recoil = 0", explanation: "Total momentum before firing equals total after.", example: "20 g bullet at 150 m/s from 2 kg pistol ⇒ V = -(0.02×150)/2 = -1.5 m/s." }
    ],
    importantPoints: [
      "Action and reaction are ALWAYS equal in magnitude, opposite in direction, and act on TWO SEPARATE bodies.",
      "When a horse pulls a cart forward, it pushes Earth backward; cart moves because horse's push against ground exceeds cart friction.",
      "Zero external force means zero acceleration—velocity stays constant (need not be zero!)."
    ],
    commonMistakes: [
      { mistake: "Thinking Action and Reaction cancel out to zero because F_AB = -F_BA.", correction: "They act on DIFFERENT bodies (you vs Earth, bullet vs gun), so each body accelerates independently!" },
      { mistake: "Forgetting to convert grams to kilograms before applying F = ma or p = mv.", correction: "Convert 20 g → 0.02 kg!" }
    ],
    summary: "Newton's three laws connect force cleanly to motion: the First Law defines Inertia proportional to mass; the Second Law equates force to momentum-change rate (F = ma), explaining impulse cushioning in cricket and airbags; and the Third Law links equal opposite action-reaction pairs acting across distinct interacting bodies.",
    quickRevision: [
      "Mass = quantitative measure of inertia.",
      "p = mv (kg·m/s) | F = ma (Newton = kg·m/s²).",
      "Catching cricket ball pulls hands back to maximize t and minimize F.",
      "Action & Reaction NEVER act on the same object."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Which has more inertia: (a) rubber ball vs stone of same size, (b) bicycle vs train, (c) five-rupee coin vs one-rupee coin?", a: "(a) Stone, (b) Train, (c) Five-rupee coin—because inertia increases directly with mass.", marks: 2 },
        { q: "Explain why some leaves may get detached from a tree if we vigorously shake its branch.", a: "Branch moves suddenly into motion while leaves tend to remain at rest due to inertia of rest, snapping weak petioles.", marks: 2 },
        { q: "Why do you fall forward when a moving bus brakes suddenly and backward when it accelerates from rest?", a: "Lower feet stop/start with bus floor while upper body retains forward velocity (inertia of motion) or stationary rest (inertia of rest).", marks: 2 },
        { q: "If action is always equal to reaction, explain how a horse can pull a cart.", a: "Horse hooves push Earth backward (Action); Earth pushes horse forward (Reaction). Cart moves because Earth's forward push exceeds wheel/axle friction—and action/reaction act on DIFFERENT objects.", marks: 3 },
        { q: "Why is it difficult for a fireman to hold a hose ejecting huge volumes of water at high velocity?", a: "Water shooting forward exerts an equal high-momentum backward reaction thrust on the hosepipe (3rd Law).", marks: 2 },
        { q: "From a rifle of mass 4 kg, a 50 g bullet fires at 35 m/s. Calculate rifle recoil velocity.", a: "0.05 × 35 + 4 × V = 0 ⇒ V = -1.75 / 4 = -0.4375 m/s backward.", marks: 2 },
        { q: "Why does a fielder pull his hands gradually backward while catching a fast cricket ball?", a: "Increasing stopping time 't' reduces rate of change of momentum F = m(v-u)/t, hurting hands far less.", marks: 2 },
        { q: "Constant force acts on 5 kg object for 2 s boosting velocity 3 m/s to 7 m/s. Find force and final velocity if applied 5 s.", a: "F = 5(7-3)/2 = 10 N. At 5 s: v = 3 + 2(5) = 13 m/s.", marks: 3 },
        { q: "Which needs greater force: accelerating 2 kg mass at 5 m/s² or 4 kg mass at 2 m/s²?", a: "F₁ = 2×5 = 10 N; F₂ = 4×2 = 8 N ⇒ 2 kg at 5 m/s² requires more.", marks: 2 },
        { q: "1200 kg motorcar accelerates uniformly along straight road when pushed by 2 vs 3 persons. Calculate acceleration by third person.", a: "1 person overcomes friction; 3rd person provides net push F → a = F/m (NCERT standard).", marks: 2 },
        { q: "8000 kg engine pulls 5 wagons of 2000 kg each along horizontal track; engine exerts 40,000 N and track friction is 5000 N. Find net accelerating force and acceleration.", a: "Net force = 40,000 - 5,000 = 35,000 N. Total mass = 8000 + 10000 = 18000 kg (or wagons only 10000) ⇒ a = 35000/18000 = 1.94 m/s².", marks: 3 },
        { q: "1500 kg car moving at 36 km/h stops cleanly; calculate force if stopped in 4 s.", a: "u=10 m/s ⇒ F = 1500(0 - 10)/4 = -3750 N opposing motion.", marks: 2 },
        { q: "Stone of 1 kg thrown at 20 m/s over frozen lake slides 50 m before stopping. Find friction force.", a: "a = (0 - 400)/100 = -4 m/s² ⇒ F = 1 × (-4) = -4 N.", marks: 3 },
        { q: "How does a carpet beat dust particles clean?", a: "Stick sets carpet fibres moving sharply while heavy dust particles stay momentarily at rest by inertia, detaching cleanly.", marks: 2 },
        { q: "Why is luggage tied securely with rope on the roof of a bus?", a: "Sudden turns, braking, or acceleration would fling untied luggage forward/sideways due to inertia.", marks: 2 },
        { q: "Derive F = ma clearly from Newton's Second Law of Motion.", a: "F ∝ (mv - mu)/t = km(v - u)/t = kma. Choosing 1 N for 1 kg at 1 m/s² sets k = 1 ⇒ F = ma.", marks: 3 },
        { q: "State two effects balanced forces can cause even without moving an object.", a: "Can deform shape or size (e.g., squeezing rubber ball or stretching spring).", marks: 2 },
        { q: "Define 1 Newton force.", a: "Force producing an acceleration of 1 m/s² when acting on a 1 kg mass.", marks: 1 },
        { q: "Why do high jumpers land inside soft sand pits or thick foam cushions?", a: "Soft surfaces yield slowly increasing impact time 't', sharply decreasing peak landing force F = Δp/t.", marks: 2 },
        { q: "[NTSE PYQ] Bullet of mass 10 g strikes wooden block at 150 m/s stopping in 0.03 s. Find penetration distance and block resistive force.", a: "a = -150/0.03 = -5000 m/s²; s = 150(0.03) + ½(-5000)(0.0009) = 2.25 m; F = 0.01 × 5000 = 50 N.", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] 1 Newton equals how many CGS 'dynes'?", a: "1 kg·m/s² = (10³ g)(10² cm)/s² = 10⁵ dynes.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Graph of Force vs Time gives area under curve equal to:", a: "Impulse = Change in Momentum (F × Δt = Δp).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Hammer mass 500 g strikes nail at 50 m/s stopping in 0.01 s. Find nail impact force.", a: "F = 0.5 × (-50)/0.01 = -2500 N (2500 N push).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Object of mass 2 kg glides horizontally at constant 4 m/s across frictionless ice. Force needed to keep same velocity?", a: "Zero Newtons! (Constant velocity ⇒ a = 0 ⇒ F = 0).", marks: 2, tag: "NTSE PYQ" },
        { q: "Two spheres A(1 kg) and B(2 kg) move at equal momentum; which travels faster?", a: "A moves twice as fast because p = mv ⇒ v = p/m.", marks: 2 }
      ],
      mcqs: [
        { q: "An object of mass 2 kg slides with constant velocity 4 m/s on frictionless table. Force needed to keep same velocity is:", options: ["32 N", "0 N", "2 N", "8 N"], ans: 1, explanation: "First Law: zero unbalanced force maintains constant velocity." },
        { q: "Inertia of an object tends to cause the object to:", options: ["Increase speed", "Decrease speed", "Resist any change in state of motion", "Stop immediately"], ans: 2, explanation: "Intrinsic resistance to acceleration." },
        { q: "A goalkeeper pulls hands backward catching a fast ball so as to:", options: ["Exert bigger force", "Increase rate of momentum change", "Decrease rate of change of momentum by increasing time", "Spin ball"], ans: 2, explanation: "Larger Δt reduces impact force Δp/Δt." },
        { q: "SI unit of Momentum is:", options: ["kg·m/s²", "kg·m/s", "N·m", "Joule"], ans: 1, explanation: "p = m × v → kg × m/s." },
        { q: "[NTSE PYQ] 1 Newton equals how many dynes?", options: ["10³", "10⁵", "10⁷", "10²"], ans: 1, explanation: "1000 g × 100 cm = 10⁵ g·cm/s²." },
        { q: "Action and reaction forces always act on:", options: ["Same body same direction", "Same body opposite directions", "Two different bodies in opposite directions", "Two bodies same direction"], ans: 2, explanation: "Always act across interacting pairs of bodies." },
        { q: "Natural measure of inertia is an object's:", options: ["Volume", "Velocity", "Mass", "Density"], ans: 2, explanation: "More mass = harder to accelerate." },
        { q: "Force F = ma comes directly from Newton's:", options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"], ans: 1, explanation: "Force = rate of change of momentum." },
        { q: "Rocket propulsion works cleanly on Newton's Third Law and:", options: ["Ohm's Law", "Conservation of Linear Momentum", "Inertia of rest", "Buoyancy"], ans: 1, explanation: "Exhaust downward momentum balances upward rocket boost." },
        { q: "[NTSE PYQ] Water tanker filled 2/3 accelerates forward; water sloshes:", options: ["Forward", "Backward", "Uniformly flat", "Spills straight up"], ans: 1, explanation: "Inertia keeps water momentarily lagging backward." },
        { q: "Change in momentum of 100 kg car slowing 20 m/s to 10 m/s is:", options: ["1000 kg·m/s", "-1000 kg·m/s", "2000 kg·m/s", "Zero"], ans: 1, explanation: "100(10 - 20) = -1000 kg·m/s." },
        { q: "Beating a carpet shakes loose dust due to:", options: ["Inertia of rest", "Inertia of motion", "Gravity only", "Centrifugal force"], ans: 0, explanation: "Dust clings momentarily at rest while carpet moves away." },
        { q: "Force acting on 10 kg body causing 3 m/s² acceleration is:", options: ["3.3 N", "30 N", "13 N", "7 N"], ans: 1, explanation: "F = 10 × 3 = 30 N." },
        { q: "Seatbelts inside cars primarily protect against:", options: ["Inertia of rest", "Inertia of motion during sudden braking", "Potholes", "Speeding tickets"], ans: 1, explanation: "Prevents torso flying into windshield when car stops." },
        { q: "Recoil velocity of a heavy cannon compared to light cannonball is:", options: ["Much larger", "Much smaller", "Equal", "Zero"], ans: 1, explanation: "V = -mv/M; huge M yields gentle backward recoil." },
        { q: "What happens when balanced forces act on a stationary toy?", options: ["Accelerates forward", "Remains stationary (may deform)", "Spins fast", "Vanishes"], ans: 1, explanation: "Zero net force ⇒ zero acceleration." },
        { q: "Newton's First Law is also called the:", options: ["Law of Recoil", "Law of Inertia", "Law of Force", "Law of Gravity"], ans: 1, explanation: "Galileo's inertia formalized." },
        { q: "Mass 4 kg accelerates 2 m/s²; net force:", options: ["2 N", "6 N", "8 N", "16 N"], ans: 2, explanation: "4 × 2 = 8 N." },
        { q: "[NTSE PYQ] Two bodies of masses 1 kg and 4 kg carry equal momentum. Ratio of velocities v₁ : v₂ is:", options: ["1:4", "4:1", "1:2", "2:1"], ans: 1, explanation: "v ∝ 1/m ⇒ 4 : 1." },
        { q: "Mud flying off tangentially from spinning bicycle tyres illustrates:", options: ["Inertia of rest", "Inertia of direction", "Balanced force", "Buoyancy"], ans: 1, explanation: "Detachable mud continues straight along tangent." },
        { q: "Impulse equals:", options: ["F × t = Δp", "F / t", "m / v", "a × t"], ans: 0, explanation: "Force multiplied by impact duration = momentum shift." },
        { q: "Which vehicle needs the STRONGEST brakes moving at equal speed?", options: ["Bicycle", "Scooter", "Car", "Loaded freight truck"], ans: 3, explanation: "Maximum mass = maximum momentum & inertia." },
        { q: "If force doubles and mass doubles simultaneously, acceleration:", options: ["Doubles", "Halves", "Stays unchanged", "Quadruples"], ans: 2, explanation: "(2F)/(2m) = F/m." },
        { q: "Walking smoothly forward on ground relies on Newton's:", options: ["First Law", "Second Law", "Third Law (Action-Reaction)", "Archimedes Principle"], ans: 2, explanation: "Feet push ground back; ground pushes feet forward." },
        { q: "[NTSE PYQ] Bullet 20 g moves at 500 m/s; its momentum is:", options: ["10000 kg·m/s", "10 kg·m/s", "25 kg·m/s", "0.04 kg·m/s"], ans: 1, explanation: "0.02 kg × 500 m/s = 10 kg·m/s." }
      ]
    }
  },

  "c9-sci_ch9": {
    chapterNum: 9,
    title: "Gravitation",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "Legend says watching a ripe apple plunge downward sparked Isaac Newton's breakthrough insight: the exact same unseen pull anchoring apples to soil also curves the Moon perpetually around Earth! That universal attraction—<strong>Gravitation</strong>—binds planets, galaxies, and ocean tides.<br><br>This Physics chapter covers Newton's Universal Law of Gravitation (<code>F = G m₁m₂/r²</code>), Free Fall & Acceleration due to Gravity (<code>g = 9.8 m/s²</code>, independent of falling object mass!), Mass vs Weight (Moon weight = 1/6th Earth!), Thrust & Pressure, Buoyancy, and <strong>Archimedes' Principle</strong>.",
    learningObjectives: [
      "State Universal Law of Gravitation and calculate gravitational forces using inverse-square proportionality.",
      "Derive g = GM / R² explaining why feather and stone fall together in vacuum and why g varies from poles to equator.",
      "Distinguish invariant scalar Mass (kg) from variable vector Weight (W = mg, Newtons; 1/6th on Moon).",
      "Compute Thrust & Pressure (P = F/A) and apply Buoyancy & Archimedes' Principle to floating/sinking ships."
    ],
    topics: [
      {
        id: "c9s9-t1",
        title: "1. Universal Law of Gravitation, Free Fall & g",
        subtopics: ["F = GMm / r²", "G = 6.67 × 10⁻¹¹ N·m²/kg²", "g = GM / R² = 9.8 m/s²", "Mass vs Weight (Moon 1/6th)"],
        content: "• <strong>Universal Law:</strong> Every object attracts every other with force proportional to mass product and inversely proportional to squared separation: <code>F = G·M·m / r²</code> where <code>G = 6.67 × 10⁻¹¹ N·m²/kg²</code> (Universal Gravitational Constant—identical everywhere!). Importance: holds atmosphere around Earth, Moon orbiting Earth, planets orbiting Sun, and causes high/low tides.<br>• <strong>Free Fall (g):</strong> Setting <code>mg = GMm/R²</code> gives <code>g = GM / R² ≈ 9.8 m/s²</code>—totally independent of falling stone mass! Because Earth flattens at poles (smaller R), <strong>g is slightly greater at Poles than Equator</strong>.<br>• <strong>Mass vs Weight:</strong> Mass (<code>m</code>, kg) stays constant everywhere in universe; Weight (<code>W = m × g</code>, Newtons) is gravity pull downward. On Moon, <code>W_moon = (1/6) W_earth</code>."
      },
      {
        id: "c9s9-t2",
        title: "2. Thrust, Pressure, Buoyancy & Archimedes' Principle",
        subtopics: ["Pressure = Thrust / Area (Pascals)", "Buoyant Upthrust", "Archimedes' Principle", "Floating Density Rule"],
        content: "• <strong>Thrust & Pressure:</strong> Perpendicular force = Thrust; Pressure = <code>Thrust / Area</code> (SI unit: <strong>Pascal (Pa) = N/m²</strong>). Sharp knives, camel wide feet, tractor broad tyres, and wide school-bag straps manipulate area cleanly!<br>• <strong>Buoyancy & Archimedes' Principle:</strong> When a body immerses fully or partially in fluid, it experiences an upward buoyant force equal to the <strong>weight of fluid displaced</strong> by it. Submarines, ships, lactometers (milk purity), and hydrometers (liquid density) use Archimedes' Principle.<br>• <em>Float or Sink?</em> If object density &lt; fluid density → floats; &gt; fluid density → sinks!"
      }
    ],
    keyDefinitions: [
      { term: "Universal Gravitational Constant (G)", definition: "Attraction force between two 1 kg unit masses separated by 1 m: 6.67 × 10⁻¹¹ N·m²/kg²." },
      { term: "Free Fall & g", definition: "Motion under Earth's gravitational force alone; surface acceleration g = 9.8 m/s²." },
      { term: "Weight (W)", definition: "Gravitational downward force acting on a mass: W = mg (measured in Newtons)." },
      { term: "Archimedes' Principle", definition: "Upward buoyant force on an immersed body equals exact weight of displaced fluid." }
    ],
    formulasAndEquations: [
      { name: "Gravitational Force & g", formula: "F = G·M·m / r²   |   g = GM / R² = 9.8 m/s²", explanation: "Inverse-square law: doubling r quarters F!", example: "10 kg mass weighs W = 10 × 9.8 = 98 N on Earth (~16.3 N on Moon)." },
      { name: "Pressure", formula: "P = F / A (Unit: Pascal = N/m²)", explanation: "Smaller contact area creates vastly higher pressure.", example: "20 N over 0.01 m² gives P = 2000 Pa." }
    ],
    importantPoints: [
      "Mass never changes anywhere in space; Weight shrinks to 1/6th on Moon and 0 inside free-falling orbit!",
      "Heavy and light objects dropped together in vacuum hit the floor simultaneously because g doesn't depend on falling mass m.",
      "Value of G was experimentally determined by Henry Cavendish using a sensitive torsion balance."
    ],
    commonMistakes: [
      { mistake: "Confusing universal G (6.67×10⁻¹¹) with local g (9.8 m/s²).", correction: "G is invariant scalar constant across cosmos; g varies with planet mass & altitude." },
      { mistake: "Saying a heavier iron ball drops faster than a wooden ball due to bigger gravity force.", correction: "Force is bigger yet inertia (mass) is equally bigger, so acceleration g = F/m stays IDENTICAL (in vacuum)!" }
    ],
    summary: "Newton's Universal Law F = GMm/r² governs cosmic orbits, Earth free fall (g = 9.8 m/s²), and variable weight W = mg (1/6th on Moon) versus fixed scalar mass. Below fluids, Thrust/Area pressure, upward Buoyancy, and Archimedes' Principle determine floating, sinking, ship hulls, and density meters.",
    quickRevision: [
      "G = 6.67 × 10⁻¹¹ N·m²/kg² | g = 9.8 m/s² (max at poles, less at equator).",
      "W = mg (Newtons); W_moon = W_earth / 6.",
      "P = Thrust / Area (Pascal); Buoyant force = Weight of displaced fluid."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "State the Universal Law of Gravitation with its formula.", a: "Every object attracts every other with force proportional to product of masses and inversely proportional to square of separation: F = G M m / r².", marks: 2 },
        { q: "Write the formula to find gravitational force between Earth and a surface object.", a: "F = G·M_e·m / R_e².", marks: 1 },
        { q: "State four natural phenomena explained by Universal Law of Gravitation.", a: "1) Binding us to Earth; 2) Moon orbiting Earth; 3) Planets orbiting Sun; 4) Ocean tides due to Moon and Sun.", marks: 2 },
        { q: "What happens to gravitational force between two objects if (i) mass of one doubles, (ii) distance doubles, (iii) distance triples, (iv) both masses double?", a: "(i) Force doubles; (ii) Drops to 1/4; (iii) Drops to 1/9; (iv) Quadruples (4F).", marks: 4 },
        { q: "Why does a sheet of paper fall slower than one crumpled into a ball?", a: "Flat paper meets greater upward air resistance over its wider surface area; in vacuum both drop identically!", marks: 2 },
        { q: "Why don't heavy objects fall faster than light objects in free fall despite greater gravitational pull?", a: "Although F = GMm/R² is greater for heavier mass m, acceleration a = F/m = GM/R² cancels m completely!", marks: 2 },
        { q: "Gravitational force on Moon is 1/6th Earth's. What is weight in Newtons of a 10 kg object on Moon and Earth?", a: "Earth: 10 × 9.8 = 98 N; Moon: 98 / 6 = 16.33 N (Mass remains 10 kg everywhere).", marks: 2 },
        { q: "Stone thrown vertically upward at 49 m/s: find maximum height and total round-trip time.", a: "h = u²/(2g) = 2401/19.6 = 122.5 m; t_up = 49/9.8 = 5 s ⇒ Total time = 10 s.", marks: 3 },
        { q: "Stone dropped from tower 19.6 m tall; find final velocity just before touching ground.", a: "v² = 2(9.8)(19.6) = 384.16 ⇒ v = 19.6 m/s.", marks: 2 },
        { q: "Stone thrown up reaches 500 m; find initial speed and return time (g=10)? Wait: Ball thrown up returns in 6 s; find u, max height, and position at 4 s (g=9.8).", a: "t_up = 3 s ⇒ u = 3×9.8 = 29.4 m/s; Max h = ½(9.8)(9) = 44.1 m; At t=4s (1s down from top): 44.1 - ½(9.8)(1) = 39.2 m above ground.", marks: 4 },
        { q: "Why does Amit's gold bought at poles weigh slightly less when weighed at Equator?", a: "Earth bulges at Equator (larger radius R), making g slightly smaller at Equator than Poles, so W = mg drops slightly.", marks: 2 },
        { q: "Distinguish between Mass and Weight (4 points).", a: "Mass: matter quantity, scalar, kg, constant everywhere, measured by beam balance. Weight: gravity pull mg, vector, Newtons, varies with g, measured by spring balance.", marks: 3 },
        { q: "Why is it difficult to hold a school bag having a strap made of thin strong string?", a: "Narrow strap concentrates weight over tiny shoulder area causing massive painful Pressure = Force/Area.", marks: 2 },
        { q: "Why do camels walk easily across desert sand and tractors use wide tyres?", a: "Wide feet/tyres spread weight over larger contact area reducing downward pressure and preventing sinking.", marks: 2 },
        { q: "State Archimedes' Principle and two instruments using it.", a: "Upward buoyant force on submerged body equals weight of displaced fluid. Applications: Ships/Submarines, Lactometers (milk purity), Hydrometers (liquid density).", marks: 3 },
        { q: "Why does a block of plastic released underwater pop back up to the surface?", a: "Upward buoyant force of water exceeds downward weight of lighter plastic (plastic density < water density).", marks: 2 },
        { q: "Volume of 50 g substance is 20 cm³. Will it float or sink in water (density 1 g/cm³)?", a: "Density = 50 / 20 = 2.5 g/cm³ > 1 g/cm³ ⇒ Sinks!", marks: 2 },
        { q: "Volume of 500 g sealed packet is 350 cm³. Will it float or sink and find mass of water displaced.", a: "Density = 500/350 = 1.43 g/cm³ > 1 ⇒ Sinks! Displaces own 350 cm³ = 350 g water.", marks: 3 },
        { q: "If Earth holds huge mass, why doesn't Earth jump noticeably upward toward a falling apple?", a: "Both pull with equal force F, yet Earth's gigantic mass (6×10²⁴ kg) yields minuscule a = F/M ≈ 0!", marks: 2 },
        { q: "[NTSE PYQ] If planet radius shrinks to half while mass stays unchanged, surface g becomes:", a: "g' = GM/(R/2)² = 4 GM/R² = 4g!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Relative density of silver is 10.8 and water density is 10³ kg/m³. Find silver density in SI.", a: "10.8 × 1000 = 10,800 kg/m³.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Why does a steel needle sink while a huge steel ship floats comfortably?", a: "Solid needle's average density exceeds water, whereas hollow ship shapes trap massive air pockets making average ship density < water so displaced water balances weight.", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] What happens to apparent weight of a stone suspended from a spring balance as it dips deeper into water until submerged?", a: "Apparent reading drops progressively during entry as displaced water rises, then stays constant once completely submerged (buoyancy stays constant below surface!).", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Block 40×20×10 cm weighs 50 N. Find maximum vs minimum pressure on floor.", a: "Max P (smallest 0.2×0.1 = 0.02 m² face) = 50/0.02 = 2500 Pa; Min P (0.4×0.2 = 0.08 m²) = 625 Pa.", marks: 3, tag: "NTSE PYQ" },
        { q: "Define Buoyancy (Upthrust) and state one factor affecting it.", a: "Upward push exerted by fluid on immersed objects; depends on fluid density and immersed volume.", marks: 2 }
      ],
      mcqs: [
        { q: "Value of Universal Gravitational Constant G everywhere in universe is:", options: ["9.8 N·m²/kg²", "6.67 × 10⁻¹¹ N·m²/kg²", "6.67 × 10¹¹ N·m²/kg²", "1.6 × 10⁻¹⁹"], ans: 1, explanation: "Henry Cavendish's constant G = 6.67 × 10⁻¹¹." },
        { q: "If an object weighs 60 N on Earth, its weight on Moon is:", options: ["60 N", "360 N", "10 N", "6 N"], ans: 2, explanation: "Moon g = 1/6 Earth g ⇒ 60 / 6 = 10 N." },
        { q: "If mass of a boy is 60 kg on Earth, his mass on Moon is:", options: ["10 kg", "60 kg", "0 kg", "360 kg"], ans: 1, explanation: "Mass never varies with gravity." },
        { q: "Acceleration due to gravity g on Earth is:", options: ["Maximum at Equator", "Maximum at Poles", "Equal everywhere", "Zero at poles"], ans: 1, explanation: "Polar flattening reduces R raising g = GM/R² slightly." },
        { q: "[NTSE PYQ] If distance between two masses doubles, gravitational force becomes:", options: ["Half", "One-fourth", "Double", "Four times"], ans: 1, explanation: "Inverse-square: 1/2² = 1/4." },
        { q: "SI unit of Pressure is:", options: ["Newton", "Joule", "Pascal (N/m²)", "Watt"], ans: 2, explanation: "1 Pa = 1 N/m²." },
        { q: "Which instrument measures purity of milk using Archimedes' Principle?", options: ["Barometer", "Lactometer", "Thermometer", "Ammeter"], ans: 1, explanation: "Measures relative milk density floating height." },
        { q: "Two spheres of 1 kg and 10 kg fall freely from equal height in vacuum; which hits first?", options: ["10 kg sphere", "1 kg sphere", "Both reach simultaneously", "Depends on shape"], ans: 2, explanation: "g is completely independent of falling object mass." },
        { q: "Sharp knives cut better than blunt ones because sharp edge:", options: ["Increases mass", "Decreases area, boosting pressure", "Reduces friction only", "Needs less momentum"], ans: 1, explanation: "Tiny area multiplies P = F/A." },
        { q: "[NTSE PYQ] Force of gravitation between two 1 kg spheres 1 m apart is:", options: ["9.8 N", "1 N", "6.67 × 10⁻¹¹ N", "0 N"], ans: 2, explanation: "F = G(1)(1)/1² = G." },
        { q: "Body floats in water when density of body is:", options: ["Greater than water", "Less than or equal to water", "Infinite", "Double water"], ans: 1, explanation: "Upthrust balances weight before sinking." },
        { q: "At Earth's exact centre, value of g and weight of any body are:", options: ["Maximum", "Zero", "9.8 m/s²", "Infinite"], ans: 1, explanation: "Surrounding shells pull symmetrically in all directions → 0." },
        { q: "Relative density has SI unit:", options: ["kg/m³", "g/cm³", "No units (dimensionless)", "N/m²"], ans: 2, explanation: "Ratio of two identical quantities cancels units." },
        { q: "Which force keeps Moon revolving smoothly around Earth?", options: ["Electrostatic", "Magnetic", "Centripetal gravitational force", "Buoyant upthrust"], ans: 2, explanation: "Gravity curves Moon's inertial path into orbit." },
        { q: "Upward force exerted by water on a submerged cork is called:", options: ["Thrust", "Buoyant force (Upthrust)", "Torque", "Tension"], ans: 1, explanation: "Fluid pressure increases with depth creating net upward push." },
        { q: "Mass 10 kg on Earth weighs roughly:", options: ["10 N", "98 N", "9.8 N", "1000 N"], ans: 1, explanation: "W = 10 × 9.8 = 98 N." },
        { q: "Spring balance measures a body's:", options: ["Mass", "Weight", "Density", "Volume"], ans: 1, explanation: "Spring stretches proportionally to gravitational pull mg." },
        { q: "Beam balance measures a body's:", options: ["Weight only", "Mass", "Pressure", "Volume"], ans: 1, explanation: "Standard weights experience equal g both sides." },
        { q: "[NTSE PYQ] Ball thrown up reaches max height h in 4 s (g=10 m/s²). Initial velocity was:", options: ["20 m/s", "40 m/s", "80 m/s", "10 m/s"], ans: 1, explanation: "0 = u - 10(4) ⇒ u = 40 m/s." },
        { q: "Why is it easier to swim in salty sea water than fresh river water?", options: ["Cold water", "Higher sea density exerts stronger buoyant upthrust", "Wider waves", "Lower gravity"], ans: 1, explanation: "Salt raises fluid density boosting displaced-water upthrust." },
        { q: "Buoyant force on completely submerged block depends on:", options: ["Block material", "Mass of block", "Volume immersed & fluid density", "Depth below surface"], ans: 2, explanation: "Archimedes: F_b = ρ_fluid · V_immersed · g." },
        { q: "Thrust is defined as force acting:", options: ["Parallel to surface", "Perpendicular (normal) to surface", "At 45°", "Horizontally only"], ans: 1, explanation: "Normal force produces pressure P = Thrust/Area." },
        { q: "Atmospheric pressure at sea level supports mercury column of height:", options: ["100 cm", "76 cm", "10 m", "1 cm"], ans: 1, explanation: "760 mm Hg = 1.013 × 10⁵ Pa." },
        { q: "Wait: if planet radius halves & mass stays constant, gravity g:", options: ["Halves", "Doubles", "Quadruples (4g)", "Drops to 1/4"], ans: 2, explanation: "1/(½)² = 4." },
        { q: "[NTSE PYQ] Iron nail sinks in water yet floats cleanly on liquid:", options: ["Kerosene", "Alcohol", "Mercury", "Petrol"], ans: 2, explanation: "Mercury density (13.6 g/cm³) > Iron (7.8 g/cm³)." }
      ]
    }
  },

  "c9-sci_ch10": {
    chapterNum: 10,
    title: "Work and Energy",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "Studying silently at a desk for five hours exhausts your brain—yet in strict physics language, you did <strong>ZERO mechanical work</strong>! Similarly, a coolie walking horizontally across a flat station platform holding a 30 kg trunk does zero work against gravity!<br><br>This super-clear physics chapter defines Scientific Work (<code>W = F × s cos θ</code>), Positive/Negative/Zero work, Energy & SI Joule, derives Kinetic Energy (<code>½mv²</code>) and Gravitational Potential Energy (<code>mgh</code>), proves the Law of Conservation of Energy along falling objects and pendulums, and calculates Electric/Mechanical Power and commercial kilowatt-hour (kWh) energy.",
    learningObjectives: [
      "Identify the two strict scientific conditions for Work (non-zero force + non-zero displacement along/against force).",
      "Solve W = F·s problems distinguishing positive, negative (friction/braking), and zero work (90°).",
      "Derive Kinetic Energy (KE = ½mv²) and Work-Energy Theorem W = ΔKE.",
      "Compute Gravitational Potential Energy (PE = mgh) proving path-independence.",
      "Verify Mechanical Energy Conservation (KE + PE = constant) and compute Power (Watts) & Commercial Units (kWh)."
    ],
    topics: [
      {
        id: "c9s10-t1",
        title: "1. Scientific Concept of Work, Kinetic Energy & Potential Energy",
        subtopics: ["Two Conditions for Work", "Positive, Negative & Zero Work", "KE = ½mv² Derivation", "PE = mgh"],
        content: "• <strong>Work (W = F × s):</strong> Requires (1) a force acting AND (2) displacement of object along force direction. SI unit: <strong>Joule (1 J = 1 N × 1 m)</strong>.<br>  - <em>Positive Work:</em> Force along displacement (gravity on falling ball).<br>  - <em>Negative Work:</em> Force opposite displacement (friction slowing car, gravity on upward-thrown stone).<br>  - <em>Zero Work:</em> Zero displacement (pushing concrete wall) OR Force perpendicular (90°) to displacement (satellite circular orbit, coolie walking level platform with suitcase on head!).<br>• <strong>Kinetic Energy:</strong> Energy possessed by motion: <code>KE = ½ m v²</code> (derives from <code>W = m·a·[(v²-u²)/2a] = ½mv² - ½mu²</code>). Doubling speed quadruples KE!<br>• <strong>Potential Energy:</strong> Stored energy from position/configuration: Gravitational <code>PE = mgh</code> depends strictly on vertical height difference <code>h</code>, independent of stair/ramp path!"
      },
      {
        id: "c9s10-t2",
        title: "2. Conservation of Energy, Power & Commercial kWh",
        subtopics: ["KE + PE = Constant (Free Fall)", "Power (W = Work/Time)", "1 kWh = 3.6 × 10⁶ J"],
        content: "• <strong>Law of Conservation of Energy:</strong> Energy can neither be created nor destroyed, only transformed between forms. During free fall from height H: at top <code>PE = mgH, KE = 0</code>; halfway down <code>PE + KE = mgH</code>; hitting ground <code>PE = 0, KE = mgH</code>.<br>• <strong>Power (P = W / t):</strong> Rate of doing work (SI unit: <strong>Watt = 1 J/s</strong>; 1 kW = 1000 W).<br>• <strong>Commercial Unit (kWh):</strong> 1 kilowatt running 1 hour = <code>1000 J/s × 3600 s = 3.6 × 10⁶ J</code> (1 Electricity 'Unit')."
      }
    ],
    keyDefinitions: [
      { term: "1 Joule (1 J)", definition: "Work done when 1 Newton force displaces an object by 1 metre along force direction." },
      { term: "Kinetic Energy", definition: "Energy possessed by an object by virtue of its motion: ½mv²." },
      { term: "Potential Energy", definition: "Energy stored by virtue of position or elastic configuration (mgh)." },
      { term: "1 Watt (1 W)", definition: "Power of an agent performing work at the rate of 1 Joule per second." }
    ],
    formulasAndEquations: [
      { name: "Work-Energy Theorem", formula: "W = ½mv² - ½mu²", explanation: "Net work equals change in kinetic energy.", example: "1500 kg car slowing 60 km/h to 30 km/h: W = ½(1500)(v₂² - v₁²)." },
      { name: "Mechanical Energy & Power", formula: "E = ½mv² + mgh = constant   |   P = W / t = E / t", explanation: "1 kWh = 3.6 × 10⁶ Joules.", example: "500 W pump running 10 h uses 0.5 × 10 = 5 kWh = 5 units." }
    ],
    importantPoints: [
      "Coolie carrying heavy box across horizontal floor does ZERO gravitational work because 90° weight acts perpendicular to displacement!",
      "Doubling velocity quadruples (4×) kinetic energy and braking stopping distance!",
      "Total mechanical energy (KE + PE) remains strictly conserved at every point during frictionless free fall or swinging pendulum."
    ],
    commonMistakes: [
      { mistake: "Saying a satellite circling Earth at high speed gets work done on it by gravity.", correction: "Gravity pulls toward centre at 90° to tangential circular velocity ⇒ Work by gravity = ZERO!" },
      { mistake: "Confusing Power (Watts) with Energy (Joules or kWh).", correction: "Watt measures RATE (Energy/time); kWh measures TOTAL ENERGY consumed." }
    ],
    summary: "Mechanical Work W = Fs requires displacement along force, splitting cleanly into positive, negative, and perpendicular zero work. Work transforms into motion Kinetic Energy (½mv²) and positional Potential Energy (mgh) whose sum remains conserved throughout free fall, while Power (P = W/t) and commercial kWh track rates and total energy billed.",
    quickRevision: [
      "Work = F·s (Zero if θ = 90° or s = 0).",
      "KE = ½mv² | PE = mgh | KE + PE = constant.",
      "Power = W/t (Watts); 1 kWh = 3.6 × 10⁶ J."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "State two necessary conditions for Work to be done scientifically.", a: "1) A force should act on an object; 2) The object must undergo displacement with a non-perpendicular component along force.", marks: 2 },
        { q: "A coolie lifts 15 kg luggage 1.5 m onto his head. Calculate work done.", a: "W = mgh = 15 × 10 × 1.5 = 225 J.", marks: 2 },
        { q: "Why does a porter walking horizontally on a station platform do zero work against gravity?", a: "Gravitational downward weight acts at 90° perpendicular to horizontal displacement (cos 90° = 0).", marks: 2 },
        { q: "Define 1 Joule of work.", a: "Work done when 1 N force moves a body 1 m along its line of action.", marks: 1 },
        { q: "Pair of bullocks exerts 140 N ploughing a 15 m long field. How much work is done?", a: "140 × 15 = 2100 J.", marks: 2 },
        { q: "Derive expression for Kinetic Energy KE = ½mv².", a: "From rest u=0 accelerated by F=ma over distance s: v²=2as ⇒ s=v²/2a ⇒ W = F·s = ma(v²/2a) = ½mv².", marks: 3 },
        { q: "Kinetic energy of object mass m moving at 5 m/s is 25 J. Find KE if velocity doubles and if velocity triples.", a: "Doubling (2² = 4x) → 100 J; Tripling (3² = 9x) → 225 J.", marks: 2 },
        { q: "Calculate work required to stop a 1500 kg car moving at 60 km/h.", a: "v = 60×5/18 = 50/3 m/s. W = -½(1500)(2500/9) = -208,333.3 J.", marks: 3 },
        { q: "Find energy possessed by a 10 kg object sitting 6 m above ground (g = 9.8 m/s²).", a: "PE = 10 × 9.8 × 6 = 588 J.", marks: 2 },
        { q: "20 kg mass raises height so PE changes while speed shifts 5 m/s to 2 m/s; calculate work done by force.", a: "W = ΔKE = ½(20)(4 - 25) = -210 J.", marks: 2 },
        { q: "Does gravitational potential energy depend on path taken (straight ladder vs winding ramp)? Explain.", a: "No—gravity is conservative; PE = mgh depends purely on vertical height difference between start and finish.", marks: 2 },
        { q: "Verify Law of Conservation of Energy for a freely falling body of mass m dropped from height h.", a: "At top: PE=mgh, KE=0 (Total=mgh). At depth x (height h-x): PE=mg(h-x), v²=2gx ⇒ KE=mgx ⇒ Total=mgh. At ground: PE=0, KE=mgh.", marks: 4 },
        { q: "Define 1 Watt of power and average power.", a: "1 W = 1 Joule work per second. Average power = Total energy consumed / Total time taken.", marks: 2 },
        { q: "A lamp consumes 1000 J electrical energy in 10 s. What is its power?", a: "P = 1000 / 10 = 100 W.", marks: 1 },
        { q: "Calculate electric energy in kWh AND Joules consumed in 10 hours by four 500 W devices.", a: "Total P = 2000 W = 2 kW. E = 2 × 10 = 20 kWh (20 units) = 20 × 3.6×10⁶ = 7.2 × 10⁷ J.", marks: 3 },
        { q: "A household consumes 250 units of energy during a month. How much energy in Joules?", a: "250 × 3.6 × 10⁶ = 9 × 10⁸ J.", marks: 2 },
        { q: "State energy transformations inside a hydroelectric power plant and winding clock.", a: "Hydro: River gravitational PE → turbine KE → electrical energy. Clock: Elastic PE of coiled spring → hand KE.", marks: 2 },
        { q: "Planet moves around Sun in elliptical/circular orbit. How much work does Sun's gravity do?", a: "Zero work along circular orbit because centripetal pull sits at 90° to orbital velocity.", marks: 2 },
        { q: "Two girls each weighing 400 N climb an 8 m rope; A takes 20 s and B takes 50 s. Compare work and power.", a: "Equal work = 400×8 = 3200 J; Power_A = 160 W, Power_B = 64 W.", marks: 3 },
        { q: "[NTSE PYQ] If linear momentum of a body doubles, by what percentage does its Kinetic Energy increase?", a: "KE = p²/(2m). Doubling p gives 4× KE → +300% increase!", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Light body and heavy body possess EQUAL kinetic energy. Which carries greater momentum?", a: "p = √(2m·KE) ⇒ Heavy body has greater momentum.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] A boy of 50 kg runs up 45 steps each 15 cm high in 9 s (g=10). Calculate power.", a: "h = 45 × 0.15 = 6.75 m. W = 50×10×6.75 = 3375 J ⇒ P = 3375 / 9 = 375 W.", marks: 3, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Horsepower (1 HP) commonly rated on motors equals how many Watts?", a: "746 Watts.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] When a pendulum swings back and forth, where are KE and PE maximum?", a: "KE maximizes at lowest mean centre; PE maximizes at highest extreme turnaround points (where KE = 0).", marks: 2, tag: "NTSE PYQ" },
        { q: "What happens to a freely falling body's kinetic energy as it approaches ground?", a: "Gravitational PE converts smoothly into KE, so kinetic energy maximizes right before ground impact.", marks: 2 }
      ],
      mcqs: [
        { q: "When displacement is perpendicular (90°) to applied force, work done is:", options: ["Maximum positive", "Negative", "Zero", "Infinite"], ans: 2, explanation: "W = F·s·cos 90° = 0." },
        { q: "If velocity of a moving car doubles, its kinetic energy becomes:", options: ["2 times", "4 times", "Half", "8 times"], ans: 1, explanation: "KE ∝ v² → 2² = 4x." },
        { q: "Commercial unit of electrical energy (1 'Unit') is:", options: ["Watt", "Joule", "Kilowatt-hour (kWh)", "Newton"], ans: 2, explanation: "Electric meters bill kWh." },
        { q: "1 kilowatt-hour (kWh) equals:", options: ["3.6 × 10⁵ J", "3.6 × 10⁶ J", "1000 J", "60,000 J"], ans: 1, explanation: "1000 W × 3600 s." },
        { q: "[NTSE PYQ] If kinetic energy of a particle increases by 300%, its linear momentum increases by:", options: ["100%", "150%", "200%", "300%"], ans: 0, explanation: "New KE = 4× old ⇒ p = √4 = 2× old ⇒ +100%." },
        { q: "SI unit of Work and Energy is:", options: ["Watt", "Pascal", "Joule", "Newton"], ans: 2, explanation: "Both measure in Joules (J)." },
        { q: "Winding a mechanical wristwatch stores energy as:", options: ["Kinetic energy", "Elastic Potential energy", "Chemical energy", "Thermal energy"], ans: 1, explanation: "Deformed coiled spring stores elastic PE." },
        { q: "10 kg stone dropped from 5 m height (g = 10 m/s²) hits ground with Kinetic Energy:", options: ["50 J", "500 J", "250 J", "100 J"], ans: 1, explanation: "All initial mgh = 10×10×5 = 500 J converts to KE." },
        { q: "Work done by Moon's gravitational pull on Earth in a circular orbit is:", options: ["Positive", "Negative", "Zero", "Infinite"], ans: 2, explanation: "Centripetal force stays 90° to orbital displacement." },
        { q: "[NTSE PYQ] 1 Horsepower (HP) equals:", options: ["100 W", "500 W", "746 W", "1000 W"], ans: 2, explanation: "Standard mechanical rating 746 W." },
        { q: "When an arrow leaves a stretched bow, conversion is:", options: ["KE to PE", "Elastic PE to KE", "Heat to light", "Chemical to sound"], ans: 1, explanation: "Stored bow elasticity propels arrow forward." },
        { q: "Work done by friction on a sliding box is always:", options: ["Positive", "Negative", "Zero", "Infinite"], ans: 1, explanation: "Friction opposes displacement direction." },
        { q: "Machine performing 600 J work in 1 minute has Power:", options: ["600 W", "60 W", "10 W", "36000 W"], ans: 2, explanation: "600 J / 60 s = 10 W." },
        { q: "Gravitational PE of 2 kg bird sitting 15 m up a tree (g=10):", options: ["30 J", "150 J", "300 J", "75 J"], ans: 2, explanation: "2 × 10 × 15 = 300 J." },
        { q: "During free fall in vacuum, sum (KE + PE) at all heights:", options: ["Increases", "Decreases", "Remains strictly constant", "Becomes zero halfway"], ans: 2, explanation: "Conservation of mechanical energy." },
        { q: "Work done lifting 2 kg bag straight up by 3 m (g = 10):", options: ["6 J", "30 J", "60 J", "0 J"], ans: 2, explanation: "2 × 10 × 3 = 60 J." },
        { q: "Man pushes solidly against a massive immovable rock wall for 10 min and sweats heavily. Work done on wall:", options: ["Positive", "Zero", "Negative", "Depends on mass"], ans: 1, explanation: "Displacement s = 0 ⇒ Work = 0." },
        { q: "Kilowatt is the unit of:", options: ["Energy", "Power", "Force", "Pressure"], ans: 1, explanation: "1 kW = 1000 W (Power)." },
        { q: "[NTSE PYQ] Light mass m and heavy mass 4m hold equal KE; momentum ratio p₁ : p₂ is:", options: ["1:4", "1:2", "2:1", "4:1"], ans: 1, explanation: "p ∝ √m ⇒ √1 : √4 = 1 : 2." },
        { q: "Energy stored inside a stretched slingshot rubber band is:", options: ["Kinetic", "Potential", "Thermal", "Nuclear"], ans: 1, explanation: "Elastic potential energy." },
        { q: "Work done per unit time defines:", options: ["Impulse", "Power", "Momentum", "Pressure"], ans: 1, explanation: "P = W / t." },
        { q: "Boy holds a 10 kg bucket stationary above ground for 5 minutes. Mechanical work done on bucket:", options: ["500 J", "3000 J", "0 J", "50 J"], ans: 2, explanation: "Zero displacement means zero work." },
        { q: "Halfway down a drop from height H, a falling ball has:", options: ["100% PE", "100% KE", "50% PE and 50% KE", "Zero energy"], ans: 2, explanation: "At H/2, PE drops to half, turning other half into KE." },
        { q: "KE of 4 kg object running at 3 m/s is:", options: ["6 J", "12 J", "18 J", "36 J"], ans: 2, explanation: "½ × 4 × 9 = 18 J." },
        { q: "[NTSE PYQ] 60 W bulb burning 10 hours daily for 30 days uses:", options: ["1.8 kWh", "18 kWh", "180 kWh", "60 kWh"], ans: 1, explanation: "0.06 kW × 300 h = 18 kWh." }
      ]
    }
  },

  "c9-sci_ch11": {
    chapterNum: 11,
    title: "Sound",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "Clap your hands inside a silent canyon and hear your voice bounce back moments later—that travelling ripple of compressed air molecules is <strong>Sound</strong>! Unlike light, sound cannot travel across outer space vacuum; it requires a material medium (solid, liquid, or gas) to vibrate.<br><br>This Physics wave chapter explains longitudinal sound propagation via Compressions and Rarefactions, Wave Parameters (Wavelength λ, Frequency ν, Time Period T, Amplitude, Loudness, Pitch, Speed <code>v = λν</code>), Echo & Reverberation (minimum 17.2 m gap), Infrasound vs Audible (20 Hz–20 kHz) vs Ultrasound (medical scanning, metal flaw detection, SONAR), and structure of the Human Ear.",
    learningObjectives: [
      "Explain sound production by vibrating sources and longitudinal wave propagation via Compressions & Rarefactions.",
      "Relate Frequency ν, Time Period T = 1/ν, Wavelength λ, Amplitude, and Wave Speed v = λν.",
      "Distinguish Pitch (frequency), Loudness (amplitude), and Quality/Timbre.",
      "Compute Echo & Reverberation distances (minimum 17.2 m) and explain Ultrasound applications (ECG, Ultrasonography, Sonar flaws)."
    ],
    topics: [
      {
        id: "c9s11-t1",
        title: "1. Longitudinal Sound Waves & Wave Characteristics",
        subtopics: ["Compressions & Rarefactions", "v = λν & T = 1/ν", "Pitch, Loudness & Timbre", "Speed in Solids > Liquids > Gases"],
        content: "Sound is a mechanical <strong>longitudinal wave</strong>—medium particles oscillate parallel to wave travel, forming alternating high-pressure dense <strong>Compressions (C)</strong> and low-pressure <strong>Rarefactions (R)</strong>.<br>• <strong>Wavelength (λ, m):</strong> Distance between two consecutive compressions/rarefactions.<br>• <strong>Frequency (ν, Hertz Hz):</strong> Oscillations per second (<code>ν = 1 / T</code>).<br>• <strong>Wave Speed:</strong> <code>v = λ × ν</code>. Travels fastest in <strong>Solids (~5960 m/s in steel) &gt; Liquids (~1500 m/s in water) &gt; Gases (~344 m/s in 22°C air)</strong>, increasing with temperature.<br>• <strong>Perception:</strong> <em>Pitch</em> depends on Frequency (shrill girl voice > deep drum); <em>Loudness</em> depends on Amplitude²; <em>Timbre/Quality</em> distinguishes sitar from flute playing identical pitch & loudness."
      },
      {
        id: "c9s11-t2",
        title: "2. Reflection, Echo, Reverberation, Ultrasound & SONAR",
        subtopics: ["Echo ≥ 17.2 m (0.1 s Persistence)", "Reverberation Reduction", "20 Hz – 20,000 Hz Audible Range", "Ultrasound & SONAR"],
        content: "• <strong>Echo:</strong> Sound sensation persists inside human brain for <strong>0.1 s</strong>. At 344 m/s, round trip = 34.4 m ⇒ minimum reflecting wall gap = <strong>17.2 m</strong>!<br>• <strong>Reverberation:</strong> Excessive overlapping reflections blurring hall speech—reduced via acoustic perforated fibreboard ceilings, heavy curtains, and cushioned seats.<br>• <strong>Hearing Ranges:</strong> Audible = <strong>20 Hz – 20,000 Hz</strong>; Infrasound (&lt; 20 Hz: elephants, whales, earthquakes); Ultrasound (&gt; 20 kHz: bats, dolphins, cleaning odd spirals, detecting hairline cracks in metal blocks, Echocardiography, Ultrasonography, breaking kidney stones).<br>• <strong>SONAR:</strong> Measures seabed depth via ultrasonic echo delay: <code>2d = v × t ⇒ d = (v × t) / 2</code>."
      }
    ],
    keyDefinitions: [
      { term: "Compression & Rarefaction", definition: "Regions of high pressure/density (C) and low pressure/density (R) propagating along longitudinal waves." },
      { term: "Frequency (ν)", definition: "Number of complete wave oscillations per second measured in Hertz (Hz)." },
      { term: "Echo & Reverberation", definition: "Echo = distinct reflected repetition after ≥0.1 s; Reverberation = persistent overlapping multiple reflections." },
      { term: "Ultrasound", definition: "High-frequency sound waves above 20,000 Hz (20 kHz) inaudible to human ears." }
    ],
    formulasAndEquations: [
      { name: "Wave Speed Equation", formula: "v = λ × ν  =  λ / T   |   ν = 1 / T", explanation: "v in m/s, λ in m, ν in Hz.", example: "ν = 2 kHz, λ = 35 cm (0.35 m) ⇒ v = 700 m/s; t for 1.5 km = 2.14 s." },
      { name: "Echo / SONAR Depth Formula", formula: "d = (v × t) / 2", explanation: "Sound travels to reflector AND back (2d).", example: "Seawater speed 1531 m/s, t = 3.42 s ⇒ depth = (1531 × 3.42)/2 = 2618 m." }
    ],
    importantPoints: [
      "Sound CANNOT travel through vacuum (astronauts use radio waves on Moon!).",
      "Loudness varies as square of Amplitude; Pitch tracks Frequency.",
      "Minimum distance to hear distinct echo in 22°C air = 17.2 m.",
      "Lightning flash reaches instantly (3×10⁸ m/s) seconds before thunder sound (344 m/s)."
    ],
    commonMistakes: [
      { mistake: "Using d = v × t instead of 2d = v × t in Echo / SONAR problems.", correction: "Echo/SONAR sound goes DOWN and bounces BACK UP → divide total distance by 2!" },
      { mistake: "Leaving wavelength in cm when computing m/s speed.", correction: "Convert cm to metres (35 cm = 0.35 m) first." }
    ],
    summary: "Sound travels strictly through material media as longitudinal compression-rarefaction waves obeying v = λν across solid-liquid-gas speed tiers. Pitch, loudness, and timbre characterize sound waves, while reflections yield distinct 0.1-second echoes (≥17.2 m) and acoustic hall reverberations; ultrasonic (>20 kHz) waves power medical imaging, structural flaw scans, and deep-sea SONAR.",
    quickRevision: [
      "v = λν | ν = 1/T | Speed: Solid > Liquid > Gas (no sound in vacuum).",
      "Human hearing: 20 Hz – 20 kHz; < 20 Hz Infrasound; > 20 kHz Ultrasound.",
      "Echo gap ≥ 17.2 m (persistence 0.1 s); SONAR depth d = vt / 2."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why are sound waves called mechanical waves?", a: "They require a physical elastic medium (solid, liquid, or gas) to propagate via particle-to-particle vibrations and cannot travel through vacuum.", marks: 2 },
        { q: "How do astronauts on the Moon communicate without air?", a: "Through radio waves (electromagnetic waves inside helmets) since mechanical sound waves cannot cross lunar vacuum.", marks: 2 },
        { q: "Distinguish between Loudness and Pitch of sound.", a: "Loudness measures sound energy/ear response determined by Amplitude; Pitch is perceived shrillness vs flatness determined by Frequency.", marks: 2 },
        { q: "Which wave property determines (a) Loudness and (b) Pitch?", a: "(a) Amplitude, (b) Frequency.", marks: 1 },
        { q: "Wave has frequency 2 kHz and wavelength 35 cm. How long does it take to travel 1.5 km?", a: "v = 2000 × 0.35 = 700 m/s. t = 1500 / 700 = 2.14 s.", marks: 3 },
        { q: "What is reverberation? How can it be reduced inside an auditorium?", a: "Persistence of sound due to repeated reflections blurring speech. Reduced by covering walls/roofs with sound-absorbent compressed fibreboards, rough plaster, draperies, and upholstered seats.", marks: 3 },
        { q: "Why is minimum distance 17.2 m needed to hear a distinct echo in 22°C air?", a: "Brain retains sound sensation for 0.1 s. At 344 m/s, distance = 344 × 0.1 = 34.4 m round trip ⇒ half-distance to reflector = 17.2 m.", marks: 3 },
        { q: "Person claps near a cliff and hears echo after 2 s (v = 346 m/s). Find cliff distance.", a: "d = (346 × 2)/2 = 346 m.", marks: 2 },
        { q: "Calculate wavelength range of audible sound (20 Hz – 20 kHz) in air at 344 m/s.", a: "λ_max = 344/20 = 17.2 m; λ_min = 344/20000 = 0.0172 m (1.72 cm).", marks: 3 },
        { q: "Define Frequency, Wavelength, Amplitude, and Time Period.", a: "Frequency: waves/sec (Hz); Wavelength: distance between adjacent compressions (m); Amplitude: max disturbance from mean; Time Period: seconds per single oscillation.", marks: 3 },
        { q: "What is the audible range for average human ear? Define Infrasound and Ultrasound.", a: "Audible: 20 Hz to 20,000 Hz. Infrasound: < 20 Hz (elephants/earthquakes). Ultrasound: > 20,000 Hz (bats/dolphins/medical).", marks: 3 },
        { q: "Why are ceilings of concert halls and conference rooms curved?", a: "Curved parabolic roofs reflect sound waves evenly toward every corner of the audience.", marks: 2 },
        { q: "How is ultrasound used for cleaning spiral tubes and detecting metal flaws?", a: "High-frequency ultrasound agitates cleaning fluid shaking loose stubborn grease in hard-to-reach bends; inside thick metal blocks, hairline cracks reflect ultrasound back early to detectors instead of letting it pass straight through.", marks: 3 },
        { q: "Explain SONAR and find cliff depth if submarine sonar echo returns in 1.02 s (v_water = 1531 m/s).", a: "Sound Navigation And Ranging uses ultrasonic beams. d = (1531 × 1.02)/2 = 780.8 m.", marks: 3 },
        { q: "Why do we see lightning flash seconds before hearing thunder?", a: "Light zips at 3 × 10⁸ m/s arriving nearly instantly, whereas thunder crawls through air at ~344 m/s.", marks: 2 },
        { q: "Stone dropped from top of 500 m tower into pond; when is splash heard at top (g=10, v_sound=340)?", a: "Fall time: 500 = 5t² ⇒ t₁ = 10 s. Sound rise: t₂ = 500/340 = 1.47 s ⇒ Total = 11.47 s.", marks: 3 },
        { q: "Distinguish between Transverse and Longitudinal waves with examples.", a: "Longitudinal vibrates parallel to travel (compressions/rarefactions: sound in air); Transverse vibrates perpendicular (crests/troughs: light, pond ripples).", marks: 3 },
        { q: "Name two medical uses of ultrasound.", a: "Echocardiography (heart imaging) and Ultrasonography (foetal checkups, kidney/gallstones detection, breaking kidney stones).", marks: 2 },
        { q: "Why does hotter summer air shorten echo distance slightly? Wait—does higher temperature increase sound speed?", a: "Yes! Higher temperature speeds up molecules (v rises from ~331 m/s at 0°C to 344 m/s at 22°C), slightly INCREASING minimum echo distance v×0.1/2.", marks: 2 },
        { q: "[NTSE PYQ] Source emits 600 vibrations in 1 minute. Find frequency and time period.", a: "ν = 600 / 60 = 10 Hz; T = 1/10 = 0.1 s.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Sound source of 500 Hz moves from air into water. What remains unchanged—speed, wavelength, or frequency?", a: "Frequency depends strictly on the vibrating source and NEVER changes crossing media (speed & wavelength both scale up in water).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Distance between two consecutive compressions and adjacent rarefaction (C to R) is 1.5 m. Find wavelength.", a: "C to next R = λ/2 = 1.5 m ⇒ λ = 3.0 m.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Which animal detects preys using ultrasonic echolocation?", a: "Bats (and dolphins/porpoises).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Three bones inside human middle ear amplifying vibrations are:", a: "Hammer (Malleus), Anvil (Incus), Stirrup (Stapes).", marks: 1, tag: "NTSE PYQ" },
        { q: "Suppose a guitar and flute play the identical 440 Hz note at equal loudness—what lets our ear tell them apart?", a: "Quality or Timbre (differing overtone waveforms).", marks: 1 }
      ],
      mcqs: [
        { q: "Audible frequency range for normal human hearing is:", options: ["0–20 Hz", "20 Hz – 20,000 Hz", "20 kHz – 200 kHz", "100 Hz – 1,000 Hz"], ans: 1, explanation: "20 Hz to 20 kHz." },
        { q: "Sound travels FASTEST in:", options: ["Air", "Water", "Vacuum", "Steel (Solids)"], ans: 3, explanation: "Tightly packed elastic solid bonds transmit vibrations fastest (~5960 m/s)." },
        { q: "Pitch of a musical sound depends on its:", options: ["Amplitude", "Frequency", "Speed", "Loudness"], ans: 1, explanation: "Higher frequency produces higher shrill pitch." },
        { q: "Loudness of sound is determined primarily by its:", options: ["Frequency", "Amplitude", "Wavelength", "Velocity"], ans: 1, explanation: "Loudness ∝ (Amplitude)²." },
        { q: "[NTSE PYQ] When sound passes from air into water, which quantity stays UNCHANGED?", options: ["Velocity", "Wavelength", "Frequency", "Intensity"], ans: 2, explanation: "Frequency is governed purely by source oscillations." },
        { q: "Minimum obstacle distance for clear echo at 22°C (344 m/s) is:", options: ["8.6 m", "17.2 m", "34.4 m", "100 m"], ans: 1, explanation: "(344 × 0.1 s)/2 = 17.2 m." },
        { q: "Sound waves CANNOT travel through:", options: ["Hydrogen gas", "Ocean water", "Iron rail", "Outer space vacuum"], ans: 3, explanation: "No particles exist to compress or vibrate." },
        { q: "Bats navigate and hunt insects in total darkness using:", options: ["Infrasound", "Ultrasonic echolocation", "Radio waves", "X-rays"], ans: 1, explanation: "High-frequency ultrasound bounces sharply off tiny insects." },
        { q: "SI unit of Frequency is:", options: ["Metre", "Second", "Hertz (Hz)", "Decibel"], ans: 2, explanation: "1 Hz = 1 cycle per second." },
        { q: "[NTSE PYQ] Distance from a Compression to the immediate next Rarefaction equals:", options: ["λ", "2λ", "λ / 2", "λ / 4"], ans: 2, explanation: "Full λ goes Compression to next Compression." },
        { q: "Repeated overlapping reflections causing muddy hall sound is:", options: ["Refraction", "Reverberation", "Diffraction", "Dispersion"], ans: 1, explanation: "Excess reverberation spoils auditorium acoustics." },
        { q: "Elephants, whales, and pre-quake tremors communicate using:", options: ["Ultrasound (>20 kHz)", "Infrasound (<20 Hz)", "Microwaves", "Supersonic booms"], ans: 1, explanation: "Low-frequency infrasound travels far through air/ground." },
        { q: "Persistence of sound inside human ear lasts about:", options: ["1 s", "0.1 s", "0.01 s", "2 s"], ans: 1, explanation: "One-tenth of a second persistence." },
        { q: "SONAR stands for:", options: ["Sound Navigation And Ranging", "Solar Noise Radar", "Sonic Array Relay", "Subsea Noise Ratio"], ans: 0, explanation: "Maps ocean depths via ultrasonic echoes." },
        { q: "Wave relation connecting v, λ, ν is:", options: ["v = λ / ν", "v = λ × ν", "λ = v × ν", "ν = λ / v"], ans: 1, explanation: "Speed = Wavelength × Frequency." },
        { q: "Time period of a 50 Hz tuning fork is:", options: ["0.02 s", "0.2 s", "50 s", "0.5 s"], ans: 0, explanation: "T = 1/50 = 0.02 s." },
        { q: "Quality distinguishing a violin from a sitar playing same frequency & loudness is:", options: ["Pitch", "Amplitude", "Timbre", "Sonic boom"], ans: 2, explanation: "Timbre comes from unique harmonic overtones." },
        { q: "Sound waves inside air are strictly:", options: ["Transverse", "Longitudinal", "Electromagnetic", "Stationary only"], ans: 1, explanation: "Air lacks shear elasticity, vibrating lengthwise." },
        { q: "[NTSE PYQ] Sound source of wavelength 0.4 m travels at 320 m/s. Frequency:", options: ["128 Hz", "800 Hz", "400 Hz", "1600 Hz"], ans: 1, explanation: "320 / 0.4 = 800 Hz." },
        { q: "Loudness intensity is measured on a logarithmic unit called:", options: ["Hertz", "Decibel (dB)", "Newton", "Dioptre"], ans: 1, explanation: "dB tracks perceived loudness safely." },
        { q: "Supersonic jets fly faster than sound speed, generating:", options: ["Infrasound", "Sonic boom shock waves", "Silent glide", "Vacuum"], ans: 1, explanation: "Shock wave cone delivers explosive boom." },
        { q: "Which device checks cracks inside heavy steel bridge beams without breaking them?", options: ["Stethoscope", "Ultrasonic flaw detector", "Telescope", "Lactometer"], ans: 1, explanation: "Cracks bounce ultrasound echoes early." },
        { q: "Middle ear contains three tiny bones amplifying eardrum vibrations; the stirrup pushes the:", options: ["Pinna", "Cochlea oval window", "Auditory canal", "Throat"], ans: 1, explanation: "Cochlea converts pressure waves into neural electrical impulses." },
        { q: "Single frequency pure tone (e.g. tuning fork) is called a:", options: ["Note", "Tone", "Noise", "Echo"], ans: 1, explanation: "Single frequency = Tone; pleasant blend = Note." },
        { q: "[NTSE PYQ] If amplitude triples while frequency halves, sound becomes:", options: ["Louder & higher pitch", "Louder (9x energy) & lower pitch", "Softer & higher", "Silent"], ans: 1, explanation: "Bigger amplitude → louder; lower frequency → deeper pitch." }
      ]
    }
  },

  "c9-sci_ch12": {
    chapterNum: 12,
    title: "Improvement in Food Resources",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "Feeding over 1.4 billion Indians without bulldozing remaining wildlife forests requires squeezing sustainable higher harvests from existing farmland! India's Green Revolution boosted grains and White Revolution boosted milk—yet modern agriculture demands eco-friendly balance.<br><br>This concluding biology chapter explains Crop Variety Improvement (hybridization, GM crops), Crop Production Management (16 essential nutrients, Manure vs Fertilizers, Organic Farming, Irrigation, Mixed/Inter/Crop Rotation), Crop Protection (weeds, pests, grain storage), and Animal Husbandry (Cattle dairy/draught, Poultry Layers vs Broilers, Composite Fish Culture, and Beekeeping).",
    learningObjectives: [
      "Contrast Kharif (rainy Jun–Oct) and Rabi (winter Nov–Apr) seasonal crops and variety-improvement goals.",
      "Classify 16 plant nutrients (Macronutrients vs Micronutrients) and compare Compost/Vermicompost Manure vs chemical Fertilizers.",
      "Distinguish Mixed Cropping, Inter-cropping, and Crop Rotation plus weed/pest control and storage safeguards.",
      "Explain Animal Husbandry practices across Cattle (Jersey/Sahiwal), Poultry (Layers/Broilers), Composite Fish Culture (Catla-Rohu-Mrigal), and Apiculture (Apis mellifera)."
    ],
    topics: [
      {
        id: "c9s12-t1",
        title: "1. Crop Variety, Nutrient Management & Cropping Patterns",
        subtopics: ["Kharif vs Rabi", "Hybridization & GM", "16 Nutrients (N,P,K)", "Manure vs Fertilizers", "Inter-cropping & Rotation"],
        content: "• <strong>Seasons:</strong> <em>Kharif</em> (rainy Jun–Oct: Paddy, Soyabean, Maize, Cotton); <em>Rabi</em> (winter Nov–Apr: Wheat, Gram, Peas, Mustard).<br>• <strong>Variety Goals:</strong> Higher yield, improved quality (protein in pulses, oil in oilseeds), biotic/abiotic stress resistance, shorter maturity duration (more crops/year!), wider adaptability, and dwarfness in cereals.<br>• <strong>Nutrients (16):</strong> Air gives C, O; Water gives H; Soil gives <strong>6 Macronutrients (N, P, K, Ca, Mg, S)</strong> + <strong>7 Micronutrients (Fe, Mn, B, Zn, Cu, Mo, Cl)</strong>.<br>• <strong>Manure vs Fertilizers:</strong> <em>Manure</em> enriches humus/water retention slowly without polluting; <em>Fertilizers</em> supply fast concentrated N-P-K yet overuse destroys soil microbes and causes water eutrophication.<br>• <strong>Cropping:</strong> <em>Mixed</em> (random mixing wheat+gram as drought insurance); <em>Inter-cropping</em> (alternating planned rows like soyabean+maize); <em>Crop Rotation</em> (alternating cereals with nitrogen-fixing legumes)."
      },
      {
        id: "c9s12-t2",
        title: "2. Crop Protection, Cattle, Poultry, Fisheries & Beekeeping",
        subtopics: ["Weeds (Xanthium, Parthenium)", "Cattle Milch vs Draught", "Layers vs Broilers", "Composite Fish Culture & Apiculture"],
        content: "• <strong>Crop Protection:</strong> Weeds (<em>Xanthium</em>, <em>Parthenium/Gajar ghas</em>) steal light, water, and nutrients; pests chew/suck/bore. Grain storage needs drying & moisture/rodent control.<br>• <strong>Cattle:</strong> Foreign dairy breeds (<em>Jersey, Brown Swiss</em> — long lactation) crossed with Indian disease-resistant breeds (<em>Red Sindhi, Sahiwal</em>). Ration blends roughage (fibre) + concentrates (protein).<br>• <strong>Poultry:</strong> <em>Layers</em> (egg-producing hens) vs <em>Broilers</em> (vitamin A/K & protein-fat rich meat birds).<br>• <strong>Composite Fish Culture (5–6 compatible species in one pond):</strong> Surface feeders (<em>Catla</em>), Middle-zone (<em>Rohu</em>), Bottom feeders (<em>Mrigal, Common Carp</em>), Weed feeders (<em>Grass Carp</em>)—zero competition! Hormonal pituitary injection solves wild monsoon-only breeding.<br>• <strong>Beekeeping:</strong> Italian bee (<em>Apis mellifera</em>) yields maximum honey cleanly with mild stinging and rare swarming."
      }
    ],
    keyDefinitions: [
      { term: "Hybridization", definition: "Cross-breeding genetically dissimilar plants (intervarietal, interspecific, intergeneric) to combine superior traits." },
      { term: "Vermicompost", definition: "Nutrient-rich organic compost accelerated rapidly by earthworms decomposing kitchen/farm waste." },
      { term: "Inter-cropping", definition: "Growing two or more distinct crops simultaneously in alternating fixed row patterns." },
      { term: "Composite Fish Culture", definition: "Rearing 5–6 non-competing fish species feeding at surface, middle, bottom, and weed zones together." }
    ],
    visualAids: [
      {
        title: "Manure vs Chemical Fertilizers Comparison",
        type: "Agriculture Table",
        html: `<table class="notes-data-table"><thead><tr><th>Feature</th><th>Organic Manure</th><th>Chemical Fertilizers</th></tr></thead><tbody><tr><td>Composition</td><td>Decomposed plant/animal waste</td><td>Factory inorganic N-P-K salts</td></tr><tr><td>Humus Addition</td><td>Adds abundant humus (improves texture)</td><td>Adds ZERO humus</td></tr><tr><td>Nutrient Concentration</td><td>Bulky, low nutrient concentration</td><td>Highly concentrated, fast-acting</td></tr><tr><td>Environmental Risk</td><td>Zero pollution (eco-friendly)</td><td>Excess kills soil microbes & pollutes lakes</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Sixteen elements are essential for plants: C, O (air); H (water); 6 Soil Macronutrients (N,P,K,Ca,Mg,S); 7 Soil Micronutrients.",
      "Green Revolution (wheat/rice) = M.S. Swaminathan; White Revolution (milk) = Dr. Verghese Kurien.",
      "Italian bee (Apis mellifera) is favoured commercially for high honey output, staying long in hives, and gentle temperament."
    ],
    commonMistakes: [
      { mistake: "Confusing Mixed Cropping with Inter-cropping.", correction: "Mixed cropping mixes seeds WITHOUT row pattern; Inter-cropping grows definite alternating rows!" },
      { mistake: "Swapping Layers and Broilers in poultry.", correction: "Layers = Eggs; Broilers = Meat." }
    ],
    summary: "Sustainable agriculture maximizes yield per acre via crop variety improvement (hybridization, biotic/abiotic resilience), balanced N-P-K soil nutrition (organic manure/vermicompost over excess fertilizer), inter-cropping/rotation, weed-pest protection, and integrated animal husbandry spanning crossbred dairy cattle, poultry layers/broilers, multi-zone composite fish culture, and Italian beekeeping.",
    quickRevision: [
      "Kharif = Monsoon (Paddy, Maize); Rabi = Winter (Wheat, Gram, Mustard).",
      "Macronutrients (6 soil): N, P, K, Ca, Mg, S.",
      "Composite Fish: Catla (Surface), Rohu (Middle), Mrigal/Common Carp (Bottom), Grass Carp (Weeds).",
      "Italian Bee: Apis mellifera | Milch breeds: Red Sindhi, Sahiwal × Jersey."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Explain how Kharif and Rabi crops differ with two examples each.", a: "Kharif grow during monsoon (June–October): Paddy, Soyabean, Maize. Rabi grow during dry winter (November–April): Wheat, Gram, Mustard.", marks: 2 },
        { q: "List five major objectives of Crop Variety Improvement.", a: "Higher yield per acre, improved nutritional quality (baking wheat/pulse protein), biotic/abiotic stress resistance, shorter maturity span, wider climate adaptability, and dwarf cereal stems.", marks: 3 },
        { q: "What are Macro-nutrients and Micro-nutrients? Give four examples of each.", a: "Macronutrients needed in large quantities (N, P, K, Ca, Mg, S); Micronutrients needed in trace amounts (Fe, Mn, B, Zn, Cu, Mo, Cl).", marks: 3 },
        { q: "Compare Manure and Fertilizers in soil fertility and environmental safety.", a: "Manure adds natural humus enhancing sandy drainage and clayey aeration safely without harming microbes; Fertilizers supply fast concentrated N-P-K yet long-term overuse erodes humus, alters pH, and washes into rivers causing algal blooms.", marks: 4 },
        { q: "What is Organic Farming?", a: "Farming minimizing or eliminating synthetic chemical fertilizers/pesticides, relying instead on organic manures, vermicompost, bio-fertilizers (blue-green algae), neem/turmeric biopesticides, and healthy cropping systems.", marks: 3 },
        { q: "Distinguish between Mixed Cropping, Inter-cropping, and Crop Rotation.", a: "Mixed: growing 2+ crops haphazardly together reducing drought failure risk. Inter-cropping: growing 2+ crops in definite alternating rows optimizing nutrient uptake. Crop rotation: planting different crops sequentially across seasons (e.g., cereal followed by legume).", marks: 4 },
        { q: "Why should weeds be removed from crop fields promptly?", a: "Weeds like Xanthium and Parthenium compete aggressively for sunlight, soil water, space, and minerals, slashing main crop yields.", marks: 2 },
        { q: "Suggest three preventive measures against storage grain losses.", a: "1) Thorough sun/shade drying to safe moisture levels, 2) Clean fumigated airtight silos/granaries, 3) Strict rodent, insect, and fungus checks.", marks: 3 },
        { q: "Why are foreign dairy cows like Jersey crossed with Indian Sahiwal/Red Sindhi?", a: "Exotic Jersey cows supply long high-yield lactation, while Indian breeds carry natural disease/heat resistance—hybrid calves inherit BOTH strengths!", marks: 3 },
        { q: "Distinguish between Roughage and Concentrates in cattle feed.", a: "Roughage consists of bulky fibrous dry straw/grass; Concentrates are low-fibre protein/mineral-rich oilcakes and grains boosting milk yield.", marks: 2 },
        { q: "Compare management & nutritional needs of Poultry Layers vs Broilers.", a: "Layers (egg hens) need optimal light/space and mineral calcium; Broilers (meat chickens) grow rapidly on protein- and fat-rich rations fortified with Vitamins A & K.", marks: 3 },
        { q: "What is Composite Fish Culture? List all zones and fish species used.", a: "Raising 5–6 compatible species inside one pond so every ecological niche gets used without rivalry: Catla (surface feeder), Rohu (middle column), Mrigal & Common Carp (bottom feeders), Grass Carp (aquatic weeds).", marks: 4 },
        { q: "State the major bottleneck of composite fish culture and its scientific solution.", a: "Many fish breed strictly during monsoon mixing wild eggs; hormonal stimulation inside captive hatcheries yields pure high-quality fish seed year-round.", marks: 2 },
        { q: "What is pasturage in apiculture and why is Italian bee (Apis mellifera) preferred?", a: "Pasturage means flowers supplying nectar/pollen determining honey taste & quantity. Apis mellifera collects huge honey yields, breeds fast, stays cleanly in hives, and stings rarely.", marks: 3 },
        { q: "What are the three ways insect pests damage crops?", a: "1) Cutting roots/stems/leaves; 2) Sucking cell sap; 3) Boring inside stems and fruits.", marks: 2 },
        { q: "Compare Capture Fishing vs Mariculture / Aquaculture.", a: "Capture fishing harvests wild rivers/oceans directly; Mariculture/Aquaculture farms cultivated marine/freshwater fish, prawns, mussels, and oysters systematically.", marks: 2 },
        { q: "Why is dwarfness considered a desirable agronomic trait in cereal crops like wheat?", a: "Short sturdy stalks resist toppling by wind and invest nutrients into heavy grain heads rather than excess straw.", marks: 2 },
        { q: "What is Green Manure?", a: "Ploughing fast-growing green plants like Sunn hemp or Guar back into soil before sowing to enrich organic nitrogen and phosphorus naturally.", marks: 2 },
        { q: "Explain why River Lift Systems and Check-dams aid drought irrigation.", a: "River lift pumps river water directly onto nearby fields when canals fail; check-dams trap monsoon rainwater recharging groundwater and halting soil erosion.", marks: 2 },
        { q: "[NTSE PYQ] Who spearheaded India's Green Revolution vs White Revolution?", a: "Dr. M.S. Swaminathan (Green Revolution, grains) and Dr. Verghese Kurien (White Revolution, milk).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Which bio-fertilizer organism helps paddy fields fix atmospheric nitrogen naturally?", a: "Blue-green algae (Cyanobacteria like Anabaena/Nostoc) and Azolla.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Identify one exotic milch cow breed and one indigenous draught/milch breed.", a: "Exotic: Jersey / Brown Swiss; Indigenous: Red Sindhi / Sahiwal.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Biological weed control agent for prickly pear cactus (Opuntia) is:", a: "Cochineal insect (Dactylopius).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Why does excessive irrigation alongside chemical fertilizers cause algal blooms?", a: "Fertilizer nitrates/phosphates run off into ponds fueling rapid algal overgrowth (eutrophication) that depletes dissolved oxygen suffocating fish.", marks: 2, tag: "NTSE PYQ" },
        { q: "What are two advantages of shorter maturity duration varieties?", a: "Lets farmers harvest multiple crops per year and minimizes harvest-stage hailstorm/pest risks.", marks: 2 }
      ],
      mcqs: [
        { q: "Which of the following is a KHARIF crop?", options: ["Wheat", "Gram", "Paddy (Rice)", "Mustard"], ans: 2, explanation: "Paddy grows in warm rainy monsoon months (June–Oct)." },
        { q: "Which species feeds near the SURFACE of a composite fish pond?", options: ["Rohu", "Mrigal", "Catla", "Common Carp"], ans: 2, explanation: "Catla feeds on surface plankton; Rohu mid-zone; Mrigal bottom." },
        { q: "Italian honeybee variety favored for high commercial honey yield is:", options: ["Apis cerana indica", "Apis dorsata", "Apis florae", "Apis mellifera"], ans: 3, explanation: "Gentle, stays in hive, high honey output." },
        { q: "Which is a WEED harming crop nutrition?", options: ["Soyabean", "Parthenium (Carrot grass)", "Pigeon pea", "Lentil"], ans: 1, explanation: "Xanthium, Parthenium, and Cyperinus rotundus are damaging weeds." },
        { q: "[NTSE PYQ] Father of India's White Revolution (Operation Flood milk surge) is:", options: ["M.S. Swaminathan", "Verghese Kurien", "Homi Bhabha", "C.V. Raman"], ans: 1, explanation: "Dr. Verghese Kurien transformed Indian dairy." },
        { q: "Which is a MICRONUTRIENT needed in small trace quantities?", options: ["Nitrogen", "Phosphorus", "Zinc", "Potassium"], ans: 2, explanation: "N, P, K are Macronutrients; Zinc, Iron, Boron are Micronutrients." },
        { q: "Growing soyabean and maize in planned alternating rows is:", options: ["Mixed cropping", "Inter-cropping", "Monoculture", "Crop rotation"], ans: 1, explanation: "Definite alternating row geometry characterizes inter-cropping." },
        { q: "Poultry birds reared strictly for tender meat production are:", options: ["Layers", "Broilers", "Drones", "Workers"], ans: 1, explanation: "Layers lay eggs; Broilers supply meat." },
        { q: "Compost prepared rapidly using earthworms is called:", options: ["Green manure", "Vermicompost", "Urea", "Potash"], ans: 1, explanation: "Earthworms accelerate organic breakdown cleanly." },
        { q: "[NTSE PYQ] Which aquatic fish cleans weeds inside a composite culture pond?", options: ["Catla", "Rohu", "Grass Carp", "Mrigal"], ans: 2, explanation: "Grass Carp grazes aquatic plant weeds." },
        { q: "Which pair contains TWO Indian indigenous milch cow breeds?", options: ["Jersey & Brown Swiss", "Red Sindhi & Sahiwal", "Holstein & Jersey", "Aseel & Leghorn"], ans: 1, explanation: "Red Sindhi & Sahiwal carry strong local disease tolerance." },
        { q: "How many total nutrients are considered essential for green plants?", options: ["6", "10", "13", "16"], ans: 3, explanation: "3 (C, H, O) + 6 macro + 7 micro = 16 essential elements." },
        { q: "Which crop rotation partner enriches depleted soil nitrogen naturally?", options: ["Rice", "Sugarcane", "Legumes (Peas/Gram)", "Maize"], ans: 2, explanation: "Rhizobium in legume root nodules fixes atmospheric N₂." },
        { q: "Broiler chicken feed is deliberately enriched with protein, fat, and:", options: ["Vitamin C only", "Vitamins A and K", "Calcium carbonate alone", "Sugar syrup"], ans: 1, explanation: "Supports rapid lean muscle growth and immunity." },
        { q: "Why is neem/turmeric mixed in organic grain storage?", options: ["Flavour", "Natural biopesticide repelling insects", "Moisture boost", "Colouring"], ans: 1, explanation: "Safely deters storage weevils without toxic residues." },
        { q: "Major problem solving wild breeding gaps in composite fish culture uses:", options: ["Sea salt", "Hormonal stimulation in hatcheries", "High-voltage nets", "Extra ice"], ans: 1, explanation: "Spawns pure single-species fish seed year-round." },
        { q: "Which animal is an exotic poultry egg-laying breed?", options: ["Aseel", "White Leghorn", "Sahiwal", "Rohu"], ans: 1, explanation: "White Leghorn is exotic; Aseel is Indian indigenous." },
        { q: "Ploughing young sunn hemp directly back into soil creates:", options: ["Vermicompost", "Green manure", "NPK factory salt", "Fodder"], ans: 1, explanation: "Supplies organic N and P before main sowing." },
        { q: "[NTSE PYQ] Pasturage in apiculture directly determines:", options: ["Bee sting strength", "Quality, flavour, and yield of honey", "Hive wood weight", "Queen lifespan only"], ans: 1, explanation: "Nectar-bearing flora governs honey aroma and output." },
        { q: "Check-dams and Dugwell recharge structures primarily solve:", options: ["Weed growth", "Irrigation water scarcity & soil erosion", "Insect attacks", "Grain rot"], ans: 1, explanation: "Capture monsoon runoff raising local water tables." },
        { q: "Which three macronutrients dominate commercial synthetic fertilizers?", options: ["Ca, Mg, S", "N, P, K (Nitrogen, Phosphorus, Potassium)", "Fe, Zn, Cu", "C, H, O"], ans: 1, explanation: "NPK blends fuel fast vegetative/grain growth." },
        { q: "Which factor is an ABIOTIC crop stress?", options: ["Fungal rust", "Stem borer insects", "Drought, salinity & frost", "Weeds"], ans: 2, explanation: "Non-living physical stresses = Abiotic." },
        { q: "Eutrophication in ponds near over-fertilized farms kills fish by depleting:", options: ["Sunlight", "Dissolved Oxygen", "Nitrogen", "Salt"], ans: 1, explanation: "Decaying algal blooms strip aquatic O₂." },
        { q: "Which fish feeds along the MIDDLE column of a pond?", options: ["Catla", "Rohu", "Mrigal", "Grass Carp"], ans: 1, explanation: "Rohu is the middle-zone column feeder." },
        { q: "[NTSE PYQ] Green Revolution boosted India's wheat and rice harvests primarily through:", options: ["Slash-and-burn", "High-Yielding Varieties (HYV), irrigation & fertilizers", "Manual weeding alone", "Beekeeping"], ans: 1, explanation: "Semi-dwarf HYV seeds paired with fertilizers/irrigation tripled yields." }
      ]
    }
  }
};
