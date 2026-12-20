/**
 * LearnVerse — Master Notes Merge Script
 * Merges all batch output JSON files into the final cbse-notes-data.js
 * Also validates content quality and generates a coverage report.
 */

const fs = require('fs');
const path = require('path');

const BASE = __dirname;

// The batch output files from all subagents
const BATCH_FILES = [
  'notes_output_c10_sci_math.json',
  'notes_output_c10_sst_it.json',
  'notes_output_c9.json',
  'notes_output_c678.json',
  'notes_output_c12345.json',
];

// Load the existing notes (class 10 sci ch1 hand-written notes preserved)
let existingNotes = {};
const existingPath = path.join(BASE, 'cbse-notes-data.js');
if (fs.existsSync(existingPath)) {
  try {
    const code = fs.readFileSync(existingPath, 'utf8');
    const jsonStr = code
      .replace(/^\/\*[\s\S]*?\*\/\s*/, '')
      .replace(/^window\.CBSE_DETAILED_NOTES\s*=\s*/, '')
      .replace(/;\s*$/, '')
      .trim();
    existingNotes = JSON.parse(jsonStr);
    console.log(`Loaded ${Object.keys(existingNotes).length} existing notes entries`);
  } catch (e) {
    console.warn('Could not load existing notes:', e.message);
  }
}

// Merge all batch files
let mergedNotes = { ...existingNotes };
let totalNew = 0;
let totalUpdated = 0;
let errors = [];

for (const batchFile of BATCH_FILES) {
  const filePath = path.join(BASE, batchFile);
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️  Missing batch file: ${batchFile}`);
    errors.push({ file: batchFile, error: 'File not found' });
    continue;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const batchData = JSON.parse(raw);
    const keys = Object.keys(batchData);
    console.log(`\n📦 ${batchFile}: ${keys.length} chapters`);
    for (const key of keys) {
      const notes = batchData[key];
      // Quality gate: reject notes that are clearly placeholders
      const introLen = (notes.introduction || '').replace(/<[^>]+>/g, '').length;
      const topicCount = (notes.topics || []).length;
      const defCount = (notes.keyDefinitions || []).length;
      if (introLen < 100) {
        console.warn(`  ⚠️  ${key}: intro too short (${introLen} chars) — keeping previous if exists`);
        errors.push({ key, issue: 'intro_too_short', len: introLen });
        if (!mergedNotes[key]) mergedNotes[key] = batchData[key]; // still use if nothing better
      } else {
        const isNew = !existingNotes[key];
        mergedNotes[key] = batchData[key];
        if (isNew) totalNew++;
        else totalUpdated++;
        console.log(`  ✅ ${key} (${topicCount} topics, ${defCount} defs, intro ${introLen} chars)`);
      }
    }
  } catch (e) {
    console.error(`❌ Error parsing ${batchFile}:`, e.message);
    errors.push({ file: batchFile, error: e.message });
  }
}

console.log(`\n${'='.repeat(60)}`);
console.log(`Total entries in merged registry: ${Object.keys(mergedNotes).length}`);
console.log(`New chapters: ${totalNew} | Updated: ${totalUpdated}`);
console.log(`Errors/warnings: ${errors.length}`);

// --- Coverage Report ---
const chaptersList = JSON.parse(fs.readFileSync(path.join(BASE, 'chapters_list.json'), 'utf8'));
const totalExpected = chaptersList.length;
let covered = 0;
let missing = [];
let thin = []; // covered but thin content

chaptersList.forEach(ch => {
  const key = `${ch.subjectId}_ch${ch.num}`;
  const notes = mergedNotes[key];
  if (!notes) {
    missing.push(key + ` (${ch.className} ${ch.subjectName} Ch${ch.num}: ${ch.title})`);
  } else {
    covered++;
    const introLen = (notes.introduction || '').replace(/<[^>]+>/g, '').length;
    const topicCount = (notes.topics || []).length;
    if (introLen < 200 || topicCount < 2) {
      thin.push(`${key} (intro: ${introLen} chars, topics: ${topicCount})`);
    }
  }
});

console.log(`\n${'='.repeat(60)}`);
console.log(`COVERAGE REPORT:`);
console.log(`  Expected chapters: ${totalExpected}`);
console.log(`  Covered: ${covered} (${Math.round(covered/totalExpected*100)}%)`);
console.log(`  Missing: ${missing.length}`);
console.log(`  Thin content: ${thin.length}`);

if (missing.length > 0) {
  console.log('\nMissing chapters:');
  missing.forEach(m => console.log('  ❌', m));
}
if (thin.length > 0) {
  console.log('\nThin content chapters:');
  thin.forEach(t => console.log('  ⚠️ ', t));
}

// --- Write merged file ---
const header = `/**
 * LearnVerse — CBSE Comprehensive Chapter Notes Database (Classes 1–10)
 * Generated: ${new Date().toISOString()}
 * Total chapters: ${Object.keys(mergedNotes).length}
 * Aligned with Official CBSE & NCERT Curricula (Academic Session 2026–27)
 * 
 * Coverage: ${covered}/${totalExpected} chapters fully covered
 */\n\nwindow.CBSE_DETAILED_NOTES = `;

const outputPath = path.join(BASE, 'cbse-notes-data.js');
const content = header + JSON.stringify(mergedNotes, null, 2) + ';\n';
fs.writeFileSync(outputPath, content, 'utf8');
const sizeKB = (Buffer.byteLength(content, 'utf8') / 1024).toFixed(2);
console.log(`\n✅ Written: cbse-notes-data.js (${sizeKB} KB)`);

// --- Write JSON coverage report ---
const report = {
  timestamp: new Date().toISOString(),
  totalExpected,
  covered,
  missing: missing.length,
  thinContent: thin.length,
  totalMergedEntries: Object.keys(mergedNotes).length,
  coveragePercent: Math.round(covered/totalExpected*100),
  missingList: missing,
  thinList: thin,
  errors,
};
fs.writeFileSync(path.join(BASE, 'notes_coverage_report.json'), JSON.stringify(report, null, 2));
console.log('✅ Coverage report written: notes_coverage_report.json');
console.log('\n🎉 Merge complete!');
