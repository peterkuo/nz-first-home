/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.nzFirstHomeCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('nz-first-home: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "nz-first-home-2026",
    region: "NZ",
    taxYear: 2026,
    effectiveFrom: "2024-05-22",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-04-01",
    authority: "Kāinga Ora – Homes and Communities & Inland Revenue (IRD New Zealand)",
    officialUrl: "https://kaingaora.govt.nz/en_NZ/home-ownership/first-home-loan/",
    currency: "NZD",
    timeZone: "Pacific/Auckland"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'nz-first-home-state-v2',
    mirrorV2: 'nz-first-home-mirror-v2',
    optIn: 'nz-first-home-optin-v2',
    optInGen: 'nz-first-home-optingen-v2',
    lang: 'nz-first-home-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "kiwisaverBalanceNzd": "35000.00",
  "kiwisaverYears": "4",
  "ausTransferNzd": "0.00",
  "householdType": "single_no_dep",
  "grossAnnualIncomeNzd": "90000.00",
  "propertyPriceNzd": "600000.00"
});

  const PRESETS = Object.freeze({
  "single600k": {
    "kiwisaverBalanceNzd": "35000.00",
    "kiwisaverYears": "4",
    "ausTransferNzd": "0.00",
    "householdType": "single_no_dep",
    "grossAnnualIncomeNzd": "90000.00",
    "propertyPriceNzd": "600000.00"
  },
  "under3yr": {
    "kiwisaverBalanceNzd": "35000.00",
    "kiwisaverYears": "2",
    "ausTransferNzd": "0.00",
    "householdType": "single_no_dep",
    "grossAnnualIncomeNzd": "90000.00",
    "propertyPriceNzd": "600000.00"
  },
  "ausTransfer": {
    "kiwisaverBalanceNzd": "48000.00",
    "kiwisaverYears": "5",
    "ausTransferNzd": "15000.00",
    "householdType": "single_with_dep",
    "grossAnnualIncomeNzd": "115000.00",
    "propertyPriceNzd": "650000.00"
  },
  "couple700k": {
    "kiwisaverBalanceNzd": "60000.00",
    "kiwisaverYears": "6",
    "ausTransferNzd": "0.00",
    "householdType": "joint",
    "grossAnnualIncomeNzd": "145000.00",
    "propertyPriceNzd": "700000.00"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeNzFirstHome: evaluate,
    evaluateRuntimeWithDrafts
  });
});
