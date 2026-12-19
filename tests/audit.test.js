const { A11yAuditor } = require('../analyzer/engine.js');

console.log('=== A11yScope Test Suite ===\n');

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); console.log(`  ✅ ${name}`); passed++; }
  catch (e) { console.log(`  ❌ ${name}: ${e.message}`); failed++; }
}

test('A11yAuditor constructor', () => {
  const a = new A11yAuditor();
  if (!a) throw new Error('Not instantiated');
});

test('audit returns object', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><body><img src="x.jpg"></body></html>');
  if (typeof result !== 'object') throw new Error('Not an object');
});

test('detects missing alt', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><body><img src="x.jpg"></body></html>');
  if (!result.issues.some(i => i.rule === 'A11Y001')) throw new Error('Missed missing alt');
});

test('detects missing lang', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><body>Hello</body></html>');
  if (!result.issues.some(i => i.rule === 'A11Y004')) throw new Error('Missed missing lang');
});

test('detects missing title', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><head></head><body>Hello</body></html>');
  if (!result.issues.some(i => i.rule === 'A11Y005')) throw new Error('Missed missing title');
});

test('detects missing form label', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><body><input type="text" id="name"></body></html>');
  if (!result.issues.some(i => i.rule === 'A11Y003')) throw new Error('Missed missing label');
});

test('detects empty link', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><body><a href="/"></a></body></html>');
  if (!result.issues.some(i => i.rule === 'A11Y008')) throw new Error('Missed empty link');
});

test('detects autoplay media', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html><body><video autoplay src="v.mp4"></video></body></html>');
  if (!result.issues.some(i => i.rule === 'A11Y010')) throw new Error('Missed autoplay');
});

test('health score present', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html lang="en"><head><title>Test</title></head><body><main><nav></nav></main></body></html>');
  if (typeof result.score !== 'number') throw new Error('No score');
});

test('WCAG level present', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html lang="en"><head><title>Test</title></head><body><main><nav></nav></main></body></html>');
  if (!result.wcagLevel) throw new Error('No WCAG level');
});

test('getRules returns array', () => {
  const a = new A11yAuditor();
  const rules = a.getRules();
  if (!Array.isArray(rules)) throw new Error('Not an array');
  if (rules.length !== 12) throw new Error(`Expected 12 rules, got ${rules.length}`);
});

test('clean HTML scores high', () => {
  const a = new A11yAuditor();
  const result = a.audit('<html lang="en"><head><title>Test</title></head><body><main><nav></nav><a href="#main">Skip</a><img src="x.jpg" alt="photo"><label for="n">Name</label><input id="n" type="text"></main></body></html>');
  if (result.score < 80) throw new Error(`Score too low: ${result.score}`);
});

console.log(`\n=== RESULT ===\nAll tests pass: ${failed === 0 ? 'YES' : 'NO'} (${passed} passed, ${failed} failed)`);