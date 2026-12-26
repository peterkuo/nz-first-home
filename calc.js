'use strict';

const KIWISAVER_MIN_BALANCE = 1000;

const MODES = Object.freeze({
  'owner-existing': Object.freeze({
    id: 'owner-existing',
    minDepositPct: 0.20,
    lowDepositPct: 0.10,
    dtiMultiple: 6,
    kiwiSaverEligible: true,
    dtiExempt: false,
    lvrSpeedLimitPct: 25
  }),
  'owner-new': Object.freeze({
    id: 'owner-new',
    minDepositPct: 0.10,
    standardDepositPct: 0.20,
    dtiMultiple: 6,
    kiwiSaverEligible: true,
    dtiExempt: true,
    lvrSpeedLimitPct: null
  }),
  'first-home-loan': Object.freeze({
    id: 'first-home-loan',
    minDepositPct: 0.05,
    lowDepositPct: null,
    dtiMultiple: 6,
    kiwiSaverEligible: true,
    dtiExempt: false,
    lvrSpeedLimitPct: null
  }),
  'investor': Object.freeze({
    id: 'investor',
    minDepositPct: 0.30,
    lowDepositPct: 0.20,
    dtiMultiple: 7,
    kiwiSaverEligible: false,
    dtiExempt: false,
    lvrSpeedLimitPct: 10
  })
});

function clamp(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function normalizeConfig(raw = {}) {
  const mode = Object.hasOwn(MODES, raw.mode) ? raw.mode : 'owner-existing';
  return {
    mode,
    propertyPrice: clamp(raw.propertyPrice, 100000, 5000000, 750000),
    grossIncome: clamp(raw.grossIncome, 0, 2000000, 130000),
    kiwiSaver: clamp(raw.kiwiSaver, 0, 1000000, 65000),
    cashSavings: clamp(raw.cashSavings, 0, 5000000, 55000),
    existingDebt: clamp(raw.existingDebt, 0, 2000000, 15000)
  };
}

function evaluateFirstHome(raw = {}) {
  const config = normalizeConfig(raw);
  const spec = MODES[config.mode];

  const kiwiSaverWithdrawable = spec.kiwiSaverEligible
    ? Math.max(0, config.kiwiSaver - KIWISAVER_MIN_BALANCE)
    : 0;
  const kiwiSaverRetained = spec.kiwiSaverEligible
    ? Math.min(config.kiwiSaver, KIWISAVER_MIN_BALANCE)
    : config.kiwiSaver;

  const totalDeposit = kiwiSaverWithdrawable + config.cashSavings;
  const requiredLoan = Math.max(0, config.propertyPrice - totalDeposit);
  const depositPct = config.propertyPrice > 0 ? totalDeposit / config.propertyPrice : 1;
  const lvrPct = config.propertyPrice > 0 ? requiredLoan / config.propertyPrice : 0;

  const minDepositRequired = config.propertyPrice * spec.minDepositPct;
  const depositGap = totalDeposit - minDepositRequired;
  const maxPriceByLvr = totalDeposit > 0 ? totalDeposit / spec.minDepositPct : 0;
  const maxPriceWithLowDeposit = spec.lowDepositPct && totalDeposit > 0
    ? totalDeposit / spec.lowDepositPct
    : maxPriceByLvr;

  const maxTotalDebtByDti = config.grossIncome * spec.dtiMultiple;
  const maxLoanByDti = Math.max(0, maxTotalDebtByDti - config.existingDebt);
  const maxPriceByDti = totalDeposit + maxLoanByDti;
  const totalDebtWithPurchase = requiredLoan + config.existingDebt;
  const actualDti = config.grossIncome > 0
    ? totalDebtWithPurchase / config.grossIncome
    : (totalDebtWithPurchase > 0 ? Infinity : 0);
  const dtiGap = maxLoanByDti - requiredLoan;

  const effectiveMaxPrice = spec.dtiExempt
    ? maxPriceByLvr
    : Math.min(maxPriceByLvr, maxPriceByDti);
  const benchmarkMaxPrice = Math.min(maxPriceByLvr, maxPriceByDti);
  const targetDiff = effectiveMaxPrice - config.propertyPrice;

  let lvrStatus = 'short';
  if (depositPct >= spec.minDepositPct - 1e-9) {
    lvrStatus = 'pass';
  } else if (spec.lowDepositPct && depositPct >= spec.lowDepositPct - 1e-9) {
    lvrStatus = 'speed-limit';
  }

  const dtiBenchmarkOver = requiredLoan > 0 && (config.grossIncome <= 0 || actualDti > spec.dtiMultiple + 1e-9);
  const dtiStatus = spec.dtiExempt
    ? 'exempt'
    : (dtiBenchmarkOver ? 'over' : 'pass');

  let status = 'blocked';
  if (lvrStatus === 'pass' && (dtiStatus === 'pass' || dtiStatus === 'exempt')) {
    status = spec.dtiExempt && dtiBenchmarkOver ? 'caution' : 'pass';
  } else if (lvrStatus === 'speed-limit' && dtiStatus !== 'over') {
    status = 'caution';
  }

  let bindingConstraint = 'none';
  if (lvrStatus === 'short' && dtiStatus === 'over') {
    bindingConstraint = 'both';
  } else if (dtiStatus === 'over') {
    bindingConstraint = 'dti';
  } else if (lvrStatus === 'short' || lvrStatus === 'speed-limit') {
    bindingConstraint = 'lvr';
  } else if (spec.dtiExempt && dtiBenchmarkOver) {
    bindingConstraint = 'dti-benchmark';
  } else if (maxPriceByLvr < maxPriceByDti) {
    bindingConstraint = 'lvr-headroom';
  } else if (!spec.dtiExempt) {
    bindingConstraint = 'dti-headroom';
  }

  return {
    config,
    spec,
    kiwiSaverWithdrawable,
    kiwiSaverRetained,
    totalDeposit,
    requiredLoan,
    depositPct,
    lvrPct,
    minDepositRequired,
    depositGap,
    maxPriceByLvr,
    maxPriceWithLowDeposit,
    maxTotalDebtByDti,
    maxLoanByDti,
    maxPriceByDti,
    totalDebtWithPurchase,
    actualDti,
    dtiGap,
    effectiveMaxPrice,
    benchmarkMaxPrice,
    targetDiff,
    lvrStatus,
    dtiStatus,
    dtiBenchmarkOver,
    status,
    bindingConstraint
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    KIWISAVER_MIN_BALANCE,
    MODES,
    normalizeConfig,
    evaluateFirstHome
  };
}
