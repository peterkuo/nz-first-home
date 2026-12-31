import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="NZ"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msKsVal"/);
  assert.match(html, /id="msDepVal"/);
  assert.match(html, /id="msLmiVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: 3-yr KiwiSaver rule, AUS super exclusion, $95k/$150k FHL caps, and 1.2% LMI', () => {
  // Case 2: 2 years < 3-year KiwiSaver rule -> NZ$0 withdrawable
  const under3 = calc.computeNzFirstHome({ ...BASE_DEFAULTS, kiwisaverYears: '2' }, { evaluationDate: '2026-06-01' });
  assert.equal(under3.ok, true);
  assert.equal(under3.ksMeets3YrRule, false);
  assert.equal(under3.ksWithdrawableNzd, 0, 'Under 3 years KiwiSaver must yield NZ$0 withdrawable');

  // AUS super exclusion: NZ$35k - NZ$1k - NZ$12k = NZ$22k
  const aus = calc.computeNzFirstHome({ ...BASE_DEFAULTS, ausTransferNzd: '12000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(aus.ok, true);
  assert.equal(aus.ksWithdrawableNzd, 2200000, 'Australian super transfer must be deducted from withdrawable KiwiSaver');

  // Case 4: Single no dep NZ$100k > NZ$95k cap -> FHL ineligible
  const overCap = calc.computeNzFirstHome({ ...BASE_DEFAULTS, grossAnnualIncomeNzd: '100000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(overCap.ok, true);
  assert.equal(overCap.fhlEligible, false, 'Single no dep at NZ$100k must fail NZ$95k Kāinga Ora FHL cap');

  // Case 5: Joint NZ$145k <= NZ$150k, NZ$700k home -> 5% deposit NZ$35k, 1.2% LMI NZ$7,980
  const couple = calc.computeNzFirstHome({
    ...BASE_DEFAULTS,
    householdType: 'joint',
    grossAnnualIncomeNzd: '145000.00',
    propertyPriceNzd: '700000.00'
  }, { evaluationDate: '2026-06-01' });
  assert.equal(couple.ok, true);
  assert.equal(couple.fhlEligible, true);
  assert.equal(couple.minDeposit5PctNzd, 3500000);
  assert.equal(couple.lmi12PctNzd, 798000, '1.2% LMI on NZ$665,000 base loan must equal NZ$7,980.00');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeNzFirstHome AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeNzFirstHome(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal NZD, negative values, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, kiwisaverBalanceNzd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverBalanceNzd: '35,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverBalanceNzd: '35000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverYears: '-0.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverYears: '80.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverYears: '3.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, ausTransferNzd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, householdType: 'investor' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossAnnualIncomeNzd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceNzd: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceNzd: '-100.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceNzd: '600,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2024-05-21'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeNzFirstHome(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('nz-first-home', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/nz-first-home/');
  assert.equal(shell.getCleanShareUrl('nz-first-home', { protocol: 'https:', origin: 'https://example.test', pathname: '/nz-first-home/' }), 'https://example.test/nz-first-home/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, householdType: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeNzFirstHome(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
