const fs = require('fs');
const code = fs.readFileSync('cbse-notes-data.js', 'utf8');
// Strip the assignment wrapper and trailing semicolon to get pure JSON
const jsonStr = code
  .replace(/^\/\*[\s\S]*?\*\/\s*/, '')  // remove block comment
  .replace(/^window\.CBSE_DETAILED_NOTES\s*=\s*/, '')
  .replace(/;\s*$/, '')
  .trim();

const data = JSON.parse(jsonStr);
const ch1 = data['c10-sci_ch1'];

console.log('=== CLASS 10 SCIENCE CH 1 CHECK ===');
console.log('Title:', ch1.title);
console.log('Subject:', ch1.subject);
console.log('Intro chars:', ch1.introduction.length);
console.log('Topics count:', ch1.topics.length);
ch1.topics.forEach(t => console.log('  -', t.title));
console.log('Balanced Equations count:', ch1.balancedEquations.length);
ch1.balancedEquations.forEach(e => console.log('  -', e.name));
console.log('Reaction Types count:', ch1.reactionTypes.length);
ch1.reactionTypes.forEach(r => console.log('  -', r.name));
console.log('Activities count:', ch1.activities.length);
ch1.activities.forEach(a => console.log('  -', a.num, a.title));
console.log('Key Definitions count:', ch1.keyDefinitions.length);
console.log('Exam Concepts count:', ch1.examConcepts.length);
ch1.examConcepts.forEach(e => console.log('  -', e.concept.substring(0, 60)));
console.log('Summary points:', ch1.summary.length);

// Keyword checks
const allText = JSON.stringify(ch1);
const required = [
  'Introduction', 'Chemical Reactions', 'balancing', 'Decomposition',
  'Displacement', 'Redox', 'Corrosion', 'Rancidity', 'Activity',
  'Magnesium', 'Lead nitrate', 'Zinc', 'Summary', 'Oxidation', 'Reduction'
];
console.log('\n=== KEYWORD CHECK ===');
let passed = 0;
required.forEach(kw => {
  const found = allText.toLowerCase().includes(kw.toLowerCase());
  if (found) passed++;
  console.log((found ? '✅' : '❌') + ' ' + kw);
});
console.log(`\n${passed}/${required.length} keywords found`);

// Count all chapters
console.log('\n=== TOTAL CHAPTERS COVERED ===');
console.log('Total keys in notes registry:', Object.keys(data).length);

// Verify distinct notes
const introTexts = new Set(
  Object.values(data).map(n => n.introduction ? n.introduction.trim().substring(0, 100) : 'NO_INTRO')
);
console.log('Distinct intro snippets:', introTexts.size, '(of', Object.keys(data).length, 'chapters)');
console.log(passed === required.length ? '\n✅ ALL CHECKS PASSED' : '\n⚠️ Some keywords missing');
