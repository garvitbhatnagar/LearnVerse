// Class 9 Science (Code 086) — Chapters 1 to 6 (with NCERT Detailed Notes + NTSE PYQs)
module.exports = {
  "c9-sci_ch1": {
    chapterNum: 1,
    title: "Matter in Our Surroundings",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "Everything our senses detect—the air we breathe, water we drink, mountains, stars, and even a single speck of dust—occupies space and has mass. Ancient Indian philosophers grouped matter into five elements (<em>Panch Tatva</em>), while modern physics and chemistry explain matter through microscopic moving particles.<br><br>This foundational Class 9 chapter builds atomic intuition: why smells travel across rooms (diffusion), how solids, liquids, and gases differ in inter-particle space and force, why temperature freezes during melting/boiling (<strong>Latent Heat</strong>), how pressure liquefies gases (LPG/CNG), and why <strong>evaporation cools</strong> desert coolers, earthen pots (<em>matkas</em>), and sweaty palms.",
    learningObjectives: [
      "Demonstrate particulate nature of matter and list four characteristics of matter particles.",
      "Compare Solid, Liquid, and Gaseous states by rigidity, compressibility, density, and diffusion.",
      "Convert fluently between Kelvin (K) and Celsius (°C) scales using K = °C + 273.15 (or 273).",
      "Explain Latent Heat of Fusion and Latent Heat of Vaporisation and trace heating-curve plateaus.",
      "Explain sublimation & deposition (camphor, naphthalene, dry ice) and distinguish evaporation from boiling."
    ],
    topics: [
      {
        id: "c9s1-t1",
        title: "1. Physical Nature & Characteristics of Particles of Matter",
        subtopics: ["Particulate Matter", "Inter-particle Space", "Continuous Kinetic Motion", "Forces of Attraction"],
        content: "1. <strong>Matter is made of tiny particles:</strong> Dissolving 2–3 potassium permanganate crystals turns 1000 L of water pink after repeated dilutions, proving millions of sub-microscopic particles exist inside a single crystal.<br>2. <strong>Particles have spaces between them:</strong> Dissolving salt/sugar in water raises level negligibly as solute fills gaps between water molecules.<br>3. <strong>Particles move continuously:</strong> Diffusion accelerates with rising temperature (hot food aroma travels much faster than cold food).<br>4. <strong>Particles attract each other:</strong> Cohesion peaks in iron nails, moderates in water, and weakens in gases."
      },
      {
        id: "c9s1-t2",
        title: "2. States of Matter & Can Matter Change Its State?",
        subtopics: ["Solid, Liquid, Gas Properties", "Kelvin-Celsius Scale", "Latent Heat Plateaus", "Sublimation & Pressure Effect"],
        content: "• <strong>States:</strong> Solids have fixed shape/volume and negligible compressibility (sponge compresses only due to trapped air pores; rubber stretches under force and snaps back). Liquids flow (fluids) taking container shape with fixed volume. Gases compress dramatically (LPG/CNG cylinders) exerting pressure equally on container walls.<br>• <strong>Temperature Effect:</strong> <code>T(K) = T(°C) + 273</code>. During melting (ice at 273 K / 0°C) or boiling (water at 373 K / 100°C), supplied heat breaks intermolecular bonds rather than raising kinetic energy—called <strong>Latent Heat</strong> (<em>hidden heat</em>). Therefore steam at 100°C causes far harsher burns than boiling water at 100°C due to extra Latent Heat of Vaporisation (~22.5 × 10⁵ J/kg)!<br>• <strong>Sublimation & Deposition:</strong> Direct Solid ↔ Gas transition bypassing liquid (ammonium chloride, camphor, iodine, naphthalene, dry ice CO₂ stored under high pressure)."
      },
      {
        id: "c9s1-t3",
        title: "3. Evaporation & Cooling Effect in Daily Life",
        subtopics: ["4 Factors Boosting Evaporation", "Why Evaporation Cools", "Matka, Desert Cooler, Cotton Clothes"],
        content: "<strong>Evaporation</strong> is a <em>surface phenomenon</em> where high-energy surface particles overcome inter-particle attraction below boiling point.<br><strong>Rate increases with:</strong> (1) Higher Surface Area (spreading wet clothes), (2) Higher Temperature, (3) Higher Wind Speed, (4) LOWER Humidity.<br><strong>Cooling Mechanism:</strong> Escaping high-energy vapour particles absorb latent energy directly from the remaining liquid or surroundings—cooling our sweaty skin, keeping water cold inside porous earthen pots (<em>matkas</em>), cooling acetone-rubbed palms, and driving desert air coolers best on hot dry days. Cotton absorbs sweat well and exposes it for fast evaporation in summer."
      }
    ],
    keyDefinitions: [
      { term: "Matter", definition: "Anything that occupies space (volume) and possesses mass." },
      { term: "Diffusion", definition: "Spontaneous intermixing of particles of different types of matter on their own." },
      { term: "Latent Heat of Fusion", definition: "Heat energy needed to convert 1 kg of solid into liquid at atmospheric pressure at its melting point." },
      { term: "Latent Heat of Vaporisation", definition: "Heat energy needed to convert 1 kg of liquid into gas at atmospheric pressure at its boiling point." },
      { term: "Sublimation & Deposition", definition: "Sublimation: Solid → Gas directly; Deposition: Gas → Solid directly without liquid phase." },
      { term: "Evaporation", definition: "Surface phenomenon whereby liquid turns into vapour at any temperature below its boiling point." }
    ],
    formulasAndEquations: [
      { name: "Celsius ↔ Kelvin Conversion", formula: "T(K) = t(°C) + 273   |   t(°C) = T(K) - 273", explanation: "SI unit of temperature is Kelvin (K) with no degree symbol.", example: "25°C = 298 K; 373 K = 100°C." }
    ],
    visualAids: [
      {
        title: "Evaporation vs Boiling Comparison",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Feature</th><th>Evaporation</th><th>Boiling</th></tr></thead><tbody><tr><td>Phenomenon Scope</td><td>Surface phenomenon</td><td>Bulk phenomenon throughout liquid</td></tr><tr><td>Temperature</td><td>Occurs at ANY temperature below BP</td><td>Fixed specific Boiling Point (373 K for water)</td></tr><tr><td>Cooling Effect</td><td>Causes cooling of surroundings</td><td>Does not cool surroundings directly</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Ice at 273 K cools better than water at 273 K because ice absorbs extra Latent Heat of Fusion from drinks.",
      "Steam at 373 K burns more severely than boiling water at 373 K due to extra Latent Heat of Vaporisation.",
      "Dry ice (solid CO₂) sublimes directly at 1 atm pressure without forming liquid.",
      "Water droplets on the outside of an ice-cold glass prove presence of water vapour in air condensing on the cold surface."
    ],
    commonMistakes: [
      { mistake: "Writing degree sign °K for Kelvin.", correction: "Write K without ° (e.g., 273 K, not 273°K)." },
      { mistake: "Saying humidity increases evaporation.", correction: "Higher humidity SLOWS evaporation because air is already nearly saturated with moisture." }
    ],
    summary: "Matter consists of continually moving, mutually attracting particles separated by spaces that organize into rigid solids, fluid liquids, and compressible gases. Temperature and pressure alter physical states across constant-temperature Latent Heat plateaus and sublimation boundaries, while surface evaporation cools bodies and pots depending on area, heat, wind, and low humidity.",
    quickRevision: [
      "K = °C + 273 (273 K = 0°C, 373 K = 100°C).",
      "Rate of diffusion: Gases > Liquids > Solids.",
      "Evaporation rises with Surface Area ↑, Temp ↑, Wind ↑, Humidity ↓.",
      "Subliming solids: Camphor, Ammonium chloride, Naphthalene, Dry Ice."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Why does the smell of hot sizzling food reach you several metres away whereas cold food requires going close?", a: "Kinetic energy of gas particles rises with temperature, accelerating diffusion rate dramatically in hot air.", marks: 2 },
        { q: "A diver can cut through water in a swimming pool. Which property of matter does this prove?", a: "Water particles possess considerable spaces between them and weaker inter-particle forces of attraction than solids.", marks: 2 },
        { q: "State four characteristics of particles of matter.", a: "1) Tiny size, 2) Spaces between particles, 3) Continuous random motion, 4) Mutual attraction.", marks: 2 },
        { q: "Why does ice float on water even though it is a solid?", a: "Open hydrogen-bonded cage crystal structure leaves vacant air-like gaps, making ice density lower than liquid water.", marks: 2 },
        { q: "Convert 300 K and 573 K into Celsius scale.", a: "300 - 273 = 27°C; 573 - 273 = 300°C.", marks: 2 },
        { q: "Why does temperature remain constant during melting of ice or boiling of water?", a: "Supplied heat is consumed entirely overcoming inter-particle forces of attraction (Latent Heat) without raising kinetic energy.", marks: 3 },
        { q: "Why is ice at 273 K more effective in cooling than water at 273 K?", a: "Ice absorbs extra Latent Heat of Fusion (3.34 × 10⁵ J/kg) from the surrounding medium simply to melt into water at 273 K.", marks: 2 },
        { q: "What produces more severe burns: boiling water or steam at 100°C? Why?", a: "Steam, because steam particles carry huge extra Latent Heat of Vaporisation compared to boiling water at the same temperature.", marks: 2 },
        { q: "How can atmospheric gases be liquefied?", a: "By simultaneously applying high pressure (pushing particles closer) and lowering temperature (reducing kinetic energy).", marks: 2 },
        { q: "Why is solid carbon dioxide called 'Dry Ice'?", a: "At 1 atmosphere pressure it sublimes directly into CO₂ gas without melting into wet liquid.", marks: 2 },
        { q: "How does water kept in an earthen pot (matka) become cool during summer?", a: "Tiny pores let water seep outward and evaporate by absorbing latent heat from inside the pot and water, lowering temperature.", marks: 3 },
        { q: "Why does a desert cooler cool better on a hot dry day?", a: "High temperature and low atmospheric humidity accelerate water evaporation across pads, absorbing maximum latent heat from warm air.", marks: 2 },
        { q: "Why do palms feel icy cold when acetone, petrol, or perfume is poured on them?", a: "Volatile particles evaporate rapidly by absorbing latent heat directly from your palm.", marks: 2 },
        { q: "Why are we able to sip hot tea faster from a saucer than a cup?", a: "Saucer exposes a wider surface area speeding evaporation and cooling tea quicker.", marks: 2 },
        { q: "Why should we wear cotton clothes in summer?", a: "Cotton absorbs body sweat well and exposes it to air for rapid evaporation that draws latent heat from skin cooling the body.", marks: 2 },
        { q: "Why do water droplets collect on the outer surface of a glass holding ice-cold water?", a: "Water vapour in ambient air loses energy hitting the cold glass wall and condenses into liquid droplets.", marks: 2 },
        { q: "Why does a sponge compress easily yet still classify as a solid?", a: "Sponges contain minute air-filled pores; pressing expels trapped air while the solid skeleton maintains fixed elastic structure.", marks: 2 },
        { q: "Why is naphthalene disappearing completely over months without leaving solid residue?", a: "Naphthalene undergoes slow sublimation turning directly from solid to vapour.", marks: 2 },
        { q: "Distinguish clearly between Evaporation and Boiling (3 points).", a: "Evaporation occurs at surface, at any temperature below BP, and cools surroundings; Boiling occurs throughout bulk, at fixed BP, with continuous external heat.", marks: 3 },
        { q: "[NTSE PYQ] Convert 25°C, 38°C, and 66°C into Kelvin.", a: "298 K, 311 K, and 339 K.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Arrange in increasing order of inter-particle forces: Water, Sugar, Oxygen.", a: "Oxygen (gas) < Water (liquid) < Sugar (crystalline solid).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] A sealed syringe filled with chalk powder, water, or air compresses easiest with:", a: "Air (gaseous state has maximum inter-particle gap).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] What happens to boiling point of water when common salt is dissolved in it?", a: "Boiling point elevates above 100°C (373 K) because solute particles hinder surface vapour escape.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Which state of matter possesses Bose-Einstein Condensate (BEC) properties?", a: "Fifth state formed by super-cooling extremely low-density boson gases near absolute zero (0 K).", marks: 2, tag: "NTSE PYQ" },
        { q: "Explain why gases exert uniform pressure on walls of containers.", a: "High-speed gas molecules collide randomly and frequently against interior walls delivering steady outward force per unit area.", marks: 2 }
      ],
      mcqs: [
        { q: "Which of the following is NOT matter?", options: ["Cold air", "Smell of perfume", "Thought of love", "Almonds"], ans: 2, explanation: "Emotions/thoughts possess zero mass and occupy no volume." },
        { q: "Kelvin equivalent of 25°C is:", options: ["248 K", "273 K", "298 K", "373 K"], ans: 2, explanation: "25 + 273 = 298 K." },
        { q: "Which phenomenon causes cooling inside a matka?", options: ["Condensation", "Sublimation", "Evaporation", "Fusion"], ans: 2, explanation: "Seeping water evaporates pulling latent heat out." },
        { q: "Rate of evaporation DECREASES when ___ increases.", options: ["Temperature", "Wind speed", "Surface area", "Humidity"], ans: 3, explanation: "Humid air slows further vapour escape." },
        { q: "[NTSE PYQ] Solid turning directly into gas without passing through liquid is:", options: ["Evaporation", "Sublimation", "Condensation", "Fusion"], ans: 1, explanation: "Sublimation skips the liquid phase (camphor, NH₄Cl)." },
        { q: "Physical state of water at 250°C is:", options: ["Solid", "Liquid", "Gaseous (steam)", "Plasma"], ans: 2, explanation: "Far above water's 100°C boiling point." },
        { q: "Physical state of water at 0°C can be:", options: ["Solid only", "Liquid only", "Both Solid & Liquid in equilibrium", "Gas only"], ans: 2, explanation: "0°C is melting/freezing equilibrium point." },
        { q: "Why does ice float on water?", options: ["Lower density due to open crystal spaces", "Higher density", "Surface tension only", "Warm air bubbles"], ans: 0, explanation: "Open hexagonal ice lattice occupies ~9% more volume." },
        { q: "Which causes severer skin burns at 100°C?", options: ["Boiling water", "Steam", "Both equal", "Cold water"], ans: 1, explanation: "Steam releases extra Latent Heat of Vaporisation on condensation." },
        { q: "[NTSE PYQ] Correct increasing order of density is:", options: ["Air < Exhaust from chimneys < Honey < Water < Chalk < Cotton < Iron", "Air < Exhaust < Cotton < Water < Honey < Chalk < Iron", "Iron < Chalk < Honey", "Water < Air < Iron"], ans: 1, explanation: "Density increases steadily gas → porous fiber → liquids → dense crystal/metal." },
        { q: "During melting of ice, thermometer reading:", options: ["Drops steadily", "Rises steadily", "Remains fixed at 0°C until all ice melts", "Jumps to 100°C"], ans: 2, explanation: "Latent Heat of Fusion maintains constant temperature." },
        { q: "Conditions best favouring liquefaction of gases are:", options: ["Low pressure, high temp", "High pressure, low temp", "Low pressure, low temp", "High pressure, high temp"], ans: 1, explanation: "Compression plus cooling forces molecules into liquid attraction." },
        { q: "SI unit of temperature is:", options: ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)", "Joule (J)"], ans: 2, explanation: "Kelvin is the official SI thermodynamic scale." },
        { q: "Dry ice is chemically:", options: ["Frozen H₂O", "Solid CO₂", "Solid N₂", "Liquid O₂"], ans: 1, explanation: "Solid carbon dioxide sublimes dryly." },
        { q: "[NTSE PYQ] Fourth and fifth states of matter discovered by scientists are:", options: ["Liquid & Vapour", "Plasma & Bose-Einstein Condensate", "Solid & Gel", "Mist & Smoke"], ans: 1, explanation: "Super-ionized glowing gas (Plasma) and ultra-cold BEC." },
        { q: "Diffusion is fastest in:", options: ["Solids", "Liquids", "Gases", "Vacuum"], ans: 2, explanation: "Fast speed and giant gaps accelerate gas mixing." },
        { q: "Fluids include:", options: ["Solids and liquids", "Liquids and gases", "Gases only", "Solids only"], ans: 1, explanation: "Substances capable of flowing." },
        { q: "Which evaporates fastest at room temperature?", options: ["Water", "Honey", "Acetone (nail polish remover)", "Cooking oil"], ans: 2, explanation: "Acetone has very weak intermolecular attraction." },
        { q: "373 K on Celsius scale equals:", options: ["0°C", "27°C", "100°C", "373°C"], ans: 2, explanation: "373 - 273 = 100°C." },
        { q: "Brownian motion of pollen grains suspended in water proves:", options: ["Water particles move constantly", "Pollen is alive", "Gravity stops", "Light heats pollen"], ans: 0, explanation: "Invisible water molecules bombard grains randomly." },
        { q: "Why does sugar dissolve faster in hot tea than iced tea?", options: ["Hot sugar melts", "Kinetic energy & diffusion speed rise with temp", "Tea colour changes", "Glass expands"], ans: 1, explanation: "Higher particle velocity accelerates mixing." },
        { q: "Boiling is strictly a:", options: ["Surface phenomenon", "Bulk phenomenon", "Cooling phenomenon", "Slow evaporation"], ans: 1, explanation: "Vapour bubbles nucleate throughout entire liquid volume." },
        { q: "LPG and CNG stored inside steel tanks take less volume because gases have high:", options: ["Rigidity", "Compressibility", "Density", "Viscosity"], ans: 1, explanation: "Vast empty spaces allow dramatic compression." },
        { q: "Which cloth cools human skin best in scorching Indian summers?", options: ["Nylon", "Polyester", "Cotton", "Wool"], ans: 2, explanation: "Absorbs and evaporates perspiration quickly." },
        { q: "[NTSE PYQ] Boiling point of water at high mountain peaks (low atmospheric pressure):", options: ["Exceeds 100°C", "Drops below 100°C", "Stays 100°C", "Freezes"], ans: 1, explanation: "Lower external pressure allows vapour pressure to match earlier (<100°C)." }
      ]
    }
  },

  "c9-sci_ch2": {
    chapterNum: 2,
    title: "Is Matter Around Us Pure?",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "When a milk carton reads '100% Pure Cow Milk', everyday shoppers mean unadulterated; yet a chemist shakes their head—milk is actually a complex mixture of water, fats, proteins, and minerals! In chemistry, a <strong>pure substance</strong> contains ONLY one single type of particle (an Element or a Compound).<br><br>This chapter compares pure substances vs mixtures, classifies Homogeneous Solutions vs Heterogeneous Suspensions and Colloids (<strong>Tyndall Effect</strong>), solves Mass-by-Mass and Mass-by-Volume concentration numericals, contrasts Physical vs Chemical changes, and explains separation techniques (centrifugation, chromatography, distillation, fractional distillation, crystallization).",
    learningObjectives: [
      "Distinguish Elements and Compounds (pure) from Homogeneous and Heterogeneous Mixtures.",
      "Compare True Solutions, Colloids, and Suspensions across particle size, stability, filtration, and Tyndall Effect.",
      "Compute % Mass-by-Mass and % Mass-by-Volume solution concentrations accurately.",
      "Distinguish Physical vs Chemical changes cleanly and separate Mixtures vs Compounds properties."
    ],
    topics: [
      {
        id: "c9s2-t1",
        title: "1. Pure Substances vs Mixtures + Concentration Numerals",
        subtopics: ["Homogeneous vs Heterogeneous", "Solutions & Alloys", "Mass/Mass % & Mass/Volume %"],
        content: "A <strong>Mixture</strong> combines two or more pure substances in any variable ratio without chemical bonding (e.g., sea water, soil, air, brass alloy of 70% Cu + 30% Zn).<br>• <em>Homogeneous Mixture (True Solution):</em> Uniform composition throughout with no visible boundary (salt water, tincture of iodine = iodine in alcohol, aerated soda).<br>• <em>Heterogeneous Mixture:</em> Non-uniform with distinct visible boundaries (oil + water, chalk in water).<br><br><strong>Concentration:</strong><br>• <code>Mass % = [Mass of Solute / (Mass of Solute + Mass of Solvent)] × 100</code><br>• <code>Mass/Volume % = (Mass of Solute / Volume of Solution) × 100</code>."
      },
      {
        id: "c9s2-t2",
        title: "2. Solutions, Colloids & Suspensions + Tyndall Effect",
        subtopics: ["Particle Sizes (<1nm, 1-1000nm, >1000nm)", "Tyndall Light Scattering", "Brownian Motion"],
        content: "• <strong>True Solution (&lt; 1 nm):</strong> Clear, passes through filter paper, NEVER settles, does NOT show Tyndall effect.<br>• <strong>Colloid (1–1000 nm):</strong> Looks homogeneous to naked eye yet actually <strong>heterogeneous</strong> (milk, fog, smoke, jelly, blood). Cannot be filtered by paper (needs <em>centrifugation</em>), NEVER settles, and strongly scatters light beams—the <strong>Tyndall Effect</strong>! Phases: Dispersed phase + Dispersion medium.<br>• <strong>Suspension (&gt; 1000 nm):</strong> Particles visible to eye (chalk water, muddy water); scatter light until settling out under gravity; filter cleanly through paper."
      },
      {
        id: "c9s2-t3",
        title: "3. Physical vs Chemical Changes + Elements vs Compounds",
        subtopics: ["Iron + Sulphur Test", "Metals, Non-Metals, Metalloids", "Mixture vs Compound"],
        content: "<strong>Physical Changes</strong> alter state/shape without forming new substances (boiling water, tearing paper, dissolving salt). <strong>Chemical Changes</strong> form new chemical entities (rusting, burning paper, cooking egg).<br><br><strong>Elements (Robert Boyle / Lavoisier):</strong> Metals (conductors, malleable, lustrous), Non-metals (dull, insulators), Metalloids (borderline: Boron, Silicon, Germanium).<br><strong>Compounds vs Mixtures:</strong> Mixing Iron filings + Sulphur powder stays separable by magnet and gives H₂ with dil. acid. Heating Fe + S creates black non-magnetic compound FeS reacting with acid to emit foul rotten-egg H₂S gas!"
      }
    ],
    keyDefinitions: [
      { term: "Pure Substance", definition: "Single-component matter composed exclusively of identical atoms (elements) or identical molecules (compounds)." },
      { term: "Tyndall Effect", definition: "Scattering of a light beam by colloidal or suspended particles making its path visible." },
      { term: "Saturated Solution", definition: "Solution holding maximum possible dissolved solute at a given temperature." },
      { term: "Compound", definition: "Pure substance formed by chemical reaction of two or more elements in fixed mass proportion." }
    ],
    formulasAndEquations: [
      { name: "Mass-by-Mass Percentage", formula: "Concentration % = (Mass of Solute / Total Mass of Solution) × 100", explanation: "Total Mass = Mass of Solute + Mass of Solvent!", example: "40g salt in 320g water ⇒ (40 / 360) × 100 = 11.1%." }
    ],
    visualAids: [
      {
        title: "True Solution vs Colloid vs Suspension",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Property</th><th>True Solution</th><th>Colloid</th><th>Suspension</th></tr></thead><tbody><tr><td>Nature</td><td>Homogeneous</td><td>Heterogeneous</td><td>Heterogeneous</td></tr><tr><td>Particle Size</td><td>< 1 nm</td><td>1 nm – 1000 nm</td><td>> 1000 nm</td></tr><tr><td>Tyndall Effect</td><td>No</td><td>Yes</td><td>Yes (before settling)</td></tr><tr><td>Filterability</td><td>Passes through filter paper</td><td>Passes filter paper (needs centrifuge)</td><td>Separated by filter paper</td></tr><tr><td>Stability</td><td>Stable (never settles)</td><td>Stable (never settles)</td><td>Unstable (settles down)</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Alloys like Brass (Cu + Zn) are homogeneous MIXTURES—not compounds—because components keep variable proportions and properties!",
      "Fog, clouds, and mist are Aerosols (liquid dispersed in gas); Smoke is solid carbon dispersed in gas.",
      "Burning a candle involves BOTH physical change (melting wax) and chemical change (burning wax vapour into CO₂ + H₂O)."
    ],
    commonMistakes: [
      { mistake: "Dividing Mass of Solute by Mass of Solvent alone in Mass %.", correction: "Denominator MUST be Total Mass of Solution = Solute + Solvent!" },
      { mistake: "Calling Milk or Brass a pure substance.", correction: "Milk is a heterogeneous colloid; Brass is a homogeneous mixture." }
    ],
    summary: "Chemistry separates pure Elements and Compounds (fixed composition, indivisible physically) from variable Mixtures (solutions, colloids, suspensions). Particle dimensions distinguish transparent True Solutions from Tyndall-scattering Colloids and settling Suspensions, alongside concentration math and physical vs chemical transformation rules.",
    quickRevision: [
      "Mass % = [Solute / (Solute + Solvent)] × 100.",
      "Colloids (1–1000 nm): Milk, Fog, Smoke — show Tyndall Effect.",
      "Metalloids: Boron, Silicon, Germanium.",
      "Fe + S heated → FeS compound (rotten egg H₂S with HCl)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "What is meant by a Pure Substance in chemistry?", a: "A single form of matter made entirely of one type of particle (element or compound) with fixed properties and composition throughout.", marks: 2 },
        { q: "List three differences between Homogeneous and Heterogeneous mixtures.", a: "Homogeneous has uniform composition without visible separation boundaries (salt water); Heterogeneous varies across regions with clear boundaries (oil+water, sand+salt).", marks: 3 },
        { q: "A solution contains 40 g of common salt in 320 g of water. Calculate mass by mass percentage.", a: "Total solution mass = 40 + 320 = 360 g. Concentration = (40/360) × 100 = 11.1%.", marks: 2 },
        { q: "Differentiate True Solution, Colloid, and Suspension on Tyndall effect, filtration, and stability.", a: "Solution: no Tyndall, passes filter, stable; Colloid: shows Tyndall, passes paper filter (separated via centrifuge), stable; Suspension: shows Tyndall initially, retained on filter paper, settles on standing.", marks: 3 },
        { q: "How are Sol, Solution, and Suspension different from each other?", a: "Sol is a solid-in-liquid colloid (milk of magnesia, muddy colloidal starch) scattering light; Solution is molecularly homogeneous (<1 nm); Suspension has large >1000 nm settling solids.", marks: 3 },
        { q: "Why are Alloys like Brass classified as mixtures rather than compounds?", a: "Components keep original metallic properties (copper/zinc), mix uniformly without chemical reaction, and show variable compositions.", marks: 2 },
        { q: "Define Tyndall Effect with two daily examples.", a: "Scattering of beam light by colloidal particles making beam path bright: sunrays entering dusty bedroom windows and sunbeams piercing misty forests.", marks: 2 },
        { q: "Classify as physical or chemical changes: cutting trees, melting butter, rusting almirah, boiling water, burning paper.", a: "Physical: cutting trees, melting butter, boiling water. Chemical: rusting iron almirah, burning paper.", marks: 3 },
        { q: "Compare Properties of Mixtures vs Compounds (Iron + Sulphur).", a: "Mixture retains Fe magnetism and evolves odourless H₂ with acid in any ratio. Compound FeS is non-magnetic, forms with heat/new properties in fixed 7:4 mass ratio, and evolves H₂S.", marks: 4 },
        { q: "What happens when a saturated solution prepared at 60°C cools to room temperature?", a: "Solubility drops on cooling, causing excess dissolved solute to precipitate out as pure crystals.", marks: 2 },
        { q: "To make a saturated solution, 36 g NaCl dissolves in 100 g water at 293 K. Find concentration.", a: "Total mass = 136 g ⇒ Concentration = (36/136) × 100 = 26.47%.", marks: 2 },
        { q: "What is Tincture of Iodine? Identify its solute and solvent.", a: "Antiseptic alcohol solution of iodine: Solute = solid Iodine, Solvent = liquid Alcohol.", marks: 2 },
        { q: "Name dispersed phase and dispersion medium in Fog, Milk, Smoke, and Shaving Cream.", a: "Fog: liquid in gas; Milk: liquid in liquid (emulsion); Smoke: solid in gas; Foam/Shaving cream: gas in liquid.", marks: 3 },
        { q: "Name three metalloids and explain why they bear that name.", a: "Boron, Silicon, Germanium—exhibiting intermediate physical/chemical properties between metals and non-metals.", marks: 2 },
        { q: "Why does milk fail to separate on filter paper yet separate cream under centrifugation?", a: "Colloidal fat droplets (~10–500 nm) pass through wide paper pores, yet rapid spinning forces denser liquid outward pushing lighter cream inward.", marks: 2 },
        { q: "How can we separate dissolved common salt cleanly from sea water without losing water or using crystallization?", a: "Crystallization purifies pure solid leaving soluble impurities behind (better than simple evaporation which chars sugar or traps impurities!).", marks: 2 },
        { q: "Give two differences between Elements and Compounds.", a: "Elements consist of one kind of atom indivisible by chemical reactions; Compounds chemically combine 2+ elements in fixed mass ratios separable only chemically.", marks: 2 },
        { q: "Explain why candle burning demonstrates both physical and chemical changes.", a: "Wax melting & solidifying is physical change; wick & wax vapour combusting into CO₂, heat, and soot is chemical change.", marks: 2 },
        { q: "Why isn't water a mere mixture of hydrogen and oxygen?", a: "Water forms in fixed 1:8 mass ratio with brand-new liquid extinguishing properties entirely unlike flammable H₂ and combustion-supporting O₂.", marks: 2 },
        { q: "[NTSE PYQ] Which method separates dyes inside black ink cleanly?", a: "Paper Chromatography (exploits differential solubility speeds along wet cellulose paper).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Which liquid pair separates via Fractional Distillation rather than Separating Funnel?", a: "Miscible liquids boiling < 25 K apart (e.g., acetone + water, or petroleum fractions).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Calculate mass of glucose needed to make 250 g of 20% glucose solution.", a: "20% of 250 = 50 g glucose (+ 200 g water).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Why does chalk powder in water stop showing Tyndall effect after standing 30 minutes?", a: "Chalk forms an unstable suspension (>1000 nm) whose particles settle down to bottom, clearing the water.", marks: 2, tag: "NTSE PYQ" },
        { q: "List four examples of pure substances and four mixtures from daily kitchen life.", a: "Pure: Distilled water, baking soda, iron pan, diamond/sugar. Mixtures: Milk, tap water, air, wood, soil.", marks: 2 },
        { q: "[NTSE PYQ] How many elements occur naturally out of ~118 known?", a: "92 naturally occurring elements (rest synthetic); 11 are gases at room temperature, 2 are liquids (Hg, Br).", marks: 2, tag: "NTSE PYQ" }
      ],
      mcqs: [
        { q: "Which of the following will show the Tyndall Effect?", options: ["Salt solution", "Milk", "Copper sulphate solution", "Sugar water"], ans: 1, explanation: "Milk is a colloid scattering light." },
        { q: "Brass is an example of:", options: ["Compound", "Element", "Homogeneous mixture", "Heterogeneous suspension"], ans: 2, explanation: "Solid solution alloy of Copper + Zinc." },
        { q: "Which is a pure substance according to chemistry?", options: ["Milk", "Air", "Distilled water (H₂O)", "Soil"], ans: 2, explanation: "Pure compound with fixed 1:8 H:O ratio." },
        { q: "[NTSE PYQ] Tincture of Iodine uses which solvent?", options: ["Water", "Alcohol", "Kerosene", "Acetone"], ans: 1, explanation: "Solid iodine dissolved in liquid ethanol." },
        { q: "Particle diameter range inside a Colloid is:", options: ["< 1 nm", "1 nm to 1000 nm", "> 1000 nm", "> 1 mm"], ans: 1, explanation: "1–1000 nm scatters visible light without settling." },
        { q: "40 g sugar dissolved in 160 g water yields Mass % concentration:", options: ["25%", "20%", "40%", "16%"], ans: 1, explanation: "40 / (40 + 160) × 100 = 20%." },
        { q: "Which is a Metalloid?", options: ["Sodium", "Sulphur", "Silicon", "Bromine"], ans: 2, explanation: "Boron, Silicon, Germanium sit along metal/non-metal border." },
        { q: "[NTSE PYQ] Butter is separated from curd/cream commercially via:", options: ["Sublimation", "Centrifugation", "Chromatography", "Evaporation"], ans: 1, explanation: "Rapid spinning separates lighter fat upward." },
        { q: "Which colloidal system has Gas dispersed inside Liquid (e.g., Whipped cream)?", options: ["Aerosol", "Emulsion", "Foam", "Gel"], ans: 2, explanation: "Gas pockets trapped inside liquid/solid = Foam." },
        { q: "Which change is a CHEMICAL change?", options: ["Melting ice", "Cutting wood", "Digesting food", "Dissolving salt"], ans: 2, explanation: "Enzymes break bonds forming new molecules." },
        { q: "Only non-metal element liquid at room temperature is:", options: ["Mercury", "Bromine", "Iodine", "Gallium"], ans: 1, explanation: "Mercury is liquid metal; Bromine is liquid non-metal." },
        { q: "Emulsion represents a colloid of:", options: ["Solid in gas", "Liquid in liquid (e.g. Milk, Face cream)", "Gas in solid", "Solid in solid"], ans: 1, explanation: "Fat droplets dispersed in watery whey." },
        { q: "Rotten-egg odour gas released when HCl hits Iron(II) sulphide compound is:", options: ["H₂", "SO₂", "H₂S", "Cl₂"], ans: 2, explanation: "FeS + 2HCl → FeCl₂ + H₂S↑." },
        { q: "[NTSE PYQ] Separating ammonium chloride from common salt uses:", options: ["Filtration", "Sublimation", "Centrifugation", "Distillation"], ans: 1, explanation: "NH₄Cl sublimes leaving NaCl untouched." },
        { q: "Crystallization beats plain evaporation for purifying copper sulphate because:", options: ["Evaporation takes longer", "Solids may char/decompose or trap soluble impurities during dry boiling", "Salt flies away", "It needs magnets"], ans: 1, explanation: "Controlled cooling grows ultra-pure crystals." },
        { q: "Mist and fog are examples of:", options: ["Liquid in gas Aerosol", "Solid in liquid Sol", "Gel", "Emulsion"], ans: 0, explanation: "Fine water droplets suspended in air." },
        { q: "Who first formally defined 'Element' experimentally in 1789?", options: ["Robert Boyle (term) / Antoine Lavoisier (experimental)", "John Dalton", "J.J. Thomson", "Rutherford"], ans: 0, explanation: "Boyle coined 'element'; Lavoisier gave experimental definition." },
        { q: "Number of elements liquid near room temperature (Hg, Br, Cs, Ga ~303K):", options: ["1", "2 strictly at 25°C (Hg, Br)", "11", "0"], ans: 1, explanation: "Mercury and Bromine at 25°C; Ga/Cs melt around 30°C." },
        { q: "Solubility of most solids in water with rising temperature:", options: ["Decreases", "Increases", "Stays zero", "Turns gas"], ans: 1, explanation: "Warm water dissolves more sugar/salt." },
        { q: "Separating cream pigment drugs from blood uses:", options: ["Chromatography", "Sieving", "Winnowing", "Magnet"], ans: 0, explanation: "Chromatography isolates tiny trace pigments/drugs." },
        { q: "Which passes cleanly through filter paper yet settles NEVER?", options: ["Suspension", "True solution and Colloid", "Sand water", "Mud"], ans: 1, explanation: "Both solution & colloid slip past standard filter pores." },
        { q: "In aerated soft drinks, CO₂ gas is:", options: ["Solvent", "Solute", "Catalyst", "Suspension"], ans: 1, explanation: "Dissolved gas inside liquid water solvent." },
        { q: "Which pair forms a Heterogeneous mixture?", options: ["Air", "Vinegar", "Oil and Water", "Steel"], ans: 2, explanation: "Immiscible layers with sharp meniscus." },
        { q: "[NTSE PYQ] To separate acetone (BP 56°C) from water (BP 100°C), best method is:", options: ["Separating funnel", "Simple Distillation", "Sublimation", "Filtration"], ans: 1, explanation: "Miscible liquids boiling > 25 K apart separate cleanly via simple distillation." },
        { q: "Air is a homogeneous mixture whose components (O₂, N₂, Ar) separate via:", options: ["Paper chromatography", "Fractional distillation of liquid air", "Centrifugation", "Sublimation"], ans: 1, explanation: "Liquefy compressed cold air then boil fractions by boiling point." }
      ]
    }
  },

  "c9-sci_ch3": {
    chapterNum: 3,
    title: "Atoms and Molecules",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "More than 2,500 years ago, Indian sage Maharishi Kanad named the tiniest indivisible speck of matter <em>Parmanu</em>, while Greek philosopher Democritus called it <em>Atomos</em>. Two millennia later, Antoine Lavoisier, Joseph Proust, and John Dalton transformed philosophy into quantitative chemical laws!<br><br>This essential chemistry chapter explains the <strong>Law of Conservation of Mass</strong>, <strong>Law of Constant Proportions</strong>, Dalton's Atomic Theory, IUPAC element symbols, Carbon-12 unified atomic mass unit (u), atomicity, polyatomic ions, crisscross chemical formula writing, and Molecular/Formula Unit Mass calculations.",
    learningObjectives: [
      "Apply Conservation of Mass and Constant Proportions to quantitative reaction problems.",
      "State John Dalton's six postulates and link them to classical chemical laws.",
      "Recognize IUPAC symbols derived from Latin roots (Na, K, Fe, Cu, Ag, Au, Hg, Pb) and atomic mass units (u).",
      "Write exact chemical formulas using valency crisscross method including polyatomic brackets.",
      "Calculate Molecular Mass and Formula Unit Mass cleanly for covalent and ionic compounds."
    ],
    topics: [
      {
        id: "c9s3-t1",
        title: "1. Laws of Chemical Combination & Dalton's Atomic Theory",
        subtopics: ["Conservation of Mass", "Constant Proportions (Proust)", "Dalton's Postulates"],
        content: "1. <strong>Law of Conservation of Mass (Lavoisier, 1774):</strong> Mass can neither be created nor destroyed in a chemical reaction (<code>Mass of Reactants = Mass of Products</code>).<br>2. <strong>Law of Constant Proportions (Proust):</strong> In a chemical substance, elements are always present in definite proportions by mass—water ALWAYS holds H:O = <strong>1 : 8</strong> whether from river, rain, or lab; ammonia NH₃ always holds N:H = <strong>14 : 3</strong>; CO₂ holds C:O = <strong>3 : 8</strong>.<br>3. <strong>Dalton's Theory (1808):</strong> All matter consists of indivisible atoms; atoms of one element are identical in mass & properties; atoms combine in simple whole-number ratios to form compounds."
      },
      {
        id: "c9s3-t2",
        title: "2. Atoms, IUPAC Symbols, Atomic Mass Unit & Molecules",
        subtopics: ["1 u = 1/12th Carbon-12", "Latin Symbols", "Atomicity (Monoatomic to Polyatomic)"],
        content: "Atomic radii measure in <strong>nanometres (1 nm = 10⁻⁹ m)</strong>. IUPAC picks 1–2 letter symbols (First capital, second ALWAYS lowercase: Cobalt = <code>Co</code>, Carbon monoxide = <code>CO</code>!). Latin roots: <em>Natrium</em> (Na), <em>Kalium</em> (K), <em>Ferrum</em> (Fe), <em>Aurum</em> (Au), <em>Argentum</em> (Ag), <em>Plumbum</em> (Pb).<br>• <strong>1 Unified Atomic Mass Unit (1 u):</strong> Exactly <code>1/12th</code> mass of one Carbon-12 atom.<br>• <strong>Atomicity:</strong> Count of atoms inside one molecule—Monoatomic (He, Ar, Na), Diatomic (O₂, H₂, N₂, Cl₂), Triatomic (O₃), Tetra-atomic (P₄), Polyatomic (S₈)."
      },
      {
        id: "c9s3-t3",
        title: "3. Ions, Crisscross Chemical Formulas & Molecular Mass",
        subtopics: ["Polyatomic Ions (NH₄⁺, SO₄²⁻, CO₃²⁻)", "Crisscross Valency Method", "Formula Unit Mass"],
        content: "Charged species are <strong>Ions</strong> (Cation +, Anion -). Polyatomic ions hold groups of atoms bearing net charge: Hydroxide <code>OH⁻</code>, Nitrate <code>NO₃⁻</code>, Ammonium <code>NH₄⁺</code>, Carbonate <code>CO₃²⁻</code>, Sulphate <code>SO₄²⁻</code>, Phosphate <code>PO₄³⁻</code>.<br><br><strong>Crisscross Rule:</strong> Write symbol + valency/charge → crisscross magnitude → simplify common factor → wrap polyatomic ions in parentheses ONLY when subscript ≥ 2! Examples: Calcium hydroxide = <code>Ca(OH)₂</code>; Aluminium sulphate = <code>Al₂(SO₄)₃</code>; Sodium carbonate = <code>Na₂CO₃</code>.<br><strong>Molecular Mass:</strong> Sum of atomic masses of all atoms in molecule (e.g., <code>HNO₃ = 1 + 14 + 3(16) = 63 u</code>). Ionic solids like NaCl call it <strong>Formula Unit Mass</strong> (<code>23 + 35.5 = 58.5 u</code>)."
      }
    ],
    keyDefinitions: [
      { term: "Law of Constant Proportions", definition: "A pure chemical compound always contains identical elements combined in a fixed ratio by mass." },
      { term: "1 Unified Mass Unit (1 u)", definition: "Mass equal to exactly one-twelfth (1/12th) the mass of one Carbon-12 atom." },
      { term: "Atomicity", definition: "Total number of atoms constituting a single molecule of an element or substance." },
      { term: "Polyatomic Ion", definition: "Cluster of covalently bonded atoms acting as a single unit carrying a net electric charge." }
    ],
    formulasAndEquations: [
      { name: "Mass Conservation Check", formula: "Σ Mass(Reactants) = Σ Mass(Products)", explanation: "Example: 5.3 g Na₂CO₃ + 6 g CH₃COOH → 2.2 g CO₂ + 0.9 g H₂O + 8.2 g CH₃COONa (11.3 g = 11.3 g).", example: "Proves no atom created or lost." },
      { name: "Common Atomic Masses (u)", formula: "H=1, C=12, N=14, O=16, Na=23, Mg=24, S=32, Cl=35.5, Ca=40", explanation: "Used directly for Molecular/Formula Unit Mass.", example: "K₂CO₃ = 2(39) + 12 + 3(16) = 138 u." }
    ],
    visualAids: [
      {
        title: "Crucial Polyatomic Ions & Valencies Reference",
        type: "Formula Reference Table",
        html: `<table class="notes-data-table"><thead><tr><th>Charge 1+ / 1-</th><th>Charge 2-</th><th>Charge 3-</th></tr></thead><tbody><tr><td>Ammonium NH₄⁺ | Hydroxide OH⁻</td><td>Carbonate CO₃²⁻</td><td>Phosphate PO₄³⁻</td></tr><tr><td>Nitrate NO₃⁻ | Bicarbonate HCO₃⁻</td><td>Sulphate SO₄²⁻ | Sulphite SO₃²⁻</td><td>Nitride N³⁻</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Always write second letter lowercase in element symbols: Co (Cobalt) ≠ CO (Carbon monoxide).",
      "Simplify valency ratios (e.g., Ca²⁺ + O²⁻ → CaO, NOT Ca₂O₂; Mg²⁺ + SO₄²⁻ → MgSO₄).",
      "1 nanometre = 10⁻⁹ m; Hydrogen atom radius ≈ 10⁻¹⁰ m."
    ],
    commonMistakes: [
      { mistake: "Writing CaOH₂ instead of Ca(OH)₂.", correction: "Polyatomic ions MUST sit inside parentheses whenever multiplier subscript is 2 or more!" },
      { mistake: "Writing 'CO' for Cobalt.", correction: "First letter capital, second lowercase → Co is Cobalt; CO is Carbon monoxide gas." }
    ],
    summary: "Atoms obey Conservation of Mass and Constant Proportions as explained by Dalton's postulates. Using Carbon-12 unified mass units (u), IUPAC symbols, atomicity counts, and polyatomic crisscross rules produces exact chemical formulas and molecular/formula unit masses across inorganic chemistry.",
    quickRevision: [
      "Water H:O = 1:8 by mass; CO₂ C:O = 3:8; NH₃ N:H = 14:3.",
      "1 u = 1/12th mass of C-12 atom; 1 nm = 10⁻⁹ m.",
      "P₄ = tetra-atomic; S₈ = polyatomic; Noble gases = monoatomic.",
      "Always simplify ratios & bracket polyatomics: Al₂(SO₄)₃, Ca(OH)₂."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "In a reaction, 5.3 g of sodium carbonate reacted with 6 g acetic acid producing 2.2 g CO₂, 0.9 g water, and 8.2 g sodium acetate. Verify Law of Conservation of Mass.", a: "Reactants = 5.3 + 6.0 = 11.3 g. Products = 2.2 + 0.9 + 8.2 = 11.3 g. Since LHS = RHS, mass conservation is verified.", marks: 2 },
        { q: "Hydrogen and oxygen combine in ratio 1:8 by mass to form water. What mass of oxygen is required to react completely with 3 g hydrogen?", a: "1 g H needs 8 g O ⇒ 3 g H needs 3 × 8 = 24 g O₂.", marks: 2 },
        { q: "Which postulate of Dalton's atomic theory explains Conservation of Mass and which explains Constant Proportions?", a: "Conservation: 'Atoms are indivisible particles which cannot be created or destroyed in a chemical reaction.' Constant Proportions: 'Relative number and kinds of atoms are constant in a given compound.'", marks: 2 },
        { q: "Define 1 unified atomic mass unit (1 u).", a: "Mass unit equal to exactly one-twelfth (1/12th) the mass of one atom of Carbon-12 isotope.", marks: 1 },
        { q: "Why is it not possible to see an atom with naked eyes?", a: "Atomic radii measure ~10⁻¹⁰ m (0.1 nm), millions of times smaller than visible light wavelengths.", marks: 1 },
        { q: "Write chemical formulas for: (a) Sodium oxide, (b) Aluminium chloride, (c) Sodium sulphide, (d) Magnesium hydroxide.", a: "(a) Na₂O, (b) AlCl₃, (c) Na₂S, (d) Mg(OH)₂.", marks: 4 },
        { q: "Write names of compounds represented by: (a) Al₂(SO₄)₃, (b) CaCl₂, (c) K₂SO₄, (d) KNO₃, (e) CaCO₃.", a: "(a) Aluminium sulphate, (b) Calcium chloride, (c) Potassium sulphate, (d) Potassium nitrate, (e) Calcium carbonate.", marks: 3 },
        { q: "What is meant by the term 'Chemical Formula'?", a: "Symbolic representation of a compound's exact elemental composition using atomic symbols and subscripts.", marks: 1 },
        { q: "How many atoms are present in (a) H₂S molecule and (b) PO₄³⁻ ion?", a: "(a) 2 H + 1 S = 3 atoms; (b) 1 P + 4 O = 5 atoms.", marks: 2 },
        { q: "Calculate molecular masses of H₂, O₂, Cl₂, CO₂, CH₄, C₂H₆, C₂H₄, NH₃, CH₃OH.", a: "2 u, 32 u, 71 u, 44 u, 16 u, 30 u, 28 u, 17 u, 32 u.", marks: 3 },
        { q: "Calculate formula unit masses of ZnO, Na₂O, K₂CO₃ (Zn=65, Na=23, K=39, C=12, O=16).", a: "ZnO = 65+16 = 81 u; Na₂O = 46+16 = 62 u; K₂CO₃ = 78+12+48 = 138 u.", marks: 3 },
        { q: "3.0 g carbon burns in 8.0 g oxygen yielding 11.0 g CO₂. What mass of CO₂ forms when 3.0 g carbon burns in 50.0 g oxygen? State law.", a: "Still only 11.0 g CO₂ forms (42 g O₂ remains excess), obeying Law of Definite/Constant Proportions (C:O always 3:8).", marks: 3 },
        { q: "What are polyatomic ions? Give three examples.", a: "A group of covalently bonded atoms carrying a net charge acting as a single unit: Ammonium (NH₄⁺), Nitrate (NO₃⁻), Sulphate (SO₄²⁻).", marks: 2 },
        { q: "Write chemical formulas for Quicklime, Hydrogen bromide, Baking powder (Baking soda), and Potassium sulphate.", a: "CaO, HBr, NaHCO₃, K₂SO₄.", marks: 2 },
        { q: "Calculate molar/molecular mass of Ethyne (C₂H₂), Sulphur molecule (S₈), Phosphorus (P₄), HCl, HNO₃.", a: "C₂H₂=26 u, S₈=256 u, P₄=124 u, HCl=36.5 u, HNO₃=63 u.", marks: 3 },
        { q: "Distinguish between '2H' and 'H₂'.", a: "2H denotes two separate unbonded hydrogen atoms; H₂ denotes one diatomic hydrogen gas molecule.", marks: 2 },
        { q: "State Latin names of elements represented by symbols Na, K, Fe, Cu, Ag, Au.", a: "Natrium, Kalium, Ferrum, Cuprum, Argentum, Aurum.", marks: 3 },
        { q: "Classify into monoatomic, diatomic, tetra-atomic, polyatomic: Ar, N₂, P₄, S₈, He, O₃.", a: "Monoatomic: Ar, He; Diatomic: N₂; Triatomic: O₃; Tetra-atomic: P₄; Polyatomic: S₈.", marks: 3 },
        { q: "Why is Carbon-12 chosen as standard reference for atomic masses?", a: "Abundant, stable solid yielding near whole-number relative masses across light and heavy elements uniformly.", marks: 2 },
        { q: "[NTSE PYQ] An element X forms oxide X₂O₃. Write formula of its chloride and sulphate.", a: "Valency of X = +3 → Chloride = XCl₃; Sulphate = X₂(SO₄)₃.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Calculate percentage composition by mass of Nitrogen in Ammonia (NH₃).", a: "(14 / 17) × 100 = 82.35%.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] 10 g CaCO₃ decomposes on heating into 5.6 g CaO and x g CO₂. Find x.", a: "10 - 5.6 = 4.4 g CO₂ (Conservation of Mass).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Write chemical formula of Ammonium carbonate and Calcium phosphate.", a: "(NH₄)₂CO₃ and Ca₃(PO₄)₂.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Which has more atoms: 1 molecule of C₁₂H₂₂O₁₁ (sucrose) or 2 molecules of H₂SO₄?", a: "Sucrose = 12+22+11 = 45 atoms; 2 H₂SO₄ = 2 × 7 = 14 atoms. Sucrose has far more.", marks: 2, tag: "NTSE PYQ" },
        { q: "Who coined the term 'Parmanu' in ancient India?", a: "Philosopher Maharishi Kanad (~500 BCE).", marks: 1 }
      ],
      mcqs: [
        { q: "Which law states mass is neither created nor destroyed in a chemical reaction?", options: ["Constant Proportions", "Conservation of Mass", "Multiple Proportions", "Avogadro Law"], ans: 1, explanation: "Lavoisier's Law of Conservation of Mass." },
        { q: "Mass ratio of Hydrogen to Oxygen in pure water (H₂O) is ALWAYS:", options: ["2:1", "1:8", "1:16", "8:1"], ans: 1, explanation: "2(1) : 16 = 2 : 16 = 1 : 8." },
        { q: "[NTSE PYQ] Chemical symbol for Sodium comes from Latin name:", options: ["Sodiam", "Natrium", "Kalium", "Argentum"], ans: 1, explanation: "Na = Natrium." },
        { q: "Correct chemical formula of Aluminium sulphate is:", options: ["AlSO₄", "Al₂SO₄", "Al₂(SO₄)₃", "Al₃(SO₄)₂"], ans: 2, explanation: "Al³⁺ and SO₄²⁻ crisscross to Al₂(SO₄)₃." },
        { q: "Atomicity of Phosphorus (P₄) and Sulphur (S₈) respectively are:", options: ["2 and 4", "4 and 8", "1 and 8", "3 and 6"], ans: 1, explanation: "Tetra-atomic P₄ and octa-atomic S₈." },
        { q: "Molecular mass of HNO₃ (H=1, N=14, O=16) is:", options: ["47 u", "53 u", "63 u", "65 u"], ans: 2, explanation: "1 + 14 + 48 = 63 u." },
        { q: "Formula unit mass of CaCl₂ (Ca=40, Cl=35.5) is:", options: ["75.5 u", "111 u", "115.5 u", "85 u"], ans: 1, explanation: "40 + 71 = 111 u." },
        { q: "Correct IUPAC symbol for Cobalt is:", options: ["CO", "Co", "co", "Cb"], ans: 1, explanation: "First letter capital, second lowercase." },
        { q: "[NTSE PYQ] Reference isotope defining 1 unified atomic mass unit (1 u) is:", options: ["O-16", "H-1", "C-12", "N-14"], ans: 2, explanation: "1/12th mass of C-12." },
        { q: "Formula of Calcium Hydroxide is:", options: ["CaOH", "CaOH₂", "Ca(OH)₂", "Ca₂OH"], ans: 2, explanation: "Brackets required around polyatomic OH⁻." },
        { q: "Which ion is a Cation?", options: ["Cl⁻", "SO₄²⁻", "NH₄⁺", "NO₃⁻"], ans: 2, explanation: "Ammonium (NH₄⁺) bears positive charge." },
        { q: "1 nanometre equals:", options: ["10⁻⁶ m", "10⁻⁹ m", "10⁻¹⁰ m", "10⁻¹² m"], ans: 1, explanation: "nano = 10⁻⁹." },
        { q: "[NTSE PYQ] Oxide of metal M has formula MO. Formula of its phosphate is:", options: ["MPO₄", "M₃(PO₄)₂", "M₂(PO₄)₃", "M₂PO₄"], ans: 1, explanation: "MO means M²⁺; with PO₄³⁻ → M₃(PO₄)₂." },
        { q: "Ratio by mass of Carbon to Oxygen in CO₂ is:", options: ["1:2", "3:8", "3:4", "6:8"], ans: 1, explanation: "12 : 32 = 3 : 8." },
        { q: "Which element is monoatomic in nature?", options: ["Hydrogen", "Oxygen", "Argon", "Chlorine"], ans: 2, explanation: "Noble gases exist as single free atoms." },
        { q: "Ratio by mass of Nitrogen to Hydrogen in NH₃ is:", options: ["1:3", "14:3", "14:1", "3:14"], ans: 1, explanation: "14 : 3(1) = 14 : 3." },
        { q: "Formula of Ammonium Sulphate is:", options: ["NH₄SO₄", "(NH₄)₂SO₄", "NH₄(SO₄)₂", "N₂SO₄"], ans: 1, explanation: "NH₄⁺ and SO₄²⁻ crisscross." },
        { q: "Kalium is the Latin name for:", options: ["Calcium", "Potassium (K)", "Copper", "Silver"], ans: 1, explanation: "K = Kalium." },
        { q: "Who proposed the modern atomic theory in 1808?", options: ["Lavoisier", "Proust", "John Dalton", "Niels Bohr"], ans: 2, explanation: "Dalton revived atomic theory experimentally." },
        { q: "[NTSE PYQ] Total number of atoms inside one molecule of (NH₄)₂SO₄ is:", options: ["10", "14", "15", "16"], ans: 2, explanation: "2(1N+4H) + 1S + 4O = 10 + 1 + 4 = 15." },
        { q: "Molecular mass of Methane (CH₄) is:", options: ["12 u", "16 u", "18 u", "20 u"], ans: 1, explanation: "12 + 4 = 16 u." },
        { q: "Sulphur's valency in H₂S is:", options: ["1", "2", "4", "6"], ans: 1, explanation: "Combines with two H⁺ → S²⁻." },
        { q: "Which statement of Dalton was later disproved by subatomic particles?", options: ["Matter has atoms", "Atoms are completely indivisible", "Compounds form in ratios", "Atoms participate in reactions"], ans: 1, explanation: "Electrons, protons, neutrons proved atoms have internal structure." },
        { q: "[NTSE PYQ] Mass of water formed by burning 4 g H₂ with 32 g O₂ is:", options: ["28 g", "36 g", "18 g", "32 g"], ans: 1, explanation: "4 + 32 = 36 g (exact 1:8 ratio)." },
        { q: "Ozone (O₃) has atomicity:", options: ["1", "2", "3", "4"], ans: 2, explanation: "Three oxygen atoms per molecule." }
      ]
    }
  },

  "c9-sci_ch4": {
    chapterNum: 4,
    title: "Structure of the Atom",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "If Dalton believed atoms were solid indivisible billiard balls, how could rubbing a plastic comb pick up bits of paper? By 1900, scientists discovered atoms themselves contain negatively charged <strong>electrons</strong>, positively charged <strong>protons</strong>, and neutral <strong>neutrons</strong>.<br><br>This classic physics-chemistry chapter follows the historical quest from <strong>J.J. Thomson's Plum Pudding model</strong> and <strong>Rutherford's Gold-Foil Alpha Scattering</strong> (discovering the tiny dense nucleus!) to <strong>Niels Bohr's discrete K, L, M, N electron shells</strong>, Bohr-Bury <code>2n²</code> filling rules, Valency, Atomic & Mass numbers, Isotopes, and Isobars.",
    learningObjectives: [
      "Compare properties (charge, mass, discoverer) of Electrons, Protons, and Neutrons.",
      "Explain Thomson's, Rutherford's (including observations & stability flaw), and Bohr's atomic models.",
      "Write K, L, M, N electronic configurations for elements Z = 1 to 20 using Bohr-Bury rules (2n², max 8 outermost).",
      "Compute valency directly from outermost valence electrons (1–4 = v, 5–8 = 8 - v) and Z / A counts.",
      "Distinguish Isotopes (same Z, different A) and Isobars (same A, different Z) with medical/nuclear applications."
    ],
    topics: [
      {
        id: "c9s4-t1",
        title: "1. Subatomic Particles & Atomic Models (Thomson, Rutherford, Bohr)",
        subtopics: ["e⁻, p⁺, n⁰ Properties", "Thomson Plum Pudding", "Rutherford Gold-Foil", "Bohr Discrete Shells"],
        content: "• <strong>Particles:</strong> Electron (<code>e⁻</code>, charge -1, negligible mass ~1/2000 u, J.J. Thomson 1897); Proton (<code>p⁺</code>, +1, ~1 u, E. Goldstein canal rays 1886); Neutron (<code>n⁰</code>, 0 charge, ~1 u, J. Chadwick 1932, absent in ordinary Hydrogen-1!).<br>• <strong>Thomson's Model:</strong> Positive sphere studded evenly with embedded electrons (like watermelon seeds)—explained neutrality yet failed Rutherford's scattering.<br>• <strong>Rutherford's Alpha-Scattering:</strong> Bombarded ultra-thin gold foil (~1000 atoms thick) with fast α-particles (He²⁺): (1) Most passed straight → most atom is empty space; (2) Few deflected small angles → positive centre occupies tiny volume; (3) 1 in 12,000 rebounded 180° → whole positive charge & mass concentrate in a dense <strong>Nucleus</strong> (~10⁵x smaller than atom!). <em>Flaw:</em> Revolving accelerating electrons ought to radiate energy and spiral into nucleus!<br>• <strong>Bohr's Model (1913):</strong> Electrons revolve ONLY in fixed <strong>discrete energy shells</strong> (K=1, L=2, M=3, N=4) without radiating energy."
      },
      {
        id: "c9s4-t2",
        title: "2. Bohr-Bury Shell Distribution, Valency & Z / A",
        subtopics: ["2n² Rule & Octet Limit 8", "Valency Calculation", "Atomic Number Z & Mass Number A"],
        content: "<strong>Bohr-Bury Rules:</strong> Max electrons in nth shell = <code>2n²</code> (K=2, L=8, M=18, N=32), HOWEVER outermost shell NEVER holds more than <strong>8 electrons</strong> (so Potassium Z=19 is 2, 8, 8, 1—NOT 2, 8, 9!).<br>• <strong>Valency (Combining capacity):</strong> If valence electrons <code>v ≤ 4</code>, <code>Valency = v</code>; if <code>v &gt; 4</code>, <code>Valency = 8 - v</code> (Helium Z=2 is special exception: full K-duplet ⇒ Valency = 0!).<br>• <strong>Atomic Number (Z):</strong> Number of protons in nucleus (<code>Z = p⁺</code>).<br>• <strong>Mass Number (A):</strong> Sum of nucleons (<code>A = p⁺ + n⁰</code>) ⇒ Neutrons = <code>A - Z</code>."
      },
      {
        id: "c9s4-t3",
        title: "3. Isotopes, Fractional Atomic Mass & Isobars",
        subtopics: ["Protium, Deuterium, Tritium", "Chlorine 35.5 u Average", "Medical & Reactor Uses", "Isobars"],
        content: "• <strong>Isotopes:</strong> Atoms of the <em>same element</em> having identical Atomic Number <code>Z</code> yet different Mass Number <code>A</code> (different neutron counts!). Same chemical properties, slightly differing physical mass. E.g., Hydrogen isotopes: Protium (¹₁H), Deuterium (²₁H), Tritium (³₁H); Chlorine (³⁵₁₇Cl 75% and ³⁷₁₇Cl 25% → average mass <code>35×0.75 + 37×0.25 = 35.5 u</code>!).<br><em>Applications:</em> <strong>U-235</strong> (nuclear reactor fuel), <strong>Cobalt-60</strong> (cancer radiotherapy), <strong>Iodine-131</strong> (goitre treatment).<br>• <strong>Isobars:</strong> Atoms of <em>different elements</em> with different Z yet identical Mass Number A (e.g., ⁴⁰₁₈Ar and ⁴⁰₂₀Ca)."
      }
    ],
    keyDefinitions: [
      { term: "Nucleus", definition: "Ultra-dense positively charged central core containing protons and neutrons." },
      { term: "Valence Electrons & Valency", definition: "Electrons in outermost shell; combining capacity gained by losing, gaining, or sharing to reach stable octet/duplet." },
      { term: "Atomic Number (Z) & Mass Number (A)", definition: "Z = protons count; A = protons + neutrons (nucleons) count." },
      { term: "Isotopes", definition: "Atoms of the same element sharing equal Z (protons) yet unequal A (neutrons)." },
      { term: "Isobars", definition: "Atoms of different elements sharing equal Mass Number A yet unequal Atomic Number Z." }
    ],
    formulasAndEquations: [
      { name: "Shell Capacity & Mass Number", formula: "Max e⁻ in shell n = 2n²   |   A = Z + n⁰", explanation: "Outermost octet rule caps outer shell at 8.", example: "Chlorine (Z=17, A=35): 2, 8, 7; Valency = 8-7 = 1; Neutrons = 35-17 = 18." },
      { name: "Average Isotope Mass", formula: "Avg Mass = (m₁×%₁ + m₂×%₂) / 100", explanation: "Explains fractional atomic weights like Cl = 35.5 u.", example: "75% of 35 + 25% of 37 = 26.25 + 9.25 = 35.5 u." }
    ],
    visualAids: [
      {
        title: "First 18 Elements Electronic Configuration & Valency Highlights",
        type: "Reference Table",
        html: `<table class="notes-data-table"><thead><tr><th>Element (Z)</th><th>Shells (K,L,M)</th><th>Valency</th><th>Element (Z)</th><th>Shells (K,L,M)</th><th>Valency</th></tr></thead><tbody><tr><td>He (2)</td><td>2 (Duplet!)</td><td>0</td><td>Na (11)</td><td>2, 8, 1</td><td>1</td></tr><tr><td>C (6)</td><td>2, 4</td><td>4</td><td>Mg (12)</td><td>2, 8, 2</td><td>2</td></tr><tr><td>N (7)</td><td>2, 5</td><td>3</td><td>S (16)</td><td>2, 8, 6</td><td>2</td></tr><tr><td>O (8)</td><td>2, 6</td><td>2</td><td>Cl (17)</td><td>2, 8, 7</td><td>1</td></tr><tr><td>Ne (10)</td><td>2, 8</td><td>0</td><td>Ar (18)</td><td>2, 8, 8</td><td>0</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Ordinary Hydrogen (¹₁H) is the ONLY stable atom containing ZERO neutrons.",
      "He (Z=2) has only 2 valence electrons yet Valency = 0 because the K-shell saturates at 2!",
      "Chemical properties depend strictly on valence electrons (so isotopes react identically).",
      "Rutherford used gold foil because gold is most malleable letting α-particles hit a ~1000-atom-thin foil."
    ],
    commonMistakes: [
      { mistake: "Writing Calcium (Z=20) as (2, 8, 10) or Potassium (Z=19) as (2, 8, 9).", correction: "Outermost shell cannot exceed 8: Ca = (2, 8, 8, 2); K = (2, 8, 8, 1)." },
      { mistake: "Assigning Helium (Z=2) valency 2 like Magnesium.", correction: "Helium's K shell holds max 2, so it is chemically inert (Valency = 0)!" }
    ],
    summary: "Atoms comprise negative electrons circling dense positive nuclei of protons and neutrons across quantized Bohr shells (K, L, M, N) filling via 2n² and outermost-8 limits. Atomic number Z defines elemental identity and valency, while isotopes (same Z, differing A like U-235, Co-60, I-131) and isobars (same A like Ar-40, Ca-40) classify nuclear variants.",
    quickRevision: [
      "e⁻ (Thomson), p⁺ (Goldstein), n⁰ (Chadwick), Nucleus (Rutherford), Shells (Bohr).",
      "Max capacity: K=2, L=8, M=18, N=32 (outermost max = 8).",
      "A = Z + Neutrons | Isotopes = same Z | Isobars = same A.",
      "U-235 (fuel), Co-60 (cancer), I-131 (goitre)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "If an atom contains one electron and one proton, will it carry any net charge?", a: "No—1 negative electron (-1) exactly balances 1 positive proton (+1), leaving the atom electrically neutral.", marks: 1 },
        { q: "State J.J. Thomson's model of an atom and why it failed.", a: "Proposed positive sphere embedded uniformly with electrons like watermelon seeds. Explained neutrality, yet failed to account for Rutherford's large-angle alpha back-scattering.", marks: 2 },
        { q: "Why did Rutherford choose gold foil and alpha particles in his scattering experiment?", a: "Gold is the most malleable metal allowing ultra-thin ~1000-atom layers; massive fast α-particles (4 u, +2) act like heavy projectiles revealing dense nuclear cores.", marks: 2 },
        { q: "List three observations and corresponding conclusions of Rutherford's alpha-scattering experiment.", a: "1) Most α passed straight → mostly empty space; 2) Small deflections → positive core occupies tiny volume; 3) 1 in 12,000 bounced 180° → whole positive mass concentrates in minuscule nucleus.", marks: 3 },
        { q: "What was the major drawback of Rutherford's nuclear model?", a: "Revolving charged electrons undergo acceleration, which electromagnetic physics predicts must continuously radiate energy and spiral into the nucleus making atoms unstable—contradicting stable matter.", marks: 2 },
        { q: "How did Niels Bohr overcome Rutherford's atomic instability objection?", a: "Postulated electrons occupy ONLY specific discrete stationary orbits (energy levels K, L, M, N) without radiating energy while inside those shells.", marks: 2 },
        { q: "Compare Electron, Proton, and Neutron in charge, relative mass, and discoverer.", a: "e⁻: -1, ~1/2000 u, Thomson; p⁺: +1, 1 u, Goldstein; n⁰: 0, 1 u, Chadwick.", marks: 3 },
        { q: "Helium has atomic mass 4 u and 2 protons. How many neutrons does it contain?", a: "4 - 2 = 2 neutrons.", marks: 1 },
        { q: "Write electronic distribution of Carbon (Z=6), Sodium (Z=11), Chlorine (Z=17), and Calcium (Z=20).", a: "C: (2,4); Na: (2,8,1); Cl: (2,8,7); Ca: (2,8,8,2).", marks: 3 },
        { q: "If K and L shells of an atom are completely full, what is total electrons and element name?", a: "2 + 8 = 10 electrons → Neon (Ne).", marks: 2 },
        { q: "How do you find valency of Chlorine, Sulphur, and Magnesium from atomic numbers 17, 16, 12?", a: "Cl (2,8,7): 8-7 = 1; S (2,8,6): 8-6 = 2; Mg (2,8,2): 2.", marks: 3 },
        { q: "Why is Helium's valency 0 despite having 2 valence electrons?", a: "Its outermost K shell saturates completely at 2 electrons (duplet stability), leaving no tendency to gain/lose/share.", marks: 2 },
        { q: "Distinguish between Isotopes and Isobars with examples.", a: "Isotopes share Z with different A (¹²₆C, ¹⁴₆C); Isobars share A with different Z (⁴⁰₁₈Ar, ⁴⁰₂₀Ca).", marks: 3 },
        { q: "Give three applications of radio-isotopes.", a: "U-235 as nuclear reactor fuel; Cobalt-60 in cancer radiotherapy; Iodine-131 in treating thyroid goitre.", marks: 3 },
        { q: "Bromine occurs as ⁷⁹₃₅Br (49.7%) and ⁸¹₃₅Br (50.3%). Calculate average atomic mass.", a: "(79×49.7 + 81×50.3)/100 = (3926.3 + 4074.3)/100 = 80.006 u.", marks: 3 },
        { q: "Average atomic mass of element X is 16.2 u across ¹⁶₈X and ¹⁸₈X. Find % abundance.", a: "16p + 18(100-p) = 1620 ⇒ 2p = 180 ⇒ p = 90% of ¹⁶X and 10% of ¹⁸X.", marks: 3 },
        { q: "If Z = 3, write configuration, valency, and element name.", a: "Z=3 (Lithium): (2, 1), Valency = 1.", marks: 2 },
        { q: "Composition of nuclei X and Y: X has 6p+6n, Y has 6p+8n. Find mass numbers and relation.", a: "A_X = 12, A_Y = 14. Both have Z=6 ⇒ Isotopes of Carbon!", marks: 2 },
        { q: "Na⁺ has completely filled K and L shells. Explain why.", a: "Neutral Na (2,8,1) loses its lone M-shell electron forming Na⁺ with full stable K(2), L(8) shells.", marks: 2 },
        { q: "[NTSE PYQ] Which subatomic particle is ABSENT inside a Protium (¹₁H) atom?", a: "Neutron (1 - 1 = 0 neutrons).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] An ion M³⁺ has 10 electrons and 14 neutrons. Find Z and A of element M.", a: "Neutral M has 10 + 3 = 13 electrons = 13 protons (Z=13, Aluminium). A = 13 + 14 = 27.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Why do isotopes of chlorine (Cl-35 and Cl-37) show identical chemical properties?", a: "Chemical reactions depend solely on outer valence electrons (both carry 2,8,7 = 7 valence e⁻); neutral neutrons do not affect bonding.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] What are canal rays and who discovered them?", a: "Positively charged anode-to-cathode gas discharge rays discovered by E. Goldstein (1886), leading to discovery of the proton.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Maximum number of electrons accommodated in M shell (n=3) vs outermost M shell:", a: "Formula 2(3)² = 18 max capacity when inner, yet capped at 8 if outermost.", marks: 2, tag: "NTSE PYQ" },
        { q: "Ratio of atomic radius to nuclear radius is roughly:", a: "Atom (~10⁻¹⁰ m) is ~10⁵ (1,00,000) times larger than Nucleus (~10⁻¹⁵ m).", marks: 1 }
      ],
      mcqs: [
        { q: "Rutherford's alpha-particle scattering experiment directly discovered the:", options: ["Electron", "Atomic Nucleus", "Neutron", "Valency"], ans: 1, explanation: "1-in-12,000 bounce-back proved tiny dense positive nucleus." },
        { q: "Isotopes of an element always have the same:", options: ["Mass number", "Number of neutrons", "Atomic number (protons)", "Physical density"], ans: 2, explanation: "Same Z, different neutron counts." },
        { q: "Number of valence electrons in Cl⁻ ion (Z=17) is:", options: ["16", "8", "17", "18"], ans: 1, explanation: "Cl (2,8,7) gains 1 electron → Cl⁻ (2,8,8) → 8 valence e⁻." },
        { q: "Correct electronic configuration of Sodium (Z=11) is:", options: ["2, 8, 1", "8, 2, 1", "2, 1, 8", "2, 9"], ans: 0, explanation: "K=2, L=8, M=1." },
        { q: "[NTSE PYQ] Who discovered the Neutron in 1932?", options: ["J.J. Thomson", "Rutherford", "James Chadwick", "Niels Bohr"], ans: 2, explanation: "Chadwick discovered neutral 1 u neutron." },
        { q: "Which hydrogen isotope contains zero neutrons?", options: ["Protium (¹₁H)", "Deuterium (²₁H)", "Tritium (³₁H)", "All three"], ans: 0, explanation: "1 proton, 0 neutrons." },
        { q: "Maximum capacity of L-shell (n=2) using 2n² is:", options: ["2", "8", "18", "32"], ans: 1, explanation: "2 × 2² = 8." },
        { q: "Isotope used in cancer radiation therapy is:", options: ["U-235", "Iodine-131", "Cobalt-60", "Carbon-14"], ans: 2, explanation: "Co-60 emits therapeutic gamma rays." },
        { q: "Isotope used to treat thyroid goitre is:", options: ["Cobalt-60", "Iodine-131", "U-235", "P-32"], ans: 1, explanation: "Thyroid selectively absorbs iodine." },
        { q: "Pair ⁴⁰₁₈Ar and ⁴⁰₂₀Ca are examples of:", options: ["Isotopes", "Isobars", "Isomers", "Allotropes"], ans: 1, explanation: "Same mass number 40, different atomic numbers 18 and 20." },
        { q: "[NTSE PYQ] Which element has valency 0 despite having only 2 electrons?", options: ["Hydrogen", "Helium", "Lithium", "Beryllium"], ans: 1, explanation: "Full K-shell duplet makes Helium noble/inert." },
        { q: "Correct configuration of Potassium (Z=19) is:", options: ["2, 8, 9", "2, 8, 8, 1", "2, 9, 8", "2, 8, 7, 2"], ans: 1, explanation: "Outermost shell never holds >8 electrons." },
        { q: "Atom with 13 protons and 14 neutrons has Mass Number:", options: ["13", "14", "27", "1"], ans: 2, explanation: "A = 13 + 14 = 27." },
        { q: "Canal rays are streams of:", options: ["Negative electrons", "Positively charged ions", "Neutral photons", "Neutrons"], ans: 1, explanation: "E. Goldstein discovered positive canal rays." },
        { q: "Fractional atomic mass of Chlorine (35.5 u) arises from:", options: ["Fractional protons", "Natural mixture of Cl-35 & Cl-37 isotopes", "Loss of electrons", "Measuring error"], ans: 1, explanation: "3:1 natural blend averages 35.5 u." },
        { q: "Who proposed discrete stationary orbits preventing atomic collapse?", options: ["Thomson", "Rutherford", "Niels Bohr", "Dalton"], ans: 2, explanation: "Bohr quantized orbital energy shells." },
        { q: "Valency of Oxygen (Z=8) is:", options: ["6", "2", "8", "4"], ans: 1, explanation: "2, 6 → needs 2 electrons for octet → 2." },
        { q: "Alpha particles fired by Rutherford are doubly charged:", options: ["Hydrogen nuclei", "Helium ions (He²⁺)", "Electrons", "Neutrons"], ans: 1, explanation: "Mass 4 u, charge +2." },
        { q: "[NTSE PYQ] An anion X²⁻ holds 18 electrons and 16 neutrons. Mass number A of X is:", options: ["34", "32", "30", "36"], ans: 1, explanation: "Neutral X has 18 - 2 = 16 protons ⇒ A = 16 + 16 = 32 (Sulphur)." },
        { q: "Which pair shares IDENTICAL chemical properties?", options: ["¹²₆C and ¹⁴₆C", "⁴⁰₁₈Ar and ⁴⁰₂₀Ca", "²³₁₁Na and ²⁴₁₂Mg", "¹⁴₇N and ¹⁶₈O"], ans: 0, explanation: "Isotopes carry identical electron configuration." },
        { q: "Approximate ratio of atomic diameter to nuclear diameter is:", options: ["10 : 1", "100 : 1", "10⁵ : 1", "1 : 10"], ans: 2, explanation: "Nucleus is ~100,000 times smaller across than whole atom." },
        { q: "Nuclear fuel isotope inside atomic power plants is:", options: ["U-235", "U-238 only", "Co-60", "Na-24"], ans: 0, explanation: "Fissile Uranium-235." },
        { q: "How many electrons can sit inside N-shell (n=4)?", options: ["8", "18", "32", "50"], ans: 2, explanation: "2(4)² = 32." },
        { q: "Who received 1906 Nobel Prize discovering the electron?", options: ["Dalton", "J.J. Thomson", "Chadwick", "Goldstein"], ans: 1, explanation: "Cathode ray e/m measurement." },
        { q: "[NTSE PYQ] Tritium (³₁H) contains how many neutrons?", options: ["0", "1", "2", "3"], ans: 2, explanation: "3 - 1 = 2 neutrons." }
      ]
    }
  },

  "c9-sci_ch5": {
    chapterNum: 5,
    title: "The Fundamental Unit of Life (Cell)",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "In 1665, Robert Hooke peered through a homemade microscope at thin cork slices and spotted tiny honeycomb boxes he named <strong>Cells</strong>. Whether a microscopic bacterium or a towering blue whale, every living creature builds from cells—the structural and functional unit of life.<br><br>This biology chapter explains Cell Theory, Osmosis & Plasmolysis across hypotonic/isotonic/hypertonic media, Prokaryotic vs Eukaryotic and Plant vs Animal cells, and the distinct duties of every organelle: Plasma Membrane, Cell Wall, Nucleus, Endoplasmic Reticulum, Golgi Apparatus, Lysosomes, Mitochondria (ATP), Plastids, and Vacuoles.",
    learningObjectives: [
      "Trace cell discovery milestones (Hooke, Leeuwenhoek, Robert Brown, Schleiden, Schwann, Virchow).",
      "Contrast Diffusion vs Osmosis and predict cell swelling/shrinking in Hypotonic, Isotonic, and Hypertonic solutions.",
      "Compare Prokaryotic (no nuclear membrane) vs Eukaryotic and Plant vs Animal cells.",
      "Explain functions of ER, Golgi, Lysosomes ('suicide bags'), Mitochondria ('powerhouse'), Plastids, Vacuoles, and Mitosis vs Meiosis."
    ],
    topics: [
      {
        id: "c9s5-t1",
        title: "1. Discovery, Plasma Membrane, Osmosis & Cell Wall",
        subtopics: ["Cell Theory", "Selectively Permeable Membrane", "Hypotonic/Isotonic/Hypertonic", "Plasmolysis"],
        content: "Hooke saw dead cork walls (1665); Leeuwenhoek saw live pond cells (1674); Robert Brown discovered Nucleus (1831); Schleiden & Schwann stated all plants/animals comprise cells; Rudolf Virchow added <em>'Omnis cellula e cellula'</em> (cells arise from pre-existing cells).<br><br><strong>Osmosis:</strong> Movement of water molecules from high water concentration to low water concentration across a <strong>selectively permeable membrane</strong>:<br>• <em>Hypotonic (more water outside):</em> Water enters → Animal RBCs swell/burst; Plant cell builds stiff turgor pushing cellulose wall without bursting!<br>• <em>Isotonic (equal concentration):</em> Equal inflow/outflow → cell size unchanged.<br>• <em>Hypertonic (concentrated salt/sugar outside):</em> Water exits → cell shrinks; living plant cytoplasm pulls away from cell wall (<strong>Plasmolysis</strong>)."
      },
      {
        id: "c9s5-t2",
        title: "2. Nucleus, Prokaryotes vs Eukaryotes & Cytoplasmic Organelles",
        subtopics: ["Nucleoid vs True Nucleus", "RER vs SER", "Golgi & Lysosomes", "Mitochondria & Plastids", "Vacuoles & Cell Division"],
        content: "• <strong>Prokaryotes (Bacteria):</strong> Primitive, single circular chromosome inside undefined <strong>nucleoid</strong> (lacks nuclear membrane), no membrane-bound organelles, small 70S ribosomes. <strong>Eukaryotes:</strong> True membrane-bound nucleus & organelles.<br>• <strong>ER:</strong> <em>Rough ER (RER)</em> wears ribosomes synthesizing proteins; <em>Smooth ER (SER)</em> synthesizes lipids and detoxifies poisons/drugs in vertebrate liver cells (<em>membrane biogenesis</em>).<br>• <strong>Golgi Apparatus (Camillo Golgi):</strong> Packages, modifies, and dispatches ER molecules + forms Lysosomes.<br>• <strong>Lysosomes:</strong> 'Suicide bags' packed with strong digestive enzymes digesting worn-out organelles or bursting if the cell gets irreparably damaged.<br>• <strong>Mitochondria:</strong> 'Powerhouse of the cell' making <strong>ATP</strong>; deep inner cristae folds boost respiration area; carry <strong>own DNA & ribosomes</strong> (semi-autonomous)!<br>• <strong>Plastids (Plants only):</strong> Chloroplasts (chlorophyll photosynthesis + own DNA/ribosomes), Chromoplasts (flower/fruit colours), Leucoplasts (starch/oil storage).<br>• <strong>Vacuoles:</strong> Huge central vacuole (50–90% plant cell volume!) stores cell sap giving turgidity.<br>• <strong>Cell Division:</strong> <em>Mitosis</em> creates 2 identical diploid cells for growth/repair; <em>Meiosis</em> creates 4 haploid gametes."
      }
    ],
    keyDefinitions: [
      { term: "Osmosis", definition: "Net diffusion of water across a selectively permeable membrane toward higher solute concentration." },
      { term: "Plasmolysis", definition: "Shrinkage of living plant cytoplasm away from its cell wall when water exits in hypertonic solution." },
      { term: "Nucleoid", definition: "Undefined cytoplasmic region containing naked DNA in prokaryotic bacteria lacking a nuclear envelope." },
      { term: "ATP (Adenosine Triphosphate)", definition: "Universal cellular energy currency synthesized inside mitochondria." }
    ],
    visualAids: [
      {
        title: "Plant Cell vs Animal Cell Comparison",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Feature</th><th>Plant Cell</th><th>Animal Cell</th></tr></thead><tbody><tr><td>Cell Wall</td><td>Present (Cellulose)</td><td>Absent</td></tr><tr><td>Plastids / Chloroplasts</td><td>Present</td><td>Absent</td></tr><tr><td>Vacuoles</td><td>Single huge central (50–90% volume)</td><td>Small, temporary, or absent</td></tr><tr><td>Centrosome / Centrioles</td><td>Absent (except lower plants)</td><td>Present</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Mitochondria and Plastids (Chloroplasts) are the TWO semi-autonomous organelles possessing their OWN DNA and ribosomes!",
      "Plant cells withstand extreme hypotonic water intake without bursting solely because of rigid cellulose Cell Walls.",
      "Endocytosis (engulfing food via flexible plasma membrane in Amoeba) occurs ONLY because membrane has lipids & proteins—impossible across stiff cell walls."
    ],
    commonMistakes: [
      { mistake: "Saying vacuoles have no role besides empty storage.", correction: "In mature plants, cell sap inside the central vacuole provides essential mechanical turgidity and rigidity!" },
      { mistake: "Confusing Mitosis and Meiosis gamete counts.", correction: "Mitosis = 2 identical daughter cells (2n); Meiosis = 4 haploid cells (n) with half chromosomes." }
    ],
    summary: "Cells are life's universal building blocks bounded by selectively permeable plasma membranes obeying osmosis and plasmolysis. Prokaryotic bacteria house naked nucleoids without membrane organelles, whereas eukaryotic plant and animal cells specialize via ER membrane biogenesis, Golgi packaging, lysosomal digestion, ATP-generating mitochondria, photosynthetic chloroplasts, vacuoles, and mitotic/meiotic division.",
    quickRevision: [
      "Robert Hooke (1665) cork; Robert Brown (1831) nucleus; Virchow (1855) pre-existing cells.",
      "Semi-autonomous (own DNA + ribosomes): Mitochondria & Plastids.",
      "Suicide bags = Lysosomes; Powerhouse = Mitochondria; Protein factory = Ribosomes.",
      "Cell wall = Cellulose (plants)."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Who discovered cells and how? Who discovered the nucleus?", a: "Robert Hooke discovered dead cork cells in 1665 using a self-designed microscope; Robert Brown discovered the nucleus in 1831.", marks: 2 },
        { q: "Why is the plasma membrane called a selectively permeable membrane?", a: "It allows water and essential small molecules to cross freely while blocking unwanted harmful molecules.", marks: 2 },
        { q: "How do substances like CO₂ and water move into and out of cells?", a: "CO₂ moves by simple diffusion down its concentration gradient; water moves by osmosis across the selectively permeable plasma membrane.", marks: 2 },
        { q: "What happens when red blood cells and Rheo leaf cells are placed separately in very dilute hypotonic water?", a: "RBCs absorb water by osmosis, swell, and eventually burst (lack cell wall). Rheo plant cells swell against rigid cellulose cell walls creating turgor pressure without bursting.", marks: 3 },
        { q: "What happens when a living plant cell is placed in concentrated hypertonic salt water?", a: "Water exits out of cell by exosmosis; cytoplasm shrinks pulling plasma membrane away from cell wall (Plasmolysis).", marks: 2 },
        { q: "Distinguish between Prokaryotic and Eukaryotic cells (3 points).", a: "Prokaryotes: small (1-10 µm), undefined nucleoid without nuclear membrane, no membrane-bound organelles (bacteria). Eukaryotes: larger (5-100 µm), true membrane-bound nucleus, abundant membrane organelles.", marks: 3 },
        { q: "Name the two organelles that contain their own genetic material (DNA) and ribosomes.", a: "Mitochondria and Plastids (Chloroplasts).", marks: 2 },
        { q: "Why are lysosomes known as 'suicide bags' of the cell?", a: "When a cell gets damaged or metabolism breaks down, lysosomes may burst releasing strong hydrolytic enzymes that digest the cell itself.", marks: 2 },
        { q: "Where are proteins synthesized inside the cell, and how do RER and SER differ?", a: "Proteins synthesize on Ribosomes (attached to Rough ER). Smooth ER lacks ribosomes and manufactures fats/lipids while detoxifying poisons/drugs in vertebrate liver.", marks: 3 },
        { q: "What is membrane biogenesis?", a: "Building of new plasma membrane using proteins made by Rough ER and lipids manufactured by Smooth ER.", marks: 2 },
        { q: "Why are mitochondria called the powerhouse of the cell?", a: "They oxidize cellular nutrients to synthesize ATP molecules—energy currency driving mechanical and chemical cellular work.", marks: 2 },
        { q: "How does inner membrane folding (cristae) inside mitochondria improve efficiency?", a: "Deep folds multiply surface area available for ATP-generating chemical reactions.", marks: 2 },
        { q: "Name three types of plastids and state their roles.", a: "Chloroplasts (chlorophyll photosynthesis), Chromoplasts (yellow/orange pigments attracting pollinators in flowers/fruits), Leucoplasts (colourless storage of starch, oils, proteins).", marks: 3 },
        { q: "How does Amoeba obtain its food? Name the process.", a: "Endocytosis—plasma membrane flexibility wraps around food particles engulfing them into a food vacuole.", marks: 2 },
        { q: "State two functions of vacuoles in plant cells vs Amoeba.", a: "In plants, huge central vacuoles maintain turgidity/rigidity and store amino acids, sugars, organic acids. In Amoeba, food vacuoles digest prey and contractile vacuoles expel excess water.", marks: 3 },
        { q: "List three differences between Plant and Animal cells.", a: "Plants have cellulose cell walls, plastids/chloroplasts, and large central vacuoles; Animals lack cell walls/plastids and possess centrioles.", marks: 3 },
        { q: "What would happen to a cell's life if its Golgi apparatus were removed?", a: "Proteins/lipids from ER wouldn't be packaged, modified, or dispatched; complex sugars wouldn't form; and lysosomes would cease forming.", marks: 3 },
        { q: "What is a boiled potato osmosis experiment proving?", a: "Fresh peeled potato cups show endosmosis into sugar-filled cavities, whereas boiled potato cells are dead and lose selective permeability—proving osmosis requires living membranes.", marks: 3 },
        { q: "Distinguish between Mitosis and Meiosis.", a: "Mitosis creates 2 genetically identical daughter cells preserving chromosome count (growth/repair); Meiosis executes two divisions making 4 gametes with halved chromosome numbers.", marks: 3 },
        { q: "[NTSE PYQ] Which organelle plays crucial role in detoxifying drugs and poisons in liver cells?", a: "Smooth Endoplasmic Reticulum (SER).", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Dried raisins soaked in plain water swell, then shrink if shifted to concentrated sugar water. Name both processes.", a: "Endosmosis (water enters raisins) followed by Exosmosis (water exits in hypertonic sugar syrup).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Why are viruses neither strictly prokaryotic nor living outside a host?", a: "Viruses lack cellular membranes and metabolic machinery, behaving inertly until hijacking a living host cell.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Cell wall of Fungi vs Plants is composed of:", a: "Fungi: Chitin; Plants: Cellulose.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Shrinkage of protoplasm in plant cell away from cell wall is called:", a: "Plasmolysis.", marks: 1, tag: "NTSE PYQ" },
        { q: "If a deshelled egg is dropped into pure water vs concentrated salt solution, what occurs?", a: "Swells in pure water (endosmosis); shrinks in salty brine (exosmosis).", marks: 2 }
      ],
      mcqs: [
        { q: "Who coined the term 'Cell' in 1665 while observing cork?", options: ["Leeuwenhoek", "Robert Hooke", "Robert Brown", "Virchow"], ans: 1, explanation: "Hooke saw box-like dead cork compartments." },
        { q: "Which organelle is called the 'Suicide Bag' of the cell?", options: ["Mitochondria", "Golgi body", "Lysosome", "Ribosome"], ans: 2, explanation: "Contains potent autolytic digestive enzymes." },
        { q: "Mitochondria and Plastids are unique because both possess:", options: ["Cellulose walls", "Their own DNA and ribosomes", "Contractile vacuoles", "Cilia"], ans: 1, explanation: "Semi-autonomous organelles capable of making some own proteins." },
        { q: "Undefined nuclear region of a bacterial prokaryotic cell is called:", options: ["Nucleolus", "Nucleoid", "Centrosome", "Plastid"], ans: 1, explanation: "Lacks enclosing double nuclear membrane." },
        { q: "[NTSE PYQ] Lipid synthesis & drug detoxification inside animal liver cells happens in:", options: ["Rough ER", "Smooth ER", "Golgi apparatus", "Lysosomes"], ans: 1, explanation: "SER synthesizes lipids and detoxifies toxins." },
        { q: "Plant cell walls are composed primarily of:", options: ["Chitin", "Peptidoglycan", "Cellulose", "Starch"], ans: 2, explanation: "Rigid fibrous cellulose polysaccharide." },
        { q: "ATP, the energy currency of life, is produced mainly in:", options: ["Ribosomes", "Mitochondria", "Nucleus", "Vacuoles"], ans: 1, explanation: "Cellular aerobic respiration generates ATP." },
        { q: "Plastid responsible for storing starch, oils, and protein granules is:", options: ["Chloroplast", "Chromoplast", "Leucoplast", "Tonoplast"], ans: 2, explanation: "Leucoplasts are colourless storage organelles." },
        { q: "Cell shrinks when placed inside a:", options: ["Hypotonic solution", "Isotonic solution", "Hypertonic solution", "Pure distilled water"], ans: 2, explanation: "Higher external solute pulls water out via exosmosis." },
        { q: "[NTSE PYQ] 'Omnis cellula e cellula' (all cells arise from pre-existing cells) was stated by:", options: ["Schleiden", "Schwann", "Rudolf Virchow", "Purkinje"], ans: 2, explanation: "Virchow expanded Cell Theory in 1855." },
        { q: "Process by which Amoeba engulfs food via flexible plasma membrane is:", options: ["Plasmolysis", "Endocytosis", "Diffusion", "Transpiration"], ans: 1, explanation: "Membrane folds around food particle." },
        { q: "Chromosomes inside nucleus are composed of DNA and:", options: ["Lipids", "Proteins", "Cellulose", "Starch"], ans: 1, explanation: "Chromatin threads mix DNA and histone proteins." },
        { q: "Lysosomes are manufactured inside the cell by:", options: ["Mitochondria", "Golgi apparatus", "Centrioles", "Nucleolus"], ans: 1, explanation: "Golgi packages hydrolytic enzymes into lysosomes." },
        { q: "Percentage of plant cell volume occupied by central vacuole can reach:", options: ["5–10%", "15%", "50–90%", "1%"], ans: 2, explanation: "Mature plant cells hold massive sap vacuoles." },
        { q: "Number of daughter cells formed after Meiosis vs Mitosis respectively:", options: ["2 and 4", "4 and 2", "2 and 2", "4 and 4"], ans: 1, explanation: "Meiosis makes 4 haploid gametes; Mitosis makes 2 identical diploid cells." },
        { q: "[NTSE PYQ] Organelle visible WITHOUT membrane boundary in BOTH prokaryotes and eukaryotes:", options: ["Mitochondria", "Golgi", "Ribosome", "Lysosome"], ans: 2, explanation: "Naked RNA-protein protein factories." },
        { q: "Who coined the fluid term 'Protoplasm' in 1839?", options: ["Hooke", "Purkinje", "Brown", "Schwann"], ans: 1, explanation: "J.E. Purkinje named living substance protoplasm." },
        { q: "Inner folds inside mitochondria increasing surface area are called:", options: ["Cisternae", "Cristae", "Thylakoids", "Villi"], ans: 1, explanation: "Cristae maximize ATP synthase area." },
        { q: "Red blood cell placed in pure distilled water will:", options: ["Shrink", "Stay same", "Swell and burst", "Divide"], ans: 2, explanation: "Animal cells lack rigid cell walls resisting hypotonic burst." },
        { q: "Rough Endoplasmic Reticulum looks rough under microscope because of:", options: ["Lysosomes", "Ribosomes", "Starch", "Cristae"], ans: 1, explanation: "Studded with protein-making ribosomes." },
        { q: "Longest cell inside the human body is:", options: ["RBC", "Skin epithelial cell", "Nerve cell (Neuron)", "Muscle fibre"], ans: 2, explanation: "Neurons reach up to ~1 metre long." },
        { q: "If nuclear DNA is coiled loosely before division, it is called:", options: ["Chromosome", "Chromatin network", "Nucleoid", "Centromere"], ans: 1, explanation: "Entangled chromatin condenses into chromosomes during division." },
        { q: "Who first observed free-living cells in pond water (1674)?", options: ["Hooke", "Leeuwenhoek", "Brown", "Virchow"], ans: 1, explanation: "Improved microscope lenses revealed swimming pond microbes." },
        { q: "A plant cell becomes plasmolyzed when dipped in:", options: ["Tap water", "Distilled water", "Concentrated salt solution", "Isotonic saline"], ans: 2, explanation: "Hypertonic medium withdraws protoplasm water." },
        { q: "[NTSE PYQ] Plasma membrane is composed chiefly of:", options: ["Cellulose & chitin", "Lipids and proteins", "Starch & glucose", "DNA & RNA"], ans: 1, explanation: "Fluid phospholipid bilayer embedded with proteins." }
      ]
    }
  },

  "c9-sci_ch6": {
    chapterNum: 6,
    title: "Tissues (Plant & Animal)",
    subject: "Science (Code 086)",
    className: "Class 9",
    textbook: "NCERT Science - Class IX (CBSE 2026–27)",
    introduction: "A single-celled Amoeba handles eating, breathing, moving, and excretion inside one cell. Inside an oak tree or a human athlete, millions of specialized cells cooperate by organizing into <strong>Tissues</strong>—clusters of similar-origin cells performing unified functions (Division of Labour)!<br><br>Because plants stay rooted statically while animals roam actively chasing food and mates, their tissues evolved fundamentally differently. This chapter maps every plant tissue (Meristematic, Parenchyma/Collenchyma/Sclerenchyma, Epidermis, Xylem & Phloem) and animal tissue (Epithelial, Connective, Muscular, Nervous).",
    learningObjectives: [
      "Explain why plant tissues contain abundant dead supportive cells while animal tissues stay predominantly living.",
      "Classify Meristematic zones (Apical, Lateral/Cambium, Intercalary) driving plant height, girth, and nodal regrowth.",
      "Compare Simple Permanent (Parenchyma, Collenchyma, Sclerenchyma) and Complex Vascular (Xylem, Phloem) tissues.",
      "Classify Animal Epithelial, Connective (Blood, Bone, Cartilage, Ligament, Tendon, Areolar, Adipose), Muscular (Striated, Smooth, Cardiac), and Nervous tissues."
    ],
    topics: [
      {
        id: "c9s6-t1",
        title: "1. Plant Tissues: Meristematic & Permanent Tissues",
        subtopics: ["Apical, Lateral, Intercalary Meristem", "Parenchyma, Chlorenchyma, Aerenchyma", "Collenchyma vs Sclerenchyma", "Xylem & Phloem Elements"],
        content: "• <strong>Meristematic Tissue:</strong> Actively dividing cells with dense cytoplasm, prominent nuclei, and NO vacuoles.<br>  - <em>Apical:</em> Shoot/root tips increasing length.<br>  - <em>Lateral (Cambium):</em> Stem sides increasing girth/thickness.<br>  - <em>Intercalary:</em> Leaf bases/internodes regrowing grazed grasses.<br>• <strong>Simple Permanent:</strong><br>  - <em>Parenchyma:</em> Living, thin-walled, large spaces; stores food. <strong>Chlorenchyma</strong> holds chlorophyll; aquatic <strong>Aerenchyma</strong> holds air cavities giving buoyancy.<br>  - <em>Collenchyma:</em> Living, thickened corners; grants mechanical <strong>flexibility</strong> allowing stems/tendrils to bend without snapping.<br>  - <em>Sclerenchyma:</em> <strong>Dead</strong>, thick lignified walls, zero internal space; forms coconut husk and seed coats.<br>• <strong>Complex Permanent:</strong> <em>Xylem</em> (Tracheids, Vessels, Xylem Parenchyma, Fibres — mostly dead, water upward) vs <em>Phloem</em> (Sieve tubes, Companion cells, Phloem Parenchyma, Phloem Fibres [only dead part!] — food bidirectional)."
      },
      {
        id: "c9s6-t2",
        title: "2. Animal Tissues: Epithelial, Connective, Muscular & Nervous",
        subtopics: ["Squamous, Cuboidal, Columnar, Ciliated", "Blood, Bone, Cartilage, Ligament vs Tendon", "Skeletal, Smooth, Cardiac Muscles", "Neuron Impulse"],
        content: "• <strong>Epithelial (Protective lining):</strong> Tightly packed sheets with minimal cement. Simple squamous (lung alveoli, blood vessels), Stratified squamous (skin), Columnar/Ciliated (respiratory tract sweeping mucus!), Cuboidal (kidney tubules, salivary ducts).<br>• <strong>Connective:</strong> Cells spaced loosely in matrix: <em>Blood</em> (fluid plasma + RBC/WBC/platelets), <em>Bone</em> (hard Ca/P matrix), <em>Cartilage</em> (flexible protein-sugar chondrin smoothing joints/ear pinna), <strong>Ligament</strong> (Bone-to-Bone, very elastic, little matrix) vs <strong>Tendon</strong> (Muscle-to-Bone, tough fibrous, limited flexibility), <em>Areolar</em> (fills organ spaces), <em>Adipose</em> (fat storage insulator under skin).<br>• <strong>Muscular:</strong> <em>Striated/Skeletal</em> (cylindrical, multinucleate, voluntary stripes); <em>Smooth</em> (spindle-shaped, uninucleate, unstriated, involuntary iris/intestine); <em>Cardiac</em> (cylindrical branched, uninucleate, striated, involuntary tireless heart!).<br>• <strong>Nervous Tissue:</strong> Neurons transmit rapid electrical impulses across dendrites → cell body → axon."
      }
    ],
    keyDefinitions: [
      { term: "Tissue", definition: "Group of structurally similar cells sharing common origin to execute a specific specialized function." },
      { term: "Differentiation", definition: "Process where meristematic cells take permanent shape, size, and specialized function." },
      { term: "Ligament vs Tendon", definition: "Ligament joins Bone to Bone (high elasticity); Tendon joins Muscle to Bone (high tensile strength)." }
    ],
    visualAids: [
      {
        title: "Three Types of Muscular Tissue",
        type: "Comparison Table",
        html: `<table class="notes-data-table"><thead><tr><th>Trait</th><th>Striated (Skeletal)</th><th>Smooth (Unstriated)</th><th>Cardiac</th></tr></thead><tbody><tr><td>Shape</td><td>Long cylindrical unbranched</td><td>Spindle (pointed ends)</td><td>Cylindrical & branched</td></tr><tr><td>Nuclei</td><td>Multinucleate (peripheral)</td><td>Uninucleate</td><td>Uninucleate (central)</td></tr><tr><td>Control</td><td>Voluntary</td><td>Involuntary</td><td>Involuntary (rhythmic)</td></tr><tr><td>Example Location</td><td>Limbs, biceps</td><td>Iris of eye, ureters, bronchi</td><td>Walls of Heart ONLY</td></tr></tbody></table>`
      }
    ],
    importantPoints: [
      "Meristematic cells lack vacuoles because they actively divide and do not store permanent reserves.",
      "Suberin makes bark cork impervious to gases and water; Cutin coats desert epidermis reducing water loss.",
      "Only living part of Xylem = Xylem parenchyma; Only DEAD part of Phloem = Phloem fibres!",
      "Cardiac muscle is striated YET involuntary and branched, working nonstop without fatigue."
    ],
    commonMistakes: [
      { mistake: "Swapping Ligament and Tendon connections.", correction: "Remember B-L-B (Bone–Ligament–Bone) and M-T-B (Muscle–Tendon–Bone)." },
      { mistake: "Thinking Smooth muscles have striations.", correction: "Spindle-shaped smooth muscles show NO light/dark bands (unstriated)." }
    ],
    summary: "Multicellular plants and animals achieve efficiency through specialized tissues. Fixed plants balance localized growth (apical/lateral/intercalary meristems) with parenchymal storage, collenchymal flexibility, lignified dead sclerenchyma, and xylem/phloem plumbing. Mobile animals rely on protective epithelia, diverse matrix connective tissues (blood, bone, ligaments, tendons, adipose), striated/smooth/cardiac muscles, and fast-signalling neurons.",
    quickRevision: [
      "Meristem = NO vacuoles | Coconut husk = Sclerenchyma (lignin).",
      "Tendon: Muscle–Bone | Ligament: Bone–Bone.",
      "Phloem's only dead cell = Phloem fibres | Xylem's only living cell = Xylem parenchyma.",
      "Cardiac muscle = Branched + Striated + Uninucleate + Involuntary."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "What is a tissue? Why do plants and animals need different tissue designs?", a: "Group of similar cells performing a common job. Stationary plants need dead supportive tissue and localized growing meristems; mobile animals spend far more energy and rely on mostly living organs across whole-body uniform growth.", marks: 3 },
        { q: "Why do meristematic cells lack vacuoles?", a: "They divide rapidly with dense active cytoplasm and have no need to store permanent cell sap/wastes, which would obstruct mitosis.", marks: 2 },
        { q: "Name the three meristems and state their locations and functions.", a: "Apical (root/shoot tips → elongates height); Lateral/Cambium (stem sides → thickens girth); Intercalary (node/leaf bases → regrows grass/bamboo).", marks: 3 },
        { q: "Compare Parenchyma, Collenchyma, and Sclerenchyma in cell wall, living status, and function.", a: "Parenchyma: thin-walled living (stores food; photosynthesis in chlorenchyma, floatation in aerenchyma). Collenchyma: corner-thickened living (flexible support). Sclerenchyma: thick lignified dead cells (rigid strength, coconut husk).", marks: 4 },
        { q: "How does cork act as a protective tissue in older trees?", a: "Outer secondary meristem layers die, pack tightly without spaces, and coat walls with waterproof gas-impervious chemical Suberin.", marks: 2 },
        { q: "Why is epidermis thicker with waxy cutin in desert plants?", a: "Waxy waterproof cutin shields leaves from microbial entry and drastically cuts water loss via transpiration.", marks: 2 },
        { q: "Name all four cell elements of Xylem and Phloem and identify living vs dead ones.", a: "Xylem: Tracheids, Vessels, Xylem fibres (all dead) + Xylem parenchyma (living). Phloem: Sieve tubes, Companion cells, Phloem parenchyma (all living) + Phloem fibres (dead).", marks: 4 },
        { q: "Distinguish between Ligament and Tendon.", a: "Ligament connects bone to bone, very elastic with minimal matrix; Tendon connects muscle to bone, strong fibrous cord with limited flexibility.", marks: 2 },
        { q: "Compare Bone and Cartilage.", a: "Bone: hard rigid matrix rich in Calcium and Phosphorus compounds forming skeleton; Cartilage: flexible solid protein-sugar matrix smoothing joint surfaces, nose tip, ear pinna, and trachea.", marks: 3 },
        { q: "Compare Striated, Smooth, and Cardiac muscle tissues on structure, nuclei, and control.", a: "Striated: cylindrical, multinucleate, banded, voluntary; Smooth: spindle, uninucleate, unbanded, involuntary (gut/iris); Cardiac: cylindrical branched, uninucleate, banded, involuntary (heart).", marks: 4 },
        { q: "Where is Ciliated Columnar Epithelium found and what is its role?", a: "Lining respiratory tract trachea/bronchi; hair-like cilia beat forward sweeping trapped mucus and dust outward.", marks: 2 },
        { q: "State locations and functions of Areolar and Adipose connective tissues.", a: "Areolar sits between skin and muscles filling organ gaps and aiding tissue repair; Adipose stores fat globules beneath skin and around internal organs acting as thermal insulator.", marks: 3 },
        { q: "Why is Blood classified as a connective tissue?", a: "It connects every distant organ—transporting gases, nutrients, hormones, and wastes across fluid plasma matrix embedded with RBC, WBC, and platelets.", marks: 2 },
        { q: "What are stomata and guard cells?", a: "Tiny epidermal pores flanked by two kidney-shaped guard cells controlling CO₂/O₂ exchange and water vapour transpiration.", marks: 2 },
        { q: "Why do water hyacinths float effortlessly on pond surfaces?", a: "Aquatic parenchyma modifies into Aerenchyma holding vast air pockets providing buoyancy.", marks: 2 },
        { q: "How does stratified squamous epithelium protect skin better than simple squamous?", a: "Arranged in stacked multi-layers resisting mechanical wear and tear.", marks: 2 },
        { q: "Name tissue responsible for (a) lining mouth, (b) moving food down oesophagus, (c) brain impulse conduction, (d) coconut husk.", a: "(a) Simple squamous epithelium, (b) Smooth muscle, (c) Nervous tissue, (d) Sclerenchyma.", marks: 2 },
        { q: "What is Differentiation in plant growth?", a: "Permanent specialization process transforming dividing meristematic cells into fixed shapes and tasks.", marks: 1 },
        { q: "Why do athletes suffer sprains when twisting ankles awkwardly?", a: "Overstretching elastic bone-to-bone Ligaments tears fibrous connections at joints.", marks: 2 },
        { q: "[NTSE PYQ] Which meristem regenerates lawn grass leaves quickly after mowing or grazing?", a: "Intercalary meristem located near leaf bases and nodes.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Companion cells in plants are closely associated functionally with:", a: "Sieve tubes inside Phloem (regulating sucrose translocation since mature sieve cells lose nuclei).", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Matrix of Bone is hard due to salts of Calcium and Phosphorus, whereas Blood matrix is fluid called:", a: "Plasma.", marks: 1, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Why are cardiac muscle cells immune to fatigue throughout a 90-year lifespan?", a: "Abundant mitochondria supply continuous aerobic ATP and rhythmic resting intervals between beats prevent lactic cramping.", marks: 2, tag: "NTSE PYQ" },
        { q: "[NTSE PYQ] Which plant tissue gives flexibility to young climbing tendrils without snapping?", a: "Collenchyma (irregularly corner-thickened with pectin/cellulose).", marks: 1, tag: "NTSE PYQ" },
        { q: "What forms the hard protective outer covering of nuts and walnut shells?", a: "Sclerenchyma sclereids (stone cells).", marks: 1 }
      ],
      mcqs: [
        { q: "Which plant tissue makes up the hard fibrous husk of a coconut?", options: ["Parenchyma", "Collenchyma", "Sclerenchyma", "Aerenchyma"], ans: 2, explanation: "Dead lignified sclerenchyma provides rigid armour." },
        { q: "Girth (width/thickness) of a tree trunk increases due to:", options: ["Apical meristem", "Lateral meristem (Cambium)", "Intercalary meristem", "Parenchyma"], ans: 1, explanation: "Lateral meristem adds secondary concentric layers." },
        { q: "Connective tissue joining Bone to Bone is:", options: ["Tendon", "Ligament", "Areolar", "Cartilage"], ans: 1, explanation: "B-L-B: Bone–Ligament–Bone." },
        { q: "Connective tissue joining Muscle to Bone is:", options: ["Ligament", "Tendon", "Adipose", "Bone"], ans: 1, explanation: "M-T-B: Muscle–Tendon–Bone." },
        { q: "[NTSE PYQ] Which tissue lacks vacuoles completely?", options: ["Parenchyma", "Meristematic tissue", "Collenchyma", "Epidermis"], ans: 1, explanation: "Actively dividing meristems hold zero sap vacuoles." },
        { q: "Muscle tissue present exclusively inside the walls of the heart is:", options: ["Striated", "Smooth", "Cardiac", "Tendon"], ans: 2, explanation: "Branched, uninucleate, striated yet involuntary." },
        { q: "Flexibility in bending plant stems without breaking comes from:", options: ["Sclerenchyma", "Collenchyma", "Xylem", "Cork"], ans: 1, explanation: "Living corner-thickened collenchyma bends smoothly." },
        { q: "Waterproof chemical deposited in mature tree bark cork walls is:", options: ["Lignin", "Cutin", "Suberin", "Chitin"], ans: 2, explanation: "Suberin seals cork against water and air." },
        { q: "Aquatic plants float in water thanks to:", options: ["Chlorenchyma", "Aerenchyma", "Sclerenchyma", "Cambium"], ans: 1, explanation: "Air-filled parenchyma chambers confer buoyancy." },
        { q: "Only DEAD cellular element within Phloem is:", options: ["Sieve tubes", "Companion cells", "Phloem parenchyma", "Phloem fibres"], ans: 3, explanation: "Sclerenchymatous phloem fibres provide mechanical support." },
        { q: "[NTSE PYQ] Only LIVING cellular element inside Xylem tissue is:", options: ["Tracheids", "Vessels", "Xylem fibres", "Xylem parenchyma"], ans: 3, explanation: "Stores food and aids lateral water conduction." },
        { q: "Tissue lining kidney tubules and salivary gland ducts is:", options: ["Squamous", "Cuboidal epithelium", "Ciliated columnar", "Stratified"], ans: 1, explanation: "Cube-shaped cells provide secretion & absorption strength." },
        { q: "Tissue sweeping mucus outward along our windpipe trachea is:", options: ["Squamous", "Ciliated columnar epithelium", "Areolar", "Cardiac"], ans: 1, explanation: "Beating cilia propel dust-trapping mucus upward." },
        { q: "Fat-storing subcutaneous insulator tissue is:", options: ["Areolar", "Adipose", "Cartilage", "Ligament"], ans: 1, explanation: "Adipocytes store lipid droplets." },
        { q: "Spindle-shaped, uninucleate, involuntary muscle cells belong to:", options: ["Biceps", "Heart", "Smooth muscle (iris/intestine)", "Tongue"], ans: 2, explanation: "Unstriated visceral muscles." },
        { q: "Waxy waterproof coating on desert plant leaves is:", options: ["Suberin", "Cutin", "Lignin", "Pectin"], ans: 1, explanation: "Cuticle layer reduces water loss." },
        { q: "[NTSE PYQ] Cell wall thickening inside Sclerenchyma consists of:", options: ["Cellulose only", "Pectin", "Lignin", "Suberin"], ans: 2, explanation: "Hard cement-like lignin polymerizes wall layers." },
        { q: "Which is a fluid connective tissue?", options: ["Lymph / Blood", "Cartilage", "Bone", "Tendon"], ans: 0, explanation: "Plasma fluid matrix carries mobile cells." },
        { q: "Growth of sugarcane internode length recovers via:", options: ["Apical meristem", "Intercalary meristem", "Lateral meristem", "Phellogen"], ans: 1, explanation: "Positioned at nodes/leaf bases." },
        { q: "Cartilage protein-sugar matrix softens joints and shapes:", options: ["Femur thigh bone", "Outer ear pinna & nose tip", "Heart valves", "Tooth enamel"], ans: 1, explanation: "Flexible ear & nose cartilage bends easily." },
        { q: "Voluntary movement of arms and legs relies on:", options: ["Smooth muscle", "Cardiac muscle", "Striated skeletal muscle", "Adipose"], ans: 2, explanation: "Multinucleate striped voluntary fibres." },
        { q: "Skin epidermis resists daily friction using:", options: ["Simple squamous", "Stratified squamous epithelium", "Aerenchyma", "Collenchyma"], ans: 1, explanation: "Layered protective epithelial sheets." },
        { q: "Chemical cementing cells of Sclerenchyma acts like natural cement. Name it:", options: ["Cutin", "Lignin", "Suberin", "Cellulose"], ans: 1, explanation: "Lignin imparts rock-hard rigidity." },
        { q: "[NTSE PYQ] Maximum length of an animal cell belongs to:", options: ["Osteocyte", "Neuron (Nerve cell)", "Chondrocyte", "Smooth muscle"], ans: 1, explanation: "Sciatic nerve axons extend up to ~1 metre." },
        { q: "Which plant tissue carries photosynthetic chloroplasts directly?", options: ["Sclerenchyma", "Chlorenchyma", "Cork", "Xylem vessels"], ans: 1, explanation: "Chloroplast-bearing parenchyma." }
      ]
    }
  }
};
