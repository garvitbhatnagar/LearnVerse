/**
 * ==============================================================================
 * LearnVerse — Phase 1 JavaScript (script.js)
 * 
 * Welcome to the JavaScript code!
 * JavaScript makes websites interactive, dynamic, and fun to use.
 * 
 * In this file, you'll learn how to:
 * 1. Listen for user clicks and scroll events (Event Listeners)
 * 2. Select HTML elements (DOM Selection)
 * 3. Add and remove CSS classes dynamically (Class Toggling)
 * 4. Update text on the page without reloading (DOM Manipulation)
 * ==============================================================================
 */

// Wait for the browser to finish reading HTML before running script
document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------------------
   * 1. MOBILE MENU TOGGLE
   * Allows mobile users to open and close the navigation drawer.
   * ------------------------------------------------------------------------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle menu when clicking the hamburger icon
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburgerBtn.classList.toggle('active');
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu automatically when any navigation link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----------------------------------------------------------------------------
   * 2. NAVBAR SCROLL EFFECT & ACTIVE LINK HIGHLIGHTER
   * Makes the navbar slightly darker when scrolling down and highlights
   * whichever section the user is currently looking at.
   * ------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id], header[id]');

  window.addEventListener('scroll', () => {
    // 2A. Navbar blur shadow on scroll
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // 2B. Highlight active section in navbar
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // Offset for header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  /* ----------------------------------------------------------------------------
   * 3. DAILY LEARNING CAPSULE — FACT OF THE DAY
   * Cycles through educational facts when the user clicks "New Fact".
   * ------------------------------------------------------------------------- */
  const dailyFacts = [
    {
      category: "Space & Physics",
      text: "A single day on Venus is longer than an entire Venusian year! Venus takes 243 Earth days to rotate once on its axis, but only 225 Earth days to complete an orbit around the Sun."
    },
    {
      category: "Coding & Computing",
      text: "The first computer bug was literally an actual moth found trapped inside a Harvard Mark II computer relay in 1947 by computer scientist Grace Hopper."
    },
    {
      category: "Mathematics & Geometry",
      text: "The number 0 (zero) wasn't widely accepted in Europe until the 12th century. Ancient Indian mathematicians like Brahmagupta formalized zero as a real number in arithmetic around 628 CE."
    },
    {
      category: "Artificial Intelligence",
      text: "Neural networks are inspired by the human brain! Today's large language models process billions of statistical connections simultaneously to predict the most likely next word."
    },
    {
      category: "General Knowledge",
      text: "Honey never spoils! Archaeologists have discovered pots of 3,000-year-old honey in ancient Egyptian tombs that are still perfectly edible due to honey's low moisture and natural acidity."
    }
  ];

  let currentFactIndex = 0;
  const factCategoryEl = document.getElementById('factCategory');
  const factTextEl = document.getElementById('factText');
  const factCounterEl = document.getElementById('factCounter');
  const nextFactBtn = document.getElementById('nextFactBtn');

  if (nextFactBtn && factTextEl) {
    nextFactBtn.addEventListener('click', () => {
      // Advance to next fact index (cycles back to 0 using modulo %)
      currentFactIndex = (currentFactIndex + 1) % dailyFacts.length;

      // Smooth fade-out before changing content
      factTextEl.style.opacity = '0';

      setTimeout(() => {
        const fact = dailyFacts[currentFactIndex];
        factCategoryEl.textContent = fact.category;
        factTextEl.textContent = `"${fact.text}"`;
        factCounterEl.textContent = `Fact ${currentFactIndex + 1} of ${dailyFacts.length}`;
        factTextEl.style.opacity = '1';
      }, 200);
    });
  }

  /* ----------------------------------------------------------------------------
   * 4. DAILY LEARNING CAPSULE — INTERACTIVE BRAIN TEASER
   * Checks the user's answer, provides immediate visual feedback, and shows
   * a celebration message.
   * ------------------------------------------------------------------------- */
  const quizOptions = document.querySelectorAll('.quiz-option-btn');
  const quizFeedback = document.getElementById('quizFeedback');

  quizOptions.forEach(option => {
    option.addEventListener('click', () => {
      const isCorrect = option.getAttribute('data-correct') === 'true';

      // Reset all buttons first
      quizOptions.forEach(btn => {
        btn.classList.remove('correct', 'wrong');
        btn.disabled = true; // Disable further clicks after choice
      });

      if (isCorrect) {
        option.classList.add('correct');
        quizFeedback.className = 'quiz-feedback success';
        quizFeedback.innerHTML = '🎉 <strong>Correct!</strong> The Sun holds 99.86% of all mass in our solar system!';
        showToast("Great job! You earned 20 Learning XP! 🌟", "🏆");
      } else {
        option.classList.add('wrong');
        // Also highlight the right answer so user learns
        quizOptions.forEach(btn => {
          if (btn.getAttribute('data-correct') === 'true') {
            btn.classList.add('correct');
          }
        });
        quizFeedback.className = 'quiz-feedback error';
        quizFeedback.innerHTML = '💡 <strong>Not quite!</strong> The Sun exerts the greatest gravitational pull in our solar system.';
      }
    });
  });

  /* ----------------------------------------------------------------------------
   * 5. REALM CARDS INTERACTIVITY
   * Navigates to the selected realm page when clicking anywhere on a realm card.
   * ------------------------------------------------------------------------- */
  const realmCards = document.querySelectorAll('.realm-card');

  realmCards.forEach(card => {
    card.addEventListener('click', (event) => {
      // If user clicked the link directly, let the anchor tag handle navigation
      if (event.target.closest('a')) return;

      const targetHref = card.getAttribute('data-href');
      if (targetHref) {
        window.location.href = targetHref;
      }
    });
  });

  /* ----------------------------------------------------------------------------
   * 6. TOAST NOTIFICATION UTILITY
   * Displays a temporary notification popup at the bottom of the screen.
   * ------------------------------------------------------------------------- */
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message, icon = '✨') {
    if (!toast || !toastMessage) return;

    // Update content
    const toastIcon = toast.querySelector('.toast-icon');
    if (toastIcon) toastIcon.textContent = icon;
    toastMessage.textContent = message;

    // Show toast
    toast.classList.add('show');

    // Clear existing timer if any
    if (toastTimer) clearTimeout(toastTimer);

    // Hide after 3.5 seconds
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // Initial welcome greeting after 1.2 seconds to demonstrate life on the page
  setTimeout(() => {
    showToast("Welcome to LearnVerse! Click any Realm card to explore.", "🚀");
  }, 1200);

  /* ----------------------------------------------------------------------------
   * 7. SMOOTH SCROLL FOR ALL ANCHOR LINKS
   * Ensures smooth scrolling across all browsers when clicking internal links.
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* ============================================================================
   * PHASE 2 INTERACTIVE ENGINES
   * ============================================================================ */

  /* ----------------------------------------------------------------------------
   * 8. UNIVERSAL TAB SWITCHING SYSTEM
   * Handles tab navigation across all 6 Educational Realms.
   * ------------------------------------------------------------------------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      if (!targetId) return;

      const parentContainer = btn.closest('.container') || document;
      const tabNav = btn.closest('.tabs-nav');

      // Update button active state
      if (tabNav) {
        tabNav.querySelectorAll('.tab-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
      }
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Show matching pane and hide others
      parentContainer.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === targetId) {
          pane.classList.add('active');
        }
      });
    });
  });

  /* ----------------------------------------------------------------------------
   * 9. STEP-BY-STEP SOLVER ACCORDIONS (Maths & Science)
   * Expands and collapses step-by-step problem breakdowns.
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('.solution-toggle').forEach(toggleBtn => {
    toggleBtn.addEventListener('click', () => {
      const solutionContent = toggleBtn.nextElementSibling;
      if (solutionContent) {
        const isOpen = solutionContent.classList.toggle('open');
        toggleBtn.innerHTML = isOpen 
          ? '<span>Hide Solved Steps</span> <span>▴</span>' 
          : '<span>Show Solved Steps</span> <span>▾</span>';
      }
    });
  });

  /* ----------------------------------------------------------------------------
   * 10. MATHS ZONE INTERACTIVE CALCULATORS
   * Real-time calculation with input validation and instant feedback.
   * ------------------------------------------------------------------------- */
  // 10A. Pythagorean Theorem (a² + b² = c²)
  const pythBtn = document.getElementById('calcPythBtn');
  if (pythBtn) {
    pythBtn.addEventListener('click', () => {
      const a = parseFloat(document.getElementById('pythA')?.value);
      const b = parseFloat(document.getElementById('pythB')?.value);
      const resEl = document.getElementById('pythResult');

      if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        if (resEl) resEl.textContent = 'Enter valid numbers > 0';
        return;
      }

      const c = Math.sqrt(a * a + b * b);
      if (resEl) resEl.textContent = `c = ${c.toFixed(2)}`;
      showToast(`Hypotenuse calculated: ${c.toFixed(2)} ✨`, '📐');
    });
  }

  // 10B. Quadratic Equation Solver (ax² + bx + c = 0)
  const quadBtn = document.getElementById('calcQuadBtn');
  if (quadBtn) {
    quadBtn.addEventListener('click', () => {
      const a = parseFloat(document.getElementById('quadA')?.value);
      const b = parseFloat(document.getElementById('quadB')?.value);
      const c = parseFloat(document.getElementById('quadC')?.value);
      const resEl = document.getElementById('quadResult');

      if (isNaN(a) || isNaN(b) || isNaN(c) || a === 0) {
        if (resEl) resEl.textContent = 'Please enter valid coefficients (a ≠ 0)';
        return;
      }

      const discriminant = b * b - 4 * a * c;

      if (discriminant > 0) {
        const root1 = ((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(2);
        const root2 = ((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(2);
        if (resEl) resEl.textContent = `Roots: x₁ = ${root1}, x₂ = ${root2}`;
      } else if (discriminant === 0) {
        const root = (-b / (2 * a)).toFixed(2);
        if (resEl) resEl.textContent = `One real root: x = ${root}`;
      } else {
        const realPart = (-b / (2 * a)).toFixed(2);
        const imagPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(2);
        if (resEl) resEl.textContent = `Complex: ${realPart} ± ${imagPart}i`;
      }
      showToast('Quadratic roots solved!', '⚡');
    });
  }

  // 10C. Statistics Average & Mean Calculator
  const statsBtn = document.getElementById('calcStatsBtn');
  if (statsBtn) {
    statsBtn.addEventListener('click', () => {
      const input = document.getElementById('statsInput')?.value;
      const resEl = document.getElementById('statsResult');
      if (!input || !resEl) return;

      const nums = input.split(',')
        .map(n => parseFloat(n.trim()))
        .filter(n => !isNaN(n));

      if (nums.length === 0) {
        resEl.textContent = 'Please enter comma-separated numbers (e.g. 5, 12, 18)';
        return;
      }

      const sum = nums.reduce((acc, curr) => acc + curr, 0);
      const mean = (sum / nums.length).toFixed(2);
      const sorted = [...nums].sort((x, y) => x - y);
      const median = nums.length % 2 !== 0
        ? sorted[Math.floor(nums.length / 2)]
        : ((sorted[nums.length / 2 - 1] + sorted[nums.length / 2]) / 2).toFixed(2);

      resEl.textContent = `Mean: ${mean} | Median: ${median} | Count: ${nums.length}`;
      showToast(`Processed ${nums.length} values!`, '📊');
    });
  }

  /* ----------------------------------------------------------------------------
   * 11. CODING ACADEMY LIVE CODE PLAYGROUND
   * Renders HTML and CSS directly into a live interactive preview box.
   * ------------------------------------------------------------------------- */
  const runCodeBtn = document.getElementById('runCodeBtn');
  const codeEditor = document.getElementById('codeEditor');
  const codePreview = document.getElementById('codePreview');

  if (runCodeBtn && codeEditor && codePreview) {
    function updatePlayground() {
      const code = codeEditor.value;
      const iframeDoc = codePreview.contentDocument || codePreview.contentWindow.document;
      iframeDoc.open();
      iframeDoc.write(code);
      iframeDoc.close();
    }

    runCodeBtn.addEventListener('click', () => {
      updatePlayground();
      showToast('Code executed in live preview! ⚡', '💻');
    });

    // Run on initial load
    updatePlayground();
  }

  /* ----------------------------------------------------------------------------
   * 12. GK EXPLORER TRIVIA FLIP CARDS
   * Click to flip card and reveal fascinating facts.
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('.trivia-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });

  /* ----------------------------------------------------------------------------
   * 13. QUIZ ARENA COMPLETE INTERACTIVE ENGINE
   * Full quiz flow with score tallying, progress bar, feedback, and restart.
   * ------------------------------------------------------------------------- */
  const quizQuestions = [
    {
      realm: "Science",
      question: "Which particle in an atom carries a positive electric charge?",
      options: ["Electron", "Neutron", "Proton", "Photon"],
      correctIndex: 2,
      explanation: "Protons carry a positive (+1) charge and are located in the atom's nucleus, while electrons carry a negative charge."
    },
    {
      realm: "Mathematics",
      question: "What is the hypotenuse of a right-angled triangle with legs of length 3 and 4?",
      options: ["5", "6", "7", "8"],
      correctIndex: 0,
      explanation: "Using the Pythagorean theorem: a² + b² = c² -> 3² + 4² = 9 + 16 = 25 -> √25 = 5."
    },
    {
      realm: "Coding",
      question: "Which HTML tag is used to create a hyperlink to another webpage?",
      options: ["<link>", "<a>", "<href>", "<nav>"],
      correctIndex: 1,
      explanation: "The <a> (anchor) tag creates hyperlinks using the href attribute (e.g. <a href='page.html'>Link</a>)."
    },
    {
      realm: "AI & Tech",
      question: "What does the abbreviation 'LLM' stand for in modern Artificial Intelligence?",
      options: ["Low Latency Memory", "Large Language Model", "Linear Logic Machine", "Logical Learning Module"],
      correctIndex: 1,
      explanation: "LLM stands for Large Language Model, a neural network trained on massive datasets to understand and generate text."
    },
    {
      realm: "GK Explorer",
      question: "Which is the largest and deepest ocean on planet Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      correctIndex: 3,
      explanation: "The Pacific Ocean covers more than 30% of the Earth's surface and contains the Mariana Trench, the deepest point on Earth."
    }
  ];

  let quizState = {
    currentIndex: 0,
    score: 0,
    answered: false
  };

  const quizQuestionEl = document.getElementById('arenaQuestion');
  const quizOptionsEl = document.getElementById('arenaOptions');
  const quizFeedbackEl = document.getElementById('arenaFeedback');
  const quizProgressFill = document.getElementById('arenaProgressFill');
  const quizQuestionNumEl = document.getElementById('arenaQuestionNum');
  const quizScoreDisplay = document.getElementById('arenaScore');
  const nextQuestionBtn = document.getElementById('arenaNextBtn');
  const quizCardBody = document.getElementById('arenaCardBody');
  const quizResultsCard = document.getElementById('arenaResultsCard');
  const restartQuizBtn = document.getElementById('arenaRestartBtn');

  function renderArenaQuestion() {
    if (!quizQuestionEl || !quizOptionsEl) return;

    quizState.answered = false;
    const currentQ = quizQuestions[quizState.currentIndex];

    // Update Counter & Progress
    if (quizQuestionNumEl) quizQuestionNumEl.textContent = `Question ${quizState.currentIndex + 1} of ${quizQuestions.length}`;
    if (quizProgressFill) {
      const progressPercent = ((quizState.currentIndex + 1) / quizQuestions.length) * 100;
      quizProgressFill.style.width = `${progressPercent}%`;
    }

    // Set Question Text
    quizQuestionEl.textContent = currentQ.question;

    // Clear and build options
    quizOptionsEl.innerHTML = '';
    if (quizFeedbackEl) {
      quizFeedbackEl.style.display = 'none';
      quizFeedbackEl.innerHTML = '';
    }
    if (nextQuestionBtn) nextQuestionBtn.style.display = 'none';

    currentQ.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-engine-btn';
      btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + idx)})</span> <span>${optText}</span>`;
      btn.addEventListener('click', () => selectArenaOption(idx, btn));
      quizOptionsEl.appendChild(btn);
    });
  }

  function selectArenaOption(selectedIndex, selectedBtn) {
    if (quizState.answered) return;
    quizState.answered = true;

    const currentQ = quizQuestions[quizState.currentIndex];
    const optionBtns = quizOptionsEl.querySelectorAll('.quiz-engine-btn');

    optionBtns.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQ.correctIndex) {
      selectedBtn.classList.add('correct');
      quizState.score += 20;
      if (quizScoreDisplay) quizScoreDisplay.textContent = `XP: ${quizState.score}`;
      if (quizFeedbackEl) {
        quizFeedbackEl.style.display = 'block';
        quizFeedbackEl.innerHTML = `<strong style="color: #34d399;">🎉 Correct! (+20 XP)</strong><br>${currentQ.explanation}`;
      }
      showToast("Correct! +20 Learning XP! 🌟", "🏆");
    } else {
      selectedBtn.classList.add('wrong');
      // Highlight right answer
      if (optionBtns[currentQ.correctIndex]) {
        optionBtns[currentQ.correctIndex].classList.add('correct');
      }
      if (quizFeedbackEl) {
        quizFeedbackEl.style.display = 'block';
        quizFeedbackEl.innerHTML = `<strong style="color: #f87171;">💡 Incorrect</strong><br>${currentQ.explanation}`;
      }
    }

    if (nextQuestionBtn) {
      nextQuestionBtn.style.display = 'inline-flex';
      nextQuestionBtn.textContent = (quizState.currentIndex + 1 === quizQuestions.length) 
        ? 'View Final Results 🏆' 
        : 'Next Question →';
    }
  }

  if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', () => {
      if (quizState.currentIndex + 1 < quizQuestions.length) {
        quizState.currentIndex++;
        renderArenaQuestion();
      } else {
        // Show Results
        if (quizCardBody) quizCardBody.style.display = 'none';
        if (quizResultsCard) {
          quizResultsCard.style.display = 'block';
          const finalScoreEl = document.getElementById('arenaFinalScore');
          if (finalScoreEl) finalScoreEl.textContent = `${quizState.score} / ${quizQuestions.length * 20} XP`;
        }
      }
    });
  }

  if (restartQuizBtn) {
    restartQuizBtn.addEventListener('click', () => {
      quizState.currentIndex = 0;
      quizState.score = 0;
      if (quizScoreDisplay) quizScoreDisplay.textContent = 'XP: 0';
      if (quizResultsCard) quizResultsCard.style.display = 'none';
      if (quizCardBody) quizCardBody.style.display = 'block';
      renderArenaQuestion();
      showToast('Quiz reset! Good luck!', '🔄');
    });
  }

  // Initialize Quiz Arena if on quiz page
  if (quizQuestionEl) {
    renderArenaQuestion();
  }

  /* ============================================================================
   * PHASE 3 ENGINES: PLAYGROUND, CHATBOT, DAILY TASKS & DASHBOARD
   * ============================================================================ */

  /* ----------------------------------------------------------------------------
   * 14. LOCAL STORAGE UTILITIES
   * Safely reads and writes learner data to browser persistence.
   * ------------------------------------------------------------------------- */
  const Storage = {
    get(key, defaultVal) {
      try {
        const val = localStorage.getItem(key);
        return val ? JSON.parse(val) : defaultVal;
      } catch (e) {
        return defaultVal;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {
        console.warn('LocalStorage unavailable:', e);
      }
    }
  };

  /* ----------------------------------------------------------------------------
   * 15. FEATURE 1: ADVANCED CODING PLAYGROUND (playground.html)
   * Separate HTML, CSS, and JS editors with secure sandboxed preview.
   * ------------------------------------------------------------------------- */
  const htmlCode = document.getElementById('htmlCode');
  const cssCode = document.getElementById('cssCode');
  const jsCode = document.getElementById('jsCode');
  const liveFrame = document.getElementById('liveFrame');
  const runPlaygroundBtn = document.getElementById('runPlaygroundBtn');
  const resetCodeBtn = document.getElementById('resetCodeBtn');
  const templateSelect = document.getElementById('templateSelect');

  const playgroundTemplates = {
    counter: {
      html: `<div class="counter-card">\n  <h2>🔢 Interactive Click Counter</h2>\n  <div id="countDisplay">0</div>\n  <button id="incBtn">+ Increase</button>\n  <button id="decBtn">- Decrease</button>\n</div>`,
      css: `body {\n  font-family: sans-serif;\n  background: #0b1120;\n  color: #f8fafc;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n  margin: 0;\n}\n.counter-card {\n  background: #1e293b;\n  padding: 30px;\n  border-radius: 16px;\n  border: 2px solid #06b6d4;\n  text-align: center;\n  box-shadow: 0 10px 30px rgba(6,182,212,0.3);\n}\n#countDisplay {\n  font-size: 3rem;\n  font-weight: bold;\n  margin: 20px 0;\n  color: #38bdf8;\n}\nbutton {\n  background: #8b5cf6;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  font-size: 1rem;\n  border-radius: 8px;\n  margin: 0 6px;\n  cursor: pointer;\n  transition: 0.2s;\n}\nbutton:hover {\n  background: #a855f7;\n  transform: scale(1.05);\n}`,
      js: `let count = 0;\nconst display = document.getElementById('countDisplay');\ndocument.getElementById('incBtn').onclick = () => {\n  count++;\n  display.innerText = count;\n};\ndocument.getElementById('decBtn').onclick = () => {\n  count--;\n  display.innerText = count;\n};`
    },
    neon: {
      html: `<div class="neon-box">\n  <h1>✨ Neon Glow Card</h1>\n  <p>Crafted inside LearnVerse Playground.</p>\n  <button class="glow-btn">Hover Over Me</button>\n</div>`,
      css: `body {\n  background: #030712;\n  color: #f9fafb;\n  font-family: system-ui;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n  margin: 0;\n}\n.neon-box {\n  background: rgba(17, 24, 39, 0.8);\n  border: 2px solid #a855f7;\n  box-shadow: 0 0 25px rgba(168, 85, 247, 0.4);\n  padding: 40px;\n  border-radius: 20px;\n  text-align: center;\n}\nh1 {\n  color: #22d3ee;\n  text-shadow: 0 0 10px #06b6d4;\n}\n.glow-btn {\n  background: linear-gradient(135deg, #8b5cf6, #06b6d4);\n  color: #fff;\n  border: none;\n  padding: 12px 28px;\n  border-radius: 30px;\n  font-weight: bold;\n  cursor: pointer;\n  transition: 0.3s;\n}\n.glow-btn:hover {\n  box-shadow: 0 0 30px #22d3ee;\n  transform: translateY(-3px);\n}`,
      js: `document.querySelector('.glow-btn').onclick = () => {\n  alert('Neon power activated! 🌟');\n};`
    },
    clock: {
      html: `<div class="clock-card">\n  <h2>⏰ Digital Clock</h2>\n  <div id="clock">00:00:00</div>\n  <div id="date">Today</div>\n</div>`,
      css: `body {\n  background: #0f172a;\n  color: white;\n  font-family: monospace;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n  margin: 0;\n}\n.clock-card {\n  background: #1e293b;\n  padding: 30px 50px;\n  border-radius: 15px;\n  border: 2px solid #22d3ee;\n  text-align: center;\n}\n#clock {\n  font-size: 3.5rem;\n  font-weight: bold;\n  color: #22d3ee;\n  text-shadow: 0 0 15px rgba(34,211,238,0.5);\n}\n#date {\n  color: #94a3b8;\n  margin-top: 10px;\n  font-family: sans-serif;\n}`,
      js: `function updateClock() {\n  const now = new Date();\n  document.getElementById('clock').innerText = now.toLocaleTimeString();\n  document.getElementById('date').innerText = now.toDateString();\n}\nsetInterval(updateClock, 1000);\nupdateClock();`
    },
    blank: {
      html: `<!-- Start coding here -->\n<h1>My Creative Project</h1>\n<p>Built with LearnVerse.</p>`,
      css: `/* Add styles here */\nbody {\n  font-family: sans-serif;\n  background: #0b1120;\n  color: #fff;\n  padding: 24px;\n}`,
      js: `// Add JavaScript logic here\nconsole.log("Creative project started!");`
    }
  };

  if (liveFrame && htmlCode && cssCode && jsCode) {
    // Editor Tab switching (HTML, CSS, JS)
    const editorTabBtns = document.querySelectorAll('.editor-tab-btn');
    editorTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const editorType = btn.getAttribute('data-editor');
        editorTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        document.querySelectorAll('.editor-pane').forEach(pane => {
          pane.classList.remove('active');
        });
        const targetPane = document.getElementById(`pane-${editorType}`);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    function loadTemplate(key) {
      const tmpl = playgroundTemplates[key] || playgroundTemplates.counter;
      htmlCode.value = tmpl.html;
      cssCode.value = tmpl.css;
      jsCode.value = tmpl.js;
      runSandboxedCode();
    }

    function runSandboxedCode() {
      const combinedDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>${cssCode.value}</style>
</head>
<body>
  ${htmlCode.value}
  <script>
    try {
      ${jsCode.value}
    } catch(err) {
      console.error(err);
    }
  <\/script>
</body>
</html>`;
      liveFrame.srcdoc = combinedDoc;
    }

    if (runPlaygroundBtn) {
      runPlaygroundBtn.addEventListener('click', () => {
        runSandboxedCode();
        showToast('Code executed in sandboxed preview! ⚡', '💻');
        // Record activity in localStorage
        const xp = Storage.get('learnverse_xp', 140) + 10;
        Storage.set('learnverse_xp', xp);
      });
    }

    if (resetCodeBtn) {
      resetCodeBtn.addEventListener('click', () => {
        const currentKey = templateSelect?.value || 'counter';
        loadTemplate(currentKey);
        showToast('Playground reset to default template! 🔄', '✨');
      });
    }

    if (templateSelect) {
      templateSelect.addEventListener('change', (e) => {
        loadTemplate(e.target.value);
      });
    }

    // Initial run
    loadTemplate('counter');
  }

  /* ----------------------------------------------------------------------------
   * 16. FEATURE 2: STUDY ASSISTANT CHATBOT (assistant.html)
   * Local educational responder prepared for future live AI API integration.
   * ------------------------------------------------------------------------- */
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  const clearChatBtn = document.getElementById('clearChatBtn');
  const suggestionChips = document.querySelectorAll('.suggestion-chip');

  if (chatForm && chatInput && chatMessages) {
    function appendMessage(sender, text) {
      const msgDiv = document.createElement('div');
      msgDiv.className = `chat-message ${sender}-msg`;
      msgDiv.innerHTML = `
        <div class="msg-avatar">${sender === 'bot' ? '🤖' : '👤'}</div>
        <div class="msg-bubble">${text}</div>
      `;
      chatMessages.appendChild(msgDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Local Educational Knowledge Engine
    function generateAssistantReply(query) {
      const q = query.toLowerCase();

      if (q.includes('newton') || q.includes('motion')) {
        return `<p><strong>Newton's Laws of Motion:</strong></p>
          <ul style="margin-left: 1.2rem; margin-top: 0.3rem;">
            <li><strong>1st Law (Inertia):</strong> Objects stay at rest or in uniform motion unless acted upon by a net force.</li>
            <li><strong>2nd Law:</strong> <em>F = m × a</em> (Force equals mass times acceleration).</li>
            <li><strong>3rd Law:</strong> Every action has an equal and opposite reaction!</li>
          </ul>`;
      } else if (q.includes('pythagor') || q.includes('triangle')) {
        return `<p><strong>The Pythagorean Theorem:</strong></p>
          <p style="margin-top: 0.3rem;">For any right-angled triangle: <strong>a² + b² = c²</strong>, where <em>c</em> is the hypotenuse (the longest side opposite the 90° angle).</p>
          <p style="margin-top: 0.3rem;">For example: 3² + 4² = 9 + 16 = 25, and √25 = 5!</p>`;
      } else if (q.includes('flexbox') || q.includes('center')) {
        return `<p><strong>Centering in CSS with Flexbox:</strong></p>
          <pre style="background: rgba(0,0,0,0.4); padding: 8px; border-radius: 6px; margin-top: 6px;"><code>.container {
  display: flex;
  justify-content: center; /* Horizontally center */
  align-items: center;     /* Vertically center */
  height: 100vh;
}</code></pre>
          <p style="margin-top: 0.4rem;">This centers any child element both horizontally and vertically!</p>`;
      } else if (q.includes('neural') || q.includes('ai') || q.includes('machine learning')) {
        return `<p><strong>Artificial Neural Networks:</strong></p>
          <p style="margin-top: 0.3rem;">A neural network is a machine learning architecture inspired by biological neurons. It passes input data through interconnected hidden layers with mathematical weights to learn patterns and make predictions.</p>`;
      } else if (q.includes('dna') || q.includes('cell') || q.includes('biology')) {
        return `<p><strong>DNA & The Blueprint of Life:</strong></p>
          <p style="margin-top: 0.3rem;">DNA (Deoxyribonucleic Acid) is shaped like a double helix. It stores the genetic instructions for all living organisms using 4 chemical bases: <strong>Adenine (A)</strong>, <strong>Thymine (T)</strong>, <strong>Cytosine (C)</strong>, and <strong>Guanine (G)</strong>.</p>`;
      } else if (q.includes('gravity')) {
        return `<p><strong>Gravity:</strong></p>
          <p style="margin-top: 0.3rem;">Gravity is an attractive force between all matter. On Earth, it accelerates objects downward at approximately <strong>9.8 m/s²</strong>. The Sun's enormous gravitational pull keeps our entire solar system in orbit!</p>`;
      } else {
        return `<p>That is an excellent educational question! 🌟</p>
          <p style="margin-top: 0.3rem;">I am currently powered by the LearnVerse local curriculum database. You can explore full lessons on this in our <strong>Learning Realms</strong> (Science, Maths, Coding, AI, or GK) or test your wit in the <strong>Quiz Arena</strong>!</p>`;
      }
    }

    function handleUserQuestion(text) {
      appendMessage('user', `<p>${text}</p>`);
      
      // Simulate brief thinking delay
      setTimeout(() => {
        const botReply = generateAssistantReply(text);
        appendMessage('bot', botReply);
      }, 350);
    }

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = '';
      handleUserQuestion(text);
    });

    suggestionChips.forEach(chip => {
      chip.addEventListener('click', () => {
        handleUserQuestion(chip.textContent);
      });
    });

    if (clearChatBtn) {
      clearChatBtn.addEventListener('click', () => {
        chatMessages.innerHTML = `
          <div class="chat-message bot-msg">
            <div class="msg-avatar">🤖</div>
            <div class="msg-bubble">
              <p>Chat cleared! How can I assist your studies today? 📚</p>
            </div>
          </div>
        `;
      });
    }
  }

  /* ----------------------------------------------------------------------------
   * 17. FEATURE 3: DAILY TASKS CHECKLIST & STREAK SYSTEM (index.html)
   * Tracks daily quests and prevents premature resetting.
   * ------------------------------------------------------------------------- */
  const taskCheckboxes = document.querySelectorAll('.task-check');
  const dailyProgressFill = document.getElementById('dailyProgressFill');
  const dailyPercentText = document.getElementById('dailyPercentText');
  const homeStreakDisplay = document.getElementById('homeStreakDisplay');

  if (taskCheckboxes.length > 0) {
    const todayStr = new Date().toISOString().slice(0, 10);
    let savedTasks = Storage.get('learnverse_daily_tasks', {});

    // Ensure state exists for today
    if (!savedTasks[todayStr]) {
      savedTasks[todayStr] = {};
    }

    function updateTaskUI() {
      const todayState = savedTasks[todayStr] || {};
      let completedCount = 0;

      taskCheckboxes.forEach(cb => {
        const taskId = cb.getAttribute('data-task');
        const isChecked = !!todayState[taskId];
        cb.checked = isChecked;

        const parentItem = cb.closest('.task-checkbox-item');
        if (parentItem) {
          parentItem.classList.toggle('completed', isChecked);
        }

        if (isChecked) completedCount++;
      });

      const percent = Math.round((completedCount / taskCheckboxes.length) * 100);
      if (dailyProgressFill) dailyProgressFill.style.width = `${percent}%`;
      if (dailyPercentText) dailyPercentText.textContent = `${percent}%`;

      // Update Streak
      const streak = Storage.get('learnverse_streak', 1);
      if (homeStreakDisplay) homeStreakDisplay.textContent = `🔥 ${streak} Day${streak > 1 ? 's' : ''}`;

      if (percent === 100 && !todayState.__celebrated) {
        todayState.__celebrated = true;
        savedTasks[todayStr] = todayState;
        Storage.set('learnverse_daily_tasks', savedTasks);
        showToast('All Daily Quests completed! +50 Bonus XP! 🌟', '🏆');
        
        const curXp = Storage.get('learnverse_xp', 140) + 50;
        Storage.set('learnverse_xp', curXp);
      }
    }

    taskCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const taskId = cb.getAttribute('data-task');
        if (!savedTasks[todayStr]) savedTasks[todayStr] = {};
        savedTasks[todayStr][taskId] = cb.checked;
        Storage.set('learnverse_daily_tasks', savedTasks);
        updateTaskUI();
      });
    });

    updateTaskUI();
  }

  /* ----------------------------------------------------------------------------
   * 18. FEATURE 4: PROGRESS DASHBOARD ANALYTICS (dashboard.html)
   * Calculates overall progress, renders charts, and manages resets.
   * ------------------------------------------------------------------------- */
  const dashTotalXp = document.getElementById('dashTotalXp');
  const dashStreak = document.getElementById('dashStreak');
  const dashQuizScore = document.getElementById('dashQuizScore');
  const circlePercent = document.getElementById('circlePercent');
  const ringFill = document.getElementById('ringFill');
  const resetProgressBtn = document.getElementById('resetProgressBtn');
  const resetModal = document.getElementById('resetModal');
  const cancelResetBtn = document.getElementById('cancelResetBtn');
  const confirmResetBtn = document.getElementById('confirmResetBtn');

  if (dashTotalXp) {
    function loadDashboardData() {
      const xp = Storage.get('learnverse_xp', 140);
      const streak = Storage.get('learnverse_streak', 1);
      const quizScore = Storage.get('learnverse_quiz_score', 100);
      const overallPercent = 75; // 75% curriculum completion

      dashTotalXp.textContent = `${xp} XP`;
      if (dashStreak) dashStreak.textContent = `${streak} Day${streak > 1 ? 's' : ''}`;
      if (dashQuizScore) dashQuizScore.textContent = `${quizScore} / 100`;

      if (circlePercent) circlePercent.textContent = `${overallPercent}%`;
      if (ringFill) {
        // Circumference of r=65 is 2 * PI * 65 ≈ 408.4
        const circumference = 408.4;
        const offset = circumference * (1 - overallPercent / 100);
        ringFill.style.strokeDashoffset = offset;
      }
    }

    loadDashboardData();

    // Dashboard Class Selector Sync (Phase 5)
    const dashClassSelect = document.getElementById('dashClassSelect');
    if (dashClassSelect) {
      const activeClass = localStorage.getItem('learnverse_active_class') || '10';
      dashClassSelect.value = activeClass;

      dashClassSelect.addEventListener('change', (e) => {
        const newClass = e.target.value;
        const confirmChange = confirm(`Switch your primary dashboard class to Class ${newClass}? Your current progress across all classes is safely saved.`);
        if (confirmChange) {
          localStorage.setItem('learnverse_active_class', newClass);
          showToast(`Dashboard class switched to Class ${newClass}!`, '🎒');
          setTimeout(() => { window.location.href = 'cbse.html'; }, 600);
        } else {
          dashClassSelect.value = activeClass;
        }
      });
    }

    // Reset Progress Modal Handlers
    if (resetProgressBtn && resetModal) {
      resetProgressBtn.addEventListener('click', () => {
        resetModal.style.display = 'flex';
      });

      if (cancelResetBtn) {
        cancelResetBtn.addEventListener('click', () => {
          resetModal.style.display = 'none';
        });
      }

      if (confirmResetBtn) {
        confirmResetBtn.addEventListener('click', () => {
          localStorage.removeItem('learnverse_xp');
          localStorage.removeItem('learnverse_streak');
          localStorage.removeItem('learnverse_quiz_score');
          localStorage.removeItem('learnverse_daily_tasks');

          Storage.set('learnverse_xp', 0);
          Storage.set('learnverse_streak', 1);
          Storage.set('learnverse_quiz_score', 0);

          loadDashboardData();
          resetModal.style.display = 'none';
          showToast('Progress and storage cleared successfully!', '🗑️');
        });
      }
    }
  }

  console.log("✅ LearnVerse Phase 1, 2 & 3 initialized successfully!");
});
