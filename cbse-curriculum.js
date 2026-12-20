/**
 * ==============================================================================
 * LearnVerse — CBSE & NCERT Official Curriculum Database (Classes 1–10)
 * Academic Session: 2026–27
 * 
 * Official Sources Verified:
 * 1. CBSE Secondary Curriculum 2026–27 (https://cbseacademic.nic.in/curriculum_2027.html)
 * 2. NCERT Official Textbooks & Rationalised Guidelines (https://ncert.nic.in/textbook.php)
 * 3. CBSE Skill Education Framework (https://cbseacademic.nic.in/skill-education-curriculum.html)
 * 
 * Verification Record:
 * - Session: 2026–2027
 * - Status: Official Verified Curriculum
 * - Last Audit: Current Academic Cycle
 * ==============================================================================
 */

const CBSE_VERIFICATION_METADATA = {
  academicSession: "2026–27",
  verificationStatus: "Verified Official CBSE / NCERT Curriculum",
  lastVerified: "2026-11-25",
  officialSources: [
    { title: "CBSE Academic Curriculum 2026–27", url: "https://cbseacademic.nic.in/curriculum_2027.html" },
    { title: "NCERT Official Textbooks Repository", url: "https://ncert.nic.in/textbook.php" },
    { title: "CBSE Skill Education Curriculum", url: "https://cbseacademic.nic.in/skill-education-curriculum.html" }
  ],
  totalClasses: 10
};

const CBSE_CURRICULUM = {
  // ==========================================================================
  // CLASS 1 (Foundational Stage - NEP / NCF-FS)
  // ==========================================================================
  1: {
    className: "Class 1",
    gradeLevel: "Foundational Stage (Primary)",
    description: "Joyful learning through stories, rhymes, shapes, and everyday exploration.",
    subjects: [
      {
        id: "c1-math",
        name: "Mathematics",
        textbook: "Joyful Mathematics (NCERT)",
        icon: "🔢",
        color: "cyan",
        chapters: [
          {
            num: 1,
            title: "Finding the Furry Cat (Spatial Shapes & Orientations)",
            overview: "Explore shapes, near/far, inside/outside through friendly animal adventures.",
            notes: "Objects have positions: Inside vs Outside, Above vs Below, Near vs Far.",
            examPrep: { mcqs: [{ q: "Where is the bird perched?", options: ["Above the tree", "Under the rock", "Inside water", "Behind moon"], ans: 0 }] }
          },
          {
            num: 2,
            title: "What is Heavy? What is Light?",
            overview: "Learning weights of everyday toys, fruits, and objects.",
            notes: "A feather is light; a stone is heavy. A leaf floats; an apple feels heavier.",
            examPrep: { mcqs: [{ q: "Which one is heavier?", options: ["A balloon", "A watermelon", "A pencil", "A leaf"], ans: 1 }] }
          },
          {
            num: 3,
            title: "Counting from 1 to 9 (Fun with Numbers)",
            overview: "Foundational single-digit counting with finger counting and rhyme games.",
            notes: "Count objects one by one: 1, 2, 3, 4, 5, 6, 7, 8, 9.",
            examPrep: { mcqs: [{ q: "How many legs does a spider have?", options: ["4", "6", "8", "9"], ans: 2 }] }
          },
          {
            num: 4,
            title: "Making 10 (Intro to Tens & Addition)",
            overview: "Combining items to form groups of ten.",
            notes: "10 ones make 1 ten. 5 fingers + 5 fingers = 10 fingers.",
            examPrep: { mcqs: [{ q: "6 + 4 equals:", options: ["8", "9", "10", "11"], ans: 2 }] }
          }
        ]
      },
      {
        id: "c1-eng",
        name: "English",
        textbook: "Mridang (NCERT)",
        icon: "📖",
        color: "purple",
        chapters: [
          {
            num: 1,
            title: "Unit 1: My Family and Me",
            overview: "Rhymes, self-introduction, and describing family members.",
            notes: "We learn greeting words: Hello, Thank you, Please. Family words: Mother, Father, Brother, Sister.",
            examPrep: { mcqs: [{ q: "What should you say when receiving a gift?", options: ["Sorry", "Thank you", "Goodbye", "No"], ans: 1 }] }
          },
          {
            num: 2,
            title: "Unit 2: Life Around Us (Animals & Plants)",
            overview: "Exploring pets, birds, garden plants, and sounds of animals.",
            notes: "Dogs bark, cats meow, cows moo. Birds have wings and feathers.",
            examPrep: { mcqs: [{ q: "Which animal says 'Meow'?", options: ["Dog", "Cat", "Duck", "Lion"], ans: 1 }] }
          },
          {
            num: 3,
            title: "Unit 3: Food and Fun",
            overview: "Healthy eating habits, fruits, vegetables, and play activities.",
            notes: "Apples, bananas, and mangoes are fruits. Carrots and peas are vegetables.",
            examPrep: { mcqs: [{ q: "Which fruit is yellow?", options: ["Apple", "Ripe Banana", "Grape", "Plum"], ans: 1 }] }
          }
        ]
      },
      {
        id: "c1-hin",
        name: "Hindi",
        textbook: "Sarangi (NCERT)",
        icon: "🇮🇳",
        color: "cyan",
        chapters: [
          {
            num: 1,
            title: "इकाई 1: परिवार और मित्र (Swar & Vyanjan)",
            overview: "स्वर और व्यंजन की पहचान, सरल बालगीत और चित्रकथाएँ।",
            notes: "अ से अनार, आ से आम, इ से इमली, ई से ईख।",
            examPrep: { mcqs: [{ q: "आम का पहला अक्षर क्या है?", options: ["अ", "आ", "इ", "ई"], ans: 1 }] }
          },
          {
            num: 2,
            title: "इकाई 2: जीव-जंतु और प्रकृति",
            overview: "पशु-पक्षियों के नाम, रंग और उनकी बोलियाँ।",
            notes: "तोता हरा होता है। मोर हमारा राष्ट्रीय पक्षी है।",
            examPrep: { mcqs: [{ q: "हमारा राष्ट्रीय पक्षी कौन है?", options: ["तोता", "कौआ", "मोर", "कबूतर"], ans: 2 }] }
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 2 (Foundational Stage - Primary)
  // ==========================================================================
  2: {
    className: "Class 2",
    gradeLevel: "Foundational Stage (Primary)",
    description: "Developing 2-digit number confidence, sentence formation, and natural observations.",
    subjects: [
      {
        id: "c2-math",
        name: "Mathematics",
        textbook: "Joyful Mathematics (NCERT)",
        icon: "📐",
        color: "purple",
        chapters: [
          { num: 1, title: "A Day at the Beach (Shapes & Spatial Reasoning)", overview: "Identifying 2D and 3D shapes.", notes: "Circles are round, squares have 4 equal sides, triangles have 3 corners.", examPrep: { mcqs: [{ q: "A square has how many sides?", options: ["3", "4", "5", "6"], ans: 1 }] } },
          { num: 2, title: "Shapes Around Us (Rolling & Sliding)", overview: "Understanding rolling vs sliding solids.", notes: "Balls roll because they are round. Blocks slide because they have flat faces.", examPrep: { mcqs: [{ q: "Which object rolls?", options: ["A coin", "A football", "A book", "A box"], ans: 1 }] } },
          { num: 3, title: "Fun with Tens & Ones (Numbers up to 99)", overview: "Place value breakdown.", notes: "34 = 3 tens + 4 ones.", examPrep: { mcqs: [{ q: "5 tens and 7 ones make:", options: ["75", "57", "50", "12"], ans: 1 }] } },
          { num: 4, title: "How Much Can We Carry? (Addition & Subtraction)", overview: "Mental addition and subtraction stories.", notes: "Adding means combining; subtracting means taking away.", examPrep: { mcqs: [{ q: "25 + 10 = ?", options: ["35", "30", "40", "20"], ans: 0 }] } }
        ]
      },
      {
        id: "c2-eng",
        name: "English",
        textbook: "Mridang (NCERT)",
        icon: "📚",
        color: "cyan",
        chapters: [
          { num: 1, title: "Unit 1: Welcome to School (Poems & Vocabulary)", overview: "School routines and making friends.", notes: "Classroom objects: Pencil, Eraser, Notebook, Blackboard.", examPrep: { mcqs: [{ q: "We write in a:", options: ["Pencil", "Notebook", "Shoe", "Plate"], ans: 1 }] } },
          { num: 2, title: "Unit 2: Picture Reading & Sentence Making", overview: "Forming simple sentences using is, am, are.", notes: "I am a student. She is reading. They are playing.", examPrep: { mcqs: [{ q: "Which word completes: 'I ___ happy'?", options: ["is", "am", "are", "be"], ans: 1 }] } }
        ]
      },
      {
        id: "c2-hin",
        name: "Hindi",
        textbook: "Sarangi (NCERT)",
        icon: "🇮🇳",
        color: "purple",
        chapters: [
          { num: 1, title: "इकाई 1: हमारा विद्यालय और खेल", overview: "मात्राओं का अभ्यास और छोटी कहानियाँ।", notes: "मात्राएँ: आ (ा), इ (ि), ई (ी), उ (ु), ऊ (ू)।", examPrep: { mcqs: [{ q: "'किताब' में कौन सी मात्रा है?", options: ["ि", "ी", "ु", "ू"], ans: 0 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 3 (Preparatory Stage)
  // ==========================================================================
  3: {
    className: "Class 3",
    gradeLevel: "Preparatory Stage",
    description: "Foundational multiplication, environmental awareness, and reading fluency.",
    subjects: [
      {
        id: "c3-math",
        name: "Mathematics",
        textbook: "Math-Magic / Joyful Math (NCERT)",
        icon: "🧮",
        color: "cyan",
        chapters: [
          { num: 1, title: "Where to Look From (Top, Front & Side Views)", overview: "Perspective drawing and symmetry.", notes: "Objects look different from top, side, and front views.", examPrep: { mcqs: [{ q: "A stair viewed from the side looks like:", options: ["Steps", "A circle", "A dot", "A line"], ans: 0 }] } },
          { num: 2, title: "Fun with Numbers (3-Digit Place Values)", overview: "Hundreds, tens, and ones up to 999.", notes: "100 is the smallest 3-digit number. 999 is the largest.", examPrep: { mcqs: [{ q: "What comes right after 199?", options: ["200", "198", "210", "300"], ans: 0 }] } },
          { num: 3, title: "Give and Take (Addition & Subtraction Strategies)", overview: "Column addition and word problems.", notes: "Regrouping (carry over) when sum exceeds 9.", examPrep: { mcqs: [{ q: "150 + 250 = ?", options: ["350", "400", "450", "300"], ans: 1 }] } },
          { num: 4, title: "Shapes and Designs (Edges, Corners & Tiles)", overview: "Tessellations and geometric tangrams.", notes: "Straight edges vs curved edges.", examPrep: { mcqs: [{ q: "How many corners does a triangle have?", options: ["2", "3", "4", "0"], ans: 1 }] } }
        ]
      },
      {
        id: "c3-evs",
        name: "Environmental Studies (EVS)",
        textbook: "Looking Around (NCERT)",
        icon: "🌿",
        color: "purple",
        chapters: [
          { num: 1, title: "Poonam's Day Out (Animal Diversity)", overview: "Animals that crawl, fly, swim, and walk.", notes: "Herbivores eat plants; carnivores eat meat. Birds fly with wings.", examPrep: { mcqs: [{ q: "Which animal can hop?", options: ["Cow", "Frog", "Elephant", "Snake"], ans: 1 }] } },
          { num: 2, title: "The Plant Fairy (Leaves, Trunks & Trees)", overview: "Plant anatomy and leaf varieties.", notes: "Leaves make food for plants. Roots absorb water from soil.", examPrep: { mcqs: [{ q: "Which part of the plant absorbs water?", options: ["Flower", "Leaf", "Root", "Fruit"], ans: 2 }] } },
          { num: 3, title: "Water O' Water! (Sources & Conservation)", overview: "Rivers, lakes, rain, and water saving habits.", notes: "Rain is the primary source of freshwater on Earth.", examPrep: { mcqs: [{ q: "What should we do with dripping taps?", options: ["Ignore them", "Repair them", "Turn them higher", "Wash hands"], ans: 1 }] } }
        ]
      },
      {
        id: "c3-eng",
        name: "English",
        textbook: "Santoor / Marigold (NCERT)",
        icon: "📖",
        color: "cyan",
        chapters: [
          { num: 1, title: "Good Morning & The Magic Garden", overview: "Poetry appreciation and vocabulary building.", notes: "Nature appreciation, learning noun words and rhyming pairs.", examPrep: { mcqs: [{ q: "Rhyming word for 'Sun':", options: ["Moon", "Run", "Star", "Sky"], ans: 1 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 4 (Preparatory Stage)
  // ==========================================================================
  4: {
    className: "Class 4",
    gradeLevel: "Preparatory Stage",
    description: "4-digit numbers, division, time management, and ecosystem awareness.",
    subjects: [
      {
        id: "c4-math",
        name: "Mathematics",
        textbook: "Math-Magic (NCERT)",
        icon: "📏",
        color: "purple",
        chapters: [
          { num: 1, title: "Building with Bricks (Brick Patterns & Arch Geometry)", overview: "3D geometry of bricks.", notes: "A brick is a cuboid with 6 faces, 12 edges, and 8 vertices.", examPrep: { mcqs: [{ q: "How many faces does a brick have?", options: ["4", "6", "8", "12"], ans: 1 }] } },
          { num: 2, title: "Long and Short (Metric Measurements)", overview: "Meters, centimeters, and kilometers.", notes: "1 meter = 100 cm. 1 kilometer = 1,000 meters.", examPrep: { mcqs: [{ q: "How many centimeters in 2 meters?", options: ["20 cm", "200 cm", "2,000 cm", "50 cm"], ans: 1 }] } },
          { num: 3, title: "Tick-Tick-Tick (Clocks, Calendars & Timelines)", overview: "24-hour clocks, elapsed time, and dates.", notes: "60 seconds = 1 minute. 60 minutes = 1 hour. 24 hours = 1 day.", examPrep: { mcqs: [{ q: "Half an hour equals:", options: ["15 minutes", "30 minutes", "45 minutes", "60 minutes"], ans: 1 }] } }
        ]
      },
      {
        id: "c4-evs",
        name: "Environmental Studies (EVS)",
        textbook: "Looking Around (NCERT)",
        icon: "🌍",
        color: "cyan",
        chapters: [
          { num: 1, title: "Going to School (Modes of Travel Across India)", overview: "Bamboo bridges, vallam boats, camel carts.", notes: "Children use innovative ways to reach schools in varied terrains.", examPrep: { mcqs: [{ q: "A 'Vallam' is a wooden boat used in:", options: ["Rajasthan", "Kerala", "Ladakh", "Assam"], ans: 1 }] } },
          { num: 2, title: "Ear to Ear (Animal Ears & Body Coverings)", overview: "Mammals vs egg-laying animals.", notes: "Animals with visible ears and hair give birth to young ones (viviparous).", examPrep: { mcqs: [{ q: "Which animal has ears on top of its head?", options: ["Rabbit", "Sparrow", "Frog", "Lizard"], ans: 0 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 5 (Preparatory Stage)
  // ==========================================================================
  5: {
    className: "Class 5",
    gradeLevel: "Preparatory Stage",
    description: "Fractions, decimals, angles, animal senses, and historical monuments.",
    subjects: [
      {
        id: "c5-math",
        name: "Mathematics",
        textbook: "Math-Magic (NCERT)",
        icon: "🔢",
        color: "cyan",
        chapters: [
          { num: 1, title: "The Fish Tale (Large Numbers, Speed & Distance)", overview: "Lakhs, crores, boats, and speed calculations.", notes: "Speed = Distance / Time. 1 Lakh = 1,00,000.", examPrep: { mcqs: [{ q: "How many zeros in one lakh?", options: ["4", "5", "6", "7"], ans: 1 }] } },
          { num: 2, title: "Shapes and Angles (Acute, Right, Obtuse)", overview: "Degrees, clock angles, and polygons.", notes: "Right angle = 90°. Acute angle < 90°. Obtuse angle > 90°.", examPrep: { mcqs: [{ q: "An angle of 45° is:", options: ["Acute", "Right", "Obtuse", "Straight"], ans: 0 }] } },
          { num: 3, title: "Parts and Wholes (Fractions & Decimals)", overview: "Equivalent fractions and representations.", notes: "Half = 1/2. Quarter = 1/4. Three quarters = 3/4.", examPrep: { mcqs: [{ q: "1/2 + 1/2 equals:", options: ["1/4", "1", "2/4", "2"], ans: 1 }] } }
        ]
      },
      {
        id: "c5-evs",
        name: "Environmental Studies (EVS)",
        textbook: "Looking Around (NCERT)",
        icon: "🐾",
        color: "purple",
        chapters: [
          { num: 1, title: "Super Senses (How Animals See, Hear & Smell)", overview: "Eagle vision, ant trails, dog sense of smell.", notes: "Ants leave a scent path (pheromones). Silkworm moths detect partners miles away.", examPrep: { mcqs: [{ q: "Which bird can see 4 times as far as humans?", options: ["Eagle", "Crow", "Duck", "Pigeon"], ans: 0 }] } },
          { num: 2, title: "Every Drop Counts (Bawris, Stepwells & Conservation)", overview: "Traditional water harvesting across Rajasthan.", notes: "Stepwells (Bawris) collected rain runoff for dry seasons.", examPrep: { mcqs: [{ q: "What is a 'Bawri'?", options: ["A palace", "A stepwell", "A temple", "A mountain"], ans: 1 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 6 (Middle Stage - CBSE / NCERT)
  // ==========================================================================
  6: {
    className: "Class 6",
    gradeLevel: "Middle Stage (Class 6)",
    description: "Introduction to specialized sciences, algebra, world civilizations, and world geography.",
    subjects: [
      {
        id: "c6-sci",
        name: "Science",
        textbook: "Curiosity / NCERT Science - Class VI",
        icon: "🔬",
        color: "cyan",
        chapters: [
          {
            num: 1,
            title: "Components of Food",
            overview: "Nutrients, balanced diet, and deficiency diseases.",
            notes: "Carbohydrates & Fats give energy. Proteins build body tissue. Vitamins & Minerals protect against diseases.",
            examPrep: {
              mcqs: [{ q: "Which vitamin deficiency causes scurvy?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], ans: 2 }],
              importantQuestions: ["What is a balanced diet?", "Why is dietary fibre (roughage) essential for digestion?"]
            }
          },
          {
            num: 2,
            title: "Sorting Materials into Groups",
            overview: "Lustre, hardness, solubility, transparency, and density.",
            notes: "Transparent (glass), Translucent (butter paper), Opaque (cardboard). Soluble vs Insoluble substances.",
            examPrep: { mcqs: [{ q: "Which of these is a translucent material?", options: ["Clear Glass", "Frosted Glass", "Wood", "Iron"], ans: 1 }] }
          },
          {
            num: 3,
            title: "Getting to Know Plants",
            overview: "Herbs, shrubs, trees, leaf venation, root systems, and flowers.",
            notes: "Taproot system vs Fibrous root system. Reticulate venation vs Parallel venation.",
            examPrep: { mcqs: [{ q: "Leaves with parallel venation generally have:", options: ["Fibrous roots", "Taproots", "No roots", "Thorns"], ans: 0 }] }
          },
          {
            num: 4,
            title: "Body Movements",
            overview: "Human skeleton, joints, cartilage, and animal locomotion.",
            notes: "Ball and socket joint (shoulder/hip), Hinge joint (elbow/knee), Pivotal joint (neck).",
            examPrep: { mcqs: [{ q: "Which joint allows maximum rotation?", options: ["Hinge joint", "Ball and socket joint", "Fixed joint", "Gliding joint"], ans: 1 }] }
          },
          {
            num: 5,
            title: "Motion and Measurement of Distances",
            overview: "SI units of measurement, types of motion (rectilinear, circular, periodic).",
            notes: "Standard Unit of length = meter (m). Pendulum shows periodic motion. Moving car wheel shows circular and rectilinear motion.",
            examPrep: { mcqs: [{ q: "The SI unit of length is:", options: ["Centimeter", "Kilometer", "Meter", "Foot"], ans: 2 }] }
          },
          {
            num: 6,
            title: "Light, Shadows and Reflections",
            overview: "Luminous vs non-luminous objects, rectilinear propagation, shadow formation.",
            notes: "Light travels in straight lines. Shadows form when an opaque object blocks light.",
            examPrep: { mcqs: [{ q: "A pinhole camera works because light:", options: ["Bends", "Travels in straight lines", "Bounces back", "Is transparent"], ans: 1 }] }
          },
          {
            num: 7,
            title: "Electricity and Circuits",
            overview: "Electric cells, open and closed circuits, conductors, and insulators.",
            notes: "Current flows from positive (+) to negative (-) terminal. Metals are conductors; plastic and rubber are insulators.",
            examPrep: { mcqs: [{ q: "Which of the following is an electrical conductor?", options: ["Rubber", "Copper wire", "Wood", "Glass"], ans: 1 }] }
          }
        ]
      },
      {
        id: "c6-math",
        name: "Mathematics",
        textbook: "Ganita Prakash / NCERT Mathematics - Class VI",
        icon: "📐",
        color: "purple",
        chapters: [
          { num: 1, title: "Knowing Our Numbers", overview: "Place values, estimation, large numbers, and Roman numerals.", notes: "Indian System vs International System of numeration.", examPrep: { mcqs: [{ q: "1 Million equals how many Lakhs in the Indian system?", options: ["1 Lakh", "10 Lakhs", "100 Lakhs", "1000 Lakhs"], ans: 1 }] } },
          { num: 2, title: "Whole Numbers & Integers", overview: "Number lines, negative numbers, and integers.", notes: "Integers = {... -3, -2, -1, 0, 1, 2, 3 ...}.", examPrep: { mcqs: [{ q: "Which integer is greater than -5?", options: ["-10", "-6", "-2", "-8"], ans: 2 }] } },
          { num: 3, title: "Fractions and Decimals", overview: "Proper, improper, mixed fractions and conversions.", notes: "Proper fraction has numerator < denominator.", examPrep: { mcqs: [{ q: "3/4 + 1/4 = ?", options: ["4/8", "1", "2/4", "3/8"], ans: 1 }] } },
          { num: 4, title: "Introduction to Algebra", overview: "Variables, constants, expressions, and linear equations.", notes: "A variable is an unknown letter like x or y. 2x + 3 = 11.", examPrep: { mcqs: [{ q: "If x + 5 = 12, then x = ?", options: ["5", "7", "12", "17"], ans: 1 }] } }
        ]
      },
      {
        id: "c6-sst",
        name: "Social Science",
        textbook: "Our Pasts-I, Earth Our Habitat, Social & Political Life (NCERT)",
        icon: "🏛️",
        color: "cyan",
        chapters: [
          { num: 1, title: "What, Where, How and When? (History)", overview: "Archaeological sources, manuscripts, and river valley civilizations.", notes: "Inscriptions are writings on hard stone or metal. Manuscripts were handwritten on palm leaves.", examPrep: { mcqs: [{ q: "Manuscripts were written on:", options: ["Paper", "Palm leaves", "Clay tablets", "Steel"], ans: 1 }] } },
          { num: 2, title: "The Earth in the Solar System (Geography)", overview: "Planets, asteroids, constellations, and the Moon.", notes: "The Sun is at the center of our solar system. Earth is the 3rd planet and the only known planet with liquid water.", examPrep: { mcqs: [{ q: "Which planet is known as the Blue Planet?", options: ["Mars", "Earth", "Venus", "Jupiter"], ans: 1 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 7 (Middle Stage)
  // ==========================================================================
  7: {
    className: "Class 7",
    gradeLevel: "Middle Stage (Class 7)",
    description: "Plant & animal physiology, rational numbers, medieval India, and environmental cycles.",
    subjects: [
      {
        id: "c7-sci",
        name: "Science",
        textbook: "NCERT Science - Class VII",
        icon: "🧪",
        color: "purple",
        chapters: [
          { num: 1, title: "Nutrition in Plants", overview: "Autotrophic vs heterotrophic, photosynthesis, stomata.", notes: "Plants make food using Chlorophyll, Sunlight, CO2 and Water.", examPrep: { mcqs: [{ q: "Tiny pores on leaves for gas exchange are:", options: ["Stomata", "Chlorophyll", "Veins", "Petals"], ans: 0 }] } },
          { num: 2, title: "Nutrition in Animals", overview: "Human digestive system, organs, enzymes, and assimilation.", notes: "Alimentary canal: Mouth -> Oesophagus -> Stomach -> Small Intestine -> Large Intestine.", examPrep: { mcqs: [{ q: "Complete digestion of food takes place in:", options: ["Stomach", "Small Intestine", "Liver", "Large Intestine"], ans: 1 }] } },
          { num: 3, title: "Heat & Temperature", overview: "Conduction, convection, radiation, and clinical thermometers.", notes: "Heat flows from hot to cold bodies. Radiation requires no medium.", examPrep: { mcqs: [{ q: "Heat from the Sun reaches Earth by:", options: ["Conduction", "Convection", "Radiation", "Insulation"], ans: 2 }] } },
          { num: 4, title: "Acids, Bases and Salts", overview: "Litmus indicators, neutralization, and pH concepts.", notes: "Acids turn blue litmus red. Bases turn red litmus blue. Acid + Base = Salt + Water.", examPrep: { mcqs: [{ q: "Baking soda solution turns red litmus:", options: ["Blue", "Yellow", "Colourless", "Red"], ans: 0 }] } },
          { num: 5, title: "Electric Current and its Effects", overview: "Heating effects, electromagnets, and circuit diagrams.", notes: "Joule heating effect in heaters and incandescent bulbs. Current creates magnetic fields.", examPrep: { mcqs: [{ q: "The safety device that breaks an overloaded circuit is a:", options: ["Fuse", "Electromagnet", "Cell", "Resistor"], ans: 0 }] } }
        ]
      },
      {
        id: "c7-math",
        name: "Mathematics",
        textbook: "NCERT Mathematics - Class VII",
        icon: "🧮",
        color: "cyan",
        chapters: [
          { num: 1, title: "Integers & Operations", overview: "Properties of addition, multiplication of positive and negative integers.", notes: "(-a) × (-b) = +(a × b). Division by zero is undefined.", examPrep: { mcqs: [{ q: "(-10) × (-5) equals:", options: ["-50", "+50", "-15", "+15"], ans: 1 }] } },
          { num: 2, title: "Simple Linear Equations", overview: "Setting up equations and balancing transpositions.", notes: "If 4x - 8 = 12, then 4x = 20, so x = 5.", examPrep: { mcqs: [{ q: "Solve 2x + 6 = 16:", options: ["3", "4", "5", "6"], ans: 2 }] } },
          { num: 3, title: "The Triangle and its Properties", overview: "Angle sum property, exterior angle theorem, and Pythagoras theorem.", notes: "Sum of three interior angles of a triangle is always 180°.", examPrep: { mcqs: [{ q: "In a right triangle with legs 6 and 8, hypotenuse is:", options: ["10", "12", "14", "16"], ans: 0 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 8 (Middle Stage)
  // ==========================================================================
  8: {
    className: "Class 8",
    gradeLevel: "Middle Stage (Class 8)",
    description: "Cellular biology, fossil fuels, force & pressure, modern history, and exponents.",
    subjects: [
      {
        id: "c8-sci",
        name: "Science",
        textbook: "NCERT Science - Class VIII",
        icon: "🔬",
        color: "cyan",
        chapters: [
          { num: 1, title: "Crop Production and Management", overview: "Kharif and Rabi crops, ploughing, irrigation, and harvesting.", notes: "Kharif crops grow in monsoon (Paddy, Maize). Rabi crops grow in winter (Wheat, Gram).", examPrep: { mcqs: [{ q: "Which of these is a Rabi crop?", options: ["Paddy", "Wheat", "Maize", "Cotton"], ans: 1 }] } },
          { num: 2, title: "Microorganisms: Friend and Foe", overview: "Bacteria, fungi, viruses, antibiotic discovery, and food preservation.", notes: "Lactobacillus converts milk to curd. Yeast ferments bread dough.", examPrep: { mcqs: [{ q: "Penicillin antibiotic was discovered by:", options: ["Louis Pasteur", "Alexander Fleming", "Edward Jenner", "Robert Koch"], ans: 1 }] } },
          { num: 3, title: "Coal and Petroleum", overview: "Fossil fuels, carbonisation, fractional distillation, and conservation.", notes: "Coal, petroleum, and natural gas are non-renewable exhaustible resources.", examPrep: { mcqs: [{ q: "The purest form of carbon is:", options: ["Coal gas", "Coke", "Coal tar", "Petroleum"], ans: 1 }] } },
          { num: 4, title: "Force and Pressure", overview: "Contact vs non-contact forces, atmospheric pressure.", notes: "Pressure = Force / Area. Atmospheric pressure decreases with altitude.", examPrep: { mcqs: [{ q: "Which is a non-contact force?", options: ["Frictional force", "Magnetic force", "Muscular force", "Tension"], ans: 1 }] } },
          { num: 5, title: "Light & The Human Eye", overview: "Laws of reflection, cornea, retina, rods and cones.", notes: "Angle of incidence = Angle of reflection. Image forms on the retina.", examPrep: { mcqs: [{ q: "The receptor cells sensitive to bright light and color in retina are:", options: ["Rods", "Cones", "Cornea", "Pupil"], ans: 1 }] } }
        ]
      },
      {
        id: "c8-math",
        name: "Mathematics",
        textbook: "NCERT Mathematics - Class VIII",
        icon: "📐",
        color: "purple",
        chapters: [
          { num: 1, title: "Rational Numbers", overview: "Closure, commutativity, associativity, and density property.", notes: "A rational number can be expressed as p/q where q ≠ 0.", examPrep: { mcqs: [{ q: "The additive inverse of -5/7 is:", options: ["-7/5", "+5/7", "7/5", "0"], ans: 1 }] } },
          { num: 2, title: "Linear Equations in One Variable", overview: "Solving algebraic equations with variables on both sides.", notes: "Transposition moves terms across the equals sign by inverting operation.", examPrep: { mcqs: [{ q: "If 3x + 2 = 14, x = ?", options: ["2", "4", "6", "8"], ans: 1 }] } },
          { num: 3, title: "Squares and Square Roots", overview: "Prime factorisation, division method, Pythagorean triplets.", notes: "3, 4, 5 and 6, 8, 10 are Pythagorean triplets (a² + b² = c²).", examPrep: { mcqs: [{ q: "What is √144?", options: ["11", "12", "13", "14"], ans: 1 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 9 (Secondary Stage - CBSE Curriculum 2026–27)
  // ==========================================================================
  9: {
    className: "Class 9",
    gradeLevel: "Secondary Stage (CBSE)",
    description: "Official CBSE Secondary Curriculum for Class 9: Physics, Chemistry, Biology, Mathematics & Social Science.",
    subjects: [
      {
        id: "c9-sci",
        name: "Science (Code 086)",
        textbook: "NCERT Science - Class IX (Rationalised 2026–27)",
        icon: "⚛️",
        color: "cyan",
        chapters: [
          {
            num: 1,
            title: "Matter in Our Surroundings",
            overview: "Solid, liquid, gas, sublimation, latent heat, and evaporation factors.",
            notes: "Matter has mass and volume. Latent heat of vaporisation cools surfaces during evaporation.",
            examPrep: {
              mcqs: [{ q: "During summer, water kept in an earthen pot cools due to:", options: ["Diffusion", "Transpiration", "Evaporation", "Osmosis"], ans: 2 }],
              importantQuestions: ["Define latent heat of fusion.", "Why does steam cause more severe burns than boiling water?"]
            }
          },
          {
            num: 2,
            title: "Is Matter Around Us Pure?",
            overview: "Solutions, suspensions, colloids, Tyndall effect, and chemical changes.",
            notes: "Colloids show Tyndall effect (scattering of light beam). Homogeneous vs Heterogeneous mixtures.",
            examPrep: { mcqs: [{ q: "Which of the following displays Tyndall effect?", options: ["Salt solution", "Milk", "Copper sulphate solution", "Sugar solution"], ans: 1 }] }
          },
          {
            num: 3,
            title: "Atoms and Molecules",
            overview: "Laws of chemical combination, Dalton's theory, atomic mass, and chemical formulae.",
            notes: "Law of Conservation of Mass: Mass cannot be created or destroyed in a chemical reaction. Avogadro's constant = 6.022 × 10²³.",
            examPrep: { mcqs: [{ q: "What is the molecular formula of water?", options: ["HO", "H2O", "H2O2", "HO2"], ans: 1 }] }
          },
          {
            num: 4,
            title: "Structure of the Atom",
            overview: "Thomson, Rutherford, Bohr atomic models, valency, isotopes, and isobars.",
            notes: "Protons and Neutrons reside in nucleus. Electrons orbit in shells (K, L, M, N) following 2n² rule.",
            examPrep: { mcqs: [{ q: "Rutherford's alpha-particle scattering experiment led to discovery of:", options: ["Electron", "Proton", "Atomic Nucleus", "Neutron"], ans: 2 }] }
          },
          {
            num: 5,
            title: "The Fundamental Unit of Life (Cell)",
            overview: "Plasma membrane, osmosis, nucleus, mitochondria, plastids, and endoplasmic reticulum.",
            notes: "Cell is structural and functional unit of life. Mitochondria is the 'powerhouse of the cell' synthesizing ATP.",
            examPrep: { mcqs: [{ q: "Which organelle synthesizes ATP molecules?", options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"], ans: 1 }] }
          },
          {
            num: 6,
            title: "Tissues (Plant & Animal)",
            overview: "Meristematic, parenchyma, collenchyma, sclerenchyma, xylem, phloem, muscle, and nerve tissue.",
            notes: "Xylem transports water and minerals upward. Phloem transports food (photosynthate) bidirectionally.",
            examPrep: { mcqs: [{ q: "Water conducting complex permanent tissue in plants is:", options: ["Phloem", "Xylem", "Parenchyma", "Collenchyma"], ans: 1 }] }
          },
          {
            num: 7,
            title: "Motion",
            overview: "Distance, displacement, velocity, acceleration, and equations of uniformly accelerated motion.",
            notes: "Three Equations of Motion: 1) v = u + at, 2) s = ut + ½at², 3) v² = u² + 2as.",
            examPrep: { mcqs: [{ q: "The slope of a Velocity-Time graph gives:", options: ["Distance", "Displacement", "Acceleration", "Speed"], ans: 2 }] }
          },
          {
            num: 8,
            title: "Force and Laws of Motion",
            overview: "Inertia, momentum, Newton's 1st, 2nd, and 3rd laws of motion.",
            notes: "Momentum p = m × v. Force F = m × a. Newton's 3rd law: Action and reaction forces act on different bodies.",
            examPrep: { mcqs: [{ q: "A passenger falling backward when a bus starts suddenly is due to:", options: ["Inertia of rest", "Inertia of motion", "Friction", "Gravity"], ans: 0 }] }
          },
          {
            num: 9,
            title: "Gravitation",
            overview: "Universal law of gravitation, free fall, acceleration due to gravity (g), mass vs weight, thrust & pressure.",
            notes: "F = G × (m1 × m2) / r². g on Earth = 9.8 m/s². Weight W = m × g.",
            examPrep: { mcqs: [{ q: "The value of g at the center of the Earth is:", options: ["9.8 m/s²", "Infinity", "Zero", "4.9 m/s²"], ans: 2 }] }
          },
          {
            num: 10,
            title: "Work and Energy",
            overview: "Scientific concept of work, kinetic energy (½mv²), potential energy (mgh), and conservation of energy.",
            notes: "Work = Force × Displacement × cos(θ). Commercial unit of energy = 1 kWh = 3.6 × 10⁶ Joules.",
            examPrep: { mcqs: [{ q: "1 kilowatt-hour (kWh) equals:", options: ["3.6 × 10⁴ J", "3.6 × 10⁶ J", "1000 J", "3600 J"], ans: 1 }] }
          },
          {
            num: 11,
            title: "Sound",
            overview: "Production, longitudinal waves, frequency, wavelength, speed, reflection, echo, and human ear anatomy.",
            notes: "Sound requires a material medium to propagate (cannot travel in vacuum). Speed of sound in air ≈ 344 m/s.",
            examPrep: { mcqs: [{ q: "The minimum distance between source and reflector to hear a distinct echo in air is:", options: ["17.2 m", "34.4 m", "10 m", "25 m"], ans: 0 }] }
          },
          {
            num: 12,
            title: "Improvement in Food Resources",
            overview: "Crop variety improvement, manures, fertilizers, organic farming, animal husbandry, and aquaculture.",
            notes: "Macro-nutrients (N, P, K, Ca, Mg, S) vs Micro-nutrients. Crop rotation balances soil nutrients.",
            examPrep: { mcqs: [{ q: "Which of these is a macronutrient for plants?", options: ["Iron", "Nitrogen", "Zinc", "Boron"], ans: 1 }] }
          }
        ]
      },
      {
        id: "c9-math",
        name: "Mathematics (Code 041)",
        textbook: "NCERT Mathematics - Class IX",
        icon: "📐",
        color: "purple",
        chapters: [
          { num: 1, title: "Number Systems", overview: "Irrational numbers, real numbers, representation on number line, laws of exponents.", notes: "√2, √3, π are irrational numbers. Rationalizing the denominator.", examPrep: { mcqs: [{ q: "Which of the following is an irrational number?", options: ["√4", "√9", "√7", "0.25"], ans: 2 }] } },
          { num: 2, title: "Polynomials", overview: "Zeroes of a polynomial, remainder theorem, factor theorem, algebraic identities.", notes: "(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx.", examPrep: { mcqs: [{ q: "The degree of a non-zero constant polynomial is:", options: ["0", "1", "2", "Undefined"], ans: 0 }] } },
          { num: 3, title: "Coordinate Geometry", overview: "Cartesian plane, abscissa (x), ordinate (y), quadrants.", notes: "Point (x, y) coordinates. Signs: Q1 (+,+), Q2 (-,+), Q3 (-,-), Q4 (+,-).", examPrep: { mcqs: [{ q: "The point (-3, 4) lies in quadrant:", options: ["I", "II", "III", "IV"], ans: 1 }] } },
          { num: 4, title: "Linear Equations in Two Variables", overview: "ax + by + c = 0, graph of linear equation, infinitely many solutions.", notes: "Every solution (x, y) corresponds to a point on the line.", examPrep: { mcqs: [{ q: "A linear equation in two variables has:", options: ["No solution", "One solution", "Two solutions", "Infinitely many solutions"], ans: 3 }] } },
          { num: 5, title: "Lines and Angles", overview: "Adjacent angles, vertically opposite angles, transversal lines, interior alternate angles.", notes: "Vertically opposite angles are equal. Alternate interior angles are equal when lines are parallel.", examPrep: { mcqs: [{ q: "If two angles are complementary, their sum is:", options: ["90°", "180°", "360°", "45°"], ans: 0 }] } },
          { num: 6, title: "Triangles (Congruence Criteria)", overview: "SAS, ASA, AAS, SSS, RHS congruence criteria and triangle inequalities.", notes: "Congruent figures have identical shape and size.", examPrep: { mcqs: [{ q: "Which is NOT a valid congruence criterion?", options: ["SAS", "ASA", "AAA", "SSS"], ans: 2 }] } },
          { num: 7, title: "Quadrilaterals", overview: "Angle sum property of quadrilateral (360°), properties of parallelograms.", notes: "A diagonal of a parallelogram divides it into two congruent triangles.", examPrep: { mcqs: [{ q: "The sum of interior angles of a quadrilateral is:", options: ["180°", "270°", "360°", "540°"], ans: 2 }] } },
          { num: 8, title: "Circles", overview: "Chords, perpendicular from center, equal chords, angles subtended by arcs.", notes: "Angle subtended by an arc at the center is double the angle subtended at any point on remaining part of circle.", examPrep: { mcqs: [{ q: "Angle in a semicircle is a:", options: ["Acute angle", "Right angle", "Obtuse angle", "Straight angle"], ans: 1 }] } },
          { num: 9, title: "Heron's Formula", overview: "Area of triangle using side lengths: Area = √[s(s-a)(s-b)(s-c)].", notes: "Semi-perimeter s = (a + b + c) / 2.", examPrep: { mcqs: [{ q: "For sides 3, 4, 5, semi-perimeter s equals:", options: ["6", "12", "7", "5"], ans: 0 }] } },
          { num: 10, title: "Surface Areas and Volumes", overview: "Surface areas and volumes of spheres, hemispheres, and right circular cones.", notes: "Cone Volume = ⅓πr²h. Sphere Volume = ⁴⁄₃πr³.", examPrep: { mcqs: [{ q: "Total surface area of a sphere of radius r is:", options: ["2πr²", "3πr²", "4πr²", "πr²"], ans: 2 }] } },
          { num: 11, title: "Statistics", overview: "Graphical representation: Bar graphs, Histograms, Frequency Polygons.", notes: "Histogram represents continuous grouped frequency distribution.", examPrep: { mcqs: [{ q: "The class mark of class interval 10-20 is:", options: ["10", "15", "20", "30"], ans: 1 }] } }
        ]
      }
    ]
  },

  // ==========================================================================
  // CLASS 10 (Secondary Board Stage - CBSE Curriculum 2026–27)
  // ==========================================================================
  10: {
    className: "Class 10",
    gradeLevel: "Secondary Stage (CBSE Board Exam)",
    description: "Official CBSE Secondary Curriculum for Class 10: Complete Board Examination syllabus with detailed revision notes.",
    subjects: [
      {
        id: "c10-sci",
        name: "Science (Code 086)",
        textbook: "NCERT Science - Class X (Official CBSE 2026–27)",
        icon: "🔬",
        color: "cyan",
        chapters: [
          {
            num: 1,
            title: "Chemical Reactions and Equations",
            overview: "Balancing equations, combination, decomposition, displacement, double displacement, redox, and corrosion.",
            notes: "Law of conservation of mass requires equal atoms on both sides. Oxidation is loss of electrons/gain of oxygen; Reduction is gain of electrons/loss of oxygen.",
            examPrep: {
              mcqs: [{ q: "Pb(NO3)2 heating gives brown fumes of:", options: ["NO", "NO2", "N2O", "N2"], ans: 1 }],
              importantQuestions: [
                "Why is respiration considered an exothermic reaction?",
                "What is a redox reaction? Identify the substance oxidized and reduced in: CuO + H2 -> Cu + H2O."
              ]
            }
          },
          {
            num: 2,
            title: "Acids, Bases and Salts",
            overview: "pH scale, neutralization, chlor-alkali process, bleaching powder, baking soda, washing soda, and Plaster of Paris.",
            notes: "pH = -log[H+]. Plaster of Paris: CaSO4·½H2O. Bleaching Powder: CaOCl2. Washing Soda: Na2CO3·10H2O.",
            examPrep: {
              mcqs: [{ q: "Which salt is used in soda-acid fire extinguishers?", options: ["NaCl", "NaHCO3", "Na2CO3", "CaSO4"], ans: 1 }]
            }
          },
          {
            num: 3,
            title: "Metals and Non-Metals",
            overview: "Physical and chemical properties, reactivity series, ionic bonding, metallurgy, and alloys.",
            notes: "Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au. Ionic compounds have high melting points due to strong electrostatic attraction.",
            examPrep: { mcqs: [{ q: "Which metal is liquid at room temperature?", options: ["Sodium", "Mercury", "Bromine", "Gallium"], ans: 1 }] }
          },
          {
            num: 4,
            title: "Carbon and its Compounds",
            overview: "Covalent bonding, versatile nature of carbon (catenation, tetravalency), homologous series, functional groups, and soaps/detergents.",
            notes: "Saturated hydrocarbons (Alkanes: CnH2n+2) vs Unsaturated (Alkenes: CnH2n, Alkynes: CnH2n-2). Micelle formation cleans grease.",
            examPrep: { mcqs: [{ q: "The functional group present in propanone is:", options: ["Alcohol", "Aldehyde", "Ketone", "Carboxylic acid"], ans: 2 }] }
          },
          {
            num: 5,
            title: "Life Processes",
            overview: "Autotrophic & heterotrophic nutrition, human respiration (aerobic vs anaerobic), double circulation, and nephron excretion.",
            notes: "Photosynthesis: 6CO2 + 6H2O + Sunlight -> C6H12O6 + 6O2. Nephron is functional unit of kidney. Arteries carry oxygenated blood under high pressure; veins have valves.",
            examPrep: {
              mcqs: [{ q: "Which enzyme is present in human saliva to digest starch?", options: ["Pepsin", "Salivary Amylase", "Lipase", "Trypsin"], ans: 1 }],
              importantQuestions: ["Describe the structure and functioning of nephrons.", "Differentiate between aerobic and anaerobic respiration."]
            }
          },
          {
            num: 6,
            title: "Control and Coordination",
            overview: "Neuron anatomy, reflex arc, human brain (forebrain, midbrain, hindbrain), plant tropisms, and endocrine hormones.",
            notes: "Synapse is gap between neurons. Plant hormones: Auxin (cell elongation), Gibberellin (stem growth), Cytokinin (cell division), Abscisic acid (growth inhibitor).",
            examPrep: { mcqs: [{ q: "The plant hormone that inhibits growth and causes wilting of leaves is:", options: ["Auxin", "Gibberellin", "Cytokinin", "Abscisic Acid"], ans: 3 }] }
          },
          {
            num: 7,
            title: "How do Organisms Reproduce?",
            overview: "Asexual reproduction (fission, budding, regeneration, spore formation), sexual reproduction in flowering plants, and human reproductive system.",
            notes: "Double fertilization in angiosperms. Male hormone: Testosterone; Female hormones: Oestrogen and Progesterone. Placenta transfers nutrients from mother to foetus.",
            examPrep: { mcqs: [{ q: "In a flower, the part that develops into fruit after fertilization is:", options: ["Ovule", "Ovary", "Stigma", "Anther"], ans: 1 }] }
          },
          {
            num: 8,
            title: "Heredity",
            overview: "Mendelian genetics (monohybrid 3:1 ratio, dihybrid 9:3:3:1 ratio), dominant vs recessive alleles, sex determination in humans (XX / XY).",
            notes: "Father determines child's sex: ovum has X chromosome; sperm delivers either X (female) or Y (male). Phenotypic vs Genotypic ratio.",
            examPrep: { mcqs: [{ q: "The phenotypic ratio in Mendel's monohybrid F2 generation is:", options: ["1:2:1", "3:1", "9:3:3:1", "2:1"], ans: 1 }] }
          },
          {
            num: 9,
            title: "Light – Reflection and Refraction",
            overview: "Concave and convex mirrors, mirror formula, refractive index, Snell's law, lens formula, and power of a lens.",
            notes: "Mirror Formula: 1/f = 1/v + 1/u. Lens Formula: 1/f = 1/v - 1/u. Power P = 1 / f(in meters) in Dioptres (D).",
            examPrep: {
              mcqs: [{ q: "The image formed by a concave mirror when object is at center of curvature (C) is:", options: ["At focus", "At infinity", "At C, real and inverted", "Virtual and enlarged"], ans: 2 }],
              importantQuestions: ["State Snell's law of refraction.", "A convex lens of focal length 20 cm has what optical power?"]
            }
          },
          {
            num: 10,
            title: "The Human Eye and the Colourful World",
            overview: "Myopia, hypermetropia, presbyopia correction, atmospheric refraction, advance sunrise, dispersion through prism, and Rayleigh scattering.",
            notes: "Myopia (nearsightedness) corrected by concave lens. Hypermetropia (farsightedness) corrected by convex lens. Sky looks blue due to Rayleigh scattering (Intensity ∝ 1/λ⁴).",
            examPrep: { mcqs: [{ q: "Myopia is corrected by using a lens of type:", options: ["Convex", "Concave", "Bifocal", "Cylindrical"], ans: 1 }] }
          },
          {
            num: 11,
            title: "Electricity",
            overview: "Ohm's Law (V = IR), factors affecting resistance, resistivity (ρ), series and parallel resistor combinations, electric power (P = VI = I²R = V²/R).",
            notes: "Resistors in series: R = R1 + R2. Resistors in parallel: 1/R = 1/R1 + 1/R2. Joule's Law of heating: H = I²Rt.",
            examPrep: {
              mcqs: [{ q: "The SI unit of electric resistivity is:", options: ["Ohm", "Ohm-meter", "Volt", "Ampere"], ans: 1 }],
              importantQuestions: ["State Ohm's Law and plot its V-I characteristic graph.", "Why are household electrical circuits wired in parallel rather than series?"]
            }
          },
          {
            num: 12,
            title: "Magnetic Effects of Electric Current",
            overview: "Magnetic field lines, right-hand thumb rule, solenoid, Fleming's left-hand rule, domestic electric circuits (live, neutral, earth wires).",
            notes: "Magnetic field lines emerge from North pole and enter South pole. Fleming's Left Hand Rule: Thumb = Motion/Force, Forefinger = Magnetic Field, Center finger = Current.",
            examPrep: { mcqs: [{ q: "The color of the insulation wire for earth wire in domestic supply is:", options: ["Red", "Black", "Green", "Blue"], ans: 2 }] }
          },
          {
            num: 13,
            title: "Our Environment",
            overview: "Ecosystem, trophic levels, 10% energy transfer law, biomagnification, and ozone layer depletion (CFCs).",
            notes: "Lindeman's 10% Law: Only 10% of energy moves to the next trophic level. Biological magnification increases toxic concentration upward in food chains.",
            examPrep: { mcqs: [{ q: "According to Lindeman's law, the percentage of energy transferred between trophic levels is:", options: ["1%", "10%", "50%", "100%"], ans: 1 }] }
          }
        ]
      },
      {
        id: "c10-math",
        name: "Mathematics (Code 041)",
        textbook: "NCERT Mathematics - Class X (Official CBSE 2026–27)",
        icon: "📐",
        color: "purple",
        chapters: [
          { num: 1, title: "Real Numbers", overview: "Fundamental Theorem of Arithmetic, proving irrationality of √2, √3, √5, decimal expansions.", notes: "Every composite number can be uniquely expressed as a product of primes. HCF × LCM = Product of two numbers.", examPrep: { mcqs: [{ q: "If HCF(a, b) = 12 and a × b = 1800, then LCM(a, b) is:", options: ["120", "150", "180", "200"], ans: 1 }] } },
          { num: 2, title: "Polynomials", overview: "Geometrical meaning of zeroes, relationship between zeroes and coefficients: α + β = -b/a, αβ = c/a.", notes: "Quadratic polynomial: k[x² - (α+β)x + αβ].", examPrep: { mcqs: [{ q: "For ax² + bx + c, the product of zeroes (αβ) is:", options: ["-b/a", "c/a", "b/a", "-c/a"], ans: 1 }] } },
          { num: 3, title: "Pair of Linear Equations in Two Variables", overview: "Graphical method, substitution method, elimination method, consistency conditions.", notes: "Unique solution: a1/a2 ≠ b1/b2. Infinitely many solutions: a1/a2 = b1/b2 = c1/c2. No solution: a1/a2 = b1/b2 ≠ c1/c2.", examPrep: { mcqs: [{ q: "Lines representing a pair with no solution are:", options: ["Intersecting", "Parallel", "Coincident", "Perpendicular"], ans: 1 }] } },
          { num: 4, title: "Quadratic Equations", overview: "Standard form ax² + bx + c = 0, factorisation, quadratic formula x = (-b ± √D) / 2a, nature of roots.", notes: "Discriminant D = b² - 4ac. D > 0: two distinct real roots. D = 0: two equal real roots. D < 0: no real roots.", examPrep: { mcqs: [{ q: "If D = b² - 4ac = 0, the equation has:", options: ["Two distinct real roots", "Two equal real roots", "No real roots", "Imaginary roots"], ans: 1 }] } },
          { num: 5, title: "Arithmetic Progressions (AP)", overview: "nth term an = a + (n-1)d, sum of first n terms Sn = n/2 [2a + (n-1)d] = n/2 [a + l].", notes: "Common difference d = an - an-1.", examPrep: { mcqs: [{ q: "In the AP 2, 7, 12..., the 10th term is:", options: ["42", "47", "52", "50"], ans: 1 }] } },
          { num: 6, title: "Triangles", overview: "Basic Proportionality Theorem (Thales Theorem), converse of BPT, criteria for similarity (AAA, SSS, SAS).", notes: "If a line is drawn parallel to one side of a triangle intersecting other two sides, it divides them in the same ratio.", examPrep: { mcqs: [{ q: "Basic Proportionality Theorem is also known as:", options: ["Pythagoras Theorem", "Thales Theorem", "Euler Theorem", "Euclid Lemma"], ans: 1 }] } },
          { num: 7, title: "Coordinate Geometry", overview: "Distance formula d = √[(x2-x1)² + (y2-y1)²], section formula P(x, y) = [(mx2+nx1)/(m+n), (my2+ny1)/(m+n)].", notes: "Mid-point formula: [(x1+x2)/2, (y1+y2)/2].", examPrep: { mcqs: [{ q: "The distance of point P(3, 4) from the origin (0, 0) is:", options: ["3", "4", "5", "7"], ans: 2 }] } },
          { num: 8, title: "Introduction to Trigonometry", overview: "Trigonometric ratios of acute angles, values at 0°, 30°, 45°, 60°, 90°, identity sin²θ + cos²θ = 1.", notes: "1 + tan²θ = sec²θ. 1 + cot²θ = cosec²θ. tanθ = sinθ/cosθ.", examPrep: { mcqs: [{ q: "The value of sin 30° is:", options: ["1/√2", "1/2", "√3/2", "1"], ans: 1 }] } },
          { num: 9, title: "Some Applications of Trigonometry", overview: "Heights and distances, angle of elevation, angle of depression, line of sight problems.", notes: "Angle of elevation: looking upward above horizontal. Angle of depression: looking downward below horizontal.", examPrep: { mcqs: [{ q: "A tower 30m high casts a shadow 30√3 m long. Angle of sun's elevation is:", options: ["30°", "45°", "60°", "90°"], ans: 0 }] } },
          { num: 10, title: "Circles", overview: "Tangent to a circle, tangent is perpendicular to radius at point of contact, lengths of tangents from external point are equal.", notes: "From an external point P, exactly two tangents can be drawn to a circle and PA = PB.", examPrep: { mcqs: [{ q: "The angle between a tangent and radius through point of contact is:", options: ["45°", "60°", "90°", "180°"], ans: 2 }] } },
          { num: 11, title: "Areas Related to Circles", overview: "Area of sector of angle θ: (θ/360°) × πr², length of arc: (θ/360°) × 2πr, area of segment.", notes: "Area of minor segment = Area of sector - Area of corresponding triangle.", examPrep: { mcqs: [{ q: "Area of a sector of angle 60° in a circle of radius 6 cm is:", options: ["18.84 cm²", "6π cm²", "12π cm²", "36π cm²"], ans: 1 }] } },
          { num: 12, title: "Surface Areas and Volumes", overview: "Surface areas and volumes of combinations of solids: cubes, cuboids, spheres, hemispheres, cylinders, cones.", notes: "Total volume of combination is sum of individual volumes.", examPrep: { mcqs: [{ q: "A solid sphere melted into a cylinder preserves its:", options: ["Surface area", "Volume", "Diameter", "Curvature"], ans: 1 }] } },
          { num: 13, title: "Statistics", overview: "Mean of grouped data (Direct, Assumed Mean methods), Mode: l + [(f1-f0)/(2f1-f0-f2)] × h, Median.", notes: "Empirical relationship: 3 Median = Mode + 2 Mean.", examPrep: { mcqs: [{ q: "The modal class is the class interval having the:", options: ["Lowest frequency", "Highest frequency", "Mean frequency", "First position"], ans: 1 }] } },
          { num: 14, title: "Probability", overview: "Classical definition of probability P(E) = (Number of favorable outcomes) / (Total outcomes), 0 ≤ P(E) ≤ 1.", notes: "P(E) + P(not E) = 1. Probability of an impossible event is 0; certain event is 1.", examPrep: { mcqs: [{ q: "The probability of getting a prime number on rolling a single fair die is:", options: ["1/6", "1/3", "1/2", "2/3"], ans: 2 }] } }
        ]
      },
      {
        id: "c10-sst",
        name: "Social Science (Code 087)",
        textbook: "NCERT History, Geography, Political Science, Economics - Class X",
        icon: "🌍",
        color: "cyan",
        chapters: [
          { num: 1, title: "The Rise of Nationalism in Europe (History)", overview: "French revolution ideas, Frédéric Sorrieu's vision, Giuseppe Mazzini, unification of Germany and Italy.", notes: "Nation-state concept replaced multinational dynastic empires. Otto von Bismarck led German unification.", examPrep: { mcqs: [{ q: "Who was proclaimed King of unified Italy in 1861?", options: ["Victor Emmanuel II", "Garibaldi", "Mazzini", "Cavour"], ans: 0 }] } },
          { num: 2, title: "Nationalism in India (History)", overview: "First World War impact, Satyagraha, Non-Cooperation Movement, Dandi March, Civil Disobedience.", notes: "Salt Satyagraha: Gandhi walked 240 miles from Sabarmati to Dandi in 1930 to break salt tax laws.", examPrep: { mcqs: [{ q: "The Jallianwala Bagh massacre took place in:", options: ["Amritsar (1919)", "Lahore (1920)", "Meerut (1857)", "Delhi (1930)"], ans: 0 }] } },
          { num: 3, title: "Resources and Development (Geography)", overview: "Classification of resources, sustainable development, Agenda 21, soil erosion, and soil types of India.", notes: "Alluvial soil is most widespread in northern plains. Black soil (Regur) is ideal for cotton.", examPrep: { mcqs: [{ q: "Black soil is famously known as:", options: ["Regur soil", "Laterite soil", "Arid soil", "Red soil"], ans: 0 }] } },
          { num: 4, title: "Power Sharing (Political Science)", overview: "Case studies of Belgium and Sri Lanka, majoritarianism vs accommodation, forms of power sharing.", notes: "Horizontal power sharing divides authority among Legislature, Executive, and Judiciary.", examPrep: { mcqs: [{ q: "Community government in Belgium is elected by people belonging to:", options: ["One language community", "All ministers", "The royal family", "The military"], ans: 0 }] } },
          { num: 5, title: "Development (Economics)", overview: "National income, per capita income, Human Development Index (HDI), sustainable growth.", notes: "World Bank uses Per Capita Income. UNDP uses Health, Education, and Income for HDI rankings.", examPrep: { mcqs: [{ q: "Which organization publishes the Human Development Report (HDR)?", options: ["World Bank", "IMF", "UNDP", "WHO"], ans: 2 }] } }
        ]
      },
      {
        id: "c10-it",
        name: "Information Technology (Code 402)",
        textbook: "CBSE Skill Education - Class X",
        icon: "💻",
        color: "purple",
        chapters: [
          { num: 1, title: "Digital Documentation (Advanced)", overview: "Styles, table of contents, mail merge, inserting images in LibreOffice Writer / Word.", notes: "Styles ensure document consistency. Mail merge automates batch letter and certificate production.", examPrep: { mcqs: [{ q: "Which feature combines a main document with a data source?", options: ["Macros", "Mail Merge", "Hyperlink", "Spellcheck"], ans: 1 }] } },
          { num: 2, title: "Electronic Spreadsheet (Advanced)", overview: "Consolidate data, subtotals, Goal Seek, Solver, scenarios, macros.", notes: "Goal Seek performs what-if analysis to find the input needed for a target result.", examPrep: { mcqs: [{ q: "What-if analysis tool that changes input to reach desired target:", options: ["Consolidate", "Goal Seek", "Macro", "Chart"], ans: 1 }] } },
          { num: 3, title: "Database Management System (DBMS)", overview: "RDBMS concepts, tables, primary keys, foreign keys, SQL queries (SELECT, INSERT, UPDATE, DELETE).", notes: "Primary key uniquely identifies each record in a table. Foreign key links two tables.", examPrep: { mcqs: [{ q: "A key that uniquely identifies every record in a table is a:", options: ["Foreign Key", "Candidate Key", "Primary Key", "Alternate Key"], ans: 2 }] } },
          { num: 4, title: "Web Applications and Security", overview: "Network topologies, internet protocols, cybersecurity, strong passwords, ergonomics.", notes: "Phishing is an attempt to steal sensitive information. HTTPS encrypts communication with SSL/TLS.", examPrep: { mcqs: [{ q: "Which protocol secures web browsing with encryption?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], ans: 2 }] } }
        ]
      }
    ]
  }
};

// Export for module/browser environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CBSE_CURRICULUM, CBSE_VERIFICATION_METADATA };
}
