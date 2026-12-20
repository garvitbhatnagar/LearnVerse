// Class 10 Mathematics (Code 041) — Chapters 11 to 14
module.exports = {
  "c10-math_ch11": {
    chapterNum: 11,
    title: "Areas Related to Circles",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Pizza slices, windshield wipers, brooch designs, and umbrella ribs all slice circles into curved wedges and arched segments! Knowing exact arc lengths, sector areas, and segment areas saves material and computes radial coverage accurately.<br><br>This chapter covers central angle θ formulas for <strong>Length of an Arc</strong>, <strong>Area of Minor/Major Sector</strong>, and <strong>Area of Minor/Major Segment</strong> (Sector Area minus Triangle Area), including clock-hand sweeps and horse-grazing rope problems.",
    learningObjectives: [
      "Compute Length of an Arc: (θ/360°) × 2πr and Area of a Sector: (θ/360°) × πr².",
      "Compute Minor Segment Area = Sector Area - Triangle Area (and ½r² sin θ for 60°/90°/120°).",
      "Solve clock-minute hand sweeps (6°/minute) and Major Sector/Segment complements (πr² - Minor)."
    ],
    topics: [
      {
        id: "c10m11-t1",
        title: "1. Arc Length, Sector Area & Segment Area Formulas",
        subtopics: ["Arc Length", "Minor & Major Sector", "Minor & Major Segment", "Clock Hand Angle Rate"],
        content: "For a circle of radius <code>r</code> and central sector angle <code>θ</code>:<br>• <strong>Length of Arc AB:</strong> <code>l = (θ / 360°) × 2πr</code><br>• <strong>Area of Minor Sector:</strong> <code>(θ / 360°) × πr² = ½ × l × r</code><br>• <strong>Area of Major Sector:</strong> <code>πr² - Area(Minor Sector)</code> OR <code>((360° - θ)/360°) × πr²</code>.<br>• <strong>Area of Minor Segment:</strong> <code>Area(Sector OAPB) - Area(ΔOAB)</code>.<br>  - For <code>θ = 90°</code> (Quadrant): <code>Area(Δ) = ½r²</code>.<br>  - For <code>θ = 60°</code> (Equilateral Δ): <code>Area(Δ) = (√3/4)r²</code>.<br>  - For <code>θ = 120°</code>: Drop perpendicular bisecting 120° into 60°–30° triangles → <code>Area(Δ) = (√3/4)r²</code> too!<br>• <strong>Clock Rate:</strong> Minute hand sweeps 360°/60 = <strong>6° per minute</strong>; Hour hand sweeps 30°/60 = 0.5°/min."
      }
    ],
    keyDefinitions: [
      { term: "Sector of a Circle", definition: "Region enclosed between two radii and the intercepted circular arc." },
      { term: "Segment of a Circle", definition: "Region bounded between a chord and its corresponding arc." }
    ],
    formulasAndEquations: [
      { name: "Arc & Sector Formulas", formula: "Arc = (θ/360°)2πr   |   Sector = (θ/360°)πr² = ½ l·r", explanation: "Quadrant has θ = 90° ⇒ Area = ¼ πr².", example: "r=6, θ=60° ⇒ Sector = (1/6)×(22/7)×36 = 132/7 cm²." },
      { name: "Segment Area", formula: "Segment = (θ/360°)πr² - ½ r² sin θ", explanation: "Works neatly for θ=60°, 90°, 120° (sin 120° = √3/2!).", example: "r=10, θ=90° ⇒ ¼(3.14)(100) - 50 = 28.5 cm²." }
    ],
    importantPoints: [
      "Perimeter of a sector = Arc length + 2r (don't forget adding the two straight radii!).",
      "Use π = 22/7 unless π = 3.14 is explicitly instructed.",
      "Every 5 minutes, a clock minute hand sweeps 30°."
    ],
    commonMistakes: [
      { mistake: "Finding Segment Area without subtracting Triangle Area.", correction: "Sector includes the triangle; Segment is ONLY the crust between chord and arc!" },
      { mistake: "Giving only arc length as Perimeter of a sector.", correction: "Add BOTH radii: Perimeter = l + 2r." }
    ],
    summary: "Proportional fractions θ/360° compute exact arc lengths (θ/360° × 2πr) and sectors (θ/360° × πr²), while subtracting central triangle area isolates circular segments across clock sweeps, wipers, and architectural designs.",
    quickRevision: [
      "Arc = (θ/360°)2πr; Sector = (θ/360°)πr².",
      "Segment = Sector - ΔArea.",
      "Minute hand = 6° per minute."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Find area of sector of circle radius 6 cm if angle of sector is 60°.", a: "(60/360) × (22/7) × 36 = 132/7 cm².", marks: 2 },
        { q: "Find area of a quadrant of a circle whose circumference is 22 cm.", a: "2πr = 22 ⇒ r = 7/2 cm. Quadrant = ¼ × (22/7) × (7/2)² = 77/8 cm².", marks: 2 },
        { q: "Length of minute hand of a clock is 14 cm. Find area swept in 5 minutes.", a: "θ = 30°. Area = (30/360) × (22/7) × 196 = 154/3 cm².", marks: 2 },
        { q: "Chord of circle radius 10 cm subtends right angle at centre. Find minor segment and major sector (π=3.14).", a: "Minor sector = 78.5; Δ = 50 ⇒ Minor segment = 28.5 cm². Major sector = 314 - 78.5 = 235.5 cm².", marks: 3 },
        { q: "In circle r = 21 cm, arc subtends 60° at centre. Find arc length, sector area, and segment area.", a: "Arc = 22 cm; Sector = 231 cm²; Segment = 231 - (441√3)/4 cm².", marks: 4 },
        { q: "Chord of circle r = 15 cm subtends 60° at centre. Find minor & major segment areas (π=3.14, √3=1.73).", a: "Minor segment = 117.75 - 97.31 = 20.44 cm²; Major segment = 706.5 - 20.44 = 686.06 cm².", marks: 4 },
        { q: "Chord of circle r = 12 cm subtends 120° at centre. Find segment area (π=3.14, √3=1.73).", a: "Sector = 150.72; Δ = ½×144×(√3/2) = 62.28 ⇒ Segment = 88.44 cm².", marks: 4 },
        { q: "Horse tied to corner of 15 m square grass field with 5 m rope. Find grazing area and increase if rope extends to 10 m.", a: "¼×3.14×25 = 19.625 m²; With 10 m = 78.5 m² ⇒ Increase = 58.875 m².", marks: 3 },
        { q: "Silver wire brooch diameter 35 mm with 5 diameters dividing into 10 sectors. Find wire length and each sector area.", a: "Wire = πd + 5d = 110 + 175 = 285 mm. Sector area = (1/10)πr² = 385/4 mm².", marks: 3 },
        { q: "Umbrella has 8 equally spaced ribs of radius 45 cm (flat circle). Area between 2 consecutive ribs?", a: "θ = 45°. Area = (1/8) × (22/7) × 45² = 22275/28 cm².", marks: 2 },
        { q: "Car has two non-overlapping wipers length 25 cm sweeping 115°. Find total cleaned area per sweep.", a: "2 × (115/360) × (22/7) × 625 = 158125/126 cm².", marks: 3 },
        { q: "Lighthouse spreads red beam at 80° to distance 16.5 km. Find sea area warned (π=3.14).", a: "(80/360) × 3.14 × 16.5² = 189.97 km².", marks: 3 },
        { q: "Round tablecloth radius 28 cm has 6 equal designs along border. Find cost at ₹0.35/cm² (√3=1.7).", a: "6 × [(1/6)πr² - (√3/4)r²] = 2464 - 1999.2 = 464.8 cm² ⇒ ₹162.68.", marks: 4 },
        { q: "Find perimeter of a sector of radius 7 cm and central angle 90°.", a: "Arc = ¼ × 2 × (22/7) × 7 = 11 cm. Perimeter = 11 + 7 + 7 = 25 cm.", marks: 2 },
        { q: "If perimeter of a circle equals its area numerically, find its radius.", a: "2πr = πr² ⇒ r = 2 units.", marks: 1 },
        { q: "Area of sector is 1/12 of area of circle. Find sector angle θ.", a: "360° / 12 = 30°.", marks: 1 },
        { q: "Find area of ring between concentric circles of radii 10 cm and 8 cm.", a: "π(100 - 64) = 36π cm².", marks: 2 },
        { q: "If arc length is 22 cm and r = 14 cm, find sector area without finding θ.", a: "Area = ½ l·r = ½ × 22 × 14 = 154 cm².", marks: 2 },
        { q: "Find angle swept by hour hand in 1 hour.", a: "360° / 12 = 30°.", marks: 1 },
        { q: "Car wheel diameter 80 cm travels at 66 km/h. Revolutions in 10 minutes?", a: "Distance = 11 km = 1,100,000 cm; Circumference = 80π ⇒ 1,100,000 / (80 × 22/7) = 4375 revs.", marks: 4 },
        { q: "Wire bent into circle of area 154 cm² is rebent into square. Find square area.", a: "r=7 ⇒ wire=44 cm ⇒ square side=11 ⇒ Area = 121 cm².", marks: 3 },
        { q: "Find difference between major and minor sector areas if r=7, minor θ=60°.", a: "Major 300° - Minor 60° = 240° ⇒ (2/3) × 154 = 308/3 cm².", marks: 2 },
        { q: "Find area of shaded petal inside 14 cm square if quadrants overlap? (Standard 2πr²/4 - s²).", a: "Standard lens formula: πr²/2 - r².", marks: 2 },
        { q: "Define Minor Arc vs Major Arc.", a: "Minor arc subtends < 180° at centre; Major arc subtends > 180°.", marks: 1 },
        { q: "Area of semi-circle of diameter 14 cm is:", a: "½ × (22/7) × 7² = 77 cm².", marks: 1 }
      ],
      mcqs: [
        { q: "Area of sector of angle p° in a circle of radius R is:", options: ["(p/180) × 2πR", "(p/180) × πR²", "(p/360) × 2πR", "(p/720) × 2πR²"], ans: 3, explanation: "(p/720) × 2πR² simplifies cleanly to (p/360) × πR²." },
        { q: "Angle swept by minute hand of clock in 1 minute is:", options: ["1°", "5°", "6°", "12°"], ans: 2, explanation: "360° / 60 min = 6°." },
        { q: "If perimeter of circle equals area numerically, radius is:", options: ["2 units", "π units", "4 units", "7 units"], ans: 0, explanation: "2πr = πr² ⇒ r = 2." },
        { q: "Area of a quadrant of circle with radius r is:", options: ["πr²", "πr²/2", "πr²/4", "2πr"], ans: 2, explanation: "90° / 360° = 1/4." },
        { q: "Arc length of sector angle 60° and radius 21 cm is:", options: ["11 cm", "22 cm", "44 cm", "21 cm"], ans: 1, explanation: "(1/6) × 2 × (22/7) × 21 = 22 cm." },
        { q: "Perimeter of a semicircle of radius r including diameter is:", options: ["πr", "πr + 2r", "2πr", "πr²"], ans: 1, explanation: "Curved arc πr plus flat diameter 2r." },
        { q: "If sum of areas of two circles r₁, r₂ equals area of circle R:", options: ["r₁ + r₂ = R", "r₁² + r₂² = R²", "r₁ + r₂ < R", "r₁² + r₂² < R²"], ans: 1, explanation: "πR² = πr₁² + πr₂² ⇒ R² = r₁² + r₂²." },
        { q: "Area of largest triangle inscribed in a semi-circle of radius r is:", options: ["r²", "2r²", "½r²", "πr²"], ans: 0, explanation: "Base = 2r, max height = r ⇒ ½(2r)(r) = r²." },
        { q: "Perimeter of a sector of radius 7 cm, arc 10 cm is:", options: ["17 cm", "24 cm", "35 cm", "14 cm"], ans: 1, explanation: "Arc + 2r = 10 + 14 = 24 cm." },
        { q: "Area of sector with arc length l and radius r is:", options: ["l·r", "½ l·r", "l/r", "2 l·r"], ans: 1, explanation: "Analogous to triangle base × height / 2." },
        { q: "Angle swept by minute hand in 15 minutes is:", options: ["30°", "60°", "90°", "120°"], ans: 2, explanation: "15 × 6° = 90°." },
        { q: "Area of segment equals Sector Area minus:", options: ["Circumference", "Triangle area", "Square area", "Diameter"], ans: 1, explanation: "Sector minus central isosceles triangle." },
        { q: "If sector area is 5/18 of circle area, central angle is:", options: ["50°", "100°", "120°", "150°"], ans: 1, explanation: "(5/18) × 360° = 100°." },
        { q: "Circumference of circle is 44 cm; its area is:", options: ["154 cm²", "308 cm²", "77 cm²", "44 cm²"], ans: 0, explanation: "r = 7 ⇒ 22/7 × 49 = 154 cm²." },
        { q: "Area between concentric circles radii 5 cm and 3 cm:", options: ["8π", "16π", "34π", "4π"], ans: 1, explanation: "π(25 - 9) = 16π cm²." },
        { q: "Sector angle of 120°, r = 6 cm has area:", options: ["6π", "12π", "24π", "36π"], ans: 1, explanation: "(1/3) × 36π = 12π cm²." },
        { q: "Area of minor segment for r=10, θ=90° (π=3.14) is:", options: ["78.5 cm²", "50 cm²", "28.5 cm²", "31.4 cm²"], ans: 2, explanation: "78.5 - 50 = 28.5 cm²." },
        { q: "Area swept by 10 cm horse rope at corner of large square fence:", options: ["25π", "50π", "100π", "10π"], ans: 0, explanation: "90° corner quadrant = ¼π(10²) = 25π m²." },
        { q: "Number of sectors formed by 4 diameters:", options: ["4", "6", "8", "16"], ans: 2, explanation: "Each diameter adds 2 sectors → 8 sectors." },
        { q: "If sum of circumferences of r₁, r₂ equals circumference of R:", options: ["R = r₁ + r₂", "R² = r₁² + r₂²", "R = r₁r₂", "R = 2r₁"], ans: 0, explanation: "2πR = 2πr₁ + 2πr₂ ⇒ R = r₁ + r₂." },
        { q: "Ratio of areas of circle and inscribed square (side a, diagonal 2r) is:", options: ["π:2", "2:π", "π:4", "4:π"], ans: 0, explanation: "πr² : (√2 r)² = π : 2." },
        { q: "Distance covered by wheel of radius 7 cm in 10 revolutions:", options: ["44 cm", "220 cm", "440 cm", "154 cm"], ans: 2, explanation: "10 × 2(22/7)(7) = 440 cm." },
        { q: "If circle diameter increases by 100%, area increases by:", options: ["100%", "200%", "300%", "400%"], ans: 2, explanation: "Radius doubles → Area becomes 4A → +300% gain." },
        { q: "Angle of sector whose arc length equals radius (1 radian approx):", options: ["57.3°", "90°", "60°", "45°"], ans: 0, explanation: "180°/π ≈ 57.3°." },
        { q: "For major sector, central angle is always:", options: ["< 180°", "> 180°", "= 90°", "= 180°"], ans: 1, explanation: "Major sector exceeds a semicircle." }
      ]
    }
  },

  "c10-math_ch12": {
    chapterNum: 12,
    title: "Surface Areas and Volumes",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Real engineering objects rarely look like one isolated textbook cylinder! Rockets pair cylinders with conical nosecones; medicine capsules attach hemispheres onto cylinder ends; gulab jamuns, juice glasses, and toy tops combine multiple 3D solids.<br><br>This chapter teaches calculating <strong>Total Surface Area</strong> and <strong>Total Volume</strong> of <strong>combinations of solids</strong> (cube, cuboid, cylinder, cone, sphere, hemisphere) while avoiding double-counting hidden glued faces!",
    learningObjectives: [
      "Recall exact CSA, TSA, and Volume formulas for Cuboids, Cubes, Cylinders, Cones, Spheres, and Hemispheres.",
      "Compute exposed Surface Area of joined or hollowed-out combinations by summing ONLY visible curved/flat faces.",
      "Compute total Volume of combined solids cleanly by adding (or subtracting hollowed) volumes."
    ],
    topics: [
      {
        id: "c10m12-t1",
        title: "1. Surface Areas & Volumes of Combined Solids",
        subtopics: ["Visible Faces Rule", "Hollowing Out Solids", "Tent/Capsule/Toy Formulas"],
        content: "<strong>Golden Rule for Surface Area of Combinations:</strong> Think of PAINTING the final assembled toy or carving! Hidden joined bases vanish from surface area, whereas carved depressions/cones hollowed INSIDE a block ADD their inner curved surface area!<br>• <em>Capsule (Cylinder + 2 Hemispheres):</em> <code>TSA = 2πrh + 4πr²</code>; <code>Vol = πr²h + (4/3)πr³</code>.<br>• <em>Conical Toy atop Hemisphere:</em> <code>SA = πrl + 2πr²</code> (no πr² base!); <code>Vol = ⅓πr²h + (2/3)πr³</code>.<br>• <em>Conical Cavity scooped from Cylinder:</em> Exposed SA = <code>2πrh (cylinder wall) + πr² (bottom circle) + πrl (inner cone wall!)</code>.<br>• <em>Hemispherical dome atop/scooped from Cube of edge a:</em> <code>SA = 6a² - πr² (removed circle) + 2πr² (curved dome) = 6a² + πr²</code>."
      }
    ],
    keyDefinitions: [
      { term: "Curved / Lateral Surface Area (CSA)", definition: "Exposed side area excluding top and bottom circular/flat bases." },
      { term: "Slant Height (l) of Cone", definition: "Slanted edge connecting apex to circular rim: l = √(r² + h²)." }
    ],
    formulasAndEquations: [
      { name: "Cylinder", formula: "CSA = 2πrh | TSA = 2πr(r+h) | V = πr²h", explanation: "r = radius, h = height.", example: "r=7, h=10 ⇒ V = (22/7)×49×10 = 1540 cm³." },
      { name: "Cone", formula: "l = √(r²+h²) | CSA = πrl | V = ⅓πr²h", explanation: "Cone volume is exactly 1/3rd same-base cylinder.", example: "r=3, h=4 ⇒ l=5 ⇒ CSA = 15π." },
      { name: "Sphere & Hemisphere", formula: "Sphere: SA=4πr², V=(4/3)πr³ | Hemi: CSA=2πr², TSA=3πr², V=(2/3)πr³", explanation: "Hemisphere TSA includes flat circular cut πr².", example: "r=3 ⇒ Sphere V = 36π." }
    ],
    importantPoints: [
      "Volumes ALWAYS add directly for joined shapes (or subtract for cavities); Surface Areas NEVER simply add TSA + TSA!",
      "1 m³ = 1,000 Litres; 1,000 cm³ = 1 Litre.",
      "Cube diagonal = a√3; Cuboid diagonal = √(l² + b² + h²)."
    ],
    commonMistakes: [
      { mistake: "Adding TSA of hemisphere + TSA of cylinder (double-counting hidden circular joints).", correction: "Always list ONLY outer visible faces (e.g. CSA_hemi + CSA_cyl + base)." },
      { mistake: "Subtracting inner cone CSA when a cone is hollowed out of a cylinder.", correction: "Hollowing out exposes NEW inner wall surface area—ADD +πrl!" }
    ],
    summary: "Calculating Surface Area of combined or hollowed 3D shapes requires summing every exposed curved and flat face—including newly carved cavities while excluding glued internal bases—whereas Volumes add (or subtract cavities) directly using standard cylinder, cone, sphere, hemisphere, cube, and cuboid formulas.",
    quickRevision: [
      "Cone: l² = r² + h², V = ⅓πr²h, CSA = πrl.",
      "Hemisphere: CSA = 2πr², TSA = 3πr², V = (2/3)πr³.",
      "Cube + Hemisphere dome/cavity: SA = 6a² + πr².",
      "1000 cm³ = 1 Litre | 1 m³ = 1000 Litres."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Two cubes each of volume 64 cm³ join end to end. Find surface area of resulting cuboid.", a: "a³=64 ⇒ a=4 cm. Cuboid: 8×4×4 cm. SA = 2(32+16+32) = 160 cm².", marks: 2 },
        { q: "A vessel is hollow hemisphere mounted by hollow cylinder; total height 13 cm, diameter 14 cm. Find inner surface area.", a: "r=7, cyl h=13-7=6. Inner SA = 2πr(h+r) = 2(22/7)(7)(13) = 572 cm².", marks: 3 },
        { q: "Toy is a cone of radius 3.5 cm mounted on hemisphere of same radius; total height 15.5 cm. Find TSA.", a: "h_cone = 12 ⇒ l = √(12² + 3.5²) = 12.5 cm. SA = πr(l + 2r) = (22/7)(3.5)(19.5) = 214.5 cm².", marks: 3 },
        { q: "Cubical block side 7 cm is surmounted by largest hemisphere. Find greatest diameter and total surface area.", a: "Max diameter = 7 cm (r = 3.5). SA = 6a² + πr² = 294 + 38.5 = 332.5 cm².", marks: 3 },
        { q: "Hemispherical depression is cut from one face of cubical wooden block edge l. Find remaining surface area.", a: "Diameter = l (r = l/2). SA = 6l² - πr² + 2πr² = l²(6 + π/4) = (l²/4)(24 + π).", marks: 3 },
        { q: "Medicine capsule is cylinder with two hemispheres at ends; length 14 mm, diameter 5 mm. Find surface area.", a: "r=2.5 mm, h_cyl = 14 - 5 = 9 mm. SA = 2πrh + 4πr² = 2πr(h+2r) = 2(22/7)(2.5)(14) = 220 mm².", marks: 3 },
        { q: "Canvas tent is cylinder (h=2.1 m, d=4 m) topped by cone (slant height 2.8 m). Find canvas cost at ₹500/m².", a: "Canvas = πr(2h + l) = (22/7)(2)(4.2 + 2.8) = 44 m² ⇒ ₹22,000.", marks: 3 },
        { q: "From solid cylinder height 2.4 cm, diameter 1.4 cm, conical cavity of same height & diameter hollowed out. Find remaining TSA.", a: "r=0.7, h=2.4 ⇒ l=2.5. SA = πr(2h + r + l) = 2.2(4.8 + 0.7 + 2.5) = 17.6 cm².", marks: 3 },
        { q: "Wooden article formed by scooping hemisphere from each end of solid cylinder (h=10 cm, r=3.5 cm). Find TSA.", a: "2πr(h + 2r) = 2(22/7)(3.5)(17) = 374 cm².", marks: 3 },
        { q: "Solid is a cone standing on hemisphere (r=1 cm, h_cone=1 cm). Find volume in terms of π.", a: "⅓π(1)²(1) + (2/3)π(1)³ = π cm³.", marks: 2 },
        { q: "Gulab jamun contains ~30% syrup; 45 cylindrical jamuns length 5 cm, d=2.8 cm with hemispherical ends. Find syrup volume.", a: "1 jamun Vol = π(1.4)²[2.2 + 4/3(1.4)] ≈ 25.05 cm³; 30% of 45 ≈ 338 cm³.", marks: 4 },
        { q: "Pen stand cuboid 15×10×3.5 cm has 4 conical depressions (r=0.5 cm, depth 1.4 cm). Find wood volume.", a: "525 - 4×⅓(22/7)(0.25)(1.4) = 525 - 1.47 = 523.53 cm³.", marks: 3 },
        { q: "Vessel inverted cone (h=8, r=5) brimful of water drops lead shots (r=0.5) overflowing 1/4th water. Count shots.", a: "¼ × ⅓π(25)(8) = n × (4/3)π(0.5)³ ⇒ n = 100 shots.", marks: 4 },
        { q: "Iron pole consists of cylinder (h=220 cm, d=24 cm) topped by smaller cylinder (h=60 cm, r=8 cm). Find mass at 8 g/cm³.", a: "Vol = 3.14×(144×220 + 64×60) = 111,532.8 cm³ ⇒ 892.26 kg.", marks: 4 },
        { q: "Solid toy cone atop hemisphere (r=2 cm, cone h=2 cm) fits in circumscribing right cylinder. Extra cylinder volume?", a: "Cyl Vol = π(4)(4) = 16π; Toy Vol = (2/3)8π + (1/3)8π = 8π ⇒ Difference = 8π = 25.12 cm³.", marks: 4 },
        { q: "Spherical glass vessel has cylindrical neck 8 cm long, 2 cm dia, spherical part 8.5 cm dia. Find water volume.", a: "π(1)²(8) + (4/3)π(4.25)³ ≈ 346.51 cm³.", marks: 3 },
        { q: "Sphere and cube have equal surface area. Find ratio of their volumes.", a: "4πr² = 6a² ⇒ a/r = √(2π/3). Ratio = √6 : √π.", marks: 3 },
        { q: "Cone, hemisphere, and cylinder stand on equal bases and have equal height (r). Ratio of volumes?", a: "⅓πr³ : (2/3)πr³ : πr³ = 1 : 2 : 3.", marks: 2 },
        { q: "How many spherical balls of radius 1 cm can be cast from sphere of radius 4 cm?", a: "4³ / 1³ = 64 balls.", marks: 1 },
        { q: "Curved surface area of right cone r = 7 cm, h = 24 cm is:", a: "l = 25 cm ⇒ CSA = (22/7)×7×25 = 550 cm².", marks: 2 },
        { q: "If radius of sphere doubles, how many times does volume multiply?", a: "2³ = 8 times.", marks: 1 },
        { q: "Ratio of TSA of solid hemisphere to its CSA is:", options: ["3:2"], a: "3πr² : 2πr² = 3 : 2.", marks: 1 },
        { q: "Right triangle 3, 4, 5 cm revolves about 4 cm side forming cone. Find volume.", a: "r=3, h=4 ⇒ V = ⅓π(9)(4) = 12π cm³.", marks: 2 },
        { q: "Tank holds 1,20,000 Litres; convert to cubic metres.", a: "120 m³.", marks: 1 },
        { q: "Find total surface area of cylindrical pipe open at BOTH ends (outer R, inner r, length h).", a: "2πRh + 2πrh + 2π(R² - r²).", marks: 2 }
      ],
      mcqs: [
        { q: "Ratio of volumes of cylinder, hemisphere, and cone on same base & equal height (h=r):", options: ["1:2:3", "3:2:1", "2:3:1", "3:1:2"], ans: 1, explanation: "πr³ : (2/3)πr³ : (1/3)πr³ = 3 : 2 : 1." },
        { q: "If two cubes of edge 'a' join end-to-end, resulting cuboid TSA is:", options: ["12a²", "10a²", "8a²", "6a²"], ans: 1, explanation: "2 faces vanish at joint: 12a² - 2a² = 10a²." },
        { q: "Total Surface Area of a solid hemisphere of radius r is:", options: ["2πr²", "3πr²", "4πr²", "(2/3)πr³"], ans: 1, explanation: "2πr² dome + πr² flat base = 3πr²." },
        { q: "If volume and surface area of a sphere are numerically equal, radius is:", options: ["2", "3", "4", "1"], ans: 1, explanation: "(4/3)πr³ = 4πr² ⇒ r = 3." },
        { q: "Slant height l of cone with radius 5 cm and height 12 cm is:", options: ["13 cm", "17 cm", "7 cm", "12.5 cm"], ans: 0, explanation: "√(25 + 144) = 13 cm." },
        { q: "A conical tent mounted on cylinder shares radius r. Total canvas area is:", options: ["πrl + 2πrh + πr²", "πrl + 2πrh", "⅓πr²h + πr²H", "4πr²"], ans: 1, explanation: "Floor has no canvas; joint vanishes." },
        { q: "If sphere radius triples, its volume becomes ___ times.", options: ["3", "9", "27", "81"], ans: 2, explanation: "3³ = 27." },
        { q: "Shuttlecock combines a frustum/cone with a:", options: ["Cube", "Hemisphere", "Cylinder", "Prism"], ans: 1, explanation: "Cork hemisphere tip + feathered open cone." },
        { q: "Hollowing a hemisphere from a cube face changes TSA from 6a² to:", options: ["6a² - πr²", "6a² + πr²", "6a² + 2πr²", "5a²"], ans: 1, explanation: "-πr² removed + 2πr² exposed pit = +πr²." },
        { q: "Largest solid sphere carved from a cube of edge 'a' has diameter:", options: ["a√2", "a", "a/2", "a√3"], ans: 1, explanation: "Fits exactly inside edge a." },
        { q: "1 cubic metre equals how many Litres?", options: ["10", "100", "1000", "100000"], ans: 2, explanation: "1 m³ = 1000 L." },
        { q: "Number of cubes of side 2 cm cut from cube of side 6 cm:", options: ["3", "9", "27", "36"], ans: 2, explanation: "(6/2)³ = 27." },
        { q: "Base area of cylinder is 154 cm² and height is 10 cm. Volume is:", options: ["1540 cm³", "770 cm³", "308 cm³", "154 cm³"], ans: 0, explanation: "Base Area × h = 154 × 10." },
        { q: "If cylinder radius halves and height doubles, volume:", options: ["Unchanged", "Halves", "Doubles", "Quadruples"], ans: 1, explanation: "π(r/2)²(2h) = ½ πr²h." },
        { q: "Curved surface area of cone diameter 10 cm, slant height 7 cm:", options: ["110 cm²", "220 cm²", "70 cm²", "55 cm²"], ans: 0, explanation: "(22/7) × 5 × 7 = 110 cm²." },
        { q: "Volume of capsule (cylinder length h, hemisphere radius r ends):", options: ["πr²(h + 4r/3)", "πr²(h + 2r)", "2πr(h+2r)", "πr²h"], ans: 0, explanation: "πr²h + (4/3)πr³." },
        { q: "Surface area of sphere diameter 14 cm is:", options: ["154 cm²", "308 cm²", "616 cm²", "1232 cm²"], ans: 2, explanation: "4(22/7)(49) = 616 cm²." },
        { q: "Right triangle 6, 8, 10 cm spun around 8 cm side forms cone volume:", options: ["96π", "128π", "48π", "240π"], ans: 0, explanation: "r=6, h=8 ⇒ ⅓π(36)(8) = 96π." },
        { q: "Ratio of TSA to CSA of cylinder with h = r is:", options: ["1:1", "2:1", "3:2", "4:3"], ans: 1, explanation: "2πr(2r) : 2πr(r) = 2:1." },
        { q: "Conical cavity of r=3, h=4 scooped from cylinder exposes extra cone wall area:", options: ["15π", "12π", "9π", "24π"], ans: 0, explanation: "l=5 ⇒ πrl = 15π." },
        { q: "If edge of cube doubles, total surface area increases:", options: ["2 times", "4 times", "6 times", "8 times"], ans: 1, explanation: "6(2a)² = 4 × (6a²)." },
        { q: "Volume of hemisphere radius 3 cm is:", options: ["18π", "36π", "9π", "27π"], ans: 0, explanation: "(2/3)π(27) = 18π." },
        { q: "Ice-cream cone topped with hemisphere shares radius r; visible surface area:", options: ["πrl + 2πr²", "πrl + 3πr²", "πr²h", "2πr²"], ans: 0, explanation: "Cone wall + hemisphere dome only." },
        { q: "Diagonal of cuboid 12 × 4 × 3 cm is:", options: ["13 cm", "19 cm", "15 cm", "11 cm"], ans: 0, explanation: "√(144 + 16 + 9) = √169 = 13 cm." },
        { q: "If CSA of cylinder = 264 cm² and volume = 924 cm³, radius r =", options: ["3.5 cm", "7 cm", "14 cm", "21 cm"], ans: 1, explanation: "V / CSA = r / 2 = 924/264 = 3.5 ⇒ r = 7 cm." }
      ]
    }
  },

  "c10-math_ch13": {
    chapterNum: 13,
    title: "Statistics",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "How do governments set inflation baskets, schools track exam averages, or manufacturers size shoes? By summarizing massive grouped datasets into three central tendencies: <strong>Mean</strong> (arithmetic average), <strong>Mode</strong> (most frequent class), and <strong>Median</strong> (exact middle 50th percentile)!<br><br>This high-scoring data chapter teaches computing Grouped Mean (Direct, Assumed Mean, Step-Deviation methods), Mode, and Median (including continuous half-unit boundary adjustment), solving missing-frequency problems, and linking all three via the Empirical Formula.",
    learningObjectives: [
      "Compute Mean of grouped continuous data using Direct, Assumed Mean (x̄ = a + Σfᵢdᵢ/Σfᵢ), and Step-Deviation methods.",
      "Calculate Mode using modal class (highest frequency) and verify boundary continuity.",
      "Compute Median using Cumulative Frequency (cf) tables and N/2 class location.",
      "Solve two-variable missing-frequency (x, y) Mean/Median problems and apply 3 Median = Mode + 2 Mean."
    ],
    topics: [
      {
        id: "c10m13-t1",
        title: "1. Mean, Mode & Median of Grouped Data + Empirical Relation",
        subtopics: ["Class Mark xᵢ", "Direct & Assumed Mean", "Mode Formula", "Median Formula & Empirical Rule"],
        content: "First ensure class intervals are <strong>continuous</strong> (e.g., convert 10–19, 20–29 into 9.5–19.5, 19.5–29.5!).<br><strong>1. Mean (x̄):</strong> Class mark <code>xᵢ = (Upper + Lower) / 2</code>.<br>• Direct: <code>x̄ = Σfᵢxᵢ / Σfᵢ</code><br>• Assumed Mean: pick central <code>a</code>, compute <code>dᵢ = xᵢ - a</code> → <code>x̄ = a + (Σfᵢdᵢ / Σfᵢ)</code><br>• Step-Deviation (uniform width <code>h</code>): <code>uᵢ = (xᵢ - a)/h</code> → <code>x̄ = a + h × (Σfᵢuᵢ / Σfᵢ)</code>.<br><br><strong>2. Mode:</strong> Modal class = class with <strong>maximum frequency f₁</strong>.<br><code>Mode = l + [ (f₁ - f₀) / (2f₁ - f₀ - f₂) ] × h</code><br><br><strong>3. Median:</strong> Build cumulative frequency (cf). Locate class where <code>cf ≥ N/2</code>.<br><code>Median = l + [ (N/2 - cf) / f ] × h</code> (where cf is cumulative frequency of the <em>preceding</em> class!).<br><br><strong>4. Empirical Relationship:</strong> <code>3 Median = Mode + 2 Mean</code>."
      }
    ],
    keyDefinitions: [
      { term: "Class Mark (xᵢ)", definition: "Midpoint of a class interval: (Lower Limit + Upper Limit) / 2." },
      { term: "Modal Class", definition: "Class interval carrying the highest observed frequency." },
      { term: "Empirical Relationship", definition: "3 Median = Mode + 2 Mean (links all three measures for moderately skewed distributions)." }
    ],
    formulasAndEquations: [
      { name: "Grouped Mode", formula: "Mode = l + [ (f₁ - f₀) / (2f₁ - f₀ - f₂) ] × h", explanation: "l=lower limit of modal class, f₁=modal freq, f₀=preceding, f₂=succeeding.", example: "Modal class 20-30, f₀=5, f₁=10, f₂=5, h=10 ⇒ 20 + (5/10)×10 = 25." },
      { name: "Grouped Median", formula: "Median = l + [ (N/2 - cf) / f ] × h", explanation: "cf = cumulative freq JUST ABOVE median class.", example: "N=60 (N/2=30), class 20-30 (f=20, prev cf=25) ⇒ 20 + (5/20)×10 = 22.5." },
      { name: "Empirical Relation", formula: "3 Median = Mode + 2 Mean", explanation: "Finds third measure instantly given any two.", example: "Mean=10, Median=12 ⇒ Mode = 36 - 20 = 16." }
    ],
    importantPoints: [
      "Always verify class intervals are CONTINUOUS (overlapping boundaries like 10-20, 20-30) before finding Mode or Median!",
      "If given 'Below 20, Below 25...', ALWAYS convert Cumulative Frequency back into normal frequency f before calculating Median/Mean!",
      "Modal class and Median class can differ in the same dataset."
    ],
    commonMistakes: [
      { mistake: "Using median class's OWN cumulative frequency instead of PRECEDING class's cf.", correction: "Subtract the cf of the class ABOVE the median class!" },
      { mistake: "Forgetting to subtract 0.5 / add 0.5 on discontinuous intervals like 118–126, 127–135.", correction: "Adjust boundaries to 117.5–126.5, 126.5–135.5 so l and h are exact (h=9, not 8!)." }
    ],
    summary: "Grouped data summarizes efficiently through Class Mark Means (Direct, Assumed, Step-Deviation), Modal peak formulas, Cumulative-Frequency Median interpolation, and the Empirical Link 3 Median = Mode + 2 Mean—requiring continuous class limits and careful conversion of 'less than/more than' distributions.",
    quickRevision: [
      "Class mark = (Upper + Lower)/2 | Class width = Upper - Lower (continuous).",
      "Mode = l + [(f₁-f₀)/(2f₁-f₀-f₂)]h.",
      "Median = l + [(N/2 - cf)/f]h.",
      "3 Median = Mode + 2 Mean."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "Find Mean of: CI (0-2, 2-4, 4-6, 6-8, 8-10, 10-12, 12-14), freqs (1, 2, 1, 5, 6, 2, 3).", a: "Class marks 1,3,5,7,9,11,13; Σfᵢxᵢ = 162; Σfᵢ = 20 ⇒ Mean = 8.1.", marks: 3 },
        { q: "Mean pocket allowance is ₹18; missing f in 11-13(7), 13-15(6), 15-17(9), 17-19(13), 19-21(f), 21-23(5), 23-25(4).", a: "(752 + 20f)/(44 + f) = 18 ⇒ 752 + 20f = 792 + 18f ⇒ 2f = 40 ⇒ f = 20.", marks: 3 },
        { q: "Find Mode of family sizes: 1-3(7), 3-5(8), 5-7(2), 7-9(2), 9-11(1).", a: "Modal class 3-5 (f₁=8, f₀=7, f₂=2, h=2). Mode = 3 + [1/(16-9)]×2 = 3.286.", marks: 3 },
        { q: "If Median = 28.5, N = 60 across 0-10(5), 10-20(x), 20-30(20), 30-40(15), 40-50(y), 50-60(5), find x and y.", a: "x + y = 15. Median class 20-30: 20 + [(30 - 5 - x)/20]×10 = 28.5 ⇒ 25 - x = 17 ⇒ x = 8, y = 7.", marks: 4 },
        { q: "Find Mean, Median, and Mode of 65-85(4), 85-105(5), 105-125(13), 125-145(20), 145-165(14), 165-185(8), 185-205(4).", a: "Median = 137; Mean = 137.05; Mode = 135.76.", marks: 4 },
        { q: "Convert 'Below 20(2), Below 25(6), Below 30(24)...' cumulative list into standard frequency classes.", a: "First class <20: f=2; 20-25: 6-2=4; 25-30: 24-6=18, subtracting previous cf!", marks: 2 },
        { q: "Adjust leaf lengths 118-126, 127-135, 136-144 into continuous intervals and state class size.", a: "117.5-126.5, 126.5-135.5, 135.5-144.5; true width h = 9.", marks: 2 },
        { q: "If Mean = 25 and Mode = 22, find Median using empirical relation.", a: "3 Median = 22 + 50 = 72 ⇒ Median = 24.", marks: 2 },
        { q: "State formula and meanings of every variable in Step-Deviation Mean.", a: "x̄ = a + h(Σfᵢuᵢ/Σfᵢ), where a = assumed mean, uᵢ = (xᵢ - a)/h, h = class width.", marks: 2 },
        { q: "Find Mean of first 10 prime numbers.", a: "(2+3+5+7+11+13+17+19+23+29)/10 = 129/10 = 12.9.", marks: 2 },
        { q: "Find Median of 12, 15, 11, 19, 24, 17, 10.", a: "Sort: 10, 11, 12, 15, 17, 19, 24 → 4th term = 15.", marks: 1 },
        { q: "Why is Assumed Mean method helpful for large intervals like 500–520?", a: "Subtracting central 'a' keeps deviations small, preventing huge multiplication errors.", marks: 2 },
        { q: "Find Mode of data: 2, 6, 4, 5, 0, 2, 1, 3, 2, 3.", a: "2 appears thrice → Mode = 2.", marks: 1 },
        { q: "If Modal class is 30-40, f₀=12, f₁=20, f₂=10, calculate Mode.", a: "30 + [(20-12)/(40-22)]×10 = 30 + (8/18)×10 = 34.44.", marks: 2 },
        { q: "In Median formula, how is Median class identified?", a: "Locate N/2, then choose the first class whose cumulative frequency cf ≥ N/2.", marks: 2 },
        { q: "Find Class Mark of interval 25.5 – 35.5.", a: "(25.5 + 35.5)/2 = 30.5.", marks: 1 },
        { q: "Mean of 5 observations x, x+2, x+4, x+6, x+8 is 11. Find x.", a: "Middle symmetric term x+4 = 11 ⇒ x = 7.", marks: 2 },
        { q: "If Mode exceeds Mean by 12, find how much Mode exceeds Median.", a: "Mode - Mean = 12; 3(Med-Mean) = Mode-Mean = 12 ⇒ Med-Mean=4 ⇒ Mode-Med = 8.", marks: 3 },
        { q: "For Median of an even ungrouped dataset (n=8), which positions average?", a: "4th and 5th sorted terms: (n/2)th and (n/2 + 1)th.", marks: 1 },
        { q: "What happens to Mean if every observation increases by 5?", a: "Mean increases by exactly 5.", marks: 1 },
        { q: "Find Mean of 10-20(5), 20-30(8), 30-40(12), 40-50(15).", a: "(75 + 200 + 420 + 675)/40 = 1370/40 = 34.25.", marks: 2 },
        { q: "For continuous classes with unequal width (e.g., 0-20, 20-50, 50-100), which Mean method works cleanly?", a: "Direct Method Σfᵢxᵢ/Σfᵢ or Assumed Mean without single uniform h.", marks: 2 },
        { q: "Find sum of upper limit of Median class and lower limit of Modal class for 0-10(4), 10-20(9), 20-30(5), 30-40(2).", a: "N=20 (N/2=10) ⇒ Median class 10-20 (upper=20); Modal class 10-20 (lower=10) ⇒ 20 + 10 = 30.", marks: 2 },
        { q: "If Σfᵢ = 30 and Σfᵢdᵢ = -12 with a = 25, find Mean.", a: "25 + (-12/30) = 24.6.", marks: 2 },
        { q: "Why does Median resist extreme outliers better than Mean?", a: "Median depends on middle position count rather than numerical outlier magnitude.", marks: 2 }
      ],
      mcqs: [
        { q: "Empirical relationship connecting Mean, Median, and Mode is:", options: ["Mode = 3 Mean - 2 Median", "3 Median = Mode + 2 Mean", "Mean = 3 Median - 2 Mode", "Median = 2 Mean + Mode"], ans: 1, explanation: "Standard empirical formula: 3 Median = Mode + 2 Mean." },
        { q: "Class mark of class interval 15–25 is:", options: ["10", "15", "20", "40"], ans: 2, explanation: "(15 + 25)/2 = 20." },
        { q: "In Mode formula l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)] × h, f₁ stands for:", options: ["Smallest frequency", "Frequency of modal class", "Preceding frequency", "Total frequency"], ans: 1, explanation: "f₁ is maximum frequency in modal class." },
        { q: "Mean of first 5 prime numbers (2, 3, 5, 7, 11) is:", options: ["5", "5.6", "6", "7.5"], ans: 1, explanation: "28 / 5 = 5.6." },
        { q: "If Median = 15 and Mean = 12, Mode equals:", options: ["21", "18", "24", "9"], ans: 0, explanation: "3(15) - 2(12) = 45 - 24 = 21." },
        { q: "In Median formula, cf represents cumulative frequency of the class:", options: ["Succeeding median class", "Median class itself", "Preceding median class", "First class"], ans: 2, explanation: "Always subtract cf of previous class." },
        { q: "True class width of discontinuous intervals 11–20, 21–30 after adjusting is:", options: ["9", "10", "11", "8"], ans: 1, explanation: "20.5 - 10.5 = 10." },
        { q: "Which measure of central tendency resists extreme outlier values best?", options: ["Mean", "Median", "Range", "Variance"], ans: 1, explanation: "Median relies purely on sorted position." },
        { q: "Modal class of 0-10(4), 10-20(12), 20-30(8), 30-40(6) is:", options: ["0-10", "10-20", "20-30", "30-40"], ans: 1, explanation: "Highest frequency 12 sits in 10-20." },
        { q: "Abscissa of intersection point of 'less than ogive' and 'more than ogive' gives:", options: ["Mean", "Mode", "Median", "Class width"], ans: 2, explanation: "Crossing sits right at 50th percentile (N/2) = Median." },
        { q: "If each data point multiplies by 3, the new Mean:", options: ["Adds 3", "Multiplies by 3", "Unchanged", "Divides by 3"], ans: 1, explanation: "Mean scales identically by ×3." },
        { q: "Sum of deviations Σ(xᵢ - x̄) around exact arithmetic Mean is ALWAYS:", options: ["Positive", "Negative", "Zero", "Equal to N"], ans: 2, explanation: "Balance point of deviations sums to 0." },
        { q: "In uᵢ = (xᵢ - a)/h, a is called:", options: ["Class mark", "Assumed Mean", "Frequency", "Range"], ans: 1, explanation: "Chosen central anchor." },
        { q: "Median of 7, 13, 10, 15, 21, 9, 11 is:", options: ["10", "11", "13", "15"], ans: 1, explanation: "Sorted: 7, 9, 10, 11, 13, 15, 21 → 11." },
        { q: "If Σfᵢ = 50, Σfᵢxᵢ = 1250, Mean is:", options: ["25", "50", "12.5", "20"], ans: 0, explanation: "1250 / 50 = 25." },
        { q: "Mode of 5, 7, 5, 9, 8, 5, 7, 10 is:", options: ["7", "5", "8", "9"], ans: 1, explanation: "5 occurs three times." },
        { q: "Lower limit of Median class for 0-5(3), 5-10(7), 10-15(10), 15-20(6) is:", options: ["0", "5", "10", "15"], ans: 2, explanation: "N=26, N/2=13; cf passes 10 at 10-15 (cf=20) → l=10." },
        { q: "If Mean of 6, 8, 9, x, 13 is 10, x =", options: ["12", "14", "15", "10"], ans: 1, explanation: "36 + x = 50 ⇒ x = 14." },
        { q: "Difference between upper and lower limit of continuous class is:", options: ["Class mark", "Class size (width)", "Range", "Frequency"], ans: 1, explanation: "Class width h." },
        { q: "Cumulative frequency table is primarily needed to find:", options: ["Mean", "Mode", "Median", "Range"], ans: 2, explanation: "Median locates N/2 in cumulative counts." },
        { q: "If N = 80, N/2 used in Median formula equals:", options: ["20", "40", "80", "160"], ans: 1, explanation: "Half of total observations." },
        { q: "Mean of first n natural numbers is:", options: ["n/2", "(n+1)/2", "n(n+1)/2", "n"], ans: 1, explanation: "[n(n+1)/2] / n = (n+1)/2." },
        { q: "If Mean and Mode both equal 18, Median equals:", options: ["12", "18", "36", "9"], ans: 1, explanation: "Symmetric distribution has Mean = Median = Mode = 18." },
        { q: "In discontinuous 1–10, 11–20, lower boundary of second class becomes:", options: ["11", "10.5", "10", "11.5"], ans: 1, explanation: "Midway between 10 and 11 is 10.5." },
        { q: "Which step is MANDATORY if frequency table shows 'More than 10, More than 20...'?", options: ["Use directly in formula", "Convert cumulative counts into individual class frequencies", "Multiply by 2", "Invert numbers"], ans: 1, explanation: "Must reconstruct exact fᵢ per interval." }
      ]
    }
  },

  "c10-math_ch14": {
    chapterNum: 14,
    title: "Probability",
    subject: "Mathematics (Code 041)",
    className: "Class 10",
    textbook: "NCERT Mathematics - Class X (CBSE 2026–27)",
    introduction: "Will it rain tomorrow? What are the odds of rolling a prime number on a die or drawing a red king from a shuffled 52-card deck? <strong>Probability</strong> turns everyday uncertainty into exact mathematics between 0 and 1.<br><br>This super-friendly final Mathematics chapter teaches Classical Theoretical Probability <code>P(E) = Favourable / Total</code>, Complementary Events <code>P(E) + P(not E) = 1</code>, Sure (1) vs Impossible (0) events, and exact sample spaces for coins, dice, and playing cards.",
    learningObjectives: [
      "Compute theoretical probability P(E) across equally likely outcomes of coins, dice, marbles, and cards.",
      "Apply P(Ē) = 1 - P(E) and elementary event sum = 1.",
      "Know exact deck breakdown (52 cards: 26 Red, 26 Black, 4 Suits of 13, 12 Face Cards)."
    ],
    topics: [
      {
        id: "c10m14-t1",
        title: "1. Theoretical Probability, Bounds & Sample Spaces",
        subtopics: ["0 ≤ P(E) ≤ 1", "Complementary Event P(not E)", "Coins, Dice & 52-Card Deck"],
        content: "• <strong>Formula:</strong> <code>P(E) = (Number of outcomes favourable to E) / (Total possible outcomes)</code>.<br>• <strong>Bounds:</strong> Always <code>0 ≤ P(E) ≤ 1</code>. Never negative, never > 1 (or > 100%).<br>• <em>Impossible Event:</em> <code>P = 0</code> (rolling 7 on standard die). <em>Sure Event:</em> <code>P = 1</code>.<br>• <em>Complement:</em> <code>P(E) + P(not E) = 1</code>.<br>• <strong>Standard Samples:</strong> 2 Coins = 4 outcomes (HH, HT, TH, TT); 3 Coins = 8; 2 Dice = 36 pairs; <strong>52 Cards</strong> = 26 Red (13 Hearts ♥, 13 Diamonds ♦) + 26 Black (13 Spades ♠, 13 Clubs ♣). Each suit has Ace, 2–10, plus 3 Face Cards (J, Q, K) → <strong>12 Face Cards total</strong> (Ace is NOT a face card!)."
      }
    ],
    keyDefinitions: [
      { term: "Elementary Event", definition: "An event having only a single outcome in the experiment; sum of all elementary probabilities = 1." },
      { term: "Complementary Event", definition: "Event 'not E' occurring precisely when E fails; satisfies P(E) + P(Ē) = 1." }
    ],
    formulasAndEquations: [
      { name: "Classical Probability", formula: "P(E) = n(E) / n(S)   &   0 ≤ P(E) ≤ 1", explanation: "Valid when outcomes are equally likely.", example: "P(King from 52 cards) = 4/52 = 1/13." },
      { name: "Complement Rule", formula: "P(not E) = 1 - P(E)", explanation: "Faster way to compute 'at least one' events.", example: "If P(E)=0.05, P(not E) = 0.95." }
    ],
    importantPoints: [
      "Aces are NOT face cards—only Kings, Queens, and Jacks (12 total) are face cards!",
      "A leap year has 366 days = 52 full weeks + 2 extra days (P(53 Sundays) = 2/7; non-leap = 1/7).",
      "Probability CANNOT be negative (-0.2) or greater than 1 (1.5 or 110%)."
    ],
    commonMistakes: [
      { mistake: "Counting Aces among Face Cards (writing 16/52 instead of 12/52).", correction: "Only Jacks, Queens, and Kings (3 × 4 = 12) carry faces." },
      { mistake: "Saying 2 coins have 3 equally likely heads counts (0, 1, 2) giving 1/3 each.", correction: "HT and TH are TWO distinct equally likely outcomes → P(1 Head) = 2/4 = 1/2!" }
    ],
    summary: "Theoretical probability P(E) measures likelihood between 0 (impossible) and 1 (certain) over equally likely sample spaces—most commonly multi-coin tosses, two-dice pairs (36), and 52-card decks (12 face cards)—paired with the complement rule P(E) + P(not E) = 1.",
    quickRevision: [
      "0 ≤ P(E) ≤ 1 | P(E) + P(not E) = 1.",
      "52 Cards = 26 Red + 26 Black | 12 Face Cards (4J, 4Q, 4K).",
      "2 Coins = 4 | 3 Coins = 8 | 2 Dice = 36.",
      "Leap year 53 Sundays = 2/7 | Non-leap = 1/7."
    ],
    examPrep25: {
      importantQuestions: [
        { q: "If P(E) = 0.05, what is the probability of 'not E'?", a: "1 - 0.05 = 0.95.", marks: 1 },
        { q: "A bag has 3 red and 5 black balls. Find P(red) and P(not red).", a: "P(red) = 3/8; P(not red) = 5/8.", marks: 2 },
        { q: "A die is thrown once. Find P(prime number), P(lying between 2 and 6), P(odd number).", a: "Primes {2,3,5}: 3/6=1/2; Between 2 & 6 {3,4,5}: 3/6=1/2; Odd {1,3,5}: 3/6=1/2.", marks: 3 },
        { q: "One card drawn from 52 cards. Find P(King of red), P(face card), P(red face card), P(jack of hearts), P(spade).", a: "Red King: 2/52=1/26; Face: 12/52=3/13; Red face: 6/52=3/26; Jack ♥: 1/52; Spade: 13/52=1/4.", marks: 5 },
        { q: "5 cards (10, J, Q, K, A of diamonds) shuffled. Find P(Queen); if Queen drawn and set aside, find P(second is Ace).", a: "P(Q) = 1/5. Remaining 4 cards ⇒ P(Ace) = 1/4, P(Queen) = 0.", marks: 3 },
        { q: "12 defective pens mix with 132 good ones. Find P(good pen).", a: "132 / 144 = 11/12.", marks: 2 },
        { q: "Two dice are thrown at the same time. Find P(sum = 8) and P(sum ≤ 12).", a: "Sum 8 {(2,6),(3,5),(4,4),(5,3),(6,2)} = 5/36. Sum ≤ 12 = 36/36 = 1.", marks: 3 },
        { q: "Hanif tosses a 1-rupee coin 3 times; wins if all results match. Find P(Hanif loses).", a: "Total 8; All match {HHH, TTT}=2 ⇒ Lose = 6/8 = 3/4.", marks: 2 },
        { q: "Find probability a leap year has 53 Sundays.", a: "366 days = 52 weeks + 2 days {(Sun,Mon)...(Sat,Sun)}: 2/7.", marks: 2 },
        { q: "Find probability a non-leap year has 53 Sundays.", a: "365 days = 52 weeks + 1 day: 1/7.", marks: 2 },
        { q: "A box has 90 discs numbered 1 to 90. Find P(2-digit number), P(perfect square), P(divisible by 5).", a: "2-digit (10..90): 81/90=9/10; Squares (1..81): 9/90=1/10; Div by 5: 18/90=1/5.", marks: 3 },
        { q: "King, Queen, Jack of clubs removed from 52-card deck. Remaining 49 shuffled. Find P(Heart), P(King), P(Club).", a: "Heart: 13/49; King: 3/49; Club: 10/49.", marks: 3 },
        { q: "Savita and Hamida are friends. Probability both share different vs same birthday (ignoring leap year)?", a: "Different: 364/365; Same: 1/365.", marks: 2 },
        { q: "Two dice thrown together. Find P(product is a prime number).", a: "Product prime means (1,p) or (p,1) for p∈{2,3,5}: 6/36 = 1/6.", marks: 3 },
        { q: "Jar holds 24 marbles (green & blue). If P(green) = 2/3, count blue marbles.", a: "Green = 16 ⇒ Blue = 8.", marks: 2 },
        { q: "Define Impossible Event and Sure Event with one example each.", a: "Impossible P=0 (getting 8 on standard die); Sure P=1 (getting ≤6 on die).", marks: 2 },
        { q: "Why is tossing a coin considered a fair way to decide which football team gets the ball?", a: "Head and Tail are equally likely outcomes (P = 0.5 each) with zero bias.", marks: 2 },
        { q: "A coin is tossed twice. Find P(at least one Head).", a: "{HH, HT, TH} out of 4 = 3/4.", marks: 2 },
        { q: "A die is thrown twice. Find P(5 will NOT come up either time) and P(5 comes at least once).", a: "Neither 5: 5×5 = 25/36. At least once: 1 - 25/36 = 11/36.", marks: 3 },
        { q: "Probability of winning a game is 0.65. What is probability of losing?", a: "1 - 0.65 = 0.35.", marks: 1 },
        { q: "Which of -1.5, 15%, 0.7, 2/3 cannot be a probability and why?", a: "-1.5 cannot, because probabilities always satisfy 0 ≤ P ≤ 1.", marks: 1 },
        { q: "Box holds 5 red, 8 white, 4 green marbles. Find P(not green).", a: "13 / 17.", marks: 2 },
        { q: "Number chosen at random from -3, -2, -1, 0, 1, 2, 3. Find P(x² < 4).", a: "{-1, 0, 1} → 3/7.", marks: 2 },
        { q: "Letters of 'ASSASSINATION' — random letter chosen. Find P(vowel).", a: "Total 13; Vowels A,A,I,A,I,O = 6 ⇒ 6/13.", marks: 2 },
        { q: "Two customers Shyam & Ekta visit Tuesday–Saturday equally likely. Find P(consecutive days).", a: "Total 25; Consecutive pairs = 8 ⇒ 8/25.", marks: 3 }
      ],
      mcqs: [
        { q: "Which of the following CANNOT be the probability of an event?", options: ["2/3", "-1.5", "15%", "0.7"], ans: 1, explanation: "Probability is never negative." },
        { q: "Probability of an event that CANNOT happen (impossible) is:", options: ["1", "0.5", "0", "-1"], ans: 2, explanation: "Impossible event has probability 0." },
        { q: "Sum of probabilities of all elementary events of an experiment is:", options: ["0", "0.5", "1", "Infinite"], ans: 2, explanation: "Total probability always equals 1." },
        { q: "If P(E) = 0.05, probability of 'not E' is:", options: ["0.05", "0.95", "0.5", "1.05"], ans: 1, explanation: "1 - 0.05 = 0.95." },
        { q: "Card drawn from 52 cards; probability it is a Face Card is:", options: ["4/52", "12/52 (3/13)", "16/52", "1/13"], ans: 1, explanation: "4 Jacks + 4 Queens + 4 Kings = 12/52 = 3/13." },
        { q: "Throwing a die once, probability of getting a number greater than 4:", options: ["1/6", "1/3", "1/2", "2/3"], ans: 1, explanation: "{5, 6} out of 6 = 2/6 = 1/3." },
        { q: "Probability of a leap year having 53 Sundays is:", options: ["1/7", "2/7", "53/366", "1/366"], ans: 1, explanation: "366 = 52 weeks + 2 extra days." },
        { q: "Two coins tossed simultaneously; probability of getting at least one Head:", options: ["1/4", "1/2", "3/4", "1"], ans: 2, explanation: "{HH, HT, TH} out of 4." },
        { q: "Two dice thrown simultaneously; probability of getting a doublet:", options: ["1/36", "1/6", "5/36", "1/12"], ans: 1, explanation: "6 doublets (1,1)..(6,6) out of 36 = 1/6." },
        { q: "If P(win) = 0.79, P(not winning) equals:", options: ["0.21", "0.31", "0.79", "1.79"], ans: 0, explanation: "1 - 0.79 = 0.21." },
        { q: "Bag has 3 red, 4 white, 5 blue balls. Probability of NOT blue is:", options: ["5/12", "7/12", "3/12", "4/12"], ans: 1, explanation: "(3+4)/12 = 7/12." },
        { q: "Total number of outcomes when throwing 3 coins simultaneously is:", options: ["3", "6", "8", "9"], ans: 2, explanation: "2³ = 8." },
        { q: "Card drawn from 52-card deck is neither Ace nor King. Probability:", options: ["44/52 (11/13)", "8/52", "48/52", "12/13"], ans: 0, explanation: "52 - 4 Aces - 4 Kings = 44/52 = 11/13." },
        { q: "Probability of picking a prime number from 1 to 10:", options: ["3/10", "2/5 (4/10)", "1/2", "3/5"], ans: 1, explanation: "{2, 3, 5, 7} = 4/10 = 2/5." },
        { q: "Probability of getting sum 13 when throwing two standard dice:", options: ["1/36", "1", "0", "1/12"], ans: 2, explanation: "Maximum sum is 6+6 = 12 (impossible)." },
        { q: "Ticket picked from 1 to 40; probability number is multiple of 5:", options: ["1/8", "1/5", "7/40", "9/40"], ans: 1, explanation: "{5,10,15,20,25,30,35,40} = 8/40 = 1/5." },
        { q: "If P(E) = x/2 and P(not E) = 2/3, value of x is:", options: ["1/3", "2/3", "1/2", "3/4"], ans: 1, explanation: "x/2 = 1 - 2/3 = 1/3 ⇒ x = 2/3." },
        { q: "Letter selected from 'MATHEMATICS'; probability it is M:", options: ["1/11", "2/11", "3/11", "4/11"], ans: 1, explanation: "2 M's out of 11 total letters." },
        { q: "Probability of sure (certain) event is:", options: ["0", "0.5", "1", "100"], ans: 2, explanation: "Guaranteed outcome = 1." },
        { q: "Non-leap year having 53 Fridays has probability:", options: ["1/7", "2/7", "1/365", "53/365"], ans: 0, explanation: "365 = 52 weeks + 1 extra day." },
        { q: "Red King drawn from well-shuffled 52-card deck has probability:", options: ["1/52", "1/26", "1/13", "3/26"], ans: 1, explanation: "2 Red Kings (♥, ♦) out of 52 = 1/26." },
        { q: "Die thrown once; probability of getting a number ≤ 6:", options: ["0", "5/6", "1", "1/6"], ans: 2, explanation: "All 6 faces satisfy ≤ 6 (Sure event)." },
        { q: "If a bag has 5 red and some blue balls such that P(blue) = 2 × P(red), blue balls count:", options: ["5", "10", "15", "20"], ans: 1, explanation: "2 × 5 = 10 blue balls." },
        { q: "Two dice thrown; probability sum equals 7:", options: ["1/12", "1/6", "1/9", "5/36"], ans: 1, explanation: "6 pairs (1,6)..(6,1) out of 36 = 1/6." },
        { q: "P(Black Queen) from 52 cards is:", options: ["1/13", "1/26", "1/52", "2/13"], ans: 1, explanation: "Queen of ♠ and Queen of ♣ = 2/52 = 1/26." }
      ]
    }
  }
};
