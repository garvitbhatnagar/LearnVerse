// Class 10 Science (Code 086) — Chapters 11 to 13
module.exports = {
  "c10-sci_ch11": {
    chapterNum: 11,
    title: "Electricity",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "Electricity powers smartphones, high-speed trains, hospitals, and global computing. Understanding how charges flow through metallic conductors under potential difference unlocks circuit design, domestic wiring safety, and household energy billing.<br><br>This high-scoring physics chapter teaches Electric Current (I = Q/t), Potential Difference (V = W/Q), Ohm's Law (V = IR), Resistance & Resistivity (R = ρl/A), Series vs Parallel networks, Joule's Heating Law (H = I²Rt), Electric Power (P = VI), and kilowatt-hour (kWh) energy units.",
    learningObjectives: [
      "Calculate electric charge, number of electrons in 1 Coulomb, current, and potential difference using standard SI formulas.",
      "State and verify Ohm's Law experimentally via V-I graphs.",
      "Explain four factors controlling wire resistance and contrast resistivity of conductors vs alloys.",
      "Derive and solve equivalent resistance numericals for Series and Parallel resistor combinations.",
      "Apply Joule's Law of Heating to electric irons, toaster coils, bulbs, and protective safety fuses.",
      "Compute electric power and monthly domestic electricity bills in kWh (Commercial Units)."
    ],
    topics: [
      {
        id: "c10s11-t1",
        title: "1. Electric Current, Potential Difference & Ohm's Law",
        subtopics: ["Q = ne & I = Q/t", "Volt (V = W/Q)", "Ohm's Law & V-I Graph"],
        content: "<strong>Electric Current (I):</strong> Rate of flow of electric charge: <code>I = Q / t</code> (SI unit: <strong>Ampere (A)</strong> = 1 C/s; measured by low-resistance <strong>Ammeter</strong> wired in <em>series</em>). Conventional current flows + to -, opposite to electrons. 1 Coulomb contains <code>6.25 × 10¹⁸</code> electrons.<br><br><strong>Potential Difference (V):</strong> Work done moving 1 unit positive charge between two points: <code>V = W / Q</code> (SI unit: <strong>Volt (V)</strong> = 1 J/C; measured by high-resistance <strong>Voltmeter</strong> wired in <em>parallel</em>).<br><br><strong>Ohm's Law:</strong> At constant temperature, current through a metallic conductor is directly proportional to potential difference across its ends: <code>V ∝ I → V = I × R</code>. V-I graph is a straight line passing through origin whose slope gives resistance <code>R</code> (unit: <strong>Ohm Ω</strong>)."
      },
      {
        id: "c10s11-t2",
        title: "2. Factors Affecting Resistance & Resistivity",
        subtopics: ["R = ρl / A", "Wire Stretching Effect", "Why Alloys for Heating Coils"],
        content: "Resistance depends on:<br>1. Length (<code>R ∝ l</code>)<br>2. Cross-sectional area (<code>R ∝ 1/A</code>)<br>3. Nature of material (<strong>Resistivity ρ</strong>)<br>4. Temperature (increases with temperature in metals).<br>Formula: <code>R = ρ × (l / A)</code> where SI unit of resistivity <code>ρ</code> is <strong>Ω·m</strong>. Crucially, <code>ρ</code> depends ONLY on material & temperature—never length or thickness!<br><br><em>Copper/Aluminium</em> have low resistivity (~10⁻⁸ Ω·m) → transmission wires. <em>Nichrome alloy</em> has high resistivity and resists oxidation at red heat → toaster/iron heating elements. <em>Tungsten</em> melts at 3380°C → incandescent filaments filled with inert N₂/Ar."
      },
      {
        id: "c10s11-t3",
        title: "3. Resistors in Series vs Resistors in Parallel",
        subtopics: ["R_s = R₁ + R₂ + R₃", "1/R_p = 1/R₁ + 1/R₂ + 1/R₃", "Why Domestic Wiring is Parallel"],
        content: "• <strong>Series Circuit:</strong> Same current <code>I</code> flows through all resistors; voltage divides (<code>V = V₁ + V₂ + V₃</code>). Total resistance: <code>R_s = R₁ + R₂ + R₃</code> (larger than largest individual resistor).<br>• <strong>Parallel Circuit:</strong> Same voltage <code>V</code> across every branch; current divides (<code>I = I₁ + I₂ + I₃</code>). Total resistance: <code>1/R_p = 1/R₁ + 1/R₂ + 1/R₃</code> (smaller than smallest individual resistor).<br><br><strong>Why Parallel for Homes?</strong> (1) Each appliance gets full 220 V; (2) Independent ON/OFF switches; (3) If one bulb fuses, others stay glowing; (4) Lower total resistance allows needed current."
      },
      {
        id: "c10s11-t4",
        title: "4. Heating Effect of Current, Power & Household Bills",
        subtopics: ["Joule's Law H = I²Rt", "Electric Fuse Safety", "Power Formulas & 1 kWh = 3.6×10⁶ J"],
        content: "<strong>Joule's Law of Heating:</strong> Heat produced in a resistor equals <code>H = I²Rt = VIt = (V²/R)t</code> Joules.<br>• <em>Electric Fuse:</em> Low-melting tin-lead alloy wire placed in <em>series</em> with live wire; if overload/short-circuit exceeds rated amps (1A, 2A, 5A, 15A), Joule heat melts fuse breaking circuit safely.<br><br><strong>Electric Power:</strong> Rate of electrical energy consumption: <code>P = W/t = VI = I²R = V²/R</code> (SI unit: <strong>Watt W</strong>).<br><strong>Commercial Unit (1 Unit = 1 kWh):</strong> <code>1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ Joules</code>."
      }
    ],
    keyDefinitions: [
      { term: "1 Ampere (A)", definition: "Current when 1 Coulomb of charge flows through a cross-section in 1 second." },
      { term: "1 Volt (V)", definition: "Potential difference when 1 Joule of work moves 1 Coulomb charge between two points." },
      { term: "Ohm's Law", definition: "V = IR at constant physical conditions and temperature." },
      { term: "Resistivity (ρ)", definition: "Intrinsic material resistance of a 1 m cube conductor; unit is Ω·m." },
      { term: "Electric Power", definition: "Rate of electrical work/energy dissipation in Watt (1 W = 1 J/s)." },
      { term: "Kilowatt-hour (kWh)", definition: "Commercial electrical energy unit equal to 3.6 × 10⁶ Joules." }
    ],
    formulasAndEquations: [
      { name: "Charge & Current", formula: "Q = n·e  (e = 1.6×10⁻¹⁹ C)  |  I = Q / t", explanation: "Quantization of charge and rate of flow.", example: "I = 0.5 A for 10 min (600s) → Q = 300 C." },
      { name: "Ohm's Law & Resistance", formula: "V = I·R  |  R = ρ·l / A", explanation: "R in Ω, ρ in Ω·m.", example: "Doubling length & halving area quadruples R (4R)." },
      { name: "Equivalent Resistance", formula: "Series: R_s = R₁ + R₂  |  Parallel: 1/R_p = 1/R₁ + 1/R₂", explanation: "Parallel lowers net resistance.", example: "Two 6Ω resistors: Series = 12Ω, Parallel = 3Ω." },
      { name: "Joule Heating & Power", formula: "H = I²Rt  |  P = VI = I²R = V²/R", explanation: "Use I²R for series constant I; V²/R for parallel constant V.", example: "100W 220V bulb R = 220²/100 = 484 Ω." }
    ],
    visualAids: [
      {
        title: "Series vs Parallel Circuits Summary",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Parameter</th><th>Series Circuit</th><th>Parallel Circuit</th></tr></thead><tbody><tr><td>Current (I)</td><td>Identical through all</td><td>Splits inversely with R</td></tr><tr><td>Voltage (V)</td><td>Divides across resistors</td><td>Identical (220 V) across all</td></tr><tr><td>Net Resistance</td><td>Increases (R₁ + R₂)</td><td>Decreases (R₁R₂ / (R₁+R₂))</td></tr><tr><td>Single Break Effect</td><td>Entire circuit shuts off</td><td>Other branches keep running</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Ammeter always connects in SERIES (low R); Voltmeter always in PARALLEL (high R).",
      "Resistivity ρ does NOT change if you cut, double, or stretch a copper wire.",
      "Fuse wires always have low melting point and connect in SERIES along the live wire.",
      "A 40 W bulb has HIGHER resistance than a 100 W bulb at same 220 V (R = V²/P)."
    ],
    commonMistakes: [
      { mistake: "Forgetting to convert time from minutes/hours into seconds in H = I²Rt or Q = It.", correction: "Always use seconds for Joules/Coulombs; use hours + kW for kWh." },
      { mistake: "Leaving 1/R_p as final answer without inverting it.", correction: "If 1/R_p = 5/6, flip it: R_p = 6/5 = 1.2 Ω!" }
    ],
    summary: "Electric circuits move charge I = Q/t under potential difference V = W/Q obeying Ohm's Law V = IR. Conductor resistance depends on material resistivity ρ, length, and cross-section (R = ρl/A). While series wiring shares current, parallel domestic wiring preserves constant 220 V across appliances. Joule heating powers heaters and protective fuses, and energy consumption bills in kWh (3.6 × 10⁶ J).",
    quickRevision: [
      "1 Coulomb = 6.25 × 10¹⁸ electrons; e = 1.6 × 10⁻¹⁹ C.",
      "Series: I same, R_s = R₁ + R₂ | Parallel: V same, 1/R_p = 1/R₁ + 1/R₂.",
      "H = I²Rt Joules | P = VI = I²R = V²/R Watts.",
      "1 kWh = 3.6 × 10⁶ J."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Define 1 Ampere and calculate electrons constituting 1 Coulomb of charge.", a: "1 A is flow of 1 C/s. n = Q/e = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.", marks: 2 },
        { q: "Define electric potential difference and state how a voltmeter is connected.", a: "Work done per unit positive charge moving from one point to another (V = W/Q, unit Volt). Connected in PARALLEL across component.", marks: 2 },
        { q: "State Ohm's Law and draw/describe the V-I graph.", a: "At constant temperature, current through metallic conductor is proportional to potential difference across ends (V = IR). Graph is a straight line through origin.", marks: 2 },
        { q: "How much energy is given to each Coulomb of charge passing through a 6 V battery?", a: "Energy W = V × Q = 6 V × 1 C = 6 Joules.", marks: 1 },
        { q: "List four factors on which resistance of a conductor depends.", a: "1) Length (∝ l), 2) Area of cross-section (∝ 1/A), 3) Material nature (resistivity ρ), 4) Temperature.", marks: 2 },
        { q: "A 4 Ω wire is doubled on itself (folded in half). Find the new resistance.", a: "Length halves (l/2) and area doubles (2A). R_new = ρ(l/2)/(2A) = R/4 = 4/4 = 1 Ω.", marks: 3 },
        { q: "Why are coils of electric toasters and irons made of nichrome alloy rather than pure metal?", a: "Nichrome has higher resistivity producing ample heat AND does not oxidize (burn) readily at red-hot temperatures.", marks: 2 },
        { q: "Why is tungsten used almost exclusively for electric bulb filaments?", a: "Tungsten has an extraordinarily high melting point (~3380°C) and retains strength when glowing white-hot.", marks: 2 },
        { q: "Why are copper and aluminium usually employed for electricity transmission?", a: "They possess extremely low electrical resistivity (~10⁻⁸ Ω·m) minimizing heat losses along long cables.", marks: 2 },
        { q: "List four advantages of connecting electrical devices in parallel rather than series.", a: "1) All receive full 220 V, 2) Independent switches, 3) One faulty appliance leaves others working, 4) Lower equivalent resistance draws needed current.", marks: 3 },
        { q: "How can 2 Ω, 3 Ω, and 6 Ω resistors give total (a) 4 Ω and (b) 1 Ω?", a: "(a) Parallel 3Ω & 6Ω (= 2Ω) in series with 2Ω → 4Ω. (b) All three in parallel: 1/2 + 1/3 + 1/6 = 1 → 1Ω.", marks: 3 },
        { q: "State Joule's Law of Heating.", a: "Heat produced in a resistor is directly proportional to square of current (I²), resistance (R), and time (t): H = I²Rt.", marks: 2 },
        { q: "Why does the cord of an electric heater NOT glow while the heating element glows red?", a: "Same current flows through both in series, yet copper cord has negligible resistance while nichrome coil has huge resistance, so H = I²Rt concentrates heat in coil.", marks: 2 },
        { q: "Compute heat generated transferring 96000 C in 1 hour through 50 V.", a: "W = V × Q = 50 × 96000 = 4.8 × 10⁶ J (4800 kJ).", marks: 2 },
        { q: "An electric iron of 20 Ω draws 5 A. Calculate heat developed in 30 s.", a: "H = I²Rt = 5² × 20 × 30 = 25 × 600 = 15,000 J (15 kJ).", marks: 2 },
        { q: "What is an electric fuse and how does it work?", a: "Safety strip of low-melting alloy wired in series with live wire. Overload heats and melts the strip via I²Rt, breaking circuit before fire occurs.", marks: 2 },
        { q: "An electric heater rated 1500 W operates at 220 V. Find resistance and current drawn.", a: "I = P/V = 1500/220 = 6.82 A; R = V²/P = 48400/1500 = 32.27 Ω.", marks: 2 },
        { q: "Two bulbs 100 W 220 V and 60 W 220 V connect in parallel to 220 V. Find net current.", a: "Total P = 100 + 60 = 160 W. I = 160 / 220 = 0.727 A.", marks: 2 },
        { q: "A 400 W refrigerator runs 8 hours/day for 30 days at ₹3/kWh. Calculate monthly bill.", a: "Energy = 0.4 kW × 8 h × 30 = 96 kWh. Cost = 96 × 3 = ₹288.", marks: 3 },
        { q: "How many 176 Ω resistors in parallel carry 5 A on a 220 V line?", a: "Total R_eq = 220 / 5 = 44 Ω. n = 176 / 44 = 4 resistors.", marks: 3 },
        { q: "Which consumes more energy: a 250 W TV in 1 hr, or a 1200 W toaster in 10 min?", a: "TV = 250 × 1 = 250 Wh; Toaster = 1200 × (10/60) = 200 Wh. TV uses more.", marks: 2 },
        { q: "Convert 1 kWh into Joules.", a: "1 kWh = 1000 J/s × 3600 s = 3.6 × 10⁶ J.", marks: 2 },
        { q: "Why should an ammeter have very low resistance while a voltmeter needs very high resistance?", a: "Series ammeter shouldn't drop circuit current; parallel voltmeter shouldn't divert main branch current.", marks: 2 },
        { q: "If current increases 3x through a fixed resistor, by what factor does heat rate I²R rise?", a: "3² = 9 times.", marks: 1 },
        { q: "Why are inert Nitrogen or Argon filled inside incandescent bulbs?", a: "Unreactive gases prevent glowing hot tungsten from oxidizing and suppress filament evaporation.", marks: 2 }
      ],
      mcqs: [
        { q: "A wire of resistance R cut into 5 equal parts connected in parallel gives net R': ratio R/R' is:", options: ["1/25", "1/5", "5", "25"], ans: 3, explanation: "Each piece is R/5; 5 in parallel gives (R/5)/5 = R/25 → R/R' = 25." },
        { q: "Which term does NOT represent electric power?", options: ["I²R", "IR²", "VI", "V²/R"], ans: 1, explanation: "Valid power forms are VI, I²R, V²/R (not IR²)." },
        { q: "Electric bulb rated 220 V, 100 W operated at 110 V consumes power:", options: ["100 W", "75 W", "50 W", "25 W"], ans: 3, explanation: "R = 220²/100 = 484 Ω; at 110 V, P = 110²/484 = 25 W (1/4th)." },
        { q: "SI unit of electrical resistivity is:", options: ["Ohm (Ω)", "Ohm·metre (Ω·m)", "Volt/Amp", "Watt"], ans: 1, explanation: "ρ = RA/l → Ω·m²/m = Ω·m." },
        { q: "Two conducting wires of same material, length, diameter joined first series then parallel across V. Ratio of heat produced series:parallel is:", options: ["1:2", "2:1", "1:4", "4:1"], ans: 2, explanation: "R_s = 2R, R_p = R/2. At constant V, H = V²t/R → H_s/H_p = R_p/R_s = 1:4." },
        { q: "Instrument used to measure electric current is:", options: ["Voltmeter", "Ammeter", "Galvanometer", "Rheostat"], ans: 1, explanation: "Ammeter measures Amperes in series." },
        { q: "1 kilowatt-hour (kWh) equals:", options: ["3.6 × 10⁵ J", "3.6 × 10⁶ J", "3.6 × 10⁴ J", "1000 J"], ans: 1, explanation: "1000 W × 3600 s = 3,600,000 J." },
        { q: "Which is used for heating coils in electric irons?", options: ["Copper", "Tungsten", "Nichrome", "Aluminium"], ans: 2, explanation: "Nichrome alloy has high resistivity and resists oxidation." },
        { q: "Charge on 1 electron is:", options: ["1.6 × 10⁻¹⁹ C", "6.25 × 10¹⁸ C", "9.1 × 10⁻³¹ C", "1.6 × 10⁻¹⁶ C"], ans: 0, explanation: "Elementary charge e = 1.6 × 10⁻¹⁹ C." },
        { q: "Connecting 3 resistors of 3Ω each in parallel produces equivalent resistance:", options: ["9 Ω", "3 Ω", "1 Ω", "0.33 Ω"], ans: 2, explanation: "3 / 3 = 1 Ω." },
        { q: "Voltmeter is always connected in:", options: ["Series", "Parallel", "Diagonal", "Either"], ans: 1, explanation: "Measures potential drop across two points in parallel." },
        { q: "Number of electrons in 1 Coulomb is:", options: ["1.6 × 10¹⁹", "6.25 × 10¹⁸", "6.02 × 10²³", "3 × 10⁸"], ans: 1, explanation: "1 / 1.6×10⁻¹⁹ = 6.25 × 10¹⁸." },
        { q: "Fuse wire is always connected to the:", options: ["Neutral wire", "Earth wire", "Live wire in series", "Ground pin"], ans: 2, explanation: "Disconnects incoming high-voltage live supply on fault." },
        { q: "If conductor length is tripled and radius stays constant, resistance:", options: ["Triples", "Halves", "Becomes 1/3", "Stays same"], ans: 0, explanation: "R ∝ l." },
        { q: "Resistivity of a copper wire depends ONLY on:", options: ["Length", "Diameter", "Material & Temperature", "Voltage"], ans: 2, explanation: "Geometry doesn't alter intrinsic ρ." },
        { q: "Which bulb filament offers higher resistance at 220 V: 25 W or 100 W?", options: ["100 W", "25 W", "Both equal", "Zero"], ans: 1, explanation: "R = V²/P, so lower wattage (25 W) means higher resistance." },
        { q: "1 Joule per Coulomb equals 1:", options: ["Ampere", "Ohm", "Volt", "Watt"], ans: 2, explanation: "V = W / Q." },
        { q: "Device changing resistance smoothly to vary current in lab is:", options: ["Ammeter", "Rheostat", "Voltmeter", "Fuse"], ans: 1, explanation: "Variable resistor (rheostat) adjusts circuit current." },
        { q: "Maximum resistance made using five 1/5 Ω resistors is:", options: ["1/5 Ω", "10 Ω", "5 Ω", "1 Ω"], ans: 3, explanation: "Series gives maximum: 5 × (1/5) = 1 Ω." },
        { q: "Minimum resistance made using five 1/5 Ω resistors is:", options: ["1/25 Ω", "1/5 Ω", "1/10 Ω", "25 Ω"], ans: 0, explanation: "Parallel gives minimum: (1/5)/5 = 1/25 Ω." },
        { q: "A 100 W bulb burning 10 hours uses how many Units?", options: ["1000 units", "100 units", "10 units", "1 unit"], ans: 3, explanation: "0.1 kW × 10 h = 1 kWh = 1 Unit." },
        { q: "What happens to total current in parallel circuits as more appliances turn ON?", options: ["Drops", "Increases", "Stays constant", "Becomes zero"], ans: 1, explanation: "Adding parallel paths lowers net R_p, raising total current drawn." },
        { q: "Ohmic conductors display a V-I graph that is:", options: ["Parabolic", "Straight line through origin", "Circular", "Hyperbolic"], ans: 1, explanation: "V ∝ I means constant slope R." },
        { q: "Filament lamp gas prevents oxidation using:", options: ["Oxygen", "Hydrogen", "Argon / Nitrogen", "CO₂"], ans: 2, explanation: "Inert N₂/Ar stops white-hot tungsten burning." },
        { q: "If 2 A flows for 20 s, charge passed is:", options: ["10 C", "40 C", "0.1 C", "22 C"], ans: 1, explanation: "Q = I × t = 2 × 20 = 40 C." }
      ]
    }
  },

  "c10-sci_ch12": {
    chapterNum: 12,
    title: "Magnetic Effects of Electric Current",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "Electricity and magnetism are two faces of one force—electromagnetism! In 1820, Hans Christian Oersted discovered that electric current flowing through a wire deflects a nearby compass needle, launching electric motors, speakers, MRI scanners, and industrial cranes.<br><br>This chapter covers magnetic field lines & properties, Right-Hand Thumb Rule for straight wires and circular loops, Solenoids & Electromagnets, Force on current-carrying conductors (Fleming's Left-Hand Rule), AC vs DC supply, and Domestic Electric Circuits (Live, Neutral, Earth wires, Overloading, Short-circuiting, and Fuse protection).",
    learningObjectives: [
      "Sketch magnetic field lines around bar magnets, straight current conductors, circular loops, and solenoids.",
      "Apply Maxwell's Right-Hand Thumb Rule cleanly to determine magnetic field direction.",
      "Compare electromagnets vs permanent magnets and list factors boosting solenoid field strength.",
      "Apply Fleming's Left-Hand Rule to find magnetic force direction on current-carrying wires in external fields.",
      "Contrast Alternating Current (AC) vs Direct Current (DC) and explain safe Indian domestic circuit wiring (220 V, 50 Hz)."
    ],
    topics: [
      {
        id: "c10s12-t1",
        title: "1. Magnetic Field Lines & Current-Carrying Conductors",
        subtopics: ["Properties of Field Lines", "Right-Hand Thumb Rule", "Circular Loop & Solenoid"],
        content: "<strong>Magnetic Field Lines:</strong> Emerge from North pole, enter South pole externally, and return South → North internally forming closed continuous loops. Closeness of lines indicates strength; <strong>two field lines NEVER cross</strong> (crossing would mean a compass needle points in two directions simultaneously at one point!).<br><br><strong>Right-Hand Thumb Rule:</strong> Hold current-carrying wire in right hand with thumb pointing along current → curled fingers indicate magnetic field direction (concentric circles, <code>B ∝ I</code> and <code>B ∝ 1/r</code>).<br>• <em>Circular Loop:</em> Field lines straighten out near center; strength rises with turns <code>N</code>.<br>• <em>Solenoid:</em> Long helical coil of insulated copper wire acting identically to a bar magnet when carrying current (uniform parallel lines inside). Inserting soft iron core forms a powerful temporary <strong>electromagnet</strong>."
      },
      {
        id: "c10s12-t2",
        title: "2. Force on Current Conductor & Fleming's Left-Hand Rule",
        subtopics: ["Ampere's Kick Wire Experiment", "Fleming's Left-Hand Rule", "Maximum Force Condition"],
        content: "A current-carrying conductor placed inside an external magnetic field experiences a mechanical force (reversed if either current OR field reverses). Force is maximum when current sits <strong>perpendicular (90°)</strong> to magnetic field, and zero when parallel.<br><br><strong>Fleming's Left-Hand Rule:</strong> Stretch Thumb, Forefinger, and Middle finger mutually perpendicular:<br>• <strong>Forefinger:</strong> Magnetic Field direction (N → S)<br>• <strong>Middle finger:</strong> Current direction (+ → -)<br>• <strong>Thumb:</strong> Motion / Force on conductor."
      },
      {
        id: "c10s12-t3",
        title: "3. AC vs DC & Domestic Electric Circuits",
        subtopics: ["AC 50 Hz Advantages", "Live, Neutral & Earth Wires", "Overloading, Short-Circuit & Fuse"],
        content: "• <strong>DC (Direct Current):</strong> Flows steadily in one direction (cells/batteries).<br>• <strong>AC (Alternating Current):</strong> Reverses direction periodically; Indian mains supply operates at <strong>220 V, 50 Hz</strong> (reversing direction 100 times per second!). AC travels long distances with far lower power loss than DC.<br><br><strong>Domestic Wiring (Parallel):</strong><br>1. <strong>Live Wire (Red):</strong> +220 V potential.<br>2. <strong>Neutral Wire (Black):</strong> 0 V return path.<br>3. <strong>Earth Wire (Green):</strong> Connected to buried metal plate in soil, grounding metallic housings (fridges/irons) so accidental leakage trips fuse instead of electrocuting users.<br>• <em>Short-Circuiting:</em> Direct contact of bare Live and Neutral wires drops resistance near zero, spiking dangerous current.<br>• <em>Overloading:</em> Plugging too many heavy appliances into one socket exceeds wire rating."
      }
    ],
    keyDefinitions: [
      { term: "Magnetic Field Line", definition: "Closed curve tangent along which a hypothetical north pole moves in a magnetic field." },
      { term: "Solenoid", definition: "Cylindrical coil of many circular turns of insulated copper wire behaving like a bar magnet when powered." },
      { term: "Electromagnet", definition: "Temporary strong magnet formed by placing a soft iron core inside a current-carrying solenoid." },
      { term: "Fleming's Left-Hand Rule", definition: "Mutual 90° rule linking Field (Forefinger), Current (Middle), and Force (Thumb)." },
      { term: "Earthing", definition: "Connecting metal appliance bodies via green wire to ground for leakage current safety." },
      { term: "Short-Circuit", definition: "Abrupt near-zero resistance surge when naked live and neutral wires touch directly." }
    ],
    formulasAndEquations: [
      { name: "Indian Mains AC Specification", formula: "V_rms = 220 V  |  f = 50 Hz  |  Reversals/sec = 2f = 100", explanation: "Reverses polarity every 1/100 s (0.01 s).", example: "Domestic sockets supply 5 A (lights/fans) or 15 A (geysers/ACs)." }
    ],
    visualAids: [
      {
        title: "Domestic Three-Wire Coding & Safety",
        type: "Wiring Reference Table",
        html: `<table class="notes-data-table"><thead><tr><th>Wire Name</th><th>Traditional Insulation</th><th>Potential</th><th>Safety Role</th></tr></thead><tbody><tr><td>Live (Phase)</td><td>Red</td><td>220 V AC</td><td>Supplies incoming electrical power; fuse & switch attach here</td></tr><tr><td>Neutral</td><td>Black</td><td>0 V</td><td>Completes return path to substation</td></tr><tr><td>Earth</td><td>Green</td><td>0 V (Ground)</td><td>Low-resistance leakage path protecting user from shock</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Two magnetic field lines NEVER intersect because a compass needle cannot point two ways at once.",
      "Soft iron loses magnetism quickly when current switches off, ideal for electromagnets; steel retains magnetism for permanent magnets.",
      "Inside a solenoid, magnetic field is uniform (parallel straight lines) everywhere.",
      "Alpha particles (+ve) define current direction; electrons (-ve) move OPPOSITE to conventional current!"
    ],
    commonMistakes: [
      { mistake: "Using Fleming's Right-Hand Rule to find motor force.", correction: "Force/Motor direction uses Fleming's LEFT-Hand Rule." },
      { mistake: "Taking electron movement direction as 'Current' in Fleming's Left-Hand Rule.", correction: "Point Middle Finger OPPOSITE to electron motion (or same as proton/alpha particle)." }
    ],
    summary: "Electric current creates concentric magnetic fields mapped by the Right-Hand Thumb Rule and intensified inside soft-iron solenoids (electromagnets). Current conductors inside external magnetic fields feel perpendicular force governed by Fleming's Left-Hand Rule. Homes run 220 V, 50 Hz AC circuits wired in parallel across Red Live, Black Neutral, and Green Earth lines safeguarded by fuses against overloading and short circuits.",
    quickRevision: [
      "Field lines outside magnet: N → S; inside: S → N; never intersect.",
      "Right-Hand Thumb = Current; Curled fingers = Magnetic field.",
      "Left-Hand Rule: Thumb = Force/Motion, Forefinger = Field, Middle = Current.",
      "India AC = 220 V, 50 Hz (100 reversals/s). Earth wire = Green."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why does a compass needle deflect when brought near a bar magnet or current-carrying wire?", a: "Compass needle is itself a small pivoted bar magnet experiencing torque from surrounding magnetic fields created by bar magnets or electric currents.", marks: 2 },
        { q: "List three properties of magnetic field lines.", a: "1) Form closed continuous curves (N→S outside, S→N inside), 2) Crowding indicates stronger field near poles, 3) Never intersect each other.", marks: 3 },
        { q: "Why don't two magnetic field lines ever intersect each other?", a: "If two lines crossed, a compass placed at the intersection would have to point in two distinct directions simultaneously, which is physically impossible.", marks: 2 },
        { q: "State Maxwell's Right-Hand Thumb Rule.", a: "Imagine holding a current-carrying straight conductor in your right hand with thumb pointing along current; your fingers wrap around in the direction of magnetic field lines.", marks: 2 },
        { q: "What is a solenoid and what does the field inside it look like?", a: "A cylindrical coil of many turns of insulated copper wire. Inside, field lines are parallel straight lines showing uniform magnetic field strength.", marks: 2 },
        { q: "List three ways to increase the magnetic strength of an electromagnet.", a: "1) Increase electric current, 2) Increase number of coil turns per unit length, 3) Insert a soft iron core inside solenoid.", marks: 3 },
        { q: "Distinguish between an electromagnet and a permanent magnet.", a: "Electromagnet has temporary magnetism controllable by switching current and variable strength; Permanent magnet holds fixed steady magnetism (steel/alnico) without power.", marks: 2 },
        { q: "State Fleming's Left-Hand Rule.", a: "Stretch thumb, forefinger, and middle finger mutually at 90°: Forefinger = Magnetic Field, Middle finger = Current, Thumb = Force/Motion on conductor.", marks: 2 },
        { q: "When is the force experienced by a current-carrying conductor in a magnetic field largest?", a: "When the current direction lies perpendicular (90°) to the magnetic field.", marks: 1 },
        { q: "An electron enters a magnetic field at right angles from left while field goes vertically down. Find force direction.", a: "Conventional current goes right-to-left (opposite electron). Applying Fleming's Left-Hand Rule: Forefinger down, Middle left → Force pushes INTO the page.", marks: 3 },
        { q: "Why is alternating current (AC) preferred over direct current (DC) for long-distance transmission?", a: "AC voltage can easily be stepped up and down via transformers, drastically slashing I²R heat losses across national power grids.", marks: 2 },
        { q: "What is the frequency of AC mains in India and how many times does current reverse in 1 second?", a: "Frequency = 50 Hz; completes 50 cycles/s so current reverses direction 100 times per second.", marks: 2 },
        { q: "Explain the function of an earth wire in metallic appliances like irons or toasters.", a: "Green earth wire connects metal body directly to buried ground plate. Accidental live wire leakage drains harmlessly to Earth and trips fuse instead of shocking the user.", marks: 3 },
        { q: "Distinguish between short-circuiting and overloading.", a: "Short-circuit happens when bare live and neutral wires touch directly dropping resistance near zero. Overloading occurs when too many high-power appliances run on one circuit exceeding safe current.", marks: 3 },
        { q: "Why are two separate circuit ratings (5 A and 15 A) used in domestic homes?", a: "5 A circuits run light-load lamps/fans safely while thicker 15 A lines supply heavy heating loads (ACs, geysers, irons) without overheating.", marks: 2 },
        { q: "If current flows upward in a vertical wire, find magnetic field direction using Right-Hand Thumb Rule.", a: "Thumb points up → curled fingers show counter-clockwise circles around the wire when viewed from above.", marks: 2 },
        { q: "Why is soft iron chosen over hard steel as core for electromagnets?", a: "Soft iron magnetizes strongly on current yet loses magnetism instantly once switched off; steel retains permanent residual magnetism.", marks: 2 },
        { q: "A circular coil of 1 turn gives field B. What happens with N turns at same current?", a: "Magnetic field amplifies N times (N·B) because individual loop fields add constructively in the same direction.", marks: 2 },
        { q: "How does a fuse protect domestic circuits from overloading and short-circuiting?", a: "Fuse sits in series on live line; excessive current raises I²Rt heat melting the low-melting tin-lead wire, opening the circuit.", marks: 2 },
        { q: "Name two devices using current-carrying conductors and magnetic fields.", a: "Electric motors (fans/mixers) and loudspeakers / galvanometers.", marks: 1 },
        { q: "Which wire holds switch and fuse connections in a house—Live or Neutral?", a: "Always the Live wire, so switching OFF isolates dangerous 220 V voltage completely from the appliance.", marks: 2 },
        { q: "Why do magnetic field lines appear crowded near the poles of a bar magnet?", a: "Magnetic field intensity is strongest right at North and South poles where flux concentrates.", marks: 1 },
        { q: "An alpha particle moving North deflects West in a magnetic field. Find field direction.", a: "Alpha particle is +ve → Current = North; Force = West. Left-hand rule: Thumb West, Middle North → Forefinger points UPWARD.", marks: 3 },
        { q: "Draw/describe pattern of iron filings sprinkled around a straight vertical wire.", a: "Tapping cardboard arranges filings into concentric circles centered around the wire whose spacing widens farther outward.", marks: 2 },
        { q: "What precaution prevents overloading in household power strips?", a: "Never connect multiple high-wattage appliances (iron + kettle + heater) to one multi-plug extension socket.", marks: 2 }
      ],
      mcqs: [
        { q: "Magnetic field inside a long straight current-carrying solenoid is:", options: ["Zero", "Decreases toward ends", "Increases toward ends", "Same (uniform) at all interior points"], ans: 3, explanation: "Parallel equidistant interior field lines indicate uniform B." },
        { q: "At the time of short-circuit, current in the circuit:", options: ["Reduces substantially", "Does not change", "Increases heavily", "Varies continuously"], ans: 2, explanation: "Near-zero resistance causes enormous current spike I = V/R." },
        { q: "Which property of a proton can change while moving freely in a magnetic field?", options: ["Mass", "Speed", "Velocity and Momentum", "Charge"], ans: 2, explanation: "Magnetic force curves path direction, changing vector velocity and momentum." },
        { q: "Colour of Earth wire insulation in domestic circuits is:", options: ["Red", "Black", "Green", "Yellow"], ans: 2, explanation: "Green = Earth; Red = Live; Black = Neutral." },
        { q: "Rule giving direction of force on current conductor inside magnetic field is:", options: ["Right-hand thumb rule", "Fleming's Left-Hand Rule", "Ohm's Law", "Snell's Law"], ans: 1, explanation: "Left-Hand Rule maps Field + Current → Force." },
        { q: "Frequency of AC supplied in Indian households is:", options: ["60 Hz", "50 Hz", "100 Hz", "220 Hz"], ans: 1, explanation: "Indian mains run at 220 V, 50 Hz." },
        { q: "Core material best suited for making an electromagnet is:", options: ["Steel", "Copper", "Soft iron", "Plastic"], ans: 2, explanation: "Soft iron gains high magnetism quickly and demagnetizes cleanly." },
        { q: "Who discovered in 1820 that electric current creates a magnetic field?", options: ["Faraday", "Oersted", "Maxwell", "Ampere"], ans: 1, explanation: "Hans Christian Oersted noted compass deflection near a wire." },
        { q: "Magnetic field lines outside a bar magnet go from:", options: ["South to North", "North to South", "Center outward", "Nowhere"], ans: 1, explanation: "Emerge from N pole and enter S pole outside." },
        { q: "Force on a current conductor parallel to magnetic field lines is:", options: ["Maximum", "Zero", "Halved", "Doubled"], ans: 1, explanation: "F = BIl sin 0° = 0." },
        { q: "Two magnetic field lines:", options: ["Cross at poles", "Cross at equator", "Never intersect", "Form squares"], ans: 2, explanation: "Unique field direction per point forbids intersection." },
        { q: "Current from a dry cell battery is:", options: ["AC", "DC", "High-frequency pulse", "Zero"], ans: 1, explanation: "Chemical batteries supply steady Direct Current." },
        { q: "Domestic appliances connect across live and neutral in:", options: ["Series", "Parallel", "Diagonal", "Mixed star"], ans: 1, explanation: "Parallel delivers uniform 220 V to each socket." },
        { q: "Right-Hand Thumb Rule determines:", options: ["Force on wire", "Direction of magnetic field around current wire", "Induced EMF", "Resistance"], ans: 1, explanation: "Curled fingers show circular magnetic lines." },
        { q: "Appliances like geysers and ACs use ___ sockets.", options: ["5 A", "15 A", "1 A", "2 A"], ans: 1, explanation: "High-power heaters require 15 A heavy-duty lines." },
        { q: "A fuse wire is installed on the:", options: ["Earth line", "Neutral line", "Live line", "Outside meter only"], ans: 2, explanation: "Isolates dangerous high-potential live feed upon fault." },
        { q: "Magnetic field lines inside a bar magnet travel:", options: ["North to South", "South to North", "Sideways", "Do not exist"], ans: 1, explanation: "Complete closed loops returning S → N inside." },
        { q: "If an electron enters downward perpendicular to field going North, force points:", options: ["Upward", "East", "West", "South"], ans: 2, explanation: "Current is upward (opposite electron); field North → Left-hand thumb points West." },
        { q: "Overloading happens when:", options: ["Live touches Earth", "Too many high-power devices share one socket", "Switch is OFF", "Bulb burns out"], ans: 1, explanation: "Total current exceeds cable safe ampacity." },
        { q: "In 1 second, Indian 50 Hz AC reverses polarity:", options: ["25 times", "50 times", "100 times", "220 times"], ans: 2, explanation: "Two reversals per full AC wave × 50 = 100." },
        { q: "Increasing current through a straight wire makes surrounding field:", options: ["Weaker", "Stronger", "Reversed", "Disappear"], ans: 1, explanation: "B is directly proportional to current I." },
        { q: "Which appliance does NOT primarily rely on electromagnet action?", options: ["Electric bell", "Electric motor", "Toaster heating rod", "Speaker"], ans: 2, explanation: "Toaster uses Joule heating I²Rt rather than magnetic force." },
        { q: "Potential difference between Live and Neutral wire in India is:", options: ["110 V", "220 V", "440 V", "12 V"], ans: 1, explanation: "Standard residential mains RMS potential is 220 V." },
        { q: "Field around a straight wire forms:", options: ["Straight radial lines", "Concentric circles", "Ellipses", "Squares"], ans: 1, explanation: "Symmetric circular field centered on wire." },
        { q: "Main danger of damaged insulation on old live and neutral wires is:", options: ["Higher voltage", "Short-circuit fire risk", "Slow fan", "Lower bill"], ans: 1, explanation: "Exposed wires touch directly creating dangerous short-circuit sparks." }
      ]
    }
  },

  "c10-sci_ch13": {
    chapterNum: 13,
    title: "Our Environment",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "Every living organism interacts continuously with air, water, soil, sunlight, and neighbouring species inside delicate ecological networks. Throwing plastic into drains or spraying persistent pesticides onto crops triggers ripples traveling up entire food webs right onto our dinner plates.<br><br>This final Class 10 Science chapter examines ecosystems (biotic and abiotic factors), food chains & food webs, Raymond Lindeman's 10% energy flow law, biological magnification of toxic chemicals, stratospheric ozone depletion via CFCs, and responsible waste management separating biodegradable vs non-biodegradable materials.",
    learningObjectives: [
      "Identify natural and artificial ecosystems alongside their biotic (producers, consumers, decomposers) and abiotic parts.",
      "Construct food chains and food webs and explain unidirectional energy flow across trophic levels.",
      "Apply the 10% Energy Law numerically to explain why food chains rarely exceed 3–4 trophic levels.",
      "Explain biological magnification and why top carnivores (humans) accumulate maximum toxic pesticides.",
      "Describe ozone formation, protective UV shielding, CFC ozone depletion, and solid waste segregation."
    ],
    topics: [
      {
        id: "c10s13-t1",
        title: "1. Ecosystem Components, Food Chains & 10% Energy Law",
        subtopics: ["Biotic & Abiotic Factors", "Producers, Consumers, Decomposers", "10% Law Calculations", "Food Webs"],
        content: "An <strong>ecosystem</strong> unites living organisms (<em>biotic</em>: plants, animals, microbes) and non-living physical surroundings (<em>abiotic</em>: rainfall, temperature, wind, soil minerals). Natural ecosystems include forests, ponds, and lakes; artificial (man-made) ecosystems include crop fields and aquariums.<br><br><strong>Trophic Levels & Energy Flow:</strong><br>• 1st Level: <strong>Producers</strong> (green plants/algae capturing ~1% of falling solar energy).<br>• 2nd Level: <strong>Primary Consumers</strong> (Herbivores: deer, grasshopper).<br>• 3rd Level: <strong>Secondary Consumers</strong> (Small carnivores: frog).<br>• 4th Level: <strong>Tertiary Consumers</strong> (Top carnivores: snake, hawk).<br>• <strong>Decomposers</strong> (bacteria & fungi) recycle dead organic matter back to soil nutrients.<br><br><strong>10% Law:</strong> Only ~<strong>10%</strong> of energy entering one trophic level is converted into biomass for the next level; 90% escapes as heat, digestion, movement, and respiration. Energy flow is strictly <strong>unidirectional</strong>, limiting food chains to 3–4 steps."
      },
      {
        id: "c10s13-t2",
        title: "2. Biological Magnification & Decomposers Role",
        subtopics: ["Pesticide Accumulation", "Top Predator Hazard", "Natural Cleaning"],
        content: "<strong>Biological Magnification (Biomagnification):</strong> Non-biodegradable toxic chemicals (DDT, mercury, crop pesticides) wash into water and soil, get absorbed by plants/plankton, and cannot be metabolized or excreted. Since higher animals eat large amounts of lower-level food, toxin concentration rises sharply at each trophic step—reaching highest dangerous levels in <strong>humans</strong> at the top of food webs.<br><br><strong>Decomposers:</strong> Without bacteria and fungi, dead bodies and garbage would pile up without recycling soil minerals back to plants."
      },
      {
        id: "c10s13-t3",
        title: "3. Ozone Layer Depletion & Managing Waste",
        subtopics: ["O₃ Formation & UV Protection", "CFCs & Montreal Protocol", "Biodegradable vs Non-Biodegradable"],
        content: "<strong>Ozone (O₃):</strong> Deadly poison at ground level, yet crucial shield ~15–50 km up in the stratosphere blocking harmful ultraviolet (UV) radiation (which causes skin cancer, cataracts, and immune damage). UV splits O₂ into free atoms: <code>O₂ xrightarrow{UV} O + O</code>, then <code>O + O₂ → O₃</code>.<br><strong>Depletion:</strong> Chlorofluorocarbons (<strong>CFCs</strong>) released from old refrigerators and aerosol sprays reached the stratosphere destroying O₃. In 1987, the <strong>UNEP Montreal Protocol</strong> froze CFC production successfully.<br><br><strong>Waste Management:</strong> <em>Biodegradable</em> wastes (vegetable peels, paper, cotton) break down naturally via microbial enzymes; <em>non-biodegradable</em> plastics and glass persist for centuries causing soil/water pollution. Why are enzymes specific? Microbial enzymes decompose organic structures cleanly yet fail to digest synthetic plastic polymers."
      }
    ],
    keyDefinitions: [
      { term: "Ecosystem", definition: "Self-sustaining functional unit combining interacting living organisms (biotic) and physical environment (abiotic)." },
      { term: "Trophic Level", definition: "Each distinct feeding step in a food chain where energy transfers upward." },
      { term: "10% Law", definition: "Only ~10% of stored energy transfers to the next trophic level while ~90% is spent/lost." },
      { term: "Biomagnification", definition: "Progressive increase in concentration of non-biodegradable toxins across successive trophic levels." },
      { term: "Ozone (O₃)", definition: "Triatomic oxygen molecule shielding Earth in stratosphere against harmful solar UV rays." },
      { term: "Biodegradable", definition: "Substances broken down safely into simple inorganic matter by biological enzyme action." }
    ],
    formulasAndEquations: [
      { name: "Stratospheric Ozone Synthesis", formula: "O₂ xrightarrow{UV} O + O  ;  O + O₂ → O₃", explanation: "UV photons split dioxygen forming nascent oxygen that merges with O₂.", example: "Maintains protective UV shield." },
      { name: "10% Energy Transfer", formula: "E_{n+1} = 0.10 × E_n", explanation: "90% lost as heat/life work at every step.", example: "If plants trap 10,000 J → Herbivores get 1,000 J → Carnivores get 100 J → Top hawks get 10 J." }
    ],
    visualAids: [
      {
        title: "10% Energy Pyramid Example (Grassland)",
        type: "Ecological Flowchart",
        html: `<table class="notes-data-table"><thead><tr><th>Trophic Level</th><th>Organism</th><th>Available Energy</th></tr></thead><tbody><tr><td>T₁ (Producers)</td><td>Grass (captures ~1% sunlight)</td><td>10,000 J</td></tr><tr><td>T₂ (Primary Consumer)</td><td>Deer / Grasshopper</td><td>1,000 J</td></tr><tr><td>T₃ (Secondary Consumer)</td><td>Frog / Fox</td><td>100 J</td></tr><tr><td>T₄ (Tertiary Consumer)</td><td>Snake / Tiger</td><td>10 J</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Green plants capture only ~1% of total sunlight energy striking leaves (then 10% moves up each consumer step).",
      "Energy flow in an ecosystem is ALWAYS unidirectional (cannot return to Sun); nutrients recycle.",
      "An aquarium needs periodic cleaning while a pond does not because a pond houses natural decomposers.",
      "Ozone is a deadly poison near ground yet protective in upper stratosphere."
    ],
    commonMistakes: [
      { mistake: "Applying 10% rule from sunlight to green plants.", correction: "Plants capture only ~1% of sunlight! The 10% rule applies FROM plants to herbivores onward." },
      { mistake: "Saying food chains stop at 4 steps because big animals run out of prey.", correction: "They stop because usable energy drops 10-fold per step leaving virtually zero energy past 4th level." }
    ],
    summary: "Ecosystems link biotic organisms and abiotic surroundings through food webs driven by unidirectional solar energy capture (~1% by plants) followed by 10% step transfers, limiting chains to 3–4 trophic levels. Non-biodegradable pesticides undergo biomagnification harming humans most, while CFCs thin the protective UV-blocking O₃ layer. Separating biodegradable and recyclable wastes preserves environmental balance.",
    quickRevision: [
      "Solar capture by plants = 1%; transfer to next trophic level = 10%.",
      "Unidirectional energy flow vs cyclic mineral recycling via decomposers.",
      "CFCs deplete stratospheric ozone (regulated by 1987 UNEP Montreal Protocol).",
      "Biomagnification = non-biodegradable pesticides peaking at top trophic level."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why are some substances biodegradable and some non-biodegradable?", a: "Biological enzymes secreted by decomposers are specific in action and break down natural organic bonds (food/paper), whereas synthetic plastics lack matching microbial enzymes and persist.", marks: 2 },
        { q: "Give any two ways in which biodegradable wastes would affect the environment.", a: "1) Piling waste attracts flies/mosquitoes spreading cholera/typhoid and releases foul gases; 2) Proper composting enriches soil fertility naturally.", marks: 2 },
        { q: "Give two ways non-biodegradable substances harm the environment.", a: "1) Plastics clog drains, soil, and kill cattle/marine life when ingested; 2) Toxic pesticides undergo biological magnification harming ecosystems.", marks: 2 },
        { q: "What are trophic levels? Give an example of a 4-step food chain.", a: "Feeding positions in a food chain. Example: Grass (Producer T₁) → Grasshopper (Primary Consumer T₂) → Frog (Secondary Consumer T₃) → Snake (Tertiary Consumer T₄).", marks: 2 },
        { q: "What is the role of decomposers in an ecosystem?", a: "Bacteria and fungi break down dead plants, animals, and wastes into simple inorganic minerals returning nutrients to soil for plant reuse and cleaning nature.", marks: 2 },
        { q: "What is ozone and how does it affect any ecosystem?", a: "Triatomic oxygen (O₃) shields Earth from solar UV-B radiation in upper stratosphere. Loss increases human skin cancers, eye cataracts, and damages crop/phytoplankton yields.", marks: 2 },
        { q: "How can you help in reducing the problem of waste disposal? Give two methods.", a: "1) Segregate kitchen biodegradable waste (composting) from dry recyclables (paper/metal/glass); 2) Adopt Reduce-Reuse-Recycle (carry cloth bags, avoid single-use plastic).", marks: 2 },
        { q: "Why is energy flow in an ecosystem described as unidirectional?", a: "Energy trapped by plants never returns to the Sun, and energy passed to herbivores never returns to plants—each step radiates unusable heat.", marks: 2 },
        { q: "Why do food chains generally consist of only three or four steps?", a: "By the 10% law, 90% of energy dissipates at every trophic step; beyond 4 steps, remaining energy is far too small to sustain viable populations.", marks: 2 },
        { q: "In the food chain Grass → Goat → Tiger, if Grass has 5000 J, how much reaches Tiger?", a: "Grass (5000 J) → Goat (10% = 500 J) → Tiger (10% = 50 J).", marks: 2 },
        { q: "How much sunlight energy falling on green leaves is actually converted into food energy?", a: "Approximately 1% of incident solar radiation is captured by terrestrial plants.", marks: 1 },
        { q: "What is biological magnification? Will its level differ at different trophic levels?", a: "Accumulation of non-biodegradable chemicals like DDT along a food chain. Yes—concentration amplifies steadily, peaking at maximum inside top carnivores/humans.", marks: 3 },
        { q: "Why does an aquarium need periodic manual cleaning while ponds do not?", a: "A pond is a self-sustaining natural ecosystem containing active decomposers, water circulation, and plant cycles; artificial aquariums lack full decomposer balance.", marks: 2 },
        { q: "Why is damage to the ozone layer a serious global concern and what step cured it?", a: "UV rays cause skin cancers and crop damage. In 1987, UNEP forged an international agreement freezing CFC production at 1986 levels and adopting CFC-free refrigerants.", marks: 3 },
        { q: "What will happen if we kill ALL organisms in one trophic level (say deer/herbivores)?", a: "Producers overgrow wildly while carnivores above starve to extinction, collapsing ecosystem stability.", marks: 2 },
        { q: "Write chemical equations showing ozone formation in stratosphere.", a: "O₂ xrightarrow{UV} O + O; then O + O₂ → O₃.", marks: 2 },
        { q: "Distinguish between food chain and food web.", a: "Food chain is a single linear feeding pathway; food web is an interlocking network of multiple food chains offering alternative prey stability.", marks: 2 },
        { q: "Which human habits pollute ecosystems through disposable plastic cups vs kulhads vs paper cups?", a: "Plastic cups pollute permanently; earthen kulhads consume fertile topsoil; biodegradable disposable paper cups balance low impact and decomposability.", marks: 2 },
        { q: "Why does washing vegetables fail to remove all pesticide residues?", a: "Systemic pesticides dissolve inside plant tissues via soil water absorption and stay bound internally.", marks: 2 },
        { q: "Name two biotic and two abiotic components of a forest ecosystem.", a: "Biotic: Oak trees, deer. Abiotic: Rainfall, soil pH/minerals.", marks: 2 },
        { q: "How do green plants bridge abiotic and biotic worlds?", a: "Plants absorb abiotic CO₂, water, minerals, and solar energy to manufacture biotic organic food feeding all animals.", marks: 2 },
        { q: "State the 5 R's of waste management.", a: "Refuse, Reduce, Reuse, Repurpose, Recycle.", marks: 2 },
        { q: "Why is ozone toxic on Earth's surface yet essential at 30 km altitude?", a: "Ground-level ozone irritates lungs and damages leaves as a strong oxidant; stratospheric ozone safely absorbs lethal UV-C/UV-B radiation.", marks: 2 },
        { q: "Why can't top carnivores outnumber herbivores in an ecosystem?", a: "10% energy drops exponentially restrict biomass available at top trophic pyramids.", marks: 2 },
        { q: "Identify an artificial ecosystem and state why it needs maintenance.", a: "Crop field or aquarium; lacks full natural biodiversity and decomposer loops, requiring irrigation, weeding, or cleaning.", marks: 2 }
      ],
      mcqs: [
        { q: "Which of the following groups contain ONLY biodegradable items?", options: ["Grass, flowers and leather", "Grass, wood and plastic", "Fruit-peels, cake and lime-juice", "Both (A) and (C)"], ans: 3, explanation: "Grass, flowers, leather, fruit peels, cake, and lime juice are all natural organic matter." },
        { q: "Which constitutes a natural food chain?", options: ["Grass, wheat and mango", "Grass, goat and human", "Goat, cow and elephant", "Grass, fish and goat"], ans: 1, explanation: "Producer (Grass) → Herbivore (Goat) → Omnivore (Human)." },
        { q: "Which are environment-friendly practices?", options: ["Carrying cloth-bags while shopping", "Switching off unnecessary lights/fans", "Walking instead of car for short trips", "All of the above"], ans: 3, explanation: "All reduce plastic waste and fossil fuel carbon emissions." },
        { q: "Ozone layer is chiefly depleted by:", options: ["CO₂", "CFCs", "Methane", "Nitrogen"], ans: 1, explanation: "Chlorofluorocarbons release chlorine radicals breaking O₃." },
        { q: "Percentage of energy transferred from one trophic level to next is about:", options: ["1%", "10%", "50%", "90%"], ans: 1, explanation: "Lindeman's 10% energy transfer law." },
        { q: "Percentage of solar energy captured by green leaves for photosynthesis is ~:", options: ["1%", "10%", "25%", "90%"], ans: 0, explanation: "Plants convert roughly 1% of falling solar energy into biomass." },
        { q: "Highest concentration of non-biodegradable DDT inside a food chain occurs in:", options: ["Phytoplankton", "Small fish", "Large fish", "Fish-eating birds/humans"], ans: 3, explanation: "Biomagnification peaks at the topmost consumer." },
        { q: "Which is an artificial (man-made) ecosystem?", options: ["Forest", "Pond", "Lake", "Aquarium"], ans: 3, explanation: "Aquariums and crop fields are constructed by humans." },
        { q: "Decomposers in an ecosystem are mainly:", options: ["Plants and rabbits", "Bacteria and fungi", "Snakes and eagles", "Algae and protozoa"], ans: 1, explanation: "Saprotrophic bacteria and fungi recycle dead matter." },
        { q: "Energy flow inside any ecosystem is always:", options: ["Cyclic", "Bidirectional", "Unidirectional", "Random"], ans: 2, explanation: "Solar heat dissipates; energy never flows backward." },
        { q: "Ground-level ozone is:", options: ["Harmless nutrient", "Deadly poison/pollutant", "Fertilizer", "Pure oxygen"], ans: 1, explanation: "Tropospheric O₃ harms respiratory tissues and crops." },
        { q: "Which UV radiation problem does stratospheric ozone prevent?", options: ["Acid rain", "Skin cancer & cataracts", "Global warming", "Earthquakes"], ans: 1, explanation: "UV-B causes skin carcinoma, DNA mutations, and eye cataracts." },
        { q: "UNEP 1987 agreement freezing CFC production was signed in:", options: ["Kyoto", "Montreal", "Paris", "Rio"], ans: 1, explanation: "Montreal Protocol protected the ozone layer." },
        { q: "If primary producer holds 2000 J, secondary consumer (3rd level) receives:", options: ["2000 J", "200 J", "20 J", "2 J"], ans: 2, explanation: "2000 (T₁) → 200 (T₂) → 20 J (T₃)." },
        { q: "Green plants occupy which trophic level?", options: ["First", "Second", "Third", "Fourth"], ans: 0, explanation: "Autotrophic producers always form T₁." },
        { q: "Why don't decomposers break down plastic bags?", options: ["Too colourful", "Enzymes act specifically on natural polymers only", "Plastic is wet", "Too heavy"], ans: 1, explanation: "Synthetic polymers resist biological enzymatic hydrolysis." },
        { q: "Abiotic component among these is:", options: ["Bacteria", "Earthworm", "Soil temperature & sunlight", "Mango tree"], ans: 2, explanation: "Physical non-living factors are abiotic." },
        { q: "Food chains rarely exceed 4 trophic levels because:", options: ["Predators are lazy", "Too little usable energy remains", "Too much water", "Oxygen finishes"], ans: 1, explanation: "90% energy loss per step leaves minimal support beyond T₄." },
        { q: "Interlocking network of multiple food chains is a:", options: ["Trophic pyramid", "Food web", "Biosphere", "Biomagnification"], ans: 1, explanation: "Food webs stabilize ecosystems via alternate prey." },
        { q: "Which waste goes into the GREEN compost bin?", options: ["Glass bottles", "Polythene bags", "Vegetable peels & tea leaves", "Broken batteries"], ans: 2, explanation: "Wet biodegradable organic kitchen waste composts cleanly." },
        { q: "In Aquatic food chain: Algae → Small fish → Big fish → Kingfisher, maximum pesticides sit in:", options: ["Algae", "Small fish", "Big fish", "Kingfisher"], ans: 3, explanation: "Top bird accumulates highest biomagnified dose." },
        { q: "Removing all carnivores from a forest immediately causes:", options: ["Herbivores to starve", "Herbivore population explosion & overgrazing", "Soil improvement", "Zero impact"], ans: 1, explanation: "Unchecked herbivores multiply until stripping vegetation bare." },
        { q: "Ozone molecule contains how many oxygen atoms?", options: ["1", "2", "3", "4"], ans: 2, explanation: "O₃ is triatomic oxygen." },
        { q: "Which chemical caused major ozone hole above Antarctica?", options: ["SO₂", "CFCs", "CO₂", "N₂O"], ans: 1, explanation: "Chlorofluorocarbons released chlorine radicals in polar clouds." },
        { q: "Which waste option is most eco-friendly for serving tea on trains?", options: ["Single-use plastic cups", "Topsoil-depleting kulhads", "Recyclable paper cups", "Styrofoam cups"], ans: 2, explanation: "Paper cups avoid toxic plastic waste and topsoil loss." }
      ]
    }
  }
};
