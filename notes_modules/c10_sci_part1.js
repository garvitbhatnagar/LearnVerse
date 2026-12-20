// Class 10 Science (Code 086) — Chapters 1 to 6
module.exports = {
  "c10-sci_ch1": {
    chapterNum: 1,
    title: "Chemical Reactions and Equations",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "A <strong>chemical reaction</strong> is a process in which one or more substances (reactants) undergo chemical transformation to form new substances (products) with entirely different physical and chemical properties. In our everyday life, processes such as milk souring, iron rusting in humid air, cooking food, cellular respiration, and fermentation of grapes all involve chemical reactions.<br><br>Unlike physical changes (melting ice, tearing paper), chemical changes alter molecular identity through breaking old chemical bonds and forming new ones. You can identify a chemical reaction through five primary observations: change in state, change in colour, evolution of a gas, change in temperature (exothermic/endothermic), or formation of an insoluble precipitate.",
    learningObjectives: [
      "Distinguish between physical changes and chemical reactions using observable indicators.",
      "Write word equations, skeletal equations, and fully balanced chemical equations with state symbols (s, l, g, aq).",
      "Apply the Law of Conservation of Mass using the hit-and-trial method.",
      "Classify chemical reactions into Combination, Decomposition (Thermal, Electrolytic, Photolytic), Displacement, Double Displacement, and Redox reactions.",
      "Identify oxidizing and reducing agents in everyday and laboratory redox reactions.",
      "Explain real-life oxidative processes—corrosion and rancidity—along with scientific prevention methods."
    ],
    topics: [
      {
        id: "c10s1-t1",
        title: "1. Chemical Equations and Step-by-Step Balancing Method",
        subtopics: ["Word vs Skeletal Equations", "Law of Conservation of Mass", "Hit-and-Trial Balancing", "State Symbols"],
        content: "A chemical equation represents a chemical reaction symbolically using chemical formulas. Reactants are written on the left-hand side (LHS) and products on the right-hand side (RHS), separated by an arrow (→).<br><br><strong>Why Balance?</strong> According to Antoine Lavoisier's <em>Law of Conservation of Mass</em>, matter can neither be created nor destroyed in a chemical reaction. Therefore, the total number of atoms of each element must be identical on both LHS and RHS.<br><br><strong>Step-by-Step Balancing Example (Steam + Iron):</strong><br>1. Write skeletal equation: <code>Fe + H₂O → Fe₃O₄ + H₂</code><br>2. Box formulas (never alter subscripts inside formulas).<br>3. Count atoms: LHS (Fe=1, H=2, O=1), RHS (Fe=3, H=2, O=4).<br>4. Balance Oxygen (highest count = 4): <code>Fe + 4H₂O → Fe₃O₄ + H₂</code><br>5. Balance Hydrogen (LHS now has 8 H): <code>Fe + 4H₂O → Fe₃O₄ + 4H₂</code><br>6. Balance Iron (RHS has 3 Fe): <code>3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)</code><br><br><strong>Physical State Symbols:</strong> (s) = solid, (l) = liquid, (g) = gas, (aq) = aqueous solution dissolved in water. Reaction conditions (temperature, pressure, catalyst, Δ for heat, hν for sunlight) are written above or below the arrow."
      },
      {
        id: "c10s1-t2",
        title: "2. Combination and Decomposition Reactions",
        subtopics: ["Combination (A + B → AB)", "Exothermic vs Endothermic", "Thermal Decomposition", "Electrolytic & Photolytic Decomposition"],
        content: "<strong>Combination Reactions:</strong> Two or more substances combine to form a single product.<br>• Burning of coal: <code>C(s) + O₂(g) → CO₂(g)</code><br>• Formation of water: <code>2H₂(g) + O₂(g) → 2H₂O(l)</code><br>• Slaking of Quicklime: <code>CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat</code> (Exothermic). When slaked lime is whitewashed onto walls, it reacts slowly with atmospheric CO₂ over 2–3 days to form shiny white marble-like <code>CaCO₃(s)</code>.<br><br><strong>Decomposition Reactions:</strong> A single compound breaks down into two or more simpler substances when supplied with energy (mostly endothermic):<br>• <em>Thermal (Heat):</em> Heating green ferrous sulphate crystals (<code>FeSO₄·7H₂O</code>) turns them white, then decomposes into reddish-brown ferric oxide + choking SO₂/SO₃ gases: <code>2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g)</code>. Heating white lead nitrate emits dense brown <code>NO₂</code> fumes and leaves yellow <code>PbO</code>: <code>2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g)</code>. Heating limestone gives quicklime for cement: <code>CaCO₃(s) → CaO(s) + CO₂(g)</code>.<br>• <em>Electrolytic (Electricity):</em> Electrolysis of acidified water yields H₂ (cathode) and O₂ (anode) in a 2:1 volume ratio: <code>2H₂O(l) → 2H₂(g) + O₂(g)</code>.<br>• <em>Photolytic (Sunlight):</em> White AgCl and pale-yellow AgBr turn grey in sunlight: <code>2AgCl(s) → 2Ag(s) + Cl₂(g)</code>. Used in black-and-white photography."
      },
      {
        id: "c10s1-t3",
        title: "3. Displacement and Double Displacement Reactions",
        subtopics: ["Reactivity Series Displacement", "Precipitation Reactions", "Neutralization"],
        content: "<strong>Displacement Reactions:</strong> A more reactive element displaces a less reactive element from its aqueous salt solution (<code>A + BC → AC + B</code>). For example, dipping an iron nail in blue copper sulphate solution turns the solution pale green and deposits reddish-brown copper on the nail:<br><code>Fe(s) + CuSO₄(aq) [Blue] → FeSO₄(aq) [Pale Green] + Cu(s) [Reddish-brown]</code><br>Similarly, zinc and lead displace copper from CuSO₄ and CuCl₂ respectively because Zn, Fe, and Pb sit above Cu in the reactivity series.<br><br><strong>Double Displacement Reactions:</strong> Two ionic compounds in aqueous solution exchange their ions to form two new compounds (<code>AB + CD → AD + CB</code>).<br>• <em>Precipitation Reaction:</em> Mixing sodium sulphate and barium chloride immediately produces an insoluble white precipitate of barium sulphate: <code>Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq)</code>. Mixing lead nitrate and potassium iodide produces a bright yellow precipitate of lead iodide: <code>Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)</code>.<br>• <em>Neutralization:</em> Acid + Base → Salt + Water (e.g., <code>HCl + NaOH → NaCl + H₂O</code>)."
      },
      {
        id: "c10s1-t4",
        title: "4. Oxidation, Reduction (Redox) and Daily-Life Effects",
        subtopics: ["Oxygen/Hydrogen & Electron Definitions", "Oxidizing & Reducing Agents", "Corrosion & Rusting", "Rancidity & Prevention"],
        content: "<strong>Redox Reactions:</strong> Oxidation is gain of oxygen, loss of hydrogen, or loss of electrons (OIL). Reduction is loss of oxygen, gain of hydrogen, or gain of electrons (RIG). Both always occur together.<br>Example: <code>CuO(s) + H₂(g) → Cu(s) + H₂O(l)</code>. Here CuO loses oxygen (reduced → Oxidizing Agent) while H₂ gains oxygen (oxidized → Reducing Agent). In <code>MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂</code>, MnO₂ is reduced and HCl is oxidized.<br><br><strong>Corrosion:</strong> Slow deterioration of metals by atmospheric oxygen, moisture, and acidic gases.<br>• Iron rusts to reddish-brown hydrated ferric oxide: <code>4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O</code>.<br>• Copper develops a green coat of basic copper carbonate: <code>CuCO₃·Cu(OH)₂</code>.<br>• Silver turns black forming silver sulphide (<code>Ag₂S</code>) with atmospheric H₂S.<br>Prevention: painting, oiling, galvanization (zinc coating), chrome plating, alloying (stainless steel).<br><br><strong>Rancidity:</strong> Aerial oxidation of fats and oils in food causing foul smell and bad taste. Prevented by flushing chip bags with inert nitrogen gas (N₂), adding antioxidants (BHA, BHT), airtight containers, refrigeration, and keeping away from light."
      }
    ],
    keyDefinitions: [
      { term: "Chemical Equation", definition: "Symbolic representation of a chemical reaction using formulas of reactants and products." },
      { term: "Balanced Equation", definition: "An equation with equal numbers of atoms of each element on both sides, obeying Conservation of Mass." },
      { term: "Combination Reaction", definition: "Two or more reactants combine to form one single product (A + B → AB)." },
      { term: "Decomposition Reaction", definition: "A single compound breaks into two or more simpler substances using heat, light, or electricity." },
      { term: "Displacement Reaction", definition: "A more reactive element displaces a less reactive element from its salt solution." },
      { term: "Double Displacement", definition: "Mutual exchange of ions between two aqueous ionic compounds forming new compounds." },
      { term: "Precipitate", definition: "An insoluble solid that separates out from an aqueous solution during a chemical reaction." },
      { term: "Exothermic Reaction", definition: "A reaction that releases heat energy into the surroundings (e.g., respiration, slaking quicklime)." },
      { term: "Endothermic Reaction", definition: "A reaction that absorbs energy from surroundings (e.g., photosynthesis, thermal decomposition)." },
      { term: "Oxidation & Reduction", definition: "Oxidation = gain of O / loss of H / loss of e⁻; Reduction = loss of O / gain of H / gain of e⁻." },
      { term: "Corrosion & Rusting", definition: "Gradual destruction of metals by air/moisture; iron forms flaky hydrated oxide Fe₂O₃·xH₂O." },
      { term: "Rancidity", definition: "Spoilage of oily/fatty food by oxidation, producing unpleasant odour and taste." }
    ],
    formulasAndEquations: [
      { name: "Slaking of Quicklime (Exothermic)", formula: "CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat", explanation: "Calcium oxide reacts with water forming slaked lime.", example: "Used in whitewashing; Ca(OH)₂ reacts with CO₂ in air to form CaCO₃ shiny finish." },
      { name: "Thermal Decomposition of Lead Nitrate", formula: "2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g)", explanation: "White lead nitrate yields yellow PbO residue and brown NO₂ gas.", example: "A classic board exam observation question." },
      { name: "Iron + Copper Sulphate", formula: "Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)", explanation: "Displacement reaction driven by reactivity difference.", example: "Blue solution turns pale green; brown Cu coats iron nail." },
      { name: "Copper Oxide Reduction", formula: "CuO(s) + H₂(g) → Cu(s) + H₂O(l)", explanation: "CuO is oxidizing agent (reduced); H₂ is reducing agent (oxidized).", example: "Black CuO powder turns brown metallic Cu on heating with H₂." }
    ],
    visualAids: [
      {
        title: "Comparison of Reaction Types",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Type</th><th>Pattern</th><th>Energy Profile</th><th>Classic Example</th></tr></thead><tbody><tr><td>Combination</td><td>A + B → AB</td><td>Usually Exothermic</td><td>CaO + H₂O → Ca(OH)₂</td></tr><tr><td>Decomposition</td><td>AB → A + B</td><td>Endothermic</td><td>CaCO₃ → CaO + CO₂</td></tr><tr><td>Displacement</td><td>A + BC → AC + B</td><td>Exothermic</td><td>Fe + CuSO₄ → FeSO₄ + Cu</td></tr><tr><td>Double Displacement</td><td>AB + CD → AD + CB</td><td>Minimal ΔH</td><td>BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl</td></tr></tbody></table>`
      }
    ],
    activities: [
      { num: "Activity 1.1", title: "Burning Magnesium Ribbon", aim: "Observe combination of Mg with O₂.", materials: "Mg ribbon, sandpaper, tongs, burner", procedure: "Clean Mg ribbon with sandpaper and burn in air.", observation: "Dazzling white flame forms white ash (MgO).", equation: "2Mg(s) + O₂(g) → 2MgO(s)", conclusion: "Magnesium oxide is basic; sandpaper removes prior MgCO₃ layer." },
      { num: "Activity 1.2", title: "Lead Nitrate + Potassium Iodide", aim: "Demonstrate precipitation.", materials: "Pb(NO₃)₂, KI solutions, test tube", procedure: "Mix clear Pb(NO₃)₂ and KI solutions.", observation: "Instant bright yellow precipitate forms.", equation: "Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)", conclusion: "Double displacement precipitation of insoluble yellow PbI₂." },
      { num: "Activity 1.3", title: "Zinc + Dilute Acid", aim: "Observe gas evolution & heat.", materials: "Zn granules, dil. H₂SO₄, flask", procedure: "Add acid to zinc; touch flask; bring lit splinter near mouth.", observation: "Flask warms; H₂ gas burns with 'pop' sound.", equation: "Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑", conclusion: "Exothermic single displacement releasing H₂." }
    ],
    importantPoints: [
      "Never alter chemical subscripts (e.g., H₂O cannot become H₂O₂) while balancing equations.",
      "Respiration is exothermic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy.",
      "Water electrolysis collects double volume of H₂ (cathode) compared to O₂ (anode).",
      "Silver chloride (AgCl) and AgBr are kept in dark bottles to avoid photolytic breakdown.",
      "Shiny finish on whitewashed walls appears after 2–3 days due to CaCO₃ formation.",
      "The substance that gets oxidized acts as the reducing agent, and vice versa."
    ],
    commonMistakes: [
      { mistake: "Changing subscripts like writing 2H₂O₂ instead of 2H₂O while balancing oxygen.", correction: "Only adjust stoichiometric coefficients in front of formulas." },
      { mistake: "Confusing oxidizing agent with the substance getting oxidized.", correction: "Oxidizing agent oxidizes others and gets REDUCED itself." },
      { mistake: "Calling white precipitation in BaCl₂ + Na₂SO₄ a simple combination reaction.", correction: "It is a double displacement and precipitation reaction exchanging Ba²⁺ and Na⁺ ions." }
    ],
    summary: "Chemical reactions transform reactants into new products while conserving mass and atoms. Balanced equations accurately capture atom counts and physical states. Reactions fall into five main classes—combination, decomposition (thermal, electrolytic, photolytic), displacement, double displacement, and redox—alongside exothermic/endothermic heat changes. In daily life, oxidation causes metal corrosion (rusting of iron) and food rancidity, both prevented via protective barriers, galvanization, nitrogen flushing, and antioxidants.",
    quickRevision: [
      "Conservation of mass: Total atoms LHS = Total atoms RHS.",
      "Combustion & respiration = Exothermic; Thermal decomposition & photosynthesis = Endothermic.",
      "Brown fumes on heating Pb(NO₃)₂ = NO₂; smell of burning sulphur from FeSO₄ = SO₂ + SO₃.",
      "Fe + CuSO₄ (blue) → FeSO₄ (pale green) + Cu (reddish-brown deposit).",
      "Pb(NO₃)₂ + 2KI → PbI₂ (yellow ppt) + 2KNO₃.",
      "Rust formula: Fe₂O₃·xH₂O; Copper green patina: CuCO₃·Cu(OH)₂; Silver tarnish: Ag₂S.",
      "Chip packets use N₂ gas to prevent lipid rancidity."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why should a magnesium ribbon be cleaned with sandpaper before burning in air?", a: "Magnesium reacts with moist air and CO₂ to form a dull protective coating of basic magnesium carbonate [MgCO₃·Mg(OH)₂]. Rubbing with sandpaper removes this inert layer so pure magnesium reacts smoothly with oxygen.", marks: 2 },
        { q: "Write balanced equation for: Hydrogen + Chlorine → Hydrogen chloride.", a: "H₂(g) + Cl₂(g) → 2HCl(g). Equalizing H and Cl requires coefficient 2 before HCl.", marks: 1 },
        { q: "Why is respiration considered an exothermic reaction? Write the equation.", a: "During respiration, cellular glucose reacts with oxygen releasing carbon dioxide, water, and biochemical energy (ATP) needed by cells: C₆H₁₂O₆(aq) + 6O₂(aq) → 6CO₂(aq) + 6H₂O(l) + Energy.", marks: 2 },
        { q: "Why are decomposition reactions called the opposite of combination reactions?", a: "In combination, two or more substances join to make one product (A + B → AB, usually releasing heat). In decomposition, one reactant breaks down into simpler products using energy (AB → A + B). E.g., 2H₂ + O₂ → 2H₂O vs 2H₂O → 2H₂ + O₂.", marks: 3 },
        { q: "What happens when quicklime reacts with water? Write the equation and state reaction type.", a: "Quicklime (CaO) reacts vigorously with water releasing significant heat to form slaked lime: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat. It is both a combination and exothermic reaction.", marks: 2 },
        { q: "A solution of substance 'X' is used for whitewashing. Name 'X' and write its reaction with water and later with air.", a: "X is Calcium oxide (CaO, quicklime). With water: CaO + H₂O → Ca(OH)₂ (slaked lime). On walls, Ca(OH)₂ reacts with atmospheric CO₂ to form shiny white CaCO₃: Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l).", marks: 3 },
        { q: "Why does the blue colour of copper sulphate change when an iron nail is dipped in it?", a: "Iron is more reactive than copper and displaces copper from CuSO₄: Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s). Blue Cu²⁺ ions are replaced by pale green Fe²⁺ ions, and reddish-brown copper deposits on the nail.", marks: 3 },
        { q: "What is observed when ferrous sulphate crystals are heated strongly? Write the balanced equation.", a: "Green FeSO₄·7H₂O crystals first lose water turning white, then decompose into reddish-brown Fe₂O₃ solid and pungent burning-sulphur gases SO₂ and SO₃: 2FeSO₄(s) → Fe₂O₃(s) + SO₂(g) + SO₃(g).", marks: 3 },
        { q: "Write the balanced chemical equation and observations for heating lead nitrate.", a: "2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g). Observations: crackling sound, yellow lead(II) oxide residue left behind, and dense brown fumes of nitrogen dioxide (NO₂).", marks: 3 },
        { q: "During electrolysis of water, why is the volume of gas collected at one electrode double the other?", a: "Water (H₂O) contains hydrogen and oxygen atoms in a 2:1 ratio. Decomposition yields 2H₂O(l) → 2H₂(g) + O₂(g), so 2 volumes of hydrogen collect at the cathode for every 1 volume of oxygen at the anode.", marks: 2 },
        { q: "Why is silver chloride stored in dark-coloured bottles?", a: "Silver chloride undergoes photolytic decomposition in sunlight to turn grey metallic silver and chlorine gas: 2AgCl(s) → 2Ag(s) + Cl₂(g). Dark bottles block sunlight and preserve the salt.", marks: 2 },
        { q: "Give one example each of thermal, electrolytic, and photolytic decomposition.", a: "Thermal: CaCO₃(s) → CaO(s) + CO₂(g). Electrolytic: 2H₂O(l) → 2H₂(g) + O₂(g). Photolytic: 2AgBr(s) → 2Ag(s) + Br₂(g).", marks: 3 },
        { q: "What is a precipitation reaction? Explain with an example.", a: "A reaction in an aqueous medium producing an insoluble solid (precipitate). Example: Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ [white precipitate] + 2NaCl(aq).", marks: 2 },
        { q: "Identify the substance oxidized, reduced, oxidizing agent, and reducing agent in: CuO + H₂ → Cu + H₂O.", a: "H₂ is oxidized to H₂O; CuO is reduced to Cu. Oxidizing agent = CuO; Reducing agent = H₂.", marks: 2 },
        { q: "Identify oxidized/reduced species in: MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂.", a: "HCl is oxidized to Cl₂ (loss of hydrogen); MnO₂ is reduced to MnCl₂ (loss of oxygen). Oxidizing agent = MnO₂; Reducing agent = HCl.", marks: 2 },
        { q: "What is a redox reaction? Give an example other than copper oxide.", a: "A reaction in which oxidation and reduction occur simultaneously. Example: ZnO(s) + C(s) → Zn(s) + CO(g), where ZnO is reduced and C is oxidized.", marks: 2 },
        { q: "A shiny brown element 'X' on heating in air turns black. Name 'X' and the black compound.", a: "X is Copper (Cu). On heating in air it forms black Copper(II) oxide (CuO): 2Cu(s) + O₂(g) → 2CuO(s). Passing H₂ reverses it back to brown Cu.", marks: 2 },
        { q: "Write balanced equation for barium chloride reacting with aluminium sulphate.", a: "3BaCl₂(aq) + Al₂(SO₄)₃(aq) → 3BaSO₄(s)↓ + 2AlCl₃(aq). It is a double displacement precipitation reaction.", marks: 2 },
        { q: "What happens when zinc granules react with dilute hydrochloric acid?", a: "Zinc displaces hydrogen: Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑. Effervescence occurs, flask gets warm (exothermic), and H₂ burns with a pop sound.", marks: 2 },
        { q: "Define corrosion. Name the compounds formed on iron, copper, and silver surfaces due to corrosion.", a: "Slow degradation of metals by atmospheric moisture, O₂, and gases. Iron forms reddish-brown Fe₂O₃·xH₂O (rust); Copper forms green CuCO₃·Cu(OH)₂; Silver forms black Ag₂S.", marks: 3 },
        { q: "Suggest four methods to prevent rusting of iron.", a: "1. Painting/oiling/greasing to block moisture and O₂. 2. Galvanization (coating with zinc). 3. Chrome/nickel electroplating. 4. Alloying iron with Cr and Ni to make stainless steel.", marks: 2 },
        { q: "What is rancidity? Mention three ways to prevent it.", a: "Oxidation of oils and fats in food causing foul odour and taste. Prevented by: 1) Flushing packets with nitrogen gas, 2) Adding antioxidants (BHA/BHT), 3) Storing in airtight containers/refrigeration.", marks: 3 },
        { q: "Why do manufacturers flush bags of chips with nitrogen instead of air?", a: "Nitrogen is unreactive (inert) and displaces oxygen to prevent oxidation (rancidity) of fried oils, while also cushioning the chips against crushing.", marks: 2 },
        { q: "Distinguish between displacement and double displacement reactions with balanced equations.", a: "Displacement: one active element replaces a less active element (Zn + CuSO₄ → ZnSO₄ + Cu). Double displacement: two compounds exchange ions (AgNO₃ + NaCl → AgCl↓ + NaNO₃).", marks: 3 },
        { q: "Balance: HNO₃ + Ca(OH)₂ → Ca(NO₃)₂ + H₂O and NaOH + H₂SO₄ → Na₂SO₄ + H₂O.", a: "1) 2HNO₃(aq) + Ca(OH)₂(aq) → Ca(NO₃)₂(aq) + 2H₂O(l). 2) 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l).", marks: 2 }
      ],
      mcqs: [
        { q: "Which of the following is NOT a physical change?", options: ["Boiling of water", "Melting of ice", "Dissolution of salt", "Combustion of LPG"], ans: 3, explanation: "Combustion of LPG forms new substances (CO₂ and H₂O), making it a chemical change." },
        { q: "Pb(NO₃)₂ on thermal decomposition gives brown fumes of:", options: ["NO", "NO₂", "N₂O", "PbO"], ans: 1, explanation: "Heating lead nitrate gives yellow PbO, O₂, and dense brown fumes of NO₂." },
        { q: "Which gas is collected at the cathode during electrolysis of water?", options: ["Oxygen", "Hydrogen", "Nitrogen", "Chlorine"], ans: 1, explanation: "H⁺ ions migrate to the negative cathode and gain electrons to evolve H₂ gas in double volume." },
        { q: "Fe₂O₃ + 2Al → Al₂O₃ + 2Fe is an example of:", options: ["Combination reaction", "Double displacement", "Decomposition reaction", "Displacement reaction"], ans: 3, explanation: "More reactive Al displaces Fe from ferric oxide (thermite reaction)." },
        { q: "In CuO + H₂ → Cu + H₂O, the oxidizing agent is:", options: ["Cu", "CuO", "H₂", "H₂O"], ans: 1, explanation: "CuO supplies oxygen to H₂ and itself gets reduced to Cu, so CuO is the oxidizing agent." },
        { q: "Which white salt turns grey on exposure to sunlight?", options: ["CaCO₃", "AgCl", "BaSO₄", "PbI₂"], ans: 1, explanation: "Silver chloride undergoes photolytic decomposition: 2AgCl → 2Ag (grey) + Cl₂." },
        { q: "What is the colour of the precipitate formed when KI is added to Pb(NO₃)₂?", options: ["White", "Blue", "Yellow", "Black"], ans: 2, explanation: "Lead(II) iodide (PbI₂) precipitates as a bright canary-yellow solid." },
        { q: "Which gas is flushed into potato chip packets to prevent rancidity?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], ans: 1, explanation: "Inert nitrogen displaces oxygen and halts fat oxidation." },
        { q: "The green coating on copper vessels left in damp air is:", options: ["CuO", "CuSO₄", "CuCO₃·Cu(OH)₂", "CuS"], ans: 2, explanation: "Copper reacts with moist CO₂ to form basic copper carbonate, which is green." },
        { q: "Why does silver jewellery turn black over time?", options: ["Formation of Ag₂O", "Formation of AgCl", "Formation of Ag₂S", "Evaporation of silver"], ans: 2, explanation: "Silver reacts with trace H₂S in air to form black silver sulphide (Ag₂S)." },
        { q: "Which reaction is used in black-and-white photography?", options: ["2Mg + O₂ → 2MgO", "2AgBr → 2Ag + Br₂", "CaO + H₂O → Ca(OH)₂", "Fe + CuSO₄ → FeSO₄ + Cu"], ans: 1, explanation: "Photolytic decomposition of AgBr in light forms metallic silver grains on film." },
        { q: "Adding water to quicklime (CaO) is:", options: ["Endothermic & decomposition", "Exothermic & combination", "Displacement only", "Photolytic"], ans: 1, explanation: "CaO + H₂O → Ca(OH)₂ releases heat while two reactants form one product." },
        { q: "What happens when dilute HCl is added to iron filings?", options: ["H₂ gas and FeCl₂ are produced", "Cl₂ gas and Fe(OH)₂ form", "No reaction takes place", "Iron salt and H₂O form"], ans: 0, explanation: "Fe + 2HCl → FeCl₂ + H₂↑; iron displaces hydrogen from dilute HCl." },
        { q: "In a balanced chemical equation, total atoms on LHS equal total atoms on RHS due to:", options: ["Law of Multiple Proportions", "Avogadro's Law", "Law of Conservation of Mass", "Boyle's Law"], ans: 2, explanation: "Mass cannot be created or destroyed in chemical changes." },
        { q: "In Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s) + 2NaCl(aq), the white precipitate is:", options: ["NaCl", "BaCl₂", "BaSO₄", "Na₂SO₄"], ans: 2, explanation: "Barium sulphate is insoluble in water and separates out as a white solid." },
        { q: "Rust is chemically:", options: ["FeO", "Fe₃O₄", "Hydrated Fe₂O₃·xH₂O", "FeSO₄"], ans: 2, explanation: "Rust is hydrated iron(III) oxide formed in presence of oxygen and moisture." },
        { q: "Galvanization coats iron with a thin layer of:", options: ["Copper", "Zinc", "Tin", "Aluminium"], ans: 1, explanation: "Zinc sacrificially protects iron against rusting." },
        { q: "Which process is endothermic?", options: ["Burning of natural gas", "Dilution of acid", "Respiration", "Decomposition of CaCO₃"], ans: 3, explanation: "Limestone requires strong heating (heat absorption) to break down into CaO and CO₂." },
        { q: "In 3Fe + xH₂O → Fe₃O₄ + yH₂, the values of x and y are:", options: ["x=2, y=2", "x=4, y=4", "x=3, y=4", "x=4, y=2"], ans: 1, explanation: "4 oxygen atoms in Fe₃O₄ require 4H₂O, releasing 4H₂." },
        { q: "Shiny whitewash finish on walls after 2–3 days is due to formation of:", options: ["CaO", "Ca(OH)₂", "CaCO₃", "CaSO₄"], ans: 2, explanation: "Slaked lime reacts with atmospheric CO₂ to form solid calcium carbonate." },
        { q: "On heating green FeSO₄ crystals, the smell produced is due to:", options: ["H₂S", "NO₂", "SO₂ and SO₃", "CO₂"], ans: 2, explanation: "Sulphur dioxide and trioxide have the characteristic odour of burning sulphur." },
        { q: "Antioxidants added to fatty foods work by:", options: ["Increasing oxygen", "Slowing down oxidation", "Adding moisture", "Boiling fats"], ans: 1, explanation: "Antioxidants like BHA/BHT prevent oxidative spoilage (rancidity)." },
        { q: "A reaction in which oxidation equals gain of electrons is:", options: ["True", "False — oxidation is loss of electrons", "Depends on temperature", "Only in gases"], ans: 1, explanation: "OIL RIG: Oxidation Is Loss of electrons; Reduction Is Gain." },
        { q: "When an iron nail is kept in CuSO₄ solution, the nail gets a coating of:", options: ["Black iron oxide", "Reddish-brown copper", "Yellow sulphur", "White zinc"], ans: 1, explanation: "Displaced copper deposits as a reddish-brown layer on iron." },
        { q: "Which equation is balanced properly?", options: ["Mg + O₂ → MgO", "2H₂ + O₂ → 2H₂O", "Fe + H₂O → Fe₃O₄ + H₂", "KClO₃ → KCl + O₂"], ans: 1, explanation: "2H₂ + O₂ → 2H₂O has 4 H and 2 O atoms on both sides." }
      ]
    }
  },

  "c10-sci_ch2": {
    chapterNum: 2,
    title: "Acids, Bases and Salts",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "Acids and bases shape chemistry inside our kitchens, bodies, soil, and industries. Lemon juice tastes sour due to citric acid, vinegar contains acetic acid, and antacids neutralize excess stomach acid using mild bases like magnesium hydroxide.<br><br>In this chapter, you will explore how acid-base indicators detect acidity, why water is essential for acid ionization, how the pH scale measures hydrogen ion concentration from 0 to 14, and how five major industrial chemicals—sodium hydroxide, bleaching powder, baking soda, washing soda, and Plaster of Paris—are manufactured from common salt (NaCl).",
    learningObjectives: [
      "Identify acids and bases using natural, synthetic, and olfactory indicators.",
      "Write chemical reactions of acids and bases with metals, metal oxides, and metal carbonates.",
      "Explain why H⁺(aq) or H₃O⁺ ions dictate acidic behavior and why dry HCl does not affect dry litmus.",
      "Interpret the pH scale and connect pH to digestion, tooth decay, soil fertility, and self-defence in animals/plants.",
      "Describe the Chlor-Alkali process and preparation/uses of Bleaching Powder, Baking Soda, Washing Soda, and Plaster of Paris.",
      "Explain Water of Crystallization with concrete examples like CuSO₄·5H₂O and gypsum."
    ],
    topics: [
      {
        id: "c10s2-t1",
        title: "1. Chemical Properties and Indicators of Acids & Bases",
        subtopics: ["Litmus, Phenolphthalein, Methyl Orange", "Olfactory Indicators", "Reactions with Metals & Carbonates", "Metallic & Non-metallic Oxides"],
        content: "<strong>Indicators:</strong><br>• <em>Litmus:</em> Purple dye from lichen; acids turn blue litmus red, bases turn red litmus blue.<br>• <em>Synthetic:</em> Phenolphthalein stays colourless in acid and turns pink in base; Methyl Orange turns red in acid and yellow in base.<br>• <em>Olfactory:</em> Onion, vanilla essence, and clove oil lose their characteristic odour in bases but retain it in acids.<br><br><strong>Key Reactions:</strong><br>1. <em>With Active Metals:</em> Acid + Metal → Salt + H₂↑ (<code>Zn + H₂SO₄ → ZnSO₄ + H₂↑</code>). Amphoteric zinc reacts even with hot NaOH: <code>2NaOH + Zn → Na₂ZnO₂ (Sodium zincate) + H₂↑</code>.<br>2. <em>With Metal Carbonates/Hydrogencarbonates:</em> Always yield Salt + Water + CO₂↑ (<code>Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑</code>). Passing CO₂ through limewater turns it milky due to insoluble <code>CaCO₃</code>; excess CO₂ turns it clear again by forming soluble calcium hydrogencarbonate <code>Ca(HCO₃)₂</code>.<br>3. <em>Neutralization & Oxides:</em> Metallic oxides are basic (<code>CuO + 2HCl → CuCl₂ [blue-green] + H₂O</code>). Non-metallic oxides are acidic (<code>CO₂ + Ca(OH)₂ → CaCO₃ + H₂O</code>)."
      },
      {
        id: "c10s2-t2",
        title: "2. What All Acids & Bases Have in Common + Dilution",
        subtopics: ["H⁺(aq) / H₃O⁺ Dissociation", "Aqueous Electrical Conduction", "Exothermic Dilution Rule"],
        content: "All acids produce hydrogen ions <code>H⁺(aq)</code> in water; since bare H⁺ cannot exist alone, it combines with water to form hydronium ions (<code>H₃O⁺</code>). Bases soluble in water (alkalis) release hydroxide ions <code>OH⁻(aq)</code>.<br><br><strong>Why Dry HCl Doesn't Turn Dry Litmus Red:</strong> Without water, HCl molecules cannot dissociate into H₃O⁺ ions. Only aqueous solutions of acids/bases conduct electricity because mobile ions carry current (glucose and alcohol contain H atoms yet do not ionize, so bulbs do not glow).<br><br><strong>Safe Dilution Rule:</strong> Dissolving concentrated acid or base in water is highly exothermic. Always add <strong>acid slowly to water</strong> with constant stirring—never water to concentrated acid, or rapid steam generation can splash corrosive acid out and shatter the beaker."
      },
      {
        id: "c10s2-t3",
        title: "3. Strength of Acids/Bases & Importance of pH in Daily Life",
        subtopics: ["Universal Indicator & pH Scale", "Digestion & Antacids", "Tooth Decay", "Acid Rain & Animal Stings"],
        content: "Soren Sorensen introduced the pH scale (0–14): <code>pH &lt; 7</code> = acidic, <code>pH = 7</code> = neutral, <code>pH &gt; 7</code> = basic. Stronger acids dissociate completely (HCl, H₂SO₄); weak acids ionize partially (CH₃COOH).<br><br><strong>Everyday pH Applications:</strong><br>• <em>Living Organisms:</em> Human blood stays tightly between pH 7.0–7.8. Rainwater with pH &lt; 5.6 is <strong>acid rain</strong>, harming aquatic life.<br>• <em>Digestive System:</em> Stomach secretes HCl (pH ~1.2). Overproduction causes acidity, relieved by mild bases (antacids) like Milk of Magnesia [<code>Mg(OH)₂</code>].<br>• <em>Tooth Decay:</em> Mouth bacteria ferment sugars into acid; if mouth pH drops below <strong>5.5</strong>, hard calcium hydroxyapatite enamel corrodes. Basic toothpastes neutralize this acid.<br>• <em>Self-Defence:</em> Bee stings and nettle leaves inject methanoic (formic) acid; rubbing mild baking soda or dock plant leaves relieves pain."
      },
      {
        id: "c10s2-t4",
        title: "4. Family of Salts & Water of Crystallization",
        subtopics: ["Chlor-Alkali Process", "Bleaching Powder, Baking Soda, Washing Soda", "Plaster of Paris & Gypsum"],
        content: "<strong>1. Chlor-Alkali Process:</strong> Electrolysis of aqueous NaCl (brine): <code>2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) [anode] + H₂(g) [cathode]</code>.<br><strong>2. Bleaching Powder (CaOCl₂):</strong> Made by passing Cl₂ over dry slaked lime: <code>Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O</code>. Used to bleach textiles/wood pulp and disinfect drinking water.<br><strong>3. Baking Soda (NaHCO₃):</strong> Prepared from brine, NH₃, and CO₂. On heating: <code>2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑</code>. Baking powder = Baking soda + mild edible acid (tartaric acid) which avoids bitter taste and puffs cakes with CO₂. Also used in soda-acid fire extinguishers.<br><strong>4. Washing Soda (Na₂CO₃·10H₂O):</strong> Recrystallized sodium carbonate. Removes permanent hardness of water and manufactures glass/soap/borax.<br><strong>5. Plaster of Paris (CaSO₄·½H₂O):</strong> Heating gypsum (<code>CaSO₄·2H₂O</code>) carefully at <strong>373 K</strong> gives POP: <code>CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O</code>. Mixing POP with water reforms hard solid gypsum for setting fractured bones and making statues.<br><br><strong>Water of Crystallization:</strong> Fixed number of water molecules bound per formula unit of a salt crystal (e.g., blue <code>CuSO₄·5H₂O</code> turns white on heating, turning blue again upon adding drops of water)."
      }
    ],
    keyDefinitions: [
      { term: "Acid & Base", definition: "Acids yield H⁺/H₃O⁺ ions in water (pH < 7); bases yield OH⁻ ions in water (pH > 7)." },
      { term: "Alkali", definition: "A base that dissolves in water (e.g., NaOH, KOH, Ca(OH)₂)." },
      { term: "Neutralization", definition: "Reaction where an acid and base produce salt and water: H⁺ + OH⁻ → H₂O." },
      { term: "Olfactory Indicator", definition: "Substances like onion or vanilla whose smell changes in basic medium." },
      { term: "pH Scale", definition: "Logarithmic scale from 0 to 14 measuring hydronium ion concentration." },
      { term: "Chlor-Alkali Process", definition: "Industrial electrolysis of brine producing NaOH, Cl₂, and H₂." },
      { term: "Water of Crystallization", definition: "Fixed water molecules chemically bound inside one formula unit of a crystalline salt." },
      { term: "Plaster of Paris", definition: "Calcium sulphate hemihydrate (CaSO₄·½H₂O) prepared by heating gypsum at 373 K." }
    ],
    formulasAndEquations: [
      { name: "Chlor-Alkali Reaction", formula: "2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g)", explanation: "Electricity splits brine into alkali NaOH, chlorine at anode, hydrogen at cathode.", example: "Products make PVC, bleach, fuels, and soap." },
      { name: "Bleaching Powder", formula: "Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O", explanation: "Dry slaked lime absorbs Cl₂ gas.", example: "Disinfects municipal water tanks." },
      { name: "Gypsum to POP", formula: "CaSO₄·2H₂O xrightarrow{373 K} CaSO₄·½H₂O + 1½H₂O", explanation: "Controlled heating removes 1.5 moles water.", example: "Above 373 K forms 'dead burnt plaster' (anhydrous CaSO₄) that will not set." },
      { name: "Acid + Metal Carbonate", formula: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑", explanation: "Carbonates always release CO₂ turning limewater milky.", example: "Used to distinguish carbonates from simple salts." }
    ],
    visualAids: [
      {
        title: "Five Key Common-Salt Chemicals Summary",
        type: "Reference Table",
        html: `<table class="notes-data-table"><thead><tr><th>Chemical Name</th><th>Formula</th><th>Key Preparation</th><th>Main Uses</th></tr></thead><tbody><tr><td>Sodium Hydroxide</td><td>NaOH</td><td>Electrolysis of Brine</td><td>Soap, paper, detergents</td></tr><tr><td>Bleaching Powder</td><td>CaOCl₂</td><td>Ca(OH)₂ + Cl₂</td><td>Textile bleaching, germicide</td></tr><tr><td>Baking Soda</td><td>NaHCO₃</td><td>NaCl + H₂O + CO₂ + NH₃</td><td>Baking powder, antacid, extinguisher</td></tr><tr><td>Washing Soda</td><td>Na₂CO₃·10H₂O</td><td>Recrystallizing Na₂CO₃</td><td>Removing permanent water hardness</td></tr><tr><td>Plaster of Paris</td><td>CaSO₄·½H₂O</td><td>Heating Gypsum at 373 K</td><td>Bone casts, ceiling moulds</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Salts of strong acid + strong base are neutral (pH 7); strong acid + weak base are acidic (pH < 7); weak acid + strong base are basic (pH > 7).",
      "Plaster of Paris must be stored in moisture-proof containers or it turns into hard gypsum.",
      "Baking powder adds tartaric acid to neutralize bitter sodium carbonate formed on heating baking soda.",
      "pH of mouth falling below 5.5 initiates enamel decay.",
      "Metallic oxides are basic (Al₂O₃ and ZnO are amphoteric); non-metallic oxides are acidic."
    ],
    commonMistakes: [
      { mistake: "Pouring water into concentrated acid during dilution.", correction: "Always add acid dropwise into water while stirring continuously." },
      { mistake: "Assuming all hydrogen-containing compounds like glucose (C₆H₁₂O₆) are acids.", correction: "Only compounds releasing H⁺(aq) ions in water act as acids." },
      { mistake: "Writing Plaster of Paris formula with 2H₂O instead of ½H₂O.", correction: "Gypsum is CaSO₄·2H₂O; POP is hemihydrate CaSO₄·½H₂O." }
    ],
    summary: "Acids ionize in water to yield H₃O⁺ ions and bases produce OH⁻ ions, measurable via indicators and the 0–14 pH scale. Beyond salt formation through neutralization and metal/carbonate reactions, everyday biology relies on pH control in digestion, tooth enamel, and soil. Common salt (NaCl) serves as the industrial feedstock for caustic soda (chlor-alkali), bleaching powder, baking soda, washing soda, and Plaster of Paris.",
    quickRevision: [
      "Blue litmus → Red (Acid); Red litmus → Blue (Base); Phenolphthalein pink = Base.",
      "CO₂ + Ca(OH)₂ → CaCO₃ (white milky ppt) + H₂O.",
      "Mouth pH < 5.5 → tooth decay; Acid rain pH < 5.6.",
      "Baking Soda = NaHCO₃; Washing Soda = Na₂CO₃·10H₂O; Bleaching Powder = CaOCl₂.",
      "Gypsum (CaSO₄·2H₂O) heated to 373 K → POP (CaSO₄·½H₂O)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why does dry HCl gas not change the colour of dry blue litmus paper?", a: "Dry HCl gas lacks water, so it cannot dissociate into H⁺/H₃O⁺ ions responsible for acidic behaviour. Wet litmus supplies water allowing ionization.", marks: 2 },
        { q: "Why should curd and sour substances not be kept in brass or copper vessels?", a: "Curd contains lactic acid which reacts with copper and brass (Cu-Zn alloy) forming toxic soluble metallic salts harmful for health.", marks: 2 },
        { q: "Why should acid be added to water and not water to acid while diluting?", a: "Dilution of concentrated acid is highly exothermic. Adding water to acid causes local overheating, explosive splashing, and possible breakage of glass containers.", marks: 2 },
        { q: "Why do distilled water and glucose not conduct electricity whereas rainwater and HCl do?", a: "Distilled water and glucose lack free mobile ions. Rainwater has dissolved carbonic/acidic ions and HCl ionizes into H⁺ and Cl⁻, enabling electrical conduction.", marks: 2 },
        { q: "Name the gas evolved when dilute HCl reacts with sodium hydrogencarbonate and how it is tested.", a: "Carbon dioxide (CO₂) evolves with brisk effervescence. Passing it through limewater turns it milky due to white CaCO₃ formation.", marks: 2 },
        { q: "How does tooth decay start and how does toothpaste prevent it?", a: "Bacteria degrade food sugars into acid; when mouth pH falls below 5.5, tooth enamel corrodes. Mildly basic toothpastes neutralize excess acid.", marks: 2 },
        { q: "What is an antacid? Give two examples.", a: "A mild base taken orally to neutralize excess stomach hydrochloric acid during indigestion, e.g., Milk of Magnesia [Mg(OH)₂] and sodium bicarbonate (NaHCO₃).", marks: 2 },
        { q: "How is Plaster of Paris prepared? Why must it be kept dry?", a: "By heating gypsum (CaSO₄·2H₂O) at 373 K: CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O. If exposed to moisture, POP sets into a solid mass of gypsum.", marks: 3 },
        { q: "What happens if gypsum is heated above 373 K?", a: "All water of crystallization evaporates leaving anhydrous CaSO₄ (dead burnt plaster) which loses its setting property.", marks: 2 },
        { q: "Write the equation and products of the Chlor-Alkali process.", a: "2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + Cl₂(g) + H₂(g). Products: NaOH (near cathode), Cl₂ (anode), H₂ (cathode).", marks: 3 },
        { q: "Explain why baking powder is preferred over pure baking soda in cakes.", a: "Pure baking soda produces bitter Na₂CO₃ on heating. Baking powder includes mild tartaric acid which reacts with sodium carbonate to give tasteless sodium tartrate and extra CO₂ fluffiness.", marks: 3 },
        { q: "State four uses of washing soda (Na₂CO₃·10H₂O).", a: "1) Cleaning agent for domestic laundry, 2) Removing permanent hardness of water, 3) Glass/soap/paper industries, 4) Manufacturing borax.", marks: 2 },
        { q: "How is bleaching powder prepared and what are two uses?", a: "Ca(OH)₂(s) + Cl₂(g) → CaOCl₂(s) + H₂O(l). Uses: bleaching cotton/linen/wood pulp and disinfecting drinking water.", marks: 2 },
        { q: "What is Water of Crystallization? Give two examples with colours.", a: "Fixed number of water molecules bound in one formula unit of crystal salt: Blue copper sulphate (CuSO₄·5H₂O) and Green ferrous sulphate (FeSO₄·7H₂O).", marks: 2 },
        { q: "Five solutions A, B, C, D, E have pH 4, 1, 11, 7, 9. Arrange in increasing H⁺ ion concentration.", a: "Increasing H⁺ means decreasing pH: pH 11 (C) < pH 9 (E) < pH 7 (D) < pH 4 (A) < pH 1 (B).", marks: 2 },
        { q: "A compound X of sodium forms part of baking powder. On heating it gives Y and gas Z that turns limewater milky. Identify X, Y, Z.", a: "X = NaHCO₃ (Baking soda), Y = Na₂CO₃, Z = CO₂ gas.", marks: 3 },
        { q: "Why does milkman add a pinch of baking soda to fresh milk in summer?", a: "Slightly basic baking soda raises milk pH above 6, delaying lactic acid souring and lengthening curdling time.", marks: 2 },
        { q: "Explain how farmers test and treat overly acidic soil.", a: "If soil pH drops excessively, crops fail; farmers treat acidic soil with basic quicklime (CaO), slaked lime [Ca(OH)₂], or chalk (CaCO₃).", marks: 2 },
        { q: "Write the reaction of zinc with (a) dilute H₂SO₄ and (b) warm NaOH.", a: "(a) Zn + H₂SO₄ → ZnSO₄ + H₂↑. (b) Zn + 2NaOH → Na₂ZnO₂ (Sodium zincate) + H₂↑.", marks: 2 },
        { q: "What is the pH of ammonium chloride (NH₄Cl) and sodium acetate (CH₃COONa) solutions?", a: "NH₄Cl comes from strong acid HCl + weak base NH₄OH → acidic (pH < 7). CH₃COONa comes from weak acid + strong base NaOH → basic (pH > 7).", marks: 2 },
        { q: "Why do metallic oxides react with acids like bases?", a: "Metallic oxides are basic in nature and neutralize acids to form salt and water (e.g., CuO + 2HCl → CuCl₂ + H₂O).", marks: 2 },
        { q: "What happens when CO₂ is passed through limewater for a short time vs in excess?", a: "Briefly: white milky CaCO₃ precipitates. In excess: CaCO₃ reacts with CO₂ + H₂O forming clear soluble Ca(HCO₃)₂.", marks: 3 },
        { q: "Name the acid injected by nettle leaves and its natural plant antidote.", a: "Methanoic acid (HCOOH); cured by rubbing dock plant leaves growing nearby (basic sap).", marks: 2 },
        { q: "Which synthetic indicator turns pink in basic medium and stays colourless in neutral/acidic?", a: "Phenolphthalein turns magenta-pink in basic solutions (pH > 8.2).", marks: 1 },
        { q: "Write the chemical equation for setting of Plaster of Paris into gypsum.", a: "CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O (hard solid gypsum).", marks: 2 }
      ],
      mcqs: [
        { q: "A solution turns red litmus blue; its pH is likely:", options: ["1", "4", "5", "10"], ans: 3, explanation: "Turning red litmus blue shows it is basic, so pH > 7 (10)." },
        { q: "Which salt is used in soda-acid fire extinguishers?", options: ["NaCl", "NaHCO₃", "Na₂CO₃", "CaSO₄"], ans: 1, explanation: "NaHCO₃ reacts with H₂SO₄ to liberate CO₂ gas that smothers fire." },
        { q: "Tooth enamel corrodes when mouth pH drops below:", options: ["7.0", "6.5", "5.5", "8.0"], ans: 2, explanation: "At pH < 5.5, acids dissolve calcium hydroxyapatite enamel." },
        { q: "Formula of Plaster of Paris is:", options: ["CaSO₄·2H₂O", "CaSO₄·½H₂O", "CaSO₄·5H₂O", "CaOCl₂"], ans: 1, explanation: "POP is calcium sulphate hemihydrate." },
        { q: "Which gas evolves at anode during electrolysis of brine?", options: ["Hydrogen", "Chlorine", "Oxygen", "Nitrogen"], ans: 1, explanation: "Cl⁻ ions oxidize at the positive anode releasing Cl₂ gas." },
        { q: "Ant sting injects which acid?", options: ["Acetic acid", "Citric acid", "Methanoic acid", "Tartaric acid"], ans: 2, explanation: "Bee/ant stings and nettle hairs contain methanoic (formic) acid." },
        { q: "Washing soda has how many molecules of water of crystallization?", options: ["2", "5", "7", "10"], ans: 3, explanation: "Washing soda is Na₂CO₃·10H₂O." },
        { q: "Phenolphthalein turns ___ in NaOH solution.", options: ["Yellow", "Pink", "Red", "Blue"], ans: 1, explanation: "Phenolphthalein is pink in alkaline solutions." },
        { q: "Which is NOT an olfactory indicator?", options: ["Onion", "Vanilla", "Clove oil", "Turmeric"], ans: 3, explanation: "Turmeric changes colour (visual indicator), not smell." },
        { q: "An aqueous solution of NH₄Cl will be:", options: ["Acidic (pH < 7)", "Basic (pH > 7)", "Neutral (pH = 7)", "Amphoteric"], ans: 0, explanation: "Salt of strong acid HCl + weak base NH₄OH is acidic." },
        { q: "Milk of Magnesia used as an antacid is:", options: ["MgCl₂", "Mg(OH)₂", "Ca(OH)₂", "Na₂CO₃"], ans: 1, explanation: "Magnesium hydroxide gently neutralizes stomach HCl." },
        { q: "Heating blue CuSO₄·5H₂O turns it:", options: ["Green", "White", "Black", "Yellow"], ans: 1, explanation: "Loss of 5H₂O yields white anhydrous CuSO₄." },
        { q: "Which oxide turns blue litmus red in water?", options: ["Na₂O", "CaO", "SO₂", "MgO"], ans: 2, explanation: "Non-metal oxides like SO₂ are acidic (form H₂SO₃)." },
        { q: "Bleaching powder chemical formula is:", options: ["CaCl₂", "CaOCl₂", "CaCO₃", "Ca(OH)₂"], ans: 1, explanation: "Calcium oxychloride is CaOCl₂." },
        { q: "Zinc reacting with hot NaOH releases:", options: ["O₂", "CO₂", "H₂", "Cl₂"], ans: 2, explanation: "Amphoteric zinc forms sodium zincate and H₂ gas." },
        { q: "Baking powder contains baking soda plus:", options: ["Hydrochloric acid", "Tartaric acid", "Sulphuric acid", "Nitric acid"], ans: 1, explanation: "Edible tartaric acid prevents bitter carbonate taste." },
        { q: "To relieve acidity after overeating, take:", options: ["Lemon juice", "Vinegar", "Baking soda solution", "Brine"], ans: 2, explanation: "Mildly alkaline NaHCO₃ neutralizes excess gastric HCl." },
        { q: "Normal pH range of a healthy human body is:", options: ["2.0–3.0", "5.0–5.5", "7.0–7.8", "9.0–10.5"], ans: 2, explanation: "Physiological pH works narrowly around 7.0–7.8." },
        { q: "Methyl orange turns ___ in hydrochloric acid.", options: ["Yellow", "Red", "Blue", "Colourless"], ans: 1, explanation: "Methyl orange is red in acidic solutions and yellow in basic ones." },
        { q: "Rainwater is termed acid rain if pH falls below:", options: ["7.0", "6.5", "5.6", "4.0"], ans: 2, explanation: "Normal rain is ~5.6 due to CO₂; < 5.6 indicates acid pollution." },
        { q: "Gypsum is converted to POP at:", options: ["273 K", "373 K", "473 K", "1000 K"], ans: 1, explanation: "100°C = 373 K removes 1.5 molecules of water cleanly." },
        { q: "Which of these does NOT conduct electricity in water?", options: ["H₂SO₄", "KOH", "Glucose", "NaCl"], ans: 2, explanation: "Glucose dissolves without forming ions." },
        { q: "Which salt removes permanent hardness of water?", options: ["Baking soda", "Washing soda", "Bleaching powder", "Common salt"], ans: 1, explanation: "Na₂CO₃ precipitates Ca²⁺ and Mg²⁺ as insoluble carbonates." },
        { q: "Litmus is naturally extracted from:", options: ["Rose petals", "Hydrangea", "Lichen", "Red cabbage"], ans: 2, explanation: "Litmus dye comes from lichen (Thallophyta)." },
        { q: "Eggshells reacting with HCl produce gas turning limewater milky. Eggshells contain:", options: ["CaO", "CaCO₃", "CaCl₂", "Na₂CO₃"], ans: 1, explanation: "Calcium carbonate in shells reacts with acid releasing CO₂." }
      ]
    }
  },

  "c10-sci_ch3": {
    chapterNum: 3,
    title: "Metals and Non-Metals",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "Elements around us fall broadly into metals (iron, copper, aluminium, gold) and non-metals (oxygen, carbon, sulphur, chlorine), separated by physical characteristics and chemical reactivity. Understanding why potassium explodes in water while gold remains shiny for millennia explains metallurgy, battery design, and alloy engineering.<br><br>This chapter explores metal/non-metal properties, reactivity series trends, ionic bonding via electron transfer, ore-to-pure-metal extraction (metallurgy), electrolytic refining, and alloy corrosion resistance.",
    learningObjectives: [
      "Contrast physical and chemical properties of metals and non-metals including notable exceptions.",
      "Predict reactions of metals with oxygen, water, dilute acids, and other salt solutions using the Reactivity Series.",
      "Explain formation and properties of ionic (electrovalent) compounds using electron-dot structures.",
      "Trace metal extraction across low, medium, and high reactivity tiers (roasting, calcination, reduction, electrolysis).",
      "Describe electrolytic refining of copper and corrosion prevention via alloying."
    ],
    topics: [
      {
        id: "c10s3-t1",
        title: "1. Physical Properties, Exceptions & Chemical Reactions",
        subtopics: ["Malleability & Ductility", "Notable Exceptions", "Amphoteric Oxides", "Reactions with Water & Acids"],
        content: "<strong>Physical Properties & Key Exceptions:</strong> Metals are typically hard, lustrous, malleable (beaten into sheets—gold is most malleable), ductile (drawn into wires), sonorous, and good conductors. <em>Crucial Exceptions:</em> Mercury is liquid at room temp; Sodium & Potassium are soft enough to cut with a knife; Gallium & Caesium melt on palm warmth; Diamond (carbon) is the hardest natural substance; Graphite (carbon) conducts electricity; Iodine is a lustrous non-metal.<br><br><strong>Chemical Reactions:</strong><br>• <em>With Oxygen:</em> Metal oxides are mostly basic (Na₂O, K₂O dissolve in water forming alkalis). <strong>Amphoteric oxides</strong> (Al₂O₃, ZnO) react with both acids and bases: <code>Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O</code> and <code>Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O</code>.<br>• <em>With Water:</em> K & Na react violently with cold water catching fire; Ca floats with H₂ bubbles; Mg reacts with hot water; Al, Fe, Zn react only with steam; Cu, Ag, Au do not react.<br>• <em>With Acids:</em> Active metals give salt + H₂↑. Exception: HNO₃ oxidizes H₂ into H₂O (except very dilute HNO₃ with Mg and Mn). Aqua regia (3:1 conc. HCl : conc. HNO₃) dissolves gold and platinum."
      },
      {
        id: "c10s3-t2",
        title: "2. Reactivity Series & Ionic Compounds",
        subtopics: ["Activity Series", "Electron-Dot Structures", "Properties of Ionic Solids"],
        content: "<strong>Reactivity Series:</strong> K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au.<br><br><strong>Ionic Bonding:</strong> Metals lose valence electrons forming cations; non-metals gain electrons forming anions. Example (NaCl): Na (2,8,1) transfers 1e⁻ to Cl (2,8,7), yielding Na⁺ (2,8) and Cl⁻ (2,8,8) held by strong electrostatic attraction.<br><br><strong>Properties of Ionic Compounds:</strong><br>1. Hard, brittle crystalline solids.<br>2. High melting & boiling points (huge energy needed to break strong inter-ionic attraction).<br>3. Generally soluble in water, insoluble in kerosene/petrol.<br>4. Conduct electricity ONLY in molten state or aqueous solution (not solid, as ions are locked rigidly)."
      },
      {
        id: "c10s3-t3",
        title: "3. Extraction of Metals (Metallurgy) & Refining",
        subtopics: ["Ores & Gangue", "Roasting vs Calcination", "Thermite Reaction", "Electrolytic Refining"],
        content: "Minerals containing profitably extractable metal percentages are <strong>ores</strong>; earthy impurities (sand, soil) are <strong>gangue</strong>.<br>• <em>Low Reactivity (Hg, Cu):</em> Simply roasted in air: <code>2HgS + 3O₂ → 2HgO + 2SO₂</code>, then <code>2HgO → 2Hg + O₂</code>.<br>• <em>Medium Reactivity (Zn, Fe, Pb):</em> Sulphide ores are <strong>roasted</strong> (heated in excess air: <code>2ZnS + 3O₂ → 2ZnO + 2SO₂</code>); carbonate ores are <strong>calcined</strong> (heated in limited air: <code>ZnCO₃ → ZnO + CO₂</code>). Oxides are reduced using Carbon or displacement by Al (<em>Thermite Reaction:</em> <code>Fe₂O₃ + 2Al → 2Fe(l) + Al₂O₃ + Heat</code> welds railway tracks).<br>• <em>High Reactivity (Na, Mg, Al):</em> Carbon cannot reduce their oxides because they have greater affinity for O₂ than carbon. Extracted by <strong>electrolytic reduction</strong> of molten chlorides/oxides (metal deposits at cathode).<br>• <em>Electrolytic Refining (Cu):</em> Thick impure Cu = Anode; thin pure Cu = Cathode; acidified CuSO₄ = electrolyte. Pure Cu deposits on cathode; precious gold/silver fall below anode as <strong>anode mud</strong>."
      },
      {
        id: "c10s3-t4",
        title: "4. Corrosion Prevention & Alloys",
        subtopics: ["Galvanization", "Brass, Bronze, Solder", "22-Carat Gold & Stainless Steel"],
        content: "An <strong>alloy</strong> is a homogeneous mixture of two or more metals, or a metal and a non-metal, engineered to increase hardness, lower melting point, or resist corrosion.<br>• Pure 24-carat gold is too soft for jewellery; alloyed with Ag/Cu to make 22-carat gold.<br>• Pure iron is soft when hot; adding ~0.05% carbon makes it strong; adding Cr + Ni yields rustproof <em>Stainless Steel</em>.<br>• <em>Brass</em> = Cu + Zn; <em>Bronze</em> = Cu + Sn (low electrical conductivity); <em>Solder</em> = Pb + Sn (low melting point for welding electrical wires); <em>Amalgam</em> = alloy containing Mercury."
      }
    ],
    keyDefinitions: [
      { term: "Malleability & Ductility", definition: "Malleability: hammering into thin sheets; Ductility: drawing into thin wires." },
      { term: "Amphoteric Oxide", definition: "Metal oxides (Al₂O₃, ZnO) reacting with both acids and alkalis to produce salt and water." },
      { term: "Aqua Regia", definition: "Fresh 3:1 mixture of conc. HCl and conc. HNO₃ capable of dissolving gold and platinum." },
      { term: "Ionic Bond", definition: "Electrostatic bond formed by complete electron transfer from metal atom to non-metal atom." },
      { term: "Mineral, Ore & Gangue", definition: "Mineral: natural element compound; Ore: profitable mineral; Gangue: rocky/earthy ore impurities." },
      { term: "Roasting", definition: "Heating sulphide ores strongly in excess air to convert into oxides." },
      { term: "Calcination", definition: "Heating carbonate ores strongly in limited/no air to convert into oxides." },
      { term: "Anode Mud", definition: "Insoluble precious impurities (Ag, Au) settling below the anode during electrolytic refining." },
      { term: "Alloy", definition: "Homogeneous mixture of a metal with other metals or non-metals." }
    ],
    formulasAndEquations: [
      { name: "Thermite Reaction", formula: "Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat", explanation: "Highly exothermic displacement producing molten iron.", example: "Used to weld cracked railway tracks and machine parts." },
      { name: "Roasting Zinc Sulphide", formula: "2ZnS(s) + 3O₂(g) → 2ZnO(s) + 2SO₂(g)", explanation: "Converts sulphide ore to oxide using oxygen.", example: "Follows with carbon reduction ZnO + C → Zn + CO." },
      { name: "Anodizing Protection", formula: "4Al + 3O₂ → 2Al₂O₃", explanation: "Electrolytic coating builds a tough oxide shield on aluminium.", example: "Protects aluminium window frames and cookware." }
    ],
    visualAids: [
      {
        title: "Metallurgy Extraction Pathways by Reactivity",
        type: "Process Flowchart",
        html: `<table class="notes-data-table"><thead><tr><th>Reactivity Tier</th><th>Examples</th><th>Extraction Method</th></tr></thead><tbody><tr><td>High Reactivity</td><td>K, Na, Ca, Mg, Al</td><td>Electrolysis of molten ore (Chloride/Oxide)</td></tr><tr><td>Medium Reactivity</td><td>Zn, Fe, Pb, Cu</td><td>Roasting (sulphide) / Calcination (carbonate) → Oxide reduction with C/Al</td></tr><tr><td>Low Reactivity</td><td>Hg, Ag, Au</td><td>Heating sulphide alone in air (HgS) or found native (Au)</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Na and K are stored immersed in kerosene oil to prevent vigorous reaction with air and moisture.",
      "Calcium floats when reacting with water because H₂ bubbles cling to its surface.",
      "Non-metals do not displace hydrogen from dilute acids because they cannot donate electrons to H⁺.",
      "Brass and bronze have much lower electrical conductivity than pure copper.",
      "Ionic compounds conduct electricity when molten or aqueous, never in dry solid form."
    ],
    commonMistakes: [
      { mistake: "Confusing roasting and calcination.", correction: "Roasting = Sulphide ores + excess air; Calcination = Carbonate ores + limited air." },
      { mistake: "Saying copper reacts with dilute HCl to give H₂.", correction: "Copper sits below hydrogen in reactivity series and cannot displace H₂ from dilute HCl." }
    ],
    summary: "Metals and non-metals exhibit contrasting physical and chemical traits with key exceptions like liquid mercury and conductive graphite. Metal reactivity governs reactions with oxygen, water, and acids, while electron transfer builds high-melting ionic solids. Extracting pure metals from ores uses roasting, calcination, carbon/thermite reduction, or electrolysis depending on reactivity, followed by electrolytic refining and alloying for durability.",
    quickRevision: [
      "Liquid metal: Mercury; Liquid non-metal: Bromine; Lustrous non-metal: Iodine.",
      "Amphoteric oxides: Al₂O₃ and ZnO.",
      "Thermite welding uses Fe₂O₃ + Al → molten Fe.",
      "Solder = Pb + Sn; Brass = Cu + Zn; Bronze = Cu + Sn.",
      "Electrolytic refining: Impure metal = Anode, Pure metal = Cathode."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why are sodium and potassium kept immersed in kerosene oil?", a: "They are highly reactive metals that catch fire vigorously upon exposure to atmospheric oxygen and moisture. Kerosene isolates them from air and water.", marks: 2 },
        { q: "Why does calcium float when dropped into water?", a: "Ca + 2H₂O → Ca(OH)₂ + H₂↑. The reaction is less violent and evolved hydrogen bubbles stick to calcium's surface, buoying it up.", marks: 2 },
        { q: "Define amphoteric oxides with two chemical equations.", a: "Oxides showing both acidic and basic behaviour, e.g., Al₂O₃: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O and Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O.", marks: 3 },
        { q: "Why do ionic compounds have high melting points?", a: "Strong electrostatic forces hold oppositely charged ions tightly inside crystal lattices; substantial thermal energy is needed to overcome them.", marks: 2 },
        { q: "Why do ionic compounds conduct electricity in aqueous solution but not in solid state?", a: "In solid state, ions are locked in rigid positions. In water or molten state, ions move freely to carry electric current.", marks: 2 },
        { q: "Differentiate between roasting and calcination with equations.", a: "Roasting heats sulphide ores in excess air (2ZnS + 3O₂ → 2ZnO + 2SO₂); Calcination heats carbonate ores in limited air (ZnCO₃ → ZnO + CO₂).", marks: 3 },
        { q: "Explain why carbon cannot reduce oxides of sodium, magnesium, and aluminium.", a: "These highly reactive metals have greater chemical affinity for oxygen than carbon does, so carbon cannot strip oxygen away.", marks: 2 },
        { q: "What is the thermite reaction? Write its equation and practical application.", a: "Fe₂O₃(s) + 2Al(s) → 2Fe(l) + Al₂O₃(s) + Heat. The intense heat melts iron, used to weld cracked railway tracks and machine joints.", marks: 3 },
        { q: "Describe electrolytic refining of copper.", a: "Impure Cu acts as anode, thin pure Cu as cathode, and acidified CuSO₄ as electrolyte. On passing current, pure Cu deposits on cathode while gold/silver settle as anode mud.", marks: 3 },
        { q: "How is mercury extracted from cinnabar (HgS)?", a: "Roast cinnabar in air: 2HgS + 3O₂ → 2HgO + 2SO₂. Heat HgO strongly: 2HgO → 2Hg + O₂.", marks: 2 },
        { q: "Why does hydrogen gas not evolve when most metals react with dilute nitric acid?", a: "HNO₃ is a strong oxidizing agent that oxidizes evolved H₂ immediately into water while getting reduced to nitrogen oxides (N₂O, NO, NO₂). Exceptions: very dilute HNO₃ with Mg or Mn.", marks: 3 },
        { q: "What is Aqua Regia? What is it used for?", a: "Fresh 3:1 mixture of concentrated HCl and concentrated HNO₃; dissolves noble metals like gold and platinum.", marks: 2 },
        { q: "Show electron transfer in formation of MgCl₂.", a: "Mg (2,8,2) loses 2 electrons forming Mg²⁺; two Cl atoms (2,8,7) each gain 1 electron forming two Cl⁻ ions: Mg²⁺(Cl⁻)₂.", marks: 2 },
        { q: "Distinguish between minerals and ores.", a: "Minerals are natural compounds of metals in Earth's crust; ores are minerals containing high enough metal content for profitable extraction.", marks: 2 },
        { q: "Why is 24-carat gold not used to make ornaments?", a: "Pure 24-carat gold is very soft and loses shape easily, so it is alloyed with silver or copper to form harder 22-carat gold.", marks: 2 },
        { q: "Name two metals that react with steam but neither cold nor hot water.", a: "Aluminium (Al) and Iron (Fe) react only with steam forming metal oxides and H₂ gas.", marks: 2 },
        { q: "Why is solder used for welding electrical wires together?", a: "Solder (lead + tin alloy) has a low melting point compared to pure metals, allowing easy melting without damaging delicate wires.", marks: 2 },
        { q: "State composition of Brass, Bronze, and Stainless Steel.", a: "Brass = Cu + Zn; Bronze = Cu + Sn; Stainless Steel = Fe + C + Ni + Cr.", marks: 3 },
        { q: "What is anodizing?", a: "Electrolytically forming a thick protective aluminium oxide layer on aluminium articles to prevent further corrosion.", marks: 2 },
        { q: "How would you differentiate between a metal and a non-metal using oxides?", a: "Burn sample in O₂ and test aqueous solution of oxide with litmus: basic solution (red → blue) indicates metal; acidic solution (blue → red) indicates non-metal.", marks: 3 },
        { q: "Why are copper wires preferred over brass or bronze for electrical transmission?", a: "Pure copper has very high electrical conductivity, whereas brass and bronze alloys have significantly lower conductivity.", marks: 2 },
        { q: "Explain why aluminium, despite high reactivity, is used for making food-grade cooking utensils.", a: "Aluminium rapidly forms a thin, tough, self-healing protective layer of Al₂O₃ that stops deeper corrosion, plus it conducts heat well.", marks: 2 },
        { q: "Give an example of a liquid metal, soft metal, non-metal conductor, and lustrous non-metal.", a: "Liquid metal = Mercury; Soft metal = Sodium; Conductor = Graphite; Lustrous non-metal = Iodine.", marks: 2 },
        { q: "Four metals A, B, C, D react with salt solutions; B displaces all others, A displaces C and D, D displaces none. Order decreasing reactivity.", a: "B > A > C > D.", marks: 2 },
        { q: "During electrolysis of molten NaCl, where are sodium metal and chlorine gas obtained?", a: "Sodium deposits at the negative cathode (Na⁺ + e⁻ → Na) and chlorine gas evolves at the positive anode.", marks: 2 }
      ],
      mcqs: [
        { q: "Which metal is liquid at room temperature?", options: ["Sodium", "Mercury", "Iron", "Zinc"], ans: 1, explanation: "Mercury melts at -38.8°C, remaining liquid at room temperature." },
        { q: "Which non-metal conducts electricity?", options: ["Sulphur", "Phosphorus", "Graphite", "Iodine"], ans: 2, explanation: "Graphite has free delocalized electrons along carbon layers." },
        { q: "Food cans are coated with tin and NOT zinc because:", options: ["Zinc is costlier", "Zinc has higher melting point", "Zinc is more reactive than tin", "Zinc is less reactive"], ans: 2, explanation: "More reactive zinc could react with organic acids in canned food." },
        { q: "Stainless steel is an alloy of iron with:", options: ["Nickel and Chromium", "Copper and Zinc", "Lead and Tin", "Copper and Tin"], ans: 0, explanation: "Ni and Cr prevent iron rusting and increase hardness." },
        { q: "Which oxide is amphoteric?", options: ["Na₂O", "MgO", "Al₂O₃", "SO₂"], ans: 2, explanation: "Aluminium oxide reacts with both acids and bases." },
        { q: "Cinnabar is an ore of:", options: ["Copper", "Zinc", "Mercury", "Iron"], ans: 2, explanation: "Cinnabar is mercuric sulphide (HgS)." },
        { q: "Sulphide ores are converted into oxides by:", options: ["Calcination", "Roasting", "Electrolysis", "Galvanization"], ans: 1, explanation: "Roasting heats sulphide ores strongly in excess air." },
        { q: "Gold dissolves in:", options: ["Dilute HCl", "Conc. HNO₃", "Aqua Regia", "Molten NaOH"], ans: 2, explanation: "3:1 conc. HCl : conc. HNO₃ oxidizes and complexes gold." },
        { q: "Which pair gives a displacement reaction?", options: ["NaCl + Cu", "MgCl₂ + Al", "FeSO₄ + Ag", "AgNO₃ + Cu"], ans: 3, explanation: "Copper is more reactive than silver, displacing Ag from AgNO₃." },
        { q: "In electrolytic refining of copper, impure copper is made:", options: ["Cathode", "Anode", "Electrolyte", "Anode mud"], ans: 1, explanation: "Pure Cu dissolves from the impure anode and deposits on cathode." },
        { q: "Brass is an alloy of:", options: ["Cu and Sn", "Cu and Zn", "Pb and Sn", "Fe and C"], ans: 1, explanation: "Brass combines copper and zinc." },
        { q: "Solder is an alloy of:", options: ["Pb and Sn", "Cu and Zn", "Al and Mg", "Ag and Cu"], ans: 0, explanation: "Lead + Tin lowers melting point for electronic soldering." },
        { q: "Which metal catches fire immediately when placed in cold water?", options: ["Calcium", "Magnesium", "Potassium", "Iron"], ans: 2, explanation: "Exothermic heat from K + H₂O ignites evolved H₂ instantly." },
        { q: "Metals above carbon in reactivity are extracted by:", options: ["Roasting", "Carbon reduction", "Electrolytic reduction", "Heating alone"], ans: 2, explanation: "Molten halides/oxides require electrolysis." },
        { q: "Ionic compounds are soluble in:", options: ["Kerosene", "Petrol", "Water", "Benzene"], ans: 2, explanation: "Polar water molecules stabilize separated cations and anions." },
        { q: "Which gas evolves when Mg reacts with very dilute HNO₃?", options: ["NO₂", "H₂", "N₂O", "O₂"], ans: 1, explanation: "Mg and Mn are exceptions liberating H₂ with very dilute HNO₃." },
        { q: "Earthy impurities mixed with ores are called:", options: ["Slag", "Flux", "Gangue", "Anode mud"], ans: 2, explanation: "Soil/sand impurities in mined ore are gangue." },
        { q: "Most ductile metal is:", options: ["Iron", "Gold", "Lead", "Zinc"], ans: 1, explanation: "1 gram of gold can draw into roughly 2 km of wire." },
        { q: "Which non-metal is lustrous?", options: ["Carbon charcoal", "Sulphur", "Iodine", "Chlorine"], ans: 2, explanation: "Iodine crystals show metallic-like lustre." },
        { q: "An alloy containing mercury is called:", options: ["Bronze", "Amalgam", "Solder", "Steel"], ans: 1, explanation: "Mercury alloys are termed amalgams." },
        { q: "Which metal reacts with neither cold water, hot water, nor steam?", options: ["Sodium", "Zinc", "Copper", "Magnesium"], ans: 2, explanation: "Copper lies below hydrogen and does not displace it from steam." },
        { q: "Calcination is performed on:", options: ["Sulphide ores", "Carbonate ores", "Chloride ores", "Native gold"], ans: 1, explanation: "Carbonate ores decompose in limited air releasing CO₂." },
        { q: "Thermite reaction uses ___ as reducing agent.", options: ["Carbon", "Iron", "Aluminium", "Copper"], ans: 2, explanation: "Al powder reduces Fe₂O₃ vigorously." },
        { q: "Electron configuration of Na⁺ ion is:", options: ["2, 8, 1", "2, 8", "2, 8, 2", "2, 8, 8"], ans: 1, explanation: "Na loses its outer 1 electron leaving octet (2,8)." },
        { q: "Metals react with oxygen mostly to form:", options: ["Acidic oxides", "Neutral oxides", "Basic oxides", "Noble gases"], ans: 2, explanation: "Metal oxides generally turn red litmus blue." }
      ]
    }
  },

  "c10-sci_ch4": {
    chapterNum: 4,
    title: "Carbon and its Compounds",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "From DNA and medicines to plastics, fuels, and clothes, organic compounds built on carbon form the backbone of life and modern industry. Despite making up only 0.02% of Earth's crust, carbon forms millions of distinct molecules.<br><br>This chapter explores why carbon forms covalent bonds instead of ions, how catenation and tetravalency create chains, branches, and rings, IUPAC naming with functional groups, crucial reactions of ethanol and ethanoic acid, and how soap micelles lift oil in water.",
    learningObjectives: [
      "Explain why carbon forms covalent bonds rather than C⁴⁺ or C⁴⁻ ions.",
      "Describe the versatile nature of carbon via catenation, tetravalency, and isomerism.",
      "Distinguish saturated (alkanes) and unsaturated (alkenes, alkynes) hydrocarbons and draw electron-dot structures.",
      "Identify homologous series trends and name simple carbon compounds using IUPAC rules.",
      "Explain combustion, oxidation, addition, and substitution reactions of carbon compounds.",
      "Explain properties and reactions of ethanol and ethanoic acid (esterification & saponification) plus cleansing action of soaps vs detergents."
    ],
    topics: [
      {
        id: "c10s4-t1",
        title: "1. Covalent Bonding & Versatile Nature of Carbon",
        subtopics: ["Why No C⁴⁺ / C⁴⁻ Ions", "Catenation & Tetravalency", "Allotropes of Carbon"],
        content: "Carbon has atomic number 6 (configuration 2, 4). Gaining 4 electrons (C⁴⁻) creates huge electron-proton repulsion with only 6 protons holding 10 electrons; losing 4 electrons (C⁴⁺) requires enormous ionization energy. Therefore, carbon <strong>shares valence electrons</strong> to form <strong>covalent bonds</strong>—resulting in low melting/boiling points and poor electrical conductivity.<br><br><strong>Versatility Factors:</strong><br>1. <em>Catenation:</em> Self-linking ability forming straight chains, branched chains, and rings joined by strong C–C covalent bonds.<br>2. <em>Tetravalency:</em> Valency 4 permits bonding with 4 other C, H, O, N, S, or halogen atoms.<br><em>Allotropes:</em> Diamond (rigid 3D tetrahedral, hardest, insulator), Graphite (hexagonal layers, soft, conductor due to mobile electrons), and Buckminsterfullerene (C₆₀ football-shaped cage)."
      },
      {
        id: "c10s4-t2",
        title: "2. Saturated vs Unsaturated Compounds, Homologous Series & IUPAC",
        subtopics: ["Alkanes, Alkenes, Alkynes", "Structural Isomers", "Functional Groups", "Nomenclature"],
        content: "<strong>Hydrocarbons:</strong> Compounds of C and H only.<br>• <em>Alkanes (Saturated, C–C single bonds):</em> General formula <code>CₙH₂ₙ₊₂</code> (Methane CH₄, Ethane C₂H₆, Propane C₃H₈, Butane C₄H₁₀).<br>• <em>Alkenes (Unsaturated, C=C double bond):</em> <code>CₙH₂ₙ</code> (Ethene C₂H₄, Propene C₃H₆).<br>• <em>Alkynes (Unsaturated, C≡C triple bond):</em> <code>CₙH₂ₙ₋₂</code> (Ethyne C₂H₂).<br><em>Isomers:</em> Same molecular formula, different structural arrangement (e.g., n-butane and isobutane both share C₄H₁₀).<br><br><strong>Homologous Series:</strong> Family with the same functional group where adjacent members differ by a <code>–CH₂–</code> unit (14 u mass). Physical properties grade steadily; chemical properties remain similar.<br><strong>Functional Groups:</strong> Halo (-Cl/-Br → chloro/bromo), Alcohol (-OH → -ol), Aldehyde (-CHO → -al), Ketone (>C=O → -one), Carboxylic acid (-COOH → -oic acid)."
      },
      {
        id: "c10s4-t3",
        title: "3. Important Chemical Properties & Ethanol / Ethanoic Acid",
        subtopics: ["Combustion & Oxidation", "Addition & Substitution", "Ethanol Properties", "Esterification & Saponification"],
        content: "1. <em>Combustion:</em> Carbon compounds burn in O₂ yielding CO₂ + H₂O + heat. Saturated compounds burn with clean blue flame; unsaturated burn with yellow sooty flame due to incomplete combustion.<br>2. <em>Oxidation:</em> Alkaline KMnO₄ or acidified K₂Cr₂O₇ oxidizes ethanol to ethanoic acid.<br>3. <em>Addition (Hydrogenation):</em> Unsaturated vegetable oils react with H₂ using Nickel/Palladium catalyst to form saturated vegetable ghee.<br>4. <em>Substitution:</em> Methane reacts with Cl₂ in sunlight replacing H step-by-step: <code>CH₄ + Cl₂ → CH₃Cl + HCl</code>.<br><br><strong>Ethanol (CH₃CH₂OH):</strong> Liquid fuel, solvent in tincture iodine/syrups. Reacts with Na yielding sodium ethoxide + H₂↑; dehydrated with hot conc. H₂SO₄ at 443 K to ethene (<code>CH₂=CH₂</code>).<br><strong>Ethanoic Acid (CH₃COOH):</strong> 5–8% aqueous solution is vinegar; freezes at 290 K (glacial acetic acid).<br>• <em>Esterification:</em> <code>CH₃COOH + C₂H₅OH xrightarrow{H⁺} CH₃COOC₂H₅ (sweet-smelling ester) + H₂O</code>.<br>• <em>Saponification:</em> Alkaline hydrolysis of ester with NaOH gives soap (sodium carboxylate) and alcohol."
      },
      {
        id: "c10s4-t4",
        title: "4. Soaps, Micelles and Synthetic Detergents",
        subtopics: ["Hydrophilic Head & Hydrophobic Tail", "Micelle Action", "Hard Water Scum vs Detergents"],
        content: "Soaps are sodium/potassium salts of long-chain carboxylic acids. Each molecule has an ionic water-loving <strong>hydrophilic head</strong> and a hydrocarbon oil-loving <strong>hydrophobic tail</strong>.<br><br>In oily dirty water, soap molecules form spherical clusters called <strong>micelles</strong>: hydrophobic tails point inward dissolving oily dirt at the centre, while ionic heads face outward into water. Rinsing pulls the entire micelle emulsion away.<br><br><strong>Hard Water Problem:</strong> Hard water contains Ca²⁺ and Mg²⁺ ions which react with soap to form insoluble sticky curdy <em>scum</em>. <strong>Detergents</strong> (sodium salts of sulphonic acids / ammonium salts) do NOT precipitate with Ca²⁺/Mg²⁺, cleaning effectively even in hard water."
      }
    ],
    keyDefinitions: [
      { term: "Covalent Bond", definition: "Chemical bond formed by mutual sharing of electron pairs between atoms." },
      { term: "Catenation", definition: "Unique property of carbon atoms linking to each other in long chains, branches, or rings." },
      { term: "Homologous Series", definition: "Series of organic compounds sharing the same functional group differing consecutively by -CH₂-." },
      { term: "Structural Isomers", definition: "Compounds sharing the same molecular formula but different carbon skeleton arrangements." },
      { term: "Hydrogenation", definition: "Addition of hydrogen to unsaturated hydrocarbons using Ni/Pd catalyst to form saturated fats." },
      { term: "Esterification", definition: "Reaction between carboxylic acid and alcohol in presence of acid catalyst yielding sweet-smelling ester." },
      { term: "Saponification", definition: "Splitting of esters using NaOH to produce soap and alcohol." },
      { term: "Micelle", definition: "Spherical colloid cluster of soap ions trapping grease inside hydrophobic tails." }
    ],
    formulasAndEquations: [
      { name: "Ethanol Oxidation", formula: "CH₃CH₂OH xrightarrow{Alk. KMnO₄ + Δ} CH₃COOH", explanation: "Alcohol oxidizes to carboxylic acid.", example: "Purple KMnO₄ decolourizes until ethanol is fully oxidized." },
      { name: "Dehydration of Ethanol", formula: "CH₃CH₂OH xrightarrow{Hot conc. H₂SO₄, 443K} CH₂=CH₂ + H₂O", explanation: "Conc. H₂SO₄ acts as dehydrating agent.", example: "Converts ethanol into unsaturated ethene." },
      { name: "Esterification", formula: "CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O", explanation: "Forms ethyl ethanoate used in perfumes and flavourings.", example: "Acid-catalyzed condensation." },
      { name: "Ethanoic Acid + Carbonate", formula: "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑", explanation: "Distinguishes ethanoic acid from ethanol via CO₂ effervescence.", example: "Ethanol gives no effervescence with Na₂CO₃." }
    ],
    visualAids: [
      {
        title: "Hydrocarbon & Functional Group Reference Table",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Class / Group</th><th>Formula / Group</th><th>Suffix / Prefix</th><th>Example</th></tr></thead><tbody><tr><td>Alkane</td><td>CₙH₂ₙ₊₂</td><td>-ane</td><td>Ethane (C₂H₆)</td></tr><tr><td>Alkene</td><td>CₙH₂ₙ</td><td>-ene</td><td>Ethene (C₂H₄)</td></tr><tr><td>Alkyne</td><td>CₙH₂ₙ₋₂</td><td>-yne</td><td>Ethyne (C₂H₂)</td></tr><tr><td>Alcohol</td><td>–OH</td><td>-ol</td><td>Propanol (C₃H₇OH)</td></tr><tr><td>Aldehyde</td><td>–CHO</td><td>-al</td><td>Propanal (C₂H₅CHO)</td></tr><tr><td>Ketone</td><td>>C=O</td><td>-one</td><td>Propanone (CH₃COCH₃)</td></tr><tr><td>Carboxylic Acid</td><td>–COOH</td><td>-oic acid</td><td>Ethanoic acid (CH₃COOH)</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Unsaturated hydrocarbons decolourize reddish-brown bromine water; saturated ones do not.",
      "Cyclohexane (C₆H₁₂) has 18 covalent bonds; Benzene (C₆H₆) has alternating single/double bonds.",
      "Soaps form insoluble scum with Ca²⁺/Mg²⁺ in hard water; detergents work cleanly.",
      "Pure ethanoic acid melts at 290 K and freezes during winter (hence 'glacial acetic acid')."
    ],
    commonMistakes: [
      { mistake: "Naming CH₃-CH₂-CHO as propanone or ethanol.", correction: "Count all carbons INCLUDING the -CHO carbon: 3 carbons with -CHO = Propanal." },
      { mistake: "Writing general formula of alkynes as CₙH₂ₙ.", correction: "Alkene is CₙH₂ₙ; Alkyne is CₙH₂ₙ₋₂." }
    ],
    summary: "Carbon forms vast families of covalent compounds because of tetravalency and catenation. Hydrocarbons divide into saturated alkanes and unsaturated alkenes/alkynes, expanding through functional groups and homologous series differing by –CH₂–. Ethanol and ethanoic acid undergo combustion, oxidation, esterification, and saponification, while soap micelles emulsify grease—replaced by synthetic detergents in hard water.",
    quickRevision: [
      "Covalent bonds share electrons → low boiling point, non-conductors.",
      "Alkane: CₙH₂ₙ₊₂ | Alkene: CₙH₂ₙ | Alkyne: CₙH₂ₙ₋₂.",
      "Consecutive homologues differ by -CH₂- (14 u).",
      "Hydrogenation converts unsaturated oil + H₂ (Ni catalyst) → saturated fat.",
      "Soap head = hydrophilic (ionic); tail = hydrophobic (hydrocarbon)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why does carbon form compounds mainly by covalent bonding?", a: "With configuration (2,4), forming C⁴⁻ makes 6 protons hold 10 electrons unstably, while removing 4e⁻ for C⁴⁺ needs excessive energy. Carbon achieves stability by sharing 4 valence electrons.", marks: 3 },
        { q: "What are the two reasons for the huge number of carbon compounds?", a: "1) Catenation: strong self-linking C–C chains/rings. 2) Tetravalency: bonding capability with 4 atoms of C, H, O, N, S, halogens.", marks: 2 },
        { q: "Define homologous series and state three characteristics.", a: "Family with same functional group where members differ by -CH₂-. Characteristics: same general formula, 14 u mass jump per step, identical chemical properties, gradual physical trends.", marks: 3 },
        { q: "Draw electron-dot structures of (a) Ethane and (b) Ethyne.", a: "(a) Two C share one pair, each bonds 3 H atoms (total 7 single covalent bonds). (b) Two C share three electron pairs (triple bond) plus 1 H each.", marks: 2 },
        { q: "Distinguish chemically between saturated and unsaturated hydrocarbons.", a: "Unsaturated hydrocarbons burn with a yellow sooty flame and decolourize reddish-brown bromine water; saturated burn with a clean blue flame and leave bromine water unchanged.", marks: 2 },
        { q: "What is hydrogenation? Mention one industrial application.", a: "Addition of H₂ to unsaturated carbon bonds using Ni/Pd catalyst. Used to turn liquid vegetable oils into solid vanaspati ghee.", marks: 2 },
        { q: "Why does micelle formation take place when soap is added to water? Will micelles form in ethanol?", a: "Hydrophobic tails flee polar water and cluster inward around oil drops with hydrophilic ionic heads outward. Ethanol dissolves the hydrocarbon tail directly, so micelles do not form in ethanol.", marks: 3 },
        { q: "Why are detergents better cleansing agents than soaps in hard water?", a: "Hard water's Ca²⁺ and Mg²⁺ ions precipitate soaps as insoluble scum, whereas detergent sulphonates remain soluble and lather well.", marks: 2 },
        { q: "Write chemical test to distinguish ethanol from ethanoic acid.", a: "Add Na₂CO₃ or NaHCO₃: ethanoic acid produces brisk CO₂ effervescence turning limewater milky; ethanol shows no reaction.", marks: 2 },
        { q: "What is esterification? Write the balanced chemical equation.", a: "Reaction of carboxylic acid with alcohol in acid catalyst forming sweet-smelling ester: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.", marks: 3 },
        { q: "Define saponification with an equation.", a: "Heating an ester with NaOH gives back alcohol and sodium salt of acid (soap): CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH.", marks: 2 },
        { q: "What is the role of concentrated H₂SO₄ when heated with ethanol at 443 K?", a: "It acts as a dehydrating agent removing water from ethanol to produce ethene: CH₃CH₂OH → CH₂=CH₂ + H₂O.", marks: 2 },
        { q: "Why is pure ethanoic acid called glacial acetic acid?", a: "Its melting point is 290 K (17°C), so it freezes into ice-like crystals during cold winters.", marks: 1 },
        { q: "Explain why diamond is hard and non-conducting while graphite is soft and conductive.", a: "Diamond has rigid 3D tetrahedral covalent lattice using all 4 valence electrons. Graphite has 2D hexagonal sheets sliding easily with 1 delocalized free electron per carbon.", marks: 3 },
        { q: "How many structural isomers exist for pentane (C₅H₁₂)? Name them.", a: "Three isomers: n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane).", marks: 2 },
        { q: "Write IUPAC names for: (a) CH₃-CH₂-Br, (b) HCHO, (c) CH₃-CO-CH₃.", a: "(a) Bromoethane, (b) Methanal, (c) Propanone.", marks: 3 },
        { q: "Why does the bottom of cooking vessels sometimes get blackened?", a: "Blocked air holes reduce oxygen supply causing incomplete combustion of fuel and depositing unburnt soot (carbon).", marks: 2 },
        { q: "What happens when a small piece of sodium is dropped into ethanol?", a: "Brisk effervescence of hydrogen gas occurs and sodium ethoxide forms: 2Na + 2CH₃CH₂OH → 2CH₃CH₂ONa + H₂↑.", marks: 2 },
        { q: "Explain why carbon-carbon bonds are extraordinarily strong compared to silicon-silicon.", a: "Carbon's small atomic size allows its nucleus to hold shared electron pairs tightly, whereas silicon atoms are larger and form weaker bonds.", marks: 2 },
        { q: "What is denatured alcohol?", a: "Industrial ethanol mixed with poisonous methanol and blue dyes to make it unfit for drinking while keeping it useful as solvent.", marks: 2 },
        { q: "Identify functional groups in Propanal, Butanoic acid, Pentanol, and Chloropropane.", a: "-CHO (Aldehyde), -COOH (Carboxylic acid), -OH (Alcohol), -Cl (Halo).", marks: 2 },
        { q: "Why is intake of even small quantities of methanol lethal?", a: "Liver oxidizes methanol to methanal, which rapidly reacts with cellular components and coagulates protoplasm, damaging the optic nerve and causing blindness/death.", marks: 2 },
        { q: "Draw structure of cyclohexane (C₆H₁₂) and count single covalent bonds.", a: "Six CH₂ groups form a hexagonal ring; 6 C–C + 12 C–H = 18 single covalent bonds.", marks: 2 },
        { q: "Why are fossil fuels burned with adequate air supply?", a: "Adequate O₂ ensures complete blue-flame combustion releasing maximum heat without toxic CO or black soot.", marks: 2 },
        { q: "Explain the difference between addition and substitution reactions with examples.", a: "Addition breaks double/triple bonds (C₂H₄ + H₂ → C₂H₆); Substitution replaces H atoms in saturated alkanes (CH₄ + Cl₂ → CH₃Cl + HCl).", marks: 3 }
      ],
      mcqs: [
        { q: "The functional group present in propanone is:", options: ["Alcohol", "Aldehyde", "Ketone", "Carboxylic acid"], ans: 2, explanation: "Suffix '-one' denotes a ketone (>C=O) functional group." },
        { q: "Ethane (C₂H₆) has how many covalent bonds?", options: ["6", "7", "8", "9"], ans: 1, explanation: "1 C–C bond plus 6 C–H bonds = 7 covalent bonds." },
        { q: "Butanone is a 4-carbon compound with functional group:", options: ["Carboxylic acid", "Aldehyde", "Ketone", "Alcohol"], ans: 2, explanation: "The '-one' ending denotes a ketone group." },
        { q: "While cooking, if bottom of vessel blackens outside, it means:", options: ["Food is not cooked", "Fuel is not burning completely", "Fuel is wet", "Vessel is faulty"], ans: 1, explanation: "Insufficient air supply causes incomplete combustion producing soot." },
        { q: "General formula of alkenes is:", options: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], ans: 1, explanation: "Alkenes have one double bond and 2n hydrogens." },
        { q: "Consecutive members of a homologous series differ in mass by:", options: ["12 u", "14 u", "16 u", "18 u"], ans: 1, explanation: "One -CH₂- unit weighs 12 + 2(1) = 14 u." },
        { q: "Catalyst used in hydrogenation of vegetable oils is:", options: ["Iron", "Nickel", "Manganese", "Copper"], ans: 1, explanation: "Nickel (or Palladium) catalyzes H₂ addition across C=C." },
        { q: "5–8% aqueous solution of acetic acid is called:", options: ["Glacial acid", "Vinegar", "Formalin", "Tincture"], ans: 1, explanation: "Dilute ethanoic acid is common kitchen vinegar." },
        { q: "Which reacts with NaHCO₃ to give CO₂?", options: ["Ethanol", "Ethanoic acid", "Ethene", "Methane"], ans: 1, explanation: "Carboxylic acids decompose carbonates releasing CO₂." },
        { q: "Esters are characteristically:", options: ["Pungent smelling", "Sweet/fruity smelling", "Odourless", "Bitter solids"], ans: 1, explanation: "Esters provide fruity aromas used in perfumes." },
        { q: "Which carbon allotrope conducts electricity?", options: ["Diamond", "Graphite", "Charcoal", "Coke"], ans: 1, explanation: "Graphite has mobile pi-electrons between hexagonal planes." },
        { q: "Which is an unsaturated hydrocarbon?", options: ["Propane", "Butane", "Propyne", "Methane"], ans: 2, explanation: "Propyne contains a carbon-carbon triple bond." },
        { q: "Hard water forms scum with soap due to presence of:", options: ["Na⁺ and K⁺", "Ca²⁺ and Mg²⁺", "Fe²⁺ and Cu²⁺", "Cl⁻ and SO₄²⁻"], ans: 1, explanation: "Calcium and magnesium salts precipitate fatty acid anions." },
        { q: "Saponification is alkaline hydrolysis of:", options: ["Alkanes", "Esters", "Ketones", "Aldehydes"], ans: 1, explanation: "Boiling esters with NaOH yields soap and glycerol/alcohol." },
        { q: "Chlorine reacts with methane in sunlight by:", options: ["Addition", "Substitution", "Dehydration", "Esterification"], ans: 1, explanation: "Cl atoms substitute H atoms stepwise." },
        { q: "Molecular formula of benzene is:", options: ["C₆H₁₂", "C₆H₆", "C₆H₁₄", "C₅H₁₀"], ans: 1, explanation: "Benzene is an aromatic 6-carbon ring with formula C₆H₆." },
        { q: "Reagent converting ethanol directly to ethanoic acid is:", options: ["Hot conc. H₂SO₄", "Alkaline KMnO₄", "NaOH", "Br₂ water"], ans: 1, explanation: "Alkaline potassium permanganate is a strong oxidizing agent." },
        { q: "Gas evolved when sodium reacts with ethanol is:", options: ["CO₂", "O₂", "H₂", "CH₄"], ans: 2, explanation: "Active Na liberates H₂ gas from -OH group of ethanol." },
        { q: "Which hydrocarbon burns with a clean blue flame?", options: ["Ethyne", "Ethene", "Propane", "Benzene"], ans: 2, explanation: "Saturated alkanes like propane combust completely with blue flame." },
        { q: "The hydrophobic end of a soap molecule points:", options: ["Towards water", "Towards oil/grease", "Into air", "Nowhere"], ans: 1, explanation: "Non-polar hydrocarbon tails dissolve inside oil droplets." },
        { q: "Number of structural isomers of butane (C₄H₁₀) is:", options: ["1", "2", "3", "4"], ans: 1, explanation: "n-butane and 2-methylpropane (isobutane)." },
        { q: "Valency of carbon in all organic compounds is:", options: ["2", "3", "4", "6"], ans: 2, explanation: "Carbon always forms four covalent bonds (tetravalency)." },
        { q: "Dehydration of ethanol at 443 K with conc. H₂SO₄ yields:", options: ["Ethane", "Ethene", "Ethyne", "Methanol"], ans: 1, explanation: "Loss of H₂O leaves a double bond: CH₂=CH₂." },
        { q: "C₆₀ allotrope resembling a soccer ball is:", options: ["Graphite", "Fullerene", "Diamond", "Graphene"], ans: 1, explanation: "Buckminsterfullerene has 60 carbons in pentagons & hexagons." },
        { q: "Which functional group has suffix '-al'?", options: ["Alcohol", "Aldehyde", "Ketone", "Carboxylic acid"], ans: 1, explanation: "Aldehydes (-CHO) end with '-al' (e.g., ethanal)." }
      ]
    }
  },

  "c10-sci_ch5": {
    chapterNum: 5,
    title: "Life Processes",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "What separates living organisms from non-living rocks? Even while sleeping, living bodies perform continuous molecular maintenance, repair, energy generation, and waste removal. These vital maintenance activities are called <strong>Life Processes</strong>.<br><br>This comprehensive biology chapter examines the four core systems keeping plants and animals alive: <strong>Nutrition</strong> (making or digesting food), <strong>Respiration</strong> (extracting cellular ATP energy), <strong>Transportation</strong> (heart, blood, xylem, and phloem), and <strong>Excretion</strong> (removing toxic metabolic wastes via kidneys and nephrons).",
    learningObjectives: [
      "Compare autotrophic (photosynthesis) and heterotrophic nutrition modes, and trace photosynthesis events.",
      "Describe the complete human alimentary canal, digestive glands, enzymes, and villi absorption.",
      "Trace glucose breakdown pathways across aerobic, anaerobic (yeast), and muscle-cramp lactic acid routes.",
      "Explain human double circulation through the four heart chambers and compare xylem vs phloem transport in plants.",
      "Describe urine formation inside a nephron (filtration, reabsorption, secretion) and artificial kidney hemodialysis."
    ],
    topics: [
      {
        id: "c10s5-t1",
        title: "1. Nutrition: Photosynthesis & Human Digestive System",
        subtopics: ["Photosynthesis Steps", "Stomata Regulation", "Amoeba Nutrition", "Human Enzymes & Villi"],
        content: "<strong>Autotrophic Nutrition (Photosynthesis):</strong> Green plants convert CO₂ and water into carbohydrates using chlorophyll and sunlight: <code>6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O</code>.<br><em>Three Key Events:</em> (1) Light absorption by chlorophyll; (2) Conversion of light to chemical energy and splitting of water (photolysis) into H₂ and O₂; (3) Reduction of CO₂ into carbohydrates. Desert plants take CO₂ at night to minimize daytime water loss via open stomata.<br><br><strong>Human Digestive System:</strong><br>• <em>Mouth:</em> Salivary amylase breaks starch into maltose sugar.<br>• <em>Stomach:</em> Gastric glands secrete <strong>HCl</strong> (acidic medium + kills microbes), <strong>Pepsin</strong> (digests proteins), and <strong>Mucus</strong> (protects stomach lining from HCl).<br>• <em>Small Intestine (Complete digestion site):</em> Liver secretes <strong>Bile</strong> (emulsifies large fat globules & makes chyme alkaline); Pancreas secretes <strong>Trypsin</strong> (proteins) and <strong>Lipase</strong> (fats). Intestinal enzymes finish converting proteins → amino acids, carbs → glucose, fats → fatty acids + glycerol. Millions of finger-like <strong>villi</strong> maximize surface area for absorption."
      },
      {
        id: "c10s5-t2",
        title: "2. Cellular Respiration & Human Respiratory Tract",
        subtopics: ["Pyruvate Pathways", "Aerobic vs Anaerobic", "Alveoli Gas Exchange"],
        content: "First step in cytoplasm splits 6-carbon glucose into 3-carbon <strong>pyruvate</strong>. Next pathways depend on oxygen availability:<br>1. <em>Absence of O₂ (Yeast fermentation):</em> Pyruvate → Ethanol + CO₂ + Energy (2 ATP).<br>2. <em>Lack of O₂ (Human muscle cells during vigorous exercise):</em> Pyruvate → <strong>Lactic acid</strong> + Energy → causes muscle cramps.<br>3. <em>Presence of O₂ (Mitochondria — Aerobic):</em> Pyruvate → CO₂ + H₂O + High Energy (38 ATP).<br><br><strong>Human Breathing:</strong> Air travels Nostrils → Pharynx → Larynx → Trachea (supported by C-shaped cartilaginous rings preventing collapse) → Bronchi → Bronchioles → Balloon-like <strong>Alveoli</strong> richly supplied with capillaries. Haemoglobin binds O₂ cleanly whereas CO₂ travels mostly dissolved in blood plasma."
      },
      {
        id: "c10s5-t3",
        title: "3. Transportation: Human Heart & Plant Vascular System",
        subtopics: ["Double Circulation", "Arteries vs Veins vs Platelets", "Xylem Transpiration Pull", "Phloem Translocation"],
        content: "<strong>Human Double Circulation:</strong> Blood passes twice through the four-chambered heart per body cycle so oxygenated and deoxygenated blood stay strictly separated—essential for high-energy warm-blooded mammals and birds.<br>• <em>Right Atrium → Right Ventricle → Pulmonary Artery → Lungs</em> (oxygenation).<br>• <em>Lungs → Pulmonary Vein → Left Atrium → Left Ventricle (thickest muscular wall) → Aorta → Body</em>.<br><strong>Blood Vessels:</strong> Arteries carry blood away from heart under high pressure (thick elastic walls, no valves); Veins return blood toward heart (thinner walls, valves prevent backflow). Platelets clot leaks.<br><br><strong>Plants:</strong><br>• <em>Xylem:</em> Unidirectional upward transport of water and minerals via root pressure (night) and <strong>transpiration pull</strong> (day).<br>• <em>Phloem:</em> Bidirectional translocation of sucrose & amino acids requiring <strong>ATP</strong> energy."
      },
      {
        id: "c10s5-t4",
        title: "4. Excretion in Humans & Plants",
        subtopics: ["Nephron Structure", "Ultrafiltration & Reabsorption", "Dialysis", "Plant Excretory Strategies"],
        content: "Human kidneys filter nitrogenous waste (urea) via millions of microscopic filtration units called <strong>nephrons</strong>.<br><em>Urine Formation Steps:</em><br>1. <strong>Glomerular Filtration:</strong> Blood under high pressure filters water, glucose, amino acids, salts, and urea into Bowman's capsule.<br>2. <strong>Selective Reabsorption:</strong> Tubular walls reabsorb all useful glucose, amino acids, salts, and needed water back into blood.<br>3. <strong>Tubular Secretion & Collection:</strong> Remaining urea/excess water forms urine passing down ureters into the urinary bladder.<br><em>Hemodialysis:</em> Artificial kidney removes nitrogenous waste across semi-permeable dialysis tubing when kidneys fail (without reabsorption).<br><br><em>Plants:</em> Excrete O₂/CO₂ via stomata, excess water by transpiration, and store wastes as resins/gums in old xylem or shed leaves."
      }
    ],
    keyDefinitions: [
      { term: "Photosynthesis", definition: "Autotrophic process synthesizing glucose from CO₂ and H₂O using sunlight and chlorophyll." },
      { term: "Peristalsis", definition: "Rhythmic muscular contractions pushing food along the alimentary canal." },
      { term: "Emulsification", definition: "Breaking large fat globules into tiny droplets by bile salts for lipase action." },
      { term: "Villi", definition: "Finger-like inner projections of small intestine maximizing nutrient absorption area." },
      { term: "Double Circulation", definition: "Passage of blood twice through the heart during one complete cycle preventing oxygenated/deoxygenated mixing." },
      { term: "Transpiration", definition: "Loss of water vapour through aerial stomata creating upward suction pull in xylem." },
      { term: "Translocation", definition: "Active ATP-driven transport of soluble food products through phloem sieve tubes." },
      { term: "Nephron", definition: "Basic structural and functional filtration unit inside human kidneys." }
    ],
    formulasAndEquations: [
      { name: "Photosynthesis Equation", formula: "6CO₂ + 12H₂O xrightarrow{Chlorophyll, Sunlight} C₆H₁₂O₆ + 6O₂ + 6H₂O", explanation: "Carbon dioxide reduces to glucose; water splits releasing oxygen.", example: "Glucose excess stores as starch in plants." },
      { name: "Aerobic Respiration", formula: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP", explanation: "Complete oxidative breakdown in mitochondria.", example: "Yields ~19x more ATP than anaerobic fermentation." },
      { name: "Anaerobic Yeast Pathway", formula: "Pyruvate → 2C₂H₅OH + 2CO₂ + 2 ATP", explanation: "Incomplete breakdown in absence of oxygen.", example: "Used in baking bread and brewing." }
    ],
    visualAids: [
      {
        title: "Human Digestive Enzymes & Target Nutrients",
        type: "Reference Table",
        html: `<table class="notes-data-table"><thead><tr><th>Organ / Juice</th><th>Enzyme</th><th>Substrate → Product</th></tr></thead><tbody><tr><td>Salivary Glands</td><td>Salivary Amylase</td><td>Starch → Maltose sugar</td></tr><tr><td>Stomach (Gastric)</td><td>Pepsin (needs HCl)</td><td>Proteins → Peptones</td></tr><tr><td>Liver (Bile)</td><td>None (Bile salts)</td><td>Large fats → Emulsified small fat droplets</td></tr><tr><td>Pancreas</td><td>Trypsin / Lipase</td><td>Proteins → Peptides / Emulsified fats → Fatty acids</td></tr><tr><td>Small Intestine</td><td>Intestinal Enzymes</td><td>Carbs→Glucose; Proteins→Amino acids; Fats→Glycerol+Fatty acids</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Left ventricle has thickest muscular walls because it pumps oxygenated blood to the entire body.",
      "Cartilage rings keep human trachea open even when little air is inside.",
      "Herbivores possess longer small intestines than carnivores because digesting plant cellulose takes longer.",
      "Lymph carries digested, absorbed fats from the intestine and drains excess tissue fluid back to blood.",
      "Aquatic animals breathe much faster than terrestrial ones because dissolved O₂ levels in water are very low."
    ],
    commonMistakes: [
      { mistake: "Saying bile contains digestive enzymes.", correction: "Bile contains NO enzymes; bile salts physically emulsify fats and alkaline medium activates pancreatic enzymes." },
      { mistake: "Confusing xylem direction as bidirectional.", correction: "Xylem moves water strictly UPWARDS (unidirectional); Phloem translocates food BIDIRECTIONALLY." }
    ],
    summary: "Living organisms sustain homeostasis through four intertwined life processes: nutrition (photosynthetic autotrophs vs enzymatic digestion in humans), cellular respiration (aerobic mitochondrial ATP yield vs lactic acid/alcohol routes), vascular transport (human 4-chambered double circulation, lymphatic drainage, plant xylem suction & ATP-powered phloem translocation), and nephron ultrafiltration-reabsorption excretion.",
    quickRevision: [
      "Salivary amylase = starch → maltose; Pepsin = proteins in acidic HCl; Bile = fat emulsification.",
      "Muscle cramps during sprint = lactic acid accumulation.",
      "Trachea stays open due to C-shaped cartilage rings.",
      "Human heart: 4 chambers preventing blood mixing; Pulmonary artery = only artery carrying deoxygenated blood.",
      "Kidney functional unit = Nephron."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "List the three main events occurring during photosynthesis.", a: "1) Absorption of light by chlorophyll, 2) Conversion of light to chemical energy and photolysis of water into H₂ + O₂, 3) Reduction of CO₂ into carbohydrates.", marks: 3 },
        { q: "How do guard cells regulate opening and closing of stomata?", a: "When water flows into guard cells, they swell (turgid) and curve apart opening the stomatal pore. When water flows out, they shrink (flaccid) closing the pore.", marks: 2 },
        { q: "Why do desert plants take in CO₂ at night?", a: "Opening stomata during hot days loses excessive water by transpiration. Desert plants absorb CO₂ at night into an intermediate acid, converting it to glucose next day with stomata closed.", marks: 2 },
        { q: "Explain the role of HCl, pepsin, and mucus in the human stomach.", a: "HCl kills swallowed bacteria and creates an acidic pH activating pepsin; pepsin digests proteins; thick mucus shields the stomach wall from HCl corrosion.", marks: 3 },
        { q: "Why do herbivores have a longer small intestine than carnivores?", a: "Herbivores eat grass rich in hard-to-digest cellulose requiring a longer path and time; meat is digested much more rapidly.", marks: 2 },
        { q: "State the two functions of bile juice in digestion.", a: "1) Makes acidic chyme coming from stomach alkaline for pancreatic enzymes, 2) Emulsifies large fat globules into tiny droplets increasing lipase surface area.", marks: 2 },
        { q: "How is the small intestine structurally designed to absorb digested food efficiently?", a: "Its inner lining bears millions of finger-like villi densely supplied with blood capillaries and lacteals, enormously increasing absorptive surface area.", marks: 2 },
        { q: "Trace the three pathways of glucose breakdown in different organisms.", a: "Glucose → Pyruvate (cytoplasm). Then: (1) No O₂ in yeast → Ethanol + CO₂ + 2 ATP; (2) Lack of O₂ in muscles → Lactic acid + 2 ATP; (3) Presence of O₂ in mitochondria → CO₂ + H₂O + 38 ATP.", marks: 3 },
        { q: "Why do terrestrial organisms hold an advantage over aquatic organisms in obtaining oxygen?", a: "Air holds ~21% O₂ whereas water holds very low dissolved oxygen; therefore aquatic organisms must breathe far faster.", marks: 2 },
        { q: "Why do walls of the trachea NOT collapse when there is less air in it?", a: "C-shaped rings of hyaline cartilage keep the airway permanently rigid and open.", marks: 1 },
        { q: "How are human lungs designed to maximize the area for gas exchange?", a: "Bronchi divide into millions of terminal balloon-like alveoli wrapped in dense capillary networks, providing ~80 m² of ultra-thin exchange surface.", marks: 2 },
        { q: "What is double circulation and why is it necessary in humans?", a: "Blood visits the heart twice per circuit (pulmonary loop to lungs, systemic loop to body). It separates O₂-rich and O₂-poor blood, supplying high energy needed to regulate warm body temperature.", marks: 3 },
        { q: "Give three differences between arteries and veins.", a: "Arteries carry blood away from heart under high pressure, have thick elastic walls, and lack valves (except semilunar). Veins return blood under low pressure, have thinner walls, and bear valves preventing backflow.", marks: 3 },
        { q: "Why does the left ventricle have thicker muscular walls than the right ventricle?", a: "Left ventricle pumps blood to the entire body against high resistance, whereas right ventricle only pumps short distance to nearby lungs.", marks: 2 },
        { q: "How do platelets help when a blood vessel is injured?", a: "Platelets congregate at the wound site and release clotting factors turning liquid plasma protein into meshwork clots, stopping leakage and maintaining blood pressure.", marks: 2 },
        { q: "Compare transport of materials in xylem and phloem.", a: "Xylem transports water/minerals unidirectionally upwards via passive physical transpiration pull & root pressure. Phloem translocates sucrose/amino acids bidirectionally using active ATP osmotic pressure.", marks: 3 },
        { q: "Explain how water rises to the tops of tall trees.", a: "Daytime evaporation from leaf stomata creates suction pull (transpiration pull) pulling water continuously through cohesive xylem vessels.", marks: 2 },
        { q: "Describe the three stages of urine formation in a nephron.", a: "1) Glomerular filtration filters plasma water/glucose/salts/urea into Bowman's capsule; 2) Selective tubular reabsorption reclaims glucose, amino acids, needed salts/water; 3) Waste urine drains to collecting duct.", marks: 3 },
        { q: "Mention two factors governing the amount of water reabsorbed in nephrons.", a: "Amount of excess water currently in body, and concentration of dissolved wastes needing excretion.", marks: 2 },
        { q: "How do plants excrete waste products?", a: "Gaseous O₂/CO₂ leave via stomata; excess water via transpiration; solid wastes stored in vacuoles, shed leaves, dead xylem resins, or secreted into soil.", marks: 3 },
        { q: "What is lymph? State two functions.", a: "Colourless tissue fluid filtered from capillaries containing plasma proteins and WBCs. Functions: absorbs digested fats in villi, drains excess interstitial fluid back into veins.", marks: 2 },
        { q: "Why is it dangerous to breathe CO (carbon monoxide)?", a: "CO binds irreversibly to haemoglobin much stronger than oxygen, preventing blood from carrying O₂ to tissues.", marks: 2 },
        { q: "Describe nutrition in Amoeba with steps.", a: "Amoeba engulfs food with temporary pseudopodia forming a food vacuole (phagocytosis), secretes enzymes to digest it, diffuses nutrients into cytoplasm, and egests undigested residue out.", marks: 3 },
        { q: "How is artificial kidney (hemodialysis) different from a natural kidney?", a: "Hemodialysis filters urea out across dialysing membranes without performing any selective reabsorption.", marks: 2 },
        { q: "Why is fish heart two-chambered while mammal heart is four-chambered?", a: "Fish use single circulation passing blood once through heart → gills → body (cold-blooded lower energy). Warm-blooded mammals need complete O₂ separation via 4 chambers.", marks: 3 }
      ],
      mcqs: [
        { q: "The autotrophic mode of nutrition requires:", options: ["CO₂ and water", "Chlorophyll", "Sunlight", "All of the above"], ans: 3, explanation: "Photosynthesis uses CO₂, H₂O, chlorophyll, and sunlight together." },
        { q: "The breakdown of pyruvate to give CO₂, water, and energy takes place in:", options: ["Cytoplasm", "Mitochondria", "Chloroplast", "Nucleus"], ans: 1, explanation: "Aerobic cellular respiration occurs inside mitochondria." },
        { q: "Kidneys in human beings are a part of the system for:", options: ["Nutrition", "Respiration", "Excretion", "Transportation"], ans: 2, explanation: "Kidneys filter urea and regulate osmotic water balance." },
        { q: "The xylem in plants is responsible for:", options: ["Transport of water", "Transport of food", "Transport of amino acids", "Transport of oxygen"], ans: 0, explanation: "Xylem conducts water and dissolved minerals upward from roots." },
        { q: "Which enzyme is present in human saliva?", options: ["Pepsin", "Trypsin", "Salivary amylase", "Lipase"], ans: 2, explanation: "Salivary amylase initiates starch digestion in the mouth." },
        { q: "Oxygen evolved during photosynthesis comes from:", options: ["CO₂", "Water", "Glucose", "Chlorophyll"], ans: 1, explanation: "Photolysis splits H₂O liberating O₂ gas." },
        { q: "Muscle cramps after sudden heavy exercise occur due to build-up of:", options: ["Ethanol", "Lactic acid", "Pyruvic acid", "Acetic acid"], ans: 1, explanation: "Oxygen deficit shifts muscles to anaerobic lactic acid fermentation." },
        { q: "Normal systolic/diastolic blood pressure of a healthy adult is:", options: ["80/120 mmHg", "120/80 mmHg", "100/60 mmHg", "140/90 mmHg"], ans: 1, explanation: "120 mmHg ventricular contraction over 80 mmHg relaxation." },
        { q: "Which vessel carries oxygenated blood from lungs to left atrium?", options: ["Pulmonary artery", "Pulmonary vein", "Vena cava", "Aorta"], ans: 1, explanation: "Pulmonary vein is the lone vein carrying O₂-rich blood." },
        { q: "Complete digestion of carbohydrates, proteins, and fats finishes in:", options: ["Stomach", "Large intestine", "Small intestine", "Oesophagus"], ans: 2, explanation: "Small intestine completes enzymatic hydrolysis and absorption." },
        { q: "Emulsification of fats is brought about by:", options: ["Pepsin", "Bile salts", "HCl", "Amylase"], ans: 1, explanation: "Bile salts disperse large fat drops into fine droplets." },
        { q: "Functional filtration unit of kidney is:", options: ["Neuron", "Nephron", "Alveolus", "Villus"], ans: 1, explanation: "Millions of nephrons filter blood inside each kidney." },
        { q: "Opening and closing of stomatal pores depends on:", options: ["O₂ level", "Temperature only", "Water inside guard cells", "Nitrogen"], ans: 2, explanation: "Turgidity/flaccidity of guard cells alters stomatal aperture." },
        { q: "Blood pressure is measured with:", options: ["Thermometer", "Barometer", "Sphygmomanometer", "Stethoscope"], ans: 2, explanation: "Sphygmomanometer measures arterial pressure in mmHg." },
        { q: "Phloem translocation requires:", options: ["Root pressure", "ATP energy", "Sunlight directly", "Transpiration pull"], ans: 1, explanation: "Sucrose loading into phloem actively consumes ATP." },
        { q: "Which ring structure prevents collapse of the windpipe?", options: ["Bone rings", "Cartilage rings", "Muscle rings", "Ligaments"], ans: 1, explanation: "C-shaped cartilage rings hold trachea open." },
        { q: "Chamber of heart receiving deoxygenated blood from body is:", options: ["Right atrium", "Left atrium", "Right ventricle", "Left ventricle"], ans: 0, explanation: "Vena cava drains systemic deoxygenated blood into right atrium." },
        { q: "In Amoeba, digestion of engulfed food takes place inside:", options: ["Nucleus", "Pseudopodia", "Food vacuole", "Contractile vacuole"], ans: 2, explanation: "Enzymes digest particles trapped inside the food vacuole." },
        { q: "Which blood cells help in clotting blood at injuries?", options: ["RBCs", "WBCs", "Platelets", "Plasma alone"], ans: 2, explanation: "Platelets initiate coagulation plug formation." },
        { q: "Gastric juice contains HCl which activates:", options: ["Amylase", "Pepsin", "Trypsin", "Lipase"], ans: 1, explanation: "Inactive pepsinogen converts to active pepsin in acid." },
        { q: "How many chambers are present in an amphibian/reptile heart (most)?", options: ["2", "3", "4", "1"], ans: 1, explanation: "Amphibians and most reptiles have 3-chambered hearts (crocodiles have 4)." },
        { q: "Primary site of gaseous exchange in human lungs is:", options: ["Trachea", "Bronchi", "Alveoli", "Diaphragm"], ans: 2, explanation: "Alveoli provide ultra-thin, capillary-rich diffusion surface." },
        { q: "Which pigment transports oxygen in human RBCs?", options: ["Chlorophyll", "Haemoglobin", "Bilirubin", "Melanin"], ans: 1, explanation: "Haemoglobin binds four O₂ molecules reversibly." },
        { q: "Large intestine primarily absorbs:", options: ["Proteins", "Fats", "Excess water", "Starch"], ans: 2, explanation: "Villi in large intestine reclaim residual water from unabsorbed waste." },
        { q: "Residual volume of air in lungs ensures:", options: ["Blood never stops flowing", "Sufficient time for O₂/CO₂ exchange", "Ribs don't move", "Zero ATP use"], ans: 1, explanation: "Prevents alveoli collapse and enables continuous gas diffusion." }
      ]
    }
  },

  "c10-sci_ch6": {
    chapterNum: 6,
    title: "Control and Coordination",
    subject: "Science (Code 086)",
    className: "Class 10",
    textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
    introduction: "Imagine touching a scorching hot pan—your hand jerks back instantaneously before you even consciously feel pain. Meanwhile, plants bend steadily toward bedroom windows, and adrenaline floods your bloodstream during moments of excitement or danger.<br><br>Multicellular organisms achieve fast electrical coordination via the nervous system and sustained chemical coordination through hormones. In this chapter, you will study neuron structure, reflex arcs, the human brain's regions, plant tropisms and phytohormones, and human endocrine glands.",
    learningObjectives: [
      "Draw and explain neuron structure, electrical impulse transmission, and chemical synapse transfer.",
      "Trace a reflex arc pathway and explain why reflexes bypass conscious forebrain processing.",
      "Identify major functions of Forebrain, Midbrain, and Hindbrain (cerebellum, pons, medulla).",
      "Distinguish nastic (growth-independent) from tropic (growth-dependent) plant movements and list plant hormones.",
      "Describe major human endocrine glands, secreted hormones, deficiencies, and feedback regulation."
    ],
    topics: [
      {
        id: "c10s6-t1",
        title: "1. Nervous System, Neurons & Reflex Action",
        subtopics: ["Neuron Anatomy", "Synapse Chemical Transmission", "Reflex Arc Pathway"],
        content: "The nervous system senses stimuli via specialized receptors (gustatory = taste, olfactory = smell, photoreceptors = sight).<br><strong>Neuron Structure:</strong> <em>Dendrites</em> receive stimuli generating electrical impulses → pass through <em>Cell Body (Cyton)</em> → travel down <em>Axon</em> → reach nerve endings where neurotransmitters cross the microscopic gap (<strong>Synapse</strong>) to trigger the next neuron.<br><br><strong>Reflex Action & Reflex Arc:</strong> Involuntary, rapid protective response (e.g., pulling hand from flame) wired via the <strong>spinal cord</strong> to save crucial milliseconds:<br><code>Receptor → Sensory Neuron → Spinal Cord (Relay Neuron) → Motor Neuron → Effector (Muscle)</code> (meanwhile an alert travels to the brain for awareness)."
      },
      {
        id: "c10s6-t2",
        title: "2. The Human Brain and Protection",
        subtopics: ["Forebrain (Cerebrum)", "Midbrain", "Hindbrain (Cerebellum, Pons, Medulla)"],
        content: "The brain sits protected inside the bony cranium wrapped in three meninges filled with shock-absorbing cerebrospinal fluid (CSF); the spinal cord sits inside the vertebral column.<br>• <strong>Forebrain (Cerebrum):</strong> Largest part; main thinking, memory, reasoning, hunger satiety, hearing, smell, sight, and voluntary muscle control centre.<br>• <strong>Midbrain:</strong> Controls pupil dilation and certain involuntary eye/head visual-auditory reflexes.<br>• <strong>Hindbrain:</strong><br>  - <em>Cerebellum:</em> Precision of voluntary movements, balance, and posture (walking in a straight line, riding a bicycle).<br>  - <em>Pons:</em> Relays signals and helps regulate respiration.<br>  - <em>Medulla Oblongata:</em> Controls vital involuntary actions including blood pressure, salivation, heartbeat, and vomiting."
      },
      {
        id: "c10s6-t3",
        title: "3. Coordination in Plants: Movements & Phytohormones",
        subtopics: ["Touch-me-not Nastic Movement", "Phototropism, Geotropism, Chemotropism", "Auxin, Gibberellin, Cytokinin, Abscisic Acid"],
        content: "Plants lack nerves and muscles, relying on turgor changes and plant hormones.<br>• <em>Growth-Independent (Nastic):</em> Touching <em>Mimosa pudica</em> (touch-me-not) causes rapid water outflow from pulvinus cells, folding leaves instantaneously.<br>• <em>Growth-Dependent (Tropisms):</em> Directional growth toward/away from stimulus—<strong>Phototropism</strong> (shoots bend toward light; roots away), <strong>Geotropism</strong> (roots downward, shoots upward), <strong>Hydrotropism</strong> (roots toward water), <strong>Chemotropism</strong> (pollen tube growing toward ovule), and <strong>Thigmotropism</strong> (pea tendrils coiling on supports).<br><br><strong>Plant Hormones:</strong><br>• <em>Auxin:</em> Synthesized at shoot tips; diffuses to shaded side making those cells elongate faster so the shoot bends toward light.<br>• <em>Gibberellins:</em> Promote stem elongation and seed germination.<br>• <em>Cytokinins:</em> Promote rapid cell division in fruits and seeds.<br>• <em>Abscisic Acid (ABA):</em> Growth inhibitor causing wilting and leaf fall during stress."
      },
      {
        id: "c10s6-t4",
        title: "4. Human Endocrine Glands & Feedback Mechanism",
        subtopics: ["Adrenaline Fight-or-Flight", "Thyroxine & Goitre", "Insulin & Diabetes", "Feedback Loop"],
        content: "Ductless endocrine glands secrete chemical messengers (<strong>hormones</strong>) directly into blood reaching target organs slowly yet thoroughly across all cells.<br>• <em>Pituitary (Master Gland):</em> Secretes Growth Hormone (deficiency → dwarfism, excess → gigantism).<br>• <em>Thyroid:</em> Secretes Thyroxine (needs Iodine) regulating carb/protein/fat metabolism; iodine deficiency causes swollen neck (<strong>Goitre</strong>).<br>• <em>Adrenal:</em> Secretes <strong>Adrenaline</strong> in emergencies: increases heartbeat, diverts blood from skin/digestive tract to skeletal muscles, speeds breathing.<br>• <em>Pancreas:</em> Secretes <strong>Insulin</strong> lowering high blood sugar; deficiency causes <strong>Diabetes</strong>.<br>• <em>Testes / Ovaries:</em> Testosterone (male puberty), Oestrogen (female puberty & menstrual cycle).<br><strong>Feedback Mechanism:</strong> Elevated blood sugar signals pancreatic cells to release more insulin; once blood glucose normalizes, insulin secretion drops automatically."
      }
    ],
    keyDefinitions: [
      { term: "Synapse", definition: "Microscopic gap between axon terminal of one neuron and dendrite of next where chemical neurotransmitters cross." },
      { term: "Reflex Arc", definition: "Shortest neural circuit (Receptor → Sensory → Spinal Cord → Motor → Effector) handling fast involuntary reflexes." },
      { term: "Cerebellum", definition: "Hindbrain region responsible for posture, equilibrium, and smooth coordination of voluntary acts." },
      { term: "Phototropism", definition: "Directional growth of plant shoots toward light driven by auxin redistribution." },
      { term: "Abscisic Acid", definition: "Inhibitory plant hormone triggering stomatal closure, dormancy, and wilting of leaves." },
      { term: "Feedback Mechanism", definition: "Self-regulating loop adjusting hormone release timing and quantity based on internal concentrations." }
    ],
    formulasAndEquations: [
      { name: "Reflex Arc Pathway", formula: "Stimulus → Receptor → Sensory Neuron → Spinal Cord → Motor Neuron → Effector → Response", explanation: "Bypasses slow conscious thinking to protect tissues immediately.", example: "Withdrawing hand from hot iron." }
    ],
    visualAids: [
      {
        title: "Major Human Endocrine Glands & Hormones",
        type: "Summary Table",
        html: `<table class="notes-data-table"><thead><tr><th>Gland</th><th>Hormone</th><th>Primary Function</th><th>Disorder / Deficiency</th></tr></thead><tbody><tr><td>Pituitary</td><td>Growth Hormone</td><td>Body & bone growth</td><td>Dwarfism / Gigantism</td></tr><tr><td>Thyroid</td><td>Thyroxine</td><td>Metabolic rate regulation</td><td>Goitre (Iodine deficiency)</td></tr><tr><td>Pancreas</td><td>Insulin</td><td>Lowers blood glucose</td><td>Diabetes mellitus</td></tr><tr><td>Adrenal</td><td>Adrenaline</td><td>Emergency fight-or-flight</td><td>Poor stress response</td></tr><tr><td>Testes / Ovary</td><td>Testosterone / Oestrogen</td><td>Secondary sexual characters</td><td>Delayed puberty</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Chemical transmission across a synapse converts electrical impulse → chemical → electrical.",
      "Tendrils coil around supports because auxin promotes faster cell growth on the side away from touch.",
      "Iodised salt supplies iodine mandatory for thyroxine synthesis.",
      "Involuntary actions like heartbeat and vomiting reside in the Medulla, NOT the forebrain."
    ],
    commonMistakes: [
      { mistake: "Attributing balance and bicycle riding to the Cerebrum.", correction: "Posture and balance belong to the Cerebellum (Hindbrain), while thinking belongs to Cerebrum (Forebrain)." },
      { mistake: "Saying auxin gathers on the lit side of a stem.", correction: "Auxin diffuses to the SHADED side, making shaded cells grow longer and bending the stem toward light." }
    ],
    summary: "Multicellular organisms coordinate responses using electrical neural circuits and systemic chemical hormones. Neurons pass electrical impulses across chemical synapses, while spinal reflex arcs execute life-saving splits-second reactions. The brain divides thinking (cerebrum), posture (cerebellum), and automatic vitals (medulla). Plants employ tropisms and phytohormones, while endocrine glands regulate growth, metabolism, emergencies, and sugar levels via feedback loops.",
    quickRevision: [
      "Gustatory = taste; Olfactory = smell.",
      "Reflex arc operates via spinal cord.",
      "Cerebrum = thinking; Cerebellum = balance; Medulla = blood pressure/heartbeat.",
      "Auxin = shoot bending; Cytokinin = cell division; ABA = growth inhibition.",
      "Iodine deficiency = Goitre; Insulin deficiency = Diabetes."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "What happens at the synapse between two neurons?", a: "Electrical impulse arriving at axon terminal triggers release of neurotransmitter chemicals across the synaptic cleft, binding to the next dendrite to initiate a fresh electrical impulse.", marks: 2 },
        { q: "Trace the sequence of events in a reflex arc when touching a hot object.", a: "Heat receptor in skin → Sensory neuron → Spinal cord (relay neuron) → Motor neuron → Arm muscle effector → Immediate withdrawal of hand.", marks: 3 },
        { q: "Distinguish between voluntary and involuntary actions with examples.", a: "Voluntary actions happen under conscious forebrain control (e.g., writing, clapping); involuntary actions proceed without conscious will via medulla/midbrain (e.g., heartbeat, digestion).", marks: 2 },
        { q: "Compare cerebellum and medulla oblongata functions.", a: "Cerebellum coordinates balance, posture, and precision of voluntary tasks (riding bike); Medulla regulates vital involuntary activities like blood pressure, breathing rhythm, and salivation.", marks: 2 },
        { q: "How does Mimosa pudica fold its leaves upon touch?", a: "Touch creates electrical-chemical signals causing water to exit specialized pulvinus cells at leaf bases, dropping turgor pressure so leaves droop immediately (nastic movement).", marks: 3 },
        { q: "How do auxins promote growth of a tendril around a support?", a: "When a tendril touches a support, auxin shifts away from the contact side to the opposite outer side, accelerating elongation there and coiling the tendril tightly around the support.", marks: 3 },
        { q: "Why does a plant shoot bend toward sunlight?", a: "Shoot tip auxin diffuses toward the shaded side, stimulating longer cell division/elongation there compared to the sunlit side, curving the stem toward light.", marks: 2 },
        { q: "Distinguish between phototropism and chemotropism with examples.", a: "Phototropism is growth towards light (shoot towards window); Chemotropism is directional growth triggered by chemicals (pollen tube growing down style toward ovule).", marks: 2 },
        { q: "How are the brain and spinal cord protected from injury?", a: "Brain sits inside bony cranium cushioned by cerebrospinal fluid between meninges; spinal cord runs within segmented vertebral column.", marks: 2 },
        { q: "Why is iodised salt advisable in our diet?", a: "Iodine is required by the thyroid gland to synthesize thyroxine hormone regulating carbohydrate, protein, and fat metabolism. Deficiency leads to goitre.", marks: 2 },
        { q: "Describe how adrenaline prepares the body for an emergency situation.", a: "Adrenaline speeds heartbeat, delivers more oxygen to muscles, increases breathing rate, and diverts blood away from digestive tract/skin towards skeletal muscles.", marks: 3 },
        { q: "Why are some diabetic patients treated by giving insulin injections?", a: "Pancreas fails to produce enough insulin to convert excess blood glucose into glycogen; insulin injections restore safe blood sugar levels.", marks: 2 },
        { q: "Explain the feedback mechanism regulating hormone secretion with an example.", a: "When blood sugar rises, pancreatic cells detect it and secrete insulin. As glucose falls back to normal, reduced sugar stops further insulin release.", marks: 3 },
        { q: "Name four plant hormones and state one function each.", a: "Auxin (cell elongation/phototropism), Gibberellin (stem growth), Cytokinin (rapid cell division), Abscisic acid (growth inhibition/leaf wilting).", marks: 2 },
        { q: "Compare nervous control and hormonal control in animals.", a: "Nervous: fast, electrical, travels along neurons, short-lived localized effect. Hormonal: slower, chemical via bloodstream, reaches all cells, sustained long-lasting effects.", marks: 3 },
        { q: "What happens if the cerebellum is damaged or impaired by alcohol?", a: "Loss of muscular equilibrium causes staggering walk, slurred motor coordination, and inability to touch one's nose accurately.", marks: 2 },
        { q: "Why is pituitary called the master gland?", a: "It secretes growth hormone plus tropic hormones that stimulate and regulate thyroid, adrenal, and gonadal glands.", marks: 2 },
        { q: "How do receptor defects affect taste when you have a blocked nose?", a: "Much of food flavour relies on olfactory smell receptors; mucus blocks volatile odours reaching olfactory epithelium, making food taste bland.", marks: 2 },
        { q: "State two differences between nastic and tropic movements in plants.", a: "Tropic movements are slow, directional, and growth-dependent (e.g., phototropism). Nastic movements are rapid, non-directional, and growth-independent via turgor shifts (e.g., Mimosa).", marks: 2 },
        { q: "Which part of a neuron acquires information and which transmits away from cell body?", a: "Dendrites acquire external signals; Axon transmits impulses away toward nerve terminals.", marks: 2 },
        { q: "Give an example of hydrotropism.", a: "Plant roots curving naturally toward moist regions in soil even overriding gravity when water is sparse.", marks: 2 },
        { q: "Which endocrine gland is both exocrine and endocrine?", a: "Pancreas: exocrine portion secretes digestive enzymes via duct; endocrine islets secrete insulin/glucagon into blood.", marks: 2 },
        { q: "Why do leaves turn yellow and fall off during drought?", a: "Drought stress boosts Abscisic Acid (ABA) synthesis, inhibiting growth, closing stomata, and promoting leaf abscission.", marks: 2 },
        { q: "State the effect of Growth Hormone deficiency vs excess during childhood.", a: "Deficiency causes stunted dwarfism; excessive secretion causes abnormal gigantism.", marks: 2 },
        { q: "What is positive geotropism vs negative geotropism?", a: "Roots grow downward toward gravity (positive geotropism); stems grow upward away from gravity (negative geotropism).", marks: 2 }
      ],
      mcqs: [
        { q: "The gap between two neurons is called a:", options: ["Dendrite", "Synapse", "Axon", "Impulse"], ans: 1, explanation: "Neurotransmitters bridge the microscopic synaptic cleft." },
        { q: "The brain is responsible for:", options: ["Thinking", "Regulating the heart beat", "Balancing the body", "All of the above"], ans: 3, explanation: "Cerebrum thinks, medulla regulates heartbeat, cerebellum balances." },
        { q: "Which plant hormone promotes cell division?", options: ["Auxin", "Gibberellin", "Cytokinin", "Abscisic acid"], ans: 2, explanation: "Cytokinins concentrate in rapidly dividing fruits and seeds." },
        { q: "Which gland secretes insulin?", options: ["Thyroid", "Pituitary", "Pancreas", "Adrenal"], ans: 2, explanation: "Beta cells of pancreas synthesize insulin." },
        { q: "Posture and balance of the body are controlled by:", options: ["Cerebrum", "Cerebellum", "Medulla", "Pons"], ans: 1, explanation: "Cerebellum coordinates equilibrium and fine movements." },
        { q: "Growth of pollen tube towards ovule is an example of:", options: ["Phototropism", "Geotropism", "Chemotropism", "Hydrotropism"], ans: 2, explanation: "Chemical signals from ovule attract the pollen tube." },
        { q: "Iodine is essential for synthesis of:", options: ["Adrenaline", "Insulin", "Thyroxine", "Auxin"], ans: 2, explanation: "Thyroid needs iodine to make thyroxine." },
        { q: "Which plant hormone inhibits growth and causes wilting?", options: ["Auxin", "Cytokinin", "Gibberellin", "Abscisic acid"], ans: 3, explanation: "Abscisic acid acts as stress/dormancy growth inhibitor." },
        { q: "Involuntary actions like vomiting and blood pressure sit in:", options: ["Cerebrum", "Medulla", "Cerebellum", "Olfactory lobe"], ans: 1, explanation: "Medulla oblongata governs automatic life-support vitals." },
        { q: "Reflex arc is formed in:", options: ["Forebrain", "Spinal cord", "Heart", "Kidney"], ans: 1, explanation: "Spinal cord handles quick protective sensory-to-motor switching." },
        { q: "Gustatory receptors detect:", options: ["Smell", "Light", "Taste", "Sound"], ans: 2, explanation: "Taste buds on tongue house gustatory receptors." },
        { q: "Olfactory receptors detect:", options: ["Taste", "Smell", "Pressure", "Heat"], ans: 1, explanation: "Nasal cavity houses smell (olfactory) receptors." },
        { q: "In a neuron, electrical signals convert to chemical signals at:", options: ["Dendrite", "Cell body", "Axonal end", "Myelin sheath"], ans: 2, explanation: "Axon terminals release vesicles of neurotransmitters." },
        { q: "Hormone preparing body for fight-or-flight emergency is:", options: ["Insulin", "Thyroxine", "Adrenaline", "Oestrogen"], ans: 2, explanation: "Adrenal medulla pumps adrenaline into bloodstream." },
        { q: "Male hormone secreted by testes at puberty is:", options: ["Oestrogen", "Progesterone", "Testosterone", "Adrenaline"], ans: 2, explanation: "Testosterone drives male secondary sexual traits." },
        { q: "Plant roots growing downwards show:", options: ["Negative geotropism", "Positive geotropism", "Negative hydrotropism", "Positive phototropism"], ans: 1, explanation: "Roots respond positively to Earth's gravitational pull." },
        { q: "Which condition results from Growth Hormone deficiency in childhood?", options: ["Goitre", "Diabetes", "Dwarfism", "Gigantism"], ans: 2, explanation: "Insufficient pituitary GH limits skeletal height." },
        { q: "Auxin stimulates bending of stem toward light by accumulating on:", options: ["Sunlit side", "Shaded side", "Root tip only", "Lower leaf surface"], ans: 1, explanation: "Shaded side cells elongate faster curving stem lightward." },
        { q: "Folding of Mimosa leaves when touched involves:", options: ["Auxin synthesis", "Rapid water/turgor change", "New cell division", "Pollen growth"], ans: 1, explanation: "Water leaves base cells altering turgor immediately." },
        { q: "Spinal cord is safely encased inside the:", options: ["Cranium", "Ribcage", "Vertebral column", "Pelvis"], ans: 2, explanation: "Bony vertebrae form the spinal canal." },
        { q: "Hormone secretion quantity and timing are regulated by:", options: ["Reflex arc", "Feedback mechanisms", "Xylem flow", "Synapses"], ans: 1, explanation: "Feedback loops sense target levels to switch glands on/off." },
        { q: "Main thinking centre of the human brain is:", options: ["Hindbrain", "Midbrain", "Forebrain (Cerebrum)", "Pons"], ans: 2, explanation: "Cerebrum executes memory, intelligence, and voluntary decisions." },
        { q: "Which hormone increases fruit size and stem length?", options: ["Gibberellin", "Abscisic acid", "Insulin", "Adrenaline"], ans: 0, explanation: "Gibberellins promote internodal stem elongation." },
        { q: "Diabetes mellitus patients lack adequate:", options: ["Thyroxine", "Insulin", "Adrenaline", "Oestrogen"], ans: 1, explanation: "Insulin fails to regulate blood glucose uptake." },
        { q: "In plants, chemical coordination completely replaces:", options: ["Vascular bundles", "Nervous system", "Photosynthesis", "Transpiration"], ans: 1, explanation: "Plants have no nerves and rely on phytohormones." }
      ]
    }
  }
};
