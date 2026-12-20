/**
 * ==============================================================================
 * LearnVerse — CBSE Learning System Application Logic (cbse-app.js)
 * Academic Session: 2026–27
 * 
 * Features:
 * 1. Active Class Selection (Classes 1–10) with Confirmation
 * 2. Class-Wise Progress Isolation (No data loss on switching classes)
 * 3. Dynamic Subject & Chapter Explorer
 * 4. Interactive Chapter Learning Reader (Overview, Notes, Exam Prep, Quiz)
 * 5. Live Search & Filter Bar
 * 6. Student Registration with Mandatory Class Selection
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // If not on cbse.html page, skip
  if (!document.getElementById('activeClassSelect') && !document.getElementById('cbseSubjectsGrid')) {
    return;
  }

  /* ----------------------------------------------------------------------------
   * 1. STATE & STORAGE MANAGEMENT
   * ------------------------------------------------------------------------- */
  const AppState = {
    activeClass: parseInt(localStorage.getItem('learnverse_active_class') || '10', 10),
    activeSubjectId: null,
    activeChapterNum: null,
    searchQuery: '',

    getClassProgress(classId) {
      try {
        const raw = localStorage.getItem(`learnverse_class_progress_${classId}`);
        return raw ? JSON.parse(raw) : { completedChapters: [] };
      } catch (e) {
        return { completedChapters: [] };
      }
    },

    saveClassProgress(classId, progressObj) {
      try {
        localStorage.setItem(`learnverse_class_progress_${classId}`, JSON.stringify(progressObj));
      } catch (e) {
        console.warn('Storage save failed:', e);
      }
    },

    getTopicProgress(chapterKey) {
      try {
        const raw = localStorage.getItem(`learnverse_topic_progress_${chapterKey}`);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },

    saveTopicProgress(chapterKey, completedIds) {
      try {
        localStorage.setItem(`learnverse_topic_progress_${chapterKey}`, JSON.stringify(completedIds));
      } catch (e) {
        console.warn('Topic progress save failed:', e);
      }
    }
  };

  /* ----------------------------------------------------------------------------
   * 2. DOM ELEMENT REFERENCES
   * ------------------------------------------------------------------------- */
  const activeClassSelect = document.getElementById('activeClassSelect');
  const classHeroTitle = document.getElementById('classHeroTitle');
  const classHeroDesc = document.getElementById('classHeroDesc');
  const cbseSubjectsGrid = document.getElementById('cbseSubjectsGrid');
  const chapterExplorer = document.getElementById('chapterExplorer');
  const chaptersTimeline = document.getElementById('chaptersTimeline');
  const btnBackToSubjects = document.getElementById('btnBackToSubjects');
  const explorerSubjectTitle = document.getElementById('explorerSubjectTitle');
  const explorerTextbookBadge = document.getElementById('explorerTextbookBadge');
  const cbseSearchInput = document.getElementById('cbseSearchInput');
  const subjectFilterChips = document.getElementById('subjectFilterChips');
  const stripClassName = document.getElementById('stripClassName');
  const stripProgressVal = document.getElementById('stripProgressVal');
  const stripChaptersCount = document.getElementById('stripChaptersCount');

  // Reader Modal Elements
  const chapterReaderModal = document.getElementById('chapterReaderModal');
  const btnCloseReader = document.getElementById('btnCloseReader');
  const readerSubjectTag = document.getElementById('readerSubjectTag');
  const readerChapterTitle = document.getElementById('readerChapterTitle');
  const readerContentBody = document.getElementById('readerContentBody');
  const readerTabBtns = document.querySelectorAll('.reader-tab-btn');
  const btnMarkChapterComplete = document.getElementById('btnMarkChapterComplete');
  const markCompleteIcon = document.getElementById('markCompleteIcon');
  const markCompleteText = document.getElementById('markCompleteText');
  const btnNextChapter = document.getElementById('btnNextChapter');

  // Registration Modal Elements
  const openAuthModalBtn = document.getElementById('openAuthModalBtn');
  const studentAuthModal = document.getElementById('studentAuthModal');
  const btnCloseAuthModal = document.getElementById('btnCloseAuthModal');
  const studentRegistrationForm = document.getElementById('studentRegistrationForm');

  // Verification Modal Elements
  const toggleVerificationModalBtn = document.getElementById('toggleVerificationModalBtn');
  const verificationModal = document.getElementById('verificationModal');
  const btnCloseVerifModal = document.getElementById('btnCloseVerifModal');
  const btnDismissVerif = document.getElementById('btnDismissVerif');

  /* ----------------------------------------------------------------------------
   * 3. INITIALIZATION & CLASS RENDERING
   * ------------------------------------------------------------------------- */
  function initClassView() {
    const classData = CBSE_CURRICULUM[AppState.activeClass] || CBSE_CURRICULUM[10];

    // Update select element
    if (activeClassSelect) {
      activeClassSelect.value = AppState.activeClass.toString();
    }

    // Update Hero Title & Description
    if (classHeroTitle) {
      classHeroTitle.innerHTML = `CBSE <span class="gradient-text-cyan">${classData.className}</span> Learning Portal`;
    }
    if (classHeroDesc) {
      classHeroDesc.textContent = `${classData.description} Prescribed NCERT textbooks, chapter-wise original notes, formulas, and verified 2026–27 curriculum.`;
    }

    // Update Progress Strip
    updateClassProgressStrip();

    // Render Subjects Grid
    renderSubjectsGrid(classData);

    // Render Filter Chips
    renderFilterChips(classData);

    // Hide Chapter Explorer if open
    if (chapterExplorer) chapterExplorer.style.display = 'none';
    if (cbseSubjectsGrid) cbseSubjectsGrid.style.display = 'grid';
  }

  function updateClassProgressStrip() {
    const classData = CBSE_CURRICULUM[AppState.activeClass];
    const progress = AppState.getClassProgress(AppState.activeClass);

    let totalChaptersInClass = 0;
    classData.subjects.forEach(s => totalChaptersInClass += s.chapters.length);

    const completedCount = progress.completedChapters.length;
    const pct = totalChaptersInClass > 0 ? Math.round((completedCount / totalChaptersInClass) * 100) : 0;

    if (stripClassName) stripClassName.textContent = classData.className;
    if (stripProgressVal) stripProgressVal.textContent = `${pct}% Complete`;
    if (stripChaptersCount) stripChaptersCount.textContent = `${completedCount} of ${totalChaptersInClass} Chapters`;
  }

  /* ----------------------------------------------------------------------------
   * 4. RENDER SUBJECTS GRID
   * ------------------------------------------------------------------------- */
  function renderSubjectsGrid(classData) {
    if (!cbseSubjectsGrid) return;
    cbseSubjectsGrid.innerHTML = '';

    const progress = AppState.getClassProgress(AppState.activeClass);

    classData.subjects.forEach(subject => {
      // Calculate subject completion
      const completedInSubject = subject.chapters.filter(ch => 
        progress.completedChapters.includes(`${subject.id}_ch${ch.num}`)
      ).length;
      const subPct = Math.round((completedInSubject / subject.chapters.length) * 100);

      const card = document.createElement('article');
      card.className = `realm-card card-${subject.color || 'cyan'} cbse-subject-card`;
      card.setAttribute('data-subject-id', subject.id);
      card.innerHTML = `
        <div class="card-glow"></div>
        <div class="card-header">
          <div class="realm-icon">${subject.icon || '📚'}</div>
          <span class="card-tag">Official 2026–27</span>
        </div>
        <h3 class="card-title">${subject.name}</h3>
        <p class="card-desc" style="font-size: 0.88rem; color: var(--accent-cyan-light); margin-bottom: 0.5rem;">
          📖 ${subject.textbook}
        </p>
        <p class="card-desc" style="margin-bottom: 1.2rem;">
          ${subject.chapters.length} Official Prescribed Chapters with complete notes, diagrams, and exam preparation.
        </p>
        <div class="cbse-sub-progress-bar">
          <div class="cbse-sub-progress-fill" style="width: ${subPct}%;"></div>
        </div>
        <div class="card-footer" style="padding-top: 1rem;">
          <span class="card-topic-count">${completedInSubject}/${subject.chapters.length} Completed (${subPct}%)</span>
          <button class="card-action-btn" aria-label="Open ${subject.name}">
            <span>Explore Chapters</span>
            <span class="arrow-icon">→</span>
          </button>
        </div>
      `;

      card.addEventListener('click', () => openSubjectChapters(subject));
      cbseSubjectsGrid.appendChild(card);
    });
  }

  function renderFilterChips(classData) {
    if (!subjectFilterChips) return;
    subjectFilterChips.innerHTML = '';

    const allChip = document.createElement('button');
    allChip.className = 'filter-chip active';
    allChip.textContent = 'All Subjects';
    allChip.addEventListener('click', () => {
      subjectFilterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      allChip.classList.add('active');
      renderSubjectsGrid(classData);
      if (chapterExplorer) chapterExplorer.style.display = 'none';
      if (cbseSubjectsGrid) cbseSubjectsGrid.style.display = 'grid';
    });
    subjectFilterChips.appendChild(allChip);

    classData.subjects.forEach(sub => {
      const chip = document.createElement('button');
      chip.className = 'filter-chip';
      chip.textContent = sub.name.split(' (')[0];
      chip.addEventListener('click', () => {
        subjectFilterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        openSubjectChapters(sub);
      });
      subjectFilterChips.appendChild(chip);
    });
  }

  /* ----------------------------------------------------------------------------
   * 5. CHAPTER EXPLORER VIEW
   * ------------------------------------------------------------------------- */
  function openSubjectChapters(subject) {
    AppState.activeSubjectId = subject.id;

    if (cbseSubjectsGrid) cbseSubjectsGrid.style.display = 'none';
    if (chapterExplorer) chapterExplorer.style.display = 'block';

    if (explorerSubjectTitle) explorerSubjectTitle.textContent = subject.name;
    if (explorerTextbookBadge) explorerTextbookBadge.textContent = subject.textbook;

    renderChaptersList(subject);
    chapterExplorer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderChaptersList(subject) {
    if (!chaptersTimeline) return;
    chaptersTimeline.innerHTML = '';

    const progress = AppState.getClassProgress(AppState.activeClass);

    subject.chapters.forEach(ch => {
      const chapterKey = `${subject.id}_ch${ch.num}`;
      const isCompleted = progress.completedChapters.includes(chapterKey);

      const chItem = document.createElement('div');
      chItem.className = `chapter-list-item ${isCompleted ? 'completed-item' : ''}`;
      chItem.innerHTML = `
        <div class="ch-num-badge">${ch.num}</div>
        <div class="ch-info-body">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <h4 class="ch-title">Chapter ${ch.num}: ${ch.title}</h4>
            <span class="ch-status-pill ${isCompleted ? 'pill-done' : 'pill-todo'}">
              ${isCompleted ? '✓ Completed' : 'Pending'}
            </span>
          </div>
          <p class="ch-overview-snippet">${ch.overview}</p>
        </div>
        <button class="btn btn-outline btn-sm btn-read-notes" aria-label="Read Chapter ${ch.num}">
          <span>Read Notes 📖</span>
        </button>
      `;

      chItem.querySelector('.btn-read-notes').addEventListener('click', (e) => {
        e.stopPropagation();
        openChapterReader(subject, ch);
      });

      chItem.addEventListener('click', () => openChapterReader(subject, ch));
      chaptersTimeline.appendChild(chItem);
    });
  }

  if (btnBackToSubjects) {
    btnBackToSubjects.addEventListener('click', () => {
      if (chapterExplorer) chapterExplorer.style.display = 'none';
      if (cbseSubjectsGrid) cbseSubjectsGrid.style.display = 'grid';
      subjectFilterChips.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      const first = subjectFilterChips.querySelector('.filter-chip');
      if (first) first.classList.add('active');
    });
  }

  /* ----------------------------------------------------------------------------
   * 6. CHAPTER LEARNING READER MODAL
   * ------------------------------------------------------------------------- */
  function openChapterReader(subject, chapter) {
    AppState.activeChapterNum = chapter.num;
    const chapterKey = `${subject.id}_ch${chapter.num}`;
    const progress = AppState.getClassProgress(AppState.activeClass);
    const isCompleted = progress.completedChapters.includes(chapterKey);

    if (readerSubjectTag) readerSubjectTag.textContent = `${CBSE_CURRICULUM[AppState.activeClass].className} • ${subject.name}`;
    if (readerChapterTitle) readerChapterTitle.textContent = `Chapter ${chapter.num}: ${chapter.title}`;

    updateCompletionBtnState(isCompleted);

    // Default to Overview Tab
    switchReaderTab('overview', subject, chapter);

    if (chapterReaderModal) {
      chapterReaderModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  function updateCompletionBtnState(isCompleted) {
    if (markCompleteIcon) markCompleteIcon.textContent = isCompleted ? '✅' : '⚪';
    if (markCompleteText) markCompleteText.textContent = isCompleted ? 'Completed' : 'Mark as Completed';
    if (btnMarkChapterComplete) {
      btnMarkChapterComplete.style.borderColor = isCompleted ? '#10b981' : '';
      btnMarkChapterComplete.style.color = isCompleted ? '#34d399' : '';
    }
  }

  function escapeHtmlText(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightTextNodes(container, query) {
    // Remove previous highlights first
    container.querySelectorAll('mark.notes-search-mark').forEach(mark => {
      const parent = mark.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
      }
    });
    if (!query || query.length < 2) return 0;

    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'gi');
    let matchCount = 0;

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || ['SCRIPT', 'STYLE', 'INPUT', 'BUTTON', 'MARK'].includes(p.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return regex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const nodesToProcess = [];
    while (walker.nextNode()) nodesToProcess.push(walker.currentNode);

    nodesToProcess.forEach(textNode => {
      const text = textNode.nodeValue;
      regex.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const mark = document.createElement('mark');
        mark.className = 'notes-search-mark';
        mark.textContent = match[0];
        frag.appendChild(mark);
        matchCount++;
        lastIdx = regex.lastIndex;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    });

    return matchCount;
  }

  function switchReaderTab(tabName, subject, chapter) {
    readerTabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });

    if (!readerContentBody) return;
    readerContentBody.scrollTop = 0;

    const chapterKey = `${subject.id}_ch${chapter.num}`;
    const richNotes = window.CBSE_DETAILED_NOTES && window.CBSE_DETAILED_NOTES[chapterKey];

    if (tabName === 'overview') {
      const objectivesList = (richNotes && richNotes.learningObjectives && richNotes.learningObjectives.length)
        ? richNotes.learningObjectives
        : [
            'Comprehensive conceptual foundations adhering to NCERT competencies.',
            'Mastery of definitions, mathematical formulas, and scientific/subject laws.',
            'Practice with exam-style questions and interactive conceptual checks.'
          ];

      readerContentBody.innerHTML = `
        <div class="reader-section">
          <h3>🎯 Chapter Overview & Learning Objectives</h3>
          <p style="font-size: 1.05rem; line-height: 1.7; margin: 1rem 0;">${chapter.overview}</p>
          <div class="callout-box">
            <strong>Prescribed Textbook:</strong> ${subject.textbook}<br>
            <strong>Official CBSE Session:</strong> 2026–27 Verified
          </div>
          <h4 style="margin-top: 1.5rem; color: var(--accent-cyan-light);">Key Learning Objectives:</h4>
          <ul style="margin: 0.8rem 0 0 1.5rem; color: var(--text-secondary); line-height: 1.8;">
            ${objectivesList.map(obj => `<li>${obj}</li>`).join('')}
          </ul>
        </div>
      `;
    } else if (tabName === 'notes') {
      if (richNotes) {
        const completedTopics = AppState.getTopicProgress(chapterKey);
        const topics = richNotes.topics || [];
        const tocEntries = [];
        if (richNotes.introduction) tocEntries.push({ id: 'sec-intro', label: '📌 Introduction' });
        if (richNotes.learningObjectives?.length) tocEntries.push({ id: 'sec-objectives', label: '🎯 Learning Objectives' });
        topics.forEach((t, idx) => tocEntries.push({ id: `notes-topic-${idx}`, label: `${idx + 1}. ${t.title.replace(/^\d+\.\s*/, '')}` }));
        if (richNotes.keyDefinitions?.length) tocEntries.push({ id: 'sec-definitions', label: '📝 Key Definitions' });
        if (richNotes.formulasAndEquations?.length || richNotes.balancedEquations?.length) tocEntries.push({ id: 'sec-formulas', label: '📐 Formulas & Equations' });
        if (richNotes.visualAids?.length) tocEntries.push({ id: 'sec-visuals', label: '📊 Diagrams & Tables' });
        if (richNotes.reactionTypes?.length) tocEntries.push({ id: 'sec-reactions', label: '🔄 Types of Reactions' });
        if (richNotes.activities?.length) tocEntries.push({ id: 'sec-activities', label: '🧪 Activities & Experiments' });
        if (richNotes.importantPoints?.length) tocEntries.push({ id: 'sec-important', label: '⭐ Important Points' });
        if (richNotes.commonMistakes?.length) tocEntries.push({ id: 'sec-mistakes', label: '⚠️ Common Mistakes' });
        if (richNotes.examConcepts?.length) tocEntries.push({ id: 'sec-exam', label: '🏆 Exam Concepts' });
        if (richNotes.summary) tocEntries.push({ id: 'sec-summary', label: '✅ Summary' });
        if (richNotes.quickRevision?.length) tocEntries.push({ id: 'sec-revision', label: '⚡ Quick Revision' });

        let html = `
          <div class="notes-reading-progress-wrap" aria-label="Reading progress">
            <div class="notes-reading-bar" id="notesReadingBar"></div>
          </div>
          <div class="rich-notes-wrapper" id="richNotesContainer">
        `;

        // Banner + Print / Download + Topic completion status
        html += `
          <div class="notes-chapter-banner">
            <div class="notes-banner-top-row">
              <div>
                <span class="notes-banner-tag">📚 ${richNotes.className} · ${richNotes.subject}</span>
                <h2 class="notes-chapter-heading">Chapter ${richNotes.chapterNum}: ${richNotes.title}</h2>
                <p class="notes-textbook-label">📖 ${richNotes.textbook}</p>
              </div>
              <div class="notes-banner-actions">
                <button type="button" class="notes-action-btn" id="btnPrintNotes" title="Print or Save as PDF">🖨️ Print Notes</button>
                <button type="button" class="notes-action-btn" id="btnDownloadNotes" title="Download Offline Notes">⬇️ Download</button>
              </div>
            </div>
            ${topics.length ? `
              <div class="notes-topic-progress-pill" id="notesTopicProgressPill">
                <span>Topic Progress: <strong id="topicCompletedCount">${completedTopics.length}</strong> / ${topics.length} topics completed</span>
                <span class="notes-scroll-pct" id="notesScrollPct">0% read</span>
              </div>
            ` : ''}
          </div>`;

        // Search within chapter notes + Expand/Collapse controls + TOC
        html += `
          <div class="notes-controls-panel">
            <div class="notes-search-row">
              <div class="notes-search-input-wrap">
                <span class="notes-search-icon">🔍</span>
                <input type="text" id="notesSearchInput" class="notes-search-bar" placeholder="Search within this chapter's notes (definitions, formulas, keywords)...">
                <span id="notesSearchCount" class="notes-search-count"></span>
                <button type="button" id="btnClearNotesSearch" class="notes-search-clear" style="display:none;" aria-label="Clear search">✕</button>
              </div>
              <div class="notes-expand-btns">
                <button type="button" class="notes-mini-btn" id="btnExpandAllTopics">Expand All</button>
                <button type="button" class="notes-mini-btn" id="btnCollapseAllTopics">Collapse All</button>
              </div>
            </div>
            <div class="notes-toc" id="notesTocContainer">
              <span class="notes-toc-label">Jump to:</span>
              ${tocEntries.map(item => `<button type="button" class="notes-toc-btn" data-target="${item.id}">${item.label}</button>`).join('')}
            </div>
          </div>`;

        // A. Introduction
        if (richNotes.introduction) {
          html += `
          <div class="notes-section notes-intro" id="sec-intro">
            <h3 class="notes-section-title">📌 A. Chapter Introduction</h3>
            <div class="notes-prose">${richNotes.introduction}</div>
          </div>`;
        }

        // B. Learning Objectives
        if (richNotes.learningObjectives && richNotes.learningObjectives.length) {
          html += `
          <div class="notes-section" id="sec-objectives">
            <h3 class="notes-section-title">🎯 B. Learning Objectives</h3>
            <ol class="notes-objectives-list">
              ${richNotes.learningObjectives.map(obj => `<li>${obj}</li>`).join('')}
            </ol>
          </div>`;
        }

        // C. Expandable Topic-Wise Detailed Explanations
        if (topics.length) {
          html += `<div class="notes-section" id="sec-topics">
            <h3 class="notes-section-title">📖 C. Topic-Wise Detailed Explanations</h3>`;
          topics.forEach((topic, idx) => {
            const topicId = topic.id || `topic-${idx + 1}`;
            const isTopicDone = completedTopics.includes(topicId);
            const subtopics = topic.subtopics || [];
            html += `
            <div class="notes-topic-accordion ${isTopicDone ? 'topic-done' : ''}" id="notes-topic-${idx}" data-topic-id="${topicId}">
              <div class="notes-topic-header">
                <button type="button" class="notes-topic-toggle-area" aria-expanded="true">
                  <span class="notes-topic-chevron">▼</span>
                  <h4 class="notes-topic-title">${topic.title}</h4>
                </button>
                <label class="topic-complete-label" title="Mark this topic as completed">
                  <input type="checkbox" class="topic-complete-cb" data-topic-id="${topicId}" ${isTopicDone ? 'checked' : ''}>
                  <span>${isTopicDone ? 'Done' : 'Mark Done'}</span>
                </label>
              </div>
              <div class="notes-topic-body">
                ${subtopics.length ? `
                  <div class="notes-subtopics-strip">
                    ${subtopics.map(st => `<span class="notes-subtopic-chip">${st}</span>`).join('')}
                  </div>
                ` : ''}
                <div class="notes-prose">${topic.content}</div>
                <div class="notes-topic-nav-row">
                  ${idx > 0 ? `<button type="button" class="notes-mini-btn btn-jump-topic" data-jump="notes-topic-${idx - 1}">← Previous Topic</button>` : '<span></span>'}
                  ${idx < topics.length - 1 ? `<button type="button" class="notes-mini-btn btn-jump-topic" data-jump="notes-topic-${idx + 1}">Next Topic →</button>` : '<span></span>'}
                </div>
              </div>
            </div>`;
          });
          html += `</div>`;
        }

        // D. Important Definitions
        if (richNotes.keyDefinitions && richNotes.keyDefinitions.length) {
          html += `<div class="notes-section" id="sec-definitions">
            <h3 class="notes-section-title">📝 D. Important Definitions & Terminology</h3>
            <div class="notes-defs-grid">`;
          richNotes.keyDefinitions.forEach(def => {
            html += `
              <div class="notes-def-card">
                <div class="notes-def-term">${def.term}</div>
                <div class="notes-def-meaning">${def.definition}</div>
              </div>`;
          });
          html += `</div></div>`;
        }

        // F. Formulas & Important Equations
        if ((richNotes.formulasAndEquations && richNotes.formulasAndEquations.length) || (richNotes.balancedEquations && richNotes.balancedEquations.length)) {
          html += `<div class="notes-section" id="sec-formulas">
            <h3 class="notes-section-title">📐 Formulas, Identities & Important Equations</h3>`;
          if (richNotes.formulasAndEquations && richNotes.formulasAndEquations.length) {
            html += `<div class="notes-formula-grid">`;
            richNotes.formulasAndEquations.forEach(f => {
              html += `
                <div class="notes-formula-card">
                  <div class="notes-eq-name">${f.name}</div>
                  <div class="notes-eq-formula">${f.formula}</div>
                  <div class="notes-eq-desc">${f.explanation}</div>
                  ${f.example ? `<div class="notes-formula-ex"><strong>Example:</strong> ${f.example}</div>` : ''}
                </div>`;
            });
            html += `</div>`;
          }
          if (richNotes.balancedEquations && richNotes.balancedEquations.length) {
            html += `<div class="notes-eq-grid" style="margin-top:0.8rem;">`;
            richNotes.balancedEquations.forEach(eq => {
              html += `
                <div class="notes-eq-card">
                  <div class="notes-eq-name">${eq.name}</div>
                  <div class="notes-eq-formula">${eq.equation}</div>
                  <div class="notes-eq-desc">${eq.explanation}</div>
                </div>`;
            });
            html += `</div>`;
          }
          html += `</div>`;
        }

        // G. Diagrams, Tables & Flowcharts
        if (richNotes.visualAids && richNotes.visualAids.length) {
          html += `<div class="notes-section" id="sec-visuals">
            <h3 class="notes-section-title">📊 Diagrams, Comparison Tables & Flowcharts</h3>`;
          richNotes.visualAids.forEach(va => {
            html += `
            <div class="notes-visual-card">
              <div class="notes-visual-title">${va.title} <span class="notes-visual-type">${va.type || 'Diagram'}</span></div>
              <div class="notes-prose">${va.html}</div>
            </div>`;
          });
          html += `</div>`;
        }

        // Reaction Types (chemistry)
        if (richNotes.reactionTypes && richNotes.reactionTypes.length) {
          html += `<div class="notes-section" id="sec-reactions">
            <h3 class="notes-section-title">🔄 Types of Chemical Reactions</h3>`;
          richNotes.reactionTypes.forEach(rt => {
            html += `
            <div class="notes-reaction-card">
              <div class="notes-reaction-header">
                <strong>${rt.name}</strong>
                <span class="notes-reaction-form">${rt.generalForm}</span>
              </div>
              <p class="notes-prose" style="margin:0.5rem 0;">${rt.definition}</p>
              <p class="notes-reaction-chars"><em>Key Characteristic:</em> ${rt.keyCharacteristics}</p>
              <ul class="notes-eq-list">${rt.examples.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>`;
          });
          html += `</div>`;
        }

        // Activities / Experiments
        if (richNotes.activities && richNotes.activities.length) {
          html += `<div class="notes-section" id="sec-activities">
            <h3 class="notes-section-title">🧪 NCERT Activities, Examples & Experiments</h3>`;
          richNotes.activities.forEach(act => {
            html += `
            <div class="notes-activity-box">
              <div class="notes-activity-num">${act.num}: ${act.title}</div>
              <div class="notes-activity-body">
                <div><strong>🎯 Aim:</strong> ${act.aim}</div>
                ${act.materials ? `<div class="notes-activity-section"><strong>🧰 Materials:</strong> ${act.materials}</div>` : ''}
                ${act.procedure ? `<div class="notes-activity-section"><strong>📋 Procedure:</strong><br>${act.procedure}</div>` : ''}
                <div class="notes-activity-section"><strong>👁️ Observation:</strong> ${act.observation}</div>
                ${act.equation ? `<div class="notes-activity-eq"><strong>⚗️ Equation:</strong> ${act.equation}</div>` : ''}
                <div class="notes-activity-conc"><strong>✅ Conclusion:</strong> ${act.conclusion}</div>
              </div>
            </div>`;
          });
          html += `</div>`;
        }

        // H. Important Points to Remember
        if (richNotes.importantPoints && richNotes.importantPoints.length) {
          html += `<div class="notes-section" id="sec-important">
            <h3 class="notes-section-title">⭐ Important Points to Remember</h3>
            <div class="notes-important-grid">
              ${richNotes.importantPoints.map(pt => `
                <div class="notes-important-item">
                  <span class="notes-star">★</span>
                  <span>${pt}</span>
                </div>`).join('')}
            </div>
          </div>`;
        }

        // I. Common Mistakes
        if (richNotes.commonMistakes && richNotes.commonMistakes.length) {
          html += `<div class="notes-section" id="sec-mistakes">
            <h3 class="notes-section-title">⚠️ Common Student Mistakes & How to Avoid Them</h3>`;
          richNotes.commonMistakes.forEach(cm => {
            html += `
            <div class="notes-mistake-card">
              <div class="mistake-wrong">❌ <strong>Common Mistake:</strong> ${cm.mistake}</div>
              <div class="mistake-right">✅ <strong>Correct Approach:</strong> ${cm.correction}</div>
            </div>`;
          });
          html += `</div>`;
        }

        // High-Yield Exam Concepts
        if (richNotes.examConcepts && richNotes.examConcepts.length) {
          html += `<div class="notes-section" id="sec-exam">
            <h3 class="notes-section-title">🏆 High-Yield Examination Concepts</h3>`;
          richNotes.examConcepts.forEach(ec => {
            html += `
            <div class="notes-exam-concept">
              <div class="notes-exam-q">❓ ${ec.concept}</div>
              <div class="notes-exam-ans">${ec.explanation}</div>
              <div class="notes-exam-tip">💡 <strong>Exam Tip:</strong> ${ec.examTip}</div>
            </div>`;
          });
          html += `</div>`;
        }

        // J. Chapter Summary (supports both string HTML and array)
        if (richNotes.summary) {
          html += `<div class="notes-section notes-summary-box" id="sec-summary">
            <h3 class="notes-section-title">✅ J. Chapter Summary</h3>`;
          if (Array.isArray(richNotes.summary)) {
            html += `<ul class="notes-summary-list">${richNotes.summary.map(pt => `<li>${pt}</li>`).join('')}</ul>`;
          } else {
            html += `<div class="notes-prose">${richNotes.summary}</div>`;
          }
          html += `</div>`;
        }

        // K. Quick Revision Checklist
        if (richNotes.quickRevision && richNotes.quickRevision.length) {
          html += `<div class="notes-section notes-quick-rev-box" id="sec-revision">
            <h3 class="notes-section-title">⚡ K. Quick Revision Checklist</h3>
            <ul class="notes-quick-rev-list">
              ${richNotes.quickRevision.map(item => `
                <li>
                  <label class="quick-rev-item">
                    <input type="checkbox" class="quick-rev-cb">
                    <span>${item}</span>
                  </label>
                </li>`).join('')}
            </ul>
          </div>`;
        }

        html += `</div>`; // close rich-notes-wrapper
        readerContentBody.innerHTML = html;

        // ---- Interactive Event Bindings for Notes ----
        // 1. Reading Progress Bar
        const progressBar = document.getElementById('notesReadingBar');
        const scrollPctEl = document.getElementById('notesScrollPct');
        const updateScrollProgress = () => {
          const maxScroll = readerContentBody.scrollHeight - readerContentBody.clientHeight;
          const pct = maxScroll > 0 ? Math.min(100, Math.round((readerContentBody.scrollTop / maxScroll) * 100)) : 100;
          if (progressBar) progressBar.style.width = pct + '%';
          if (scrollPctEl) scrollPctEl.textContent = `${pct}% read`;
        };
        readerContentBody.onscroll = updateScrollProgress;
        setTimeout(updateScrollProgress, 50);

        // 2. TOC & Previous/Next Topic smooth scrolling
        const jumpToTarget = (targetId) => {
          const el = document.getElementById(targetId);
          if (!el) return;
          // Auto-expand if it's a collapsed accordion
          if (el.classList.contains('collapsed')) {
            el.classList.remove('collapsed');
            const toggleBtn = el.querySelector('.notes-topic-toggle-area');
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
          }
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        readerContentBody.querySelectorAll('.notes-toc-btn, .btn-jump-topic').forEach(btn => {
          btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target') || btn.getAttribute('data-jump');
            jumpToTarget(targetId);
          });
        });

        // 3. Topic Accordions Expand / Collapse
        readerContentBody.querySelectorAll('.notes-topic-toggle-area').forEach(btn => {
          btn.addEventListener('click', () => {
            const acc = btn.closest('.notes-topic-accordion');
            const collapsed = acc.classList.toggle('collapsed');
            btn.setAttribute('aria-expanded', String(!collapsed));
          });
        });

        const btnExpandAll = document.getElementById('btnExpandAllTopics');
        const btnCollapseAll = document.getElementById('btnCollapseAllTopics');
        if (btnExpandAll) {
          btnExpandAll.addEventListener('click', () => {
            readerContentBody.querySelectorAll('.notes-topic-accordion').forEach(acc => {
              acc.classList.remove('collapsed');
              const btn = acc.querySelector('.notes-topic-toggle-area');
              if (btn) btn.setAttribute('aria-expanded', 'true');
            });
          });
        }
        if (btnCollapseAll) {
          btnCollapseAll.addEventListener('click', () => {
            readerContentBody.querySelectorAll('.notes-topic-accordion').forEach(acc => {
              acc.classList.add('collapsed');
              const btn = acc.querySelector('.notes-topic-toggle-area');
              if (btn) btn.setAttribute('aria-expanded', 'false');
            });
          });
        }

        // 4. Mark Topic Completed (persisted in localStorage)
        readerContentBody.querySelectorAll('.topic-complete-cb').forEach(cb => {
          cb.addEventListener('change', () => {
            const tid = cb.getAttribute('data-topic-id');
            const acc = cb.closest('.notes-topic-accordion');
            let list = AppState.getTopicProgress(chapterKey);
            if (cb.checked) {
              if (!list.includes(tid)) list.push(tid);
              acc.classList.add('topic-done');
              cb.nextElementSibling.textContent = 'Done';
            } else {
              list = list.filter(id => id !== tid);
              acc.classList.remove('topic-done');
              cb.nextElementSibling.textContent = 'Mark Done';
            }
            AppState.saveTopicProgress(chapterKey, list);
            const cntEl = document.getElementById('topicCompletedCount');
            if (cntEl) cntEl.textContent = list.length;
          });
        });

        // 5. Search Within Chapter Notes
        const notesSearchInput = document.getElementById('notesSearchInput');
        const notesSearchCount = document.getElementById('notesSearchCount');
        const btnClearNotesSearch = document.getElementById('btnClearNotesSearch');
        const notesContainer = document.getElementById('richNotesContainer');

        if (notesSearchInput && notesContainer) {
          notesSearchInput.addEventListener('input', () => {
            const q = notesSearchInput.value.trim();
            if (btnClearNotesSearch) btnClearNotesSearch.style.display = q ? 'inline-block' : 'none';
            if (q.length >= 2) {
              // Ensure collapsed topics are expanded before highlighting
              notesContainer.querySelectorAll('.notes-topic-accordion.collapsed').forEach(acc => acc.classList.remove('collapsed'));
            }
            const matches = highlightTextNodes(notesContainer, q);
            if (notesSearchCount) {
              notesSearchCount.textContent = q.length >= 2 ? `${matches} match${matches === 1 ? '' : 'es'}` : '';
            }
            if (matches > 0) {
              const firstMark = notesContainer.querySelector('mark.notes-search-mark');
              if (firstMark) firstMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          });

          if (btnClearNotesSearch) {
            btnClearNotesSearch.addEventListener('click', () => {
              notesSearchInput.value = '';
              highlightTextNodes(notesContainer, '');
              if (notesSearchCount) notesSearchCount.textContent = '';
              btnClearNotesSearch.style.display = 'none';
              notesSearchInput.focus();
            });
          }
        }

        // 6. Print & Download Notes
        const btnPrint = document.getElementById('btnPrintNotes');
        if (btnPrint) {
          btnPrint.addEventListener('click', () => window.print());
        }
        const btnDownload = document.getElementById('btnDownloadNotes');
        if (btnDownload) {
          btnDownload.addEventListener('click', () => {
            const clone = notesContainer.cloneNode(true);
            clone.querySelectorAll('.notes-controls-panel, .notes-banner-actions, .notes-topic-nav-row').forEach(el => el.remove());
            const docHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${richNotes.className} - ${richNotes.title}</title><style>body{font-family:system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1.5rem;line-height:1.7;color:#0f172a}h2,h3,h4{color:#1e293b}table{width:100%;border-collapse:collapse;margin:1rem 0}th,td{border:1px solid #cbd5e1;padding:0.5rem;text-align:left}.notes-eq-formula{font-family:monospace;background:#f1f5f9;padding:0.4rem 0.6rem;border-radius:4px}</style></head><body>${clone.innerHTML}</body></html>`;
            const blob = new Blob([docHtml], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `LearnVerse_${chapterKey}_Notes.html`;
            a.click();
            URL.revokeObjectURL(url);
            if (typeof showToast === 'function') showToast('Notes downloaded for offline study!', '⬇️');
          });
        }
      } else {
        readerContentBody.innerHTML = `
          <div class="reader-section">
            <h3>📖 Chapter Notes</h3>
            <div class="callout-box" style="margin-top: 1.2rem;">
              <p style="font-size: 1rem; line-height: 1.75;">${chapter.notes || chapter.overview}</p>
            </div>
          </div>
        `;
      }
    } else if (tabName === 'examprep') {
      // Merge 25 Exam Prep questions from richNotes.examPrep25 and chapter.examPrep
      const rawRichQs = (richNotes && richNotes.examPrep25 && richNotes.examPrep25.importantQuestions) || [];
      const legacyQs = (chapter.examPrep && chapter.examPrep.importantQuestions) || [];
      const seenQ = new Set();
      const allQs = [];

      rawRichQs.forEach(item => {
        const qText = typeof item === 'string' ? item : item.q;
        const aText = typeof item === 'string' ? '' : (item.a || '');
        const marks = typeof item === 'object' && item.marks ? item.marks : '';
        const tag = typeof item === 'object' && item.tag ? item.tag : '';
        if (qText && !seenQ.has(qText.toLowerCase())) {
          seenQ.add(qText.toLowerCase());
          allQs.push({ q: qText, a: aText, marks, tag });
        }
      });
      legacyQs.forEach(item => {
        const qText = typeof item === 'string' ? item : item.q;
        const aText = typeof item === 'string' ? '' : (item.a || '');
        if (qText && !seenQ.has(qText.toLowerCase())) {
          seenQ.add(qText.toLowerCase());
          allQs.push({ q: qText, a: aText, marks: '', tag: '' });
        }
      });

      readerContentBody.innerHTML = `
        <div class="reader-section">
          <div class="examprep-top-bar">
            <div>
              <h3>📝 Exam Preparation & Important Q&A (${allQs.length} Questions)</h3>
              <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.25rem;">
                Complete chapter-based question bank (including PYQs & NTSE questions) with model answers aligned to CBSE marking scheme.
              </p>
            </div>
            <button type="button" class="notes-mini-btn" id="btnToggleAllAnswers">Toggle All Answers</button>
          </div>
          <div style="margin-top: 1.2rem;">
            ${allQs.map((item, idx) => `
              ${idx > 0 && idx % 5 === 0 ? `<div class="examprep-set-divider">Set ${Math.floor(idx / 5) + 1} (Questions ${idx + 1}–${Math.min(idx + 5, allQs.length)})</div>` : ''}
              <div class="solved-example examprep-qa-card" style="margin-bottom: 1rem;">
                <div class="example-question">
                  <strong>Q${idx + 1}:</strong> ${item.q}
                  ${item.tag ? `<span class="pyq-badge">${item.tag}</span>` : ''}
                  ${item.marks ? `<span class="marks-badge">${item.marks} Marks</span>` : ''}
                </div>
                ${item.a ? `
                  <div class="examprep-answer-box">
                    <strong>Model Answer:</strong> ${item.a}
                  </div>
                ` : `
                  <div style="font-size: 0.88rem; color: var(--accent-cyan-light); margin-top: 0.4rem;">
                    💡 <em>Exam Tip:</em> Frame answers with point-wise structure and label all relevant terms clearly.
                  </div>
                `}
              </div>
            `).join('')}
          </div>
        </div>
      `;

      const btnToggleAllAnswers = document.getElementById('btnToggleAllAnswers');
      if (btnToggleAllAnswers) {
        let hidden = false;
        btnToggleAllAnswers.addEventListener('click', () => {
          hidden = !hidden;
          readerContentBody.querySelectorAll('.examprep-answer-box').forEach(box => {
            box.style.display = hidden ? 'none' : 'block';
          });
          btnToggleAllAnswers.textContent = hidden ? 'Show All Answers' : 'Hide All Answers';
        });
      }
    } else if (tabName === 'practicequiz') {
      // Merge 25 MCQs from richNotes.examPrep25 and chapter.examPrep
      const rawRichMcqs = (richNotes && richNotes.examPrep25 && richNotes.examPrep25.mcqs) || [];
      const legacyMcqs = (chapter.examPrep && chapter.examPrep.mcqs) || [];
      const seenMcq = new Set();
      const allMcqs = [];

      [...rawRichMcqs, ...legacyMcqs].forEach(m => {
        if (m && m.q && !seenMcq.has(m.q.toLowerCase())) {
          seenMcq.add(m.q.toLowerCase());
          allMcqs.push(m);
        }
      });

      const renderQuizContent = () => {
        let score = 0;
        let answered = 0;
        const total = allMcqs.length;

        readerContentBody.innerHTML = `
          <div class="reader-section">
            <div class="quiz-sticky-scoreboard">
              <div>
                <h3 style="margin:0;">🏆 Chapter Practice Quiz (${total} Questions)</h3>
                <span style="color: var(--text-secondary); font-size: 0.88rem;">Select the best option for instant feedback and explanation.</span>
              </div>
              <div class="quiz-score-controls">
                <div class="quiz-score-pill" id="quizScoreTracker">Score: 0 / ${total} (0 answered)</div>
                <button type="button" class="notes-mini-btn" id="btnResetChapterQuiz">🔄 Reset Quiz</button>
              </div>
            </div>
            <div class="ch-quiz-container" style="margin-top: 1.2rem;">
              ${allMcqs.map((mcq, qIdx) => `
                <div class="ch-quiz-item" data-q-idx="${qIdx}" style="margin-bottom: 1.4rem;">
                  <h4 style="font-size: 1.02rem; margin-bottom: 0.75rem;">Q${qIdx + 1}: ${mcq.q} ${mcq.tag ? `<span class="pyq-badge">${mcq.tag}</span>` : ''}</h4>
                  <div class="quiz-options" style="grid-template-columns: 1fr;">
                    ${mcq.options.map((opt, oIdx) => `
                      <button class="quiz-option-btn ch-mcq-btn" data-correct="${oIdx === mcq.ans}">
                        ${String.fromCharCode(65 + oIdx)}) ${opt}
                      </button>
                    `).join('')}
                  </div>
                  <div class="mcq-explanation-panel" id="mcq-exp-${qIdx}" style="display: none;">
                    <strong>💡 Explanation:</strong> ${mcq.explanation || `The correct option is ${String.fromCharCode(65 + mcq.ans)}) ${mcq.options[mcq.ans]}.`}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;

        const scoreTracker = document.getElementById('quizScoreTracker');
        const btnResetQuiz = document.getElementById('btnResetChapterQuiz');

        readerContentBody.querySelectorAll('.ch-mcq-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const quizItem = btn.closest('.ch-quiz-item');
            const qIdx = quizItem.getAttribute('data-q-idx');
            const parent = btn.closest('.quiz-options');
            if (parent.dataset.answered === 'true') return;
            parent.dataset.answered = 'true';

            const isCorrect = btn.getAttribute('data-correct') === 'true';
            parent.querySelectorAll('.ch-mcq-btn').forEach(b => b.disabled = true);
            answered++;

            if (isCorrect) {
              btn.classList.add('correct');
              score++;
            } else {
              btn.classList.add('wrong');
              parent.querySelectorAll('.ch-mcq-btn').forEach(b => {
                if (b.getAttribute('data-correct') === 'true') b.classList.add('correct');
              });
            }

            if (scoreTracker) {
              scoreTracker.textContent = `Score: ${score} / ${total} (${answered} answered)`;
            }

            const expPanel = document.getElementById(`mcq-exp-${qIdx}`);
            if (expPanel) expPanel.style.display = 'block';
          });
        });

        if (btnResetQuiz) {
          btnResetQuiz.addEventListener('click', () => {
            renderQuizContent();
            readerContentBody.scrollTop = 0;
          });
        }
      };

      renderQuizContent();
    }
  }

  // Reader Tab Switching Event
  readerTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');
      const classData = CBSE_CURRICULUM[AppState.activeClass];
      const subject = classData.subjects.find(s => s.id === AppState.activeSubjectId);
      if (!subject) return;
      const chapter = subject.chapters.find(c => c.num === AppState.activeChapterNum);
      if (!chapter) return;

      switchReaderTab(tabName, subject, chapter);
    });
  });

  // Mark Chapter Completed
  if (btnMarkChapterComplete) {
    btnMarkChapterComplete.addEventListener('click', () => {
      const classData = CBSE_CURRICULUM[AppState.activeClass];
      const subject = classData.subjects.find(s => s.id === AppState.activeSubjectId);
      if (!subject) return;
      const chapterKey = `${subject.id}_ch${AppState.activeChapterNum}`;

      const progress = AppState.getClassProgress(AppState.activeClass);
      const idx = progress.completedChapters.indexOf(chapterKey);

      if (idx === -1) {
        progress.completedChapters.push(chapterKey);
        updateCompletionBtnState(true);
        if (typeof showToast === 'function') showToast(`Chapter marked completed! Progress saved for ${classData.className}.`, '✅');
      } else {
        progress.completedChapters.splice(idx, 1);
        updateCompletionBtnState(false);
      }

      AppState.saveClassProgress(AppState.activeClass, progress);
      updateClassProgressStrip();
      renderChaptersList(subject);
    });
  }

  // Close Reader Modal
  if (btnCloseReader) {
    btnCloseReader.addEventListener('click', () => {
      if (chapterReaderModal) chapterReaderModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  }

  // Next Chapter Action
  if (btnNextChapter) {
    btnNextChapter.addEventListener('click', () => {
      const classData = CBSE_CURRICULUM[AppState.activeClass];
      const subject = classData.subjects.find(s => s.id === AppState.activeSubjectId);
      if (!subject) return;
      const nextCh = subject.chapters.find(c => c.num === AppState.activeChapterNum + 1);
      if (nextCh) {
        openChapterReader(subject, nextCh);
      } else {
        if (typeof showToast === 'function') showToast("You have reached the end of this subject! Great work! 🎉", "🌟");
      }
    });
  }

  /* ----------------------------------------------------------------------------
   * 7. CLASS CHANGING DROPDOWN (Requirement 3)
   * ------------------------------------------------------------------------- */
  if (activeClassSelect) {
    activeClassSelect.addEventListener('change', (e) => {
      const newClass = parseInt(e.target.value, 10);
      if (newClass === AppState.activeClass) return;

      const confirmChange = confirm(`Switch to Class ${newClass}? Your current Class ${AppState.activeClass} progress is safely saved and will be preserved.`);
      if (confirmChange) {
        AppState.activeClass = newClass;
        localStorage.setItem('learnverse_active_class', newClass.toString());
        initClassView();
        if (typeof showToast === 'function') showToast(`Switched to Class ${newClass}. Content updated!`, '📚');
      } else {
        // Revert selection
        activeClassSelect.value = AppState.activeClass.toString();
      }
    });
  }

  // Footer Class Links
  document.querySelectorAll('.footer-class-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetClass = parseInt(link.getAttribute('data-class'), 10);
      if (targetClass && activeClassSelect) {
        activeClassSelect.value = targetClass.toString();
        AppState.activeClass = targetClass;
        localStorage.setItem('learnverse_active_class', targetClass.toString());
        initClassView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (typeof showToast === 'function') showToast(`Switched to Class ${targetClass}!`, '📚');
      }
    });
  });

  /* ----------------------------------------------------------------------------
   * 8. LIVE SEARCH & FILTER SYSTEM
   * ------------------------------------------------------------------------- */
  if (cbseSearchInput) {
    cbseSearchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const classData = CBSE_CURRICULUM[AppState.activeClass];

      if (!query) {
        if (chapterExplorer && chapterExplorer.style.display === 'block') {
          // If in chapter explorer, show all chapters of that subject
          const sub = classData.subjects.find(s => s.id === AppState.activeSubjectId);
          if (sub) renderChaptersList(sub);
        } else {
          renderSubjectsGrid(classData);
        }
        return;
      }

      // Filter within the active class
      const matchingSubjects = classData.subjects.filter(sub => {
        const inSubName = sub.name.toLowerCase().includes(query);
        const inCh = sub.chapters.some(ch => ch.title.toLowerCase().includes(query) || ch.overview.toLowerCase().includes(query));
        return inSubName || inCh;
      });

      if (cbseSubjectsGrid) {
        cbseSubjectsGrid.style.display = 'grid';
        if (chapterExplorer) chapterExplorer.style.display = 'none';

        if (matchingSubjects.length === 0) {
          cbseSubjectsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; background: var(--bg-card); border-radius: var(--radius-lg);">
              <span style="font-size: 2.5rem;">🔍</span>
              <h3 style="margin-top: 1rem;">No matching subjects or chapters in Class ${AppState.activeClass}</h3>
              <p style="color: var(--text-secondary); margin-top: 0.5rem;">Try searching another keyword or check another class.</p>
            </div>
          `;
        } else {
          renderSubjectsGrid({ subjects: matchingSubjects });
        }
      }
    });
  }

  /* ----------------------------------------------------------------------------
   * 9. STUDENT REGISTRATION WITH CLASS SELECTION (Requirement 2)
   * ------------------------------------------------------------------------- */
  if (openAuthModalBtn && studentAuthModal) {
    openAuthModalBtn.addEventListener('click', () => {
      studentAuthModal.style.display = 'flex';
    });
  }

  if (btnCloseAuthModal && studentAuthModal) {
    btnCloseAuthModal.addEventListener('click', () => {
      studentAuthModal.style.display = 'none';
    });
  }

  if (studentRegistrationForm) {
    studentRegistrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('regFullName')?.value.trim();
      const email = document.getElementById('regEmail')?.value.trim();
      const selectedClass = document.getElementById('regClassSelect')?.value;
      const pwd = document.getElementById('regPassword')?.value;
      const confirmPwd = document.getElementById('regConfirmPassword')?.value;

      if (!selectedClass) {
        alert("Class selection is compulsory. Please choose your class.");
        return;
      }

      if (pwd !== confirmPwd) {
        alert("Passwords do not match. Please try again.");
        return;
      }

      // Save Student Profile
      const studentProfile = {
        name: fullName,
        email: email,
        defaultClass: parseInt(selectedClass, 10),
        registeredAt: new Date().toISOString()
      };

      localStorage.setItem('learnverse_student_profile', JSON.stringify(studentProfile));
      localStorage.setItem('learnverse_active_class', selectedClass);

      // Update state and active view
      AppState.activeClass = parseInt(selectedClass, 10);
      initClassView();

      if (studentAuthModal) studentAuthModal.style.display = 'none';
      if (openAuthModalBtn) openAuthModalBtn.textContent = `👤 ${fullName.split(' ')[0]} (Class ${selectedClass})`;

      if (typeof showToast === 'function') {
        showToast(`Registration successful! Welcome to Class ${selectedClass}, ${fullName.split(' ')[0]}! 🚀`, '✨');
      }
    });
  }

  // Load existing profile if any
  try {
    const savedProf = localStorage.getItem('learnverse_student_profile');
    if (savedProf) {
      const p = JSON.parse(savedProf);
      if (openAuthModalBtn && p.name) {
        openAuthModalBtn.textContent = `👤 ${p.name.split(' ')[0]} (Class ${AppState.activeClass})`;
      }
    }
  } catch (e) {}

  /* ----------------------------------------------------------------------------
   * 10. SYLLABUS VERIFICATION MODAL
   * ------------------------------------------------------------------------- */
  if (toggleVerificationModalBtn && verificationModal) {
    toggleVerificationModalBtn.addEventListener('click', () => {
      verificationModal.style.display = 'flex';
    });
  }

  if (btnCloseVerifModal && verificationModal) {
    btnCloseVerifModal.addEventListener('click', () => {
      verificationModal.style.display = 'none';
    });
  }

  if (btnDismissVerif && verificationModal) {
    btnDismissVerif.addEventListener('click', () => {
      verificationModal.style.display = 'none';
    });
  }

  // Initial Boot
  initClassView();
  console.log("✅ LearnVerse Phase 5 CBSE Learning System initialized successfully!");
});
