'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nz-first-home.language';
const stateKey = 'nz-first-home.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  mode: 'owner-existing',
  propertyPrice: 750000,
  grossIncome: 130000,
  kiwiSaver: 65000,
  cashSavings: 55000,
  existingDebt: 15000
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatNzd(amount) {
  return 'NZ$' + Math.round(amount).toLocaleString('en-US');
}

function formatShortNzd(amount) {
  if (amount >= 1000000) return 'NZ$' + (amount / 1000000).toFixed(2) + 'M';
  return 'NZ$' + Math.round(amount / 1000) + 'k';
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  const moreApps = el('moreApps');
  if (moreApps && t.moreAppsAria) moreApps.setAttribute('aria-label', t.moreAppsAria);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nz-first-home', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(res) {
  const svg = el('limitSvg');
  if (!svg) return;
  const W = 640;
  const H = 198;
  const pad = { top: 24, right: 24, bottom: 28, left: 118 };
  const plotW = W - pad.left - pad.right;
  const scaleMax = Math.max(
    res.config.propertyPrice * 1.12,
    res.maxPriceByLvr * 1.08,
    res.maxPriceByDti * 1.08,
    500000
  );
  // Round scaleMax up to nearest 250k for clean axis ticks
  const axisMax = Math.ceil(scaleMax / 250000) * 250000;
  const xOf = val => pad.left + (Math.min(axisMax, Math.max(0, val)) / axisMax) * plotW;

  const nodes = [];
  const step = axisMax / 4;
  for (let i = 0; i <= 4; i++) {
    const val = i * step;
    const x = xOf(val);
    nodes.push(svgEl('line', {
      x1: x, y1: pad.top, x2: x, y2: H - pad.bottom,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, val === 0 ? '$0' : formatShortNzd(val).replace('NZ', '')));
  }

  const rows = [
    {
      label: `LVR (${Math.round(res.spec.minDepositPct * 100)}% dep)`,
      val: res.maxPriceByLvr,
      color: '#2f5746',
      y: pad.top + 16
    },
    {
      label: res.spec.dtiExempt ? `DTI (${res.spec.dtiMultiple}x bench)` : `DTI (${res.spec.dtiMultiple}x cap)`,
      val: res.maxPriceByDti,
      color: res.spec.dtiExempt ? '#8a948c' : '#b88228',
      y: pad.top + 66
    },
    {
      label: 'Target price',
      val: res.config.propertyPrice,
      color: res.status === 'blocked' ? '#a63429' : res.status === 'caution' ? '#9a5b13' : '#252f28',
      y: pad.top + 116
    }
  ];

  for (const r of rows) {
    nodes.push(svgEl('text', {
      x: pad.left - 10, y: r.y + 18,
      'text-anchor': 'end', fill: '#252f28', 'font-size': 11.5, 'font-weight': 600
    }, r.label));
    nodes.push(svgEl('rect', {
      x: pad.left, y: r.y, width: plotW, height: 26, rx: 6,
      fill: '#ebe8dd'
    }));
    const w = Math.max(4, xOf(r.val) - pad.left);
    nodes.push(svgEl('rect', {
      x: pad.left, y: r.y, width: w, height: 26, rx: 6,
      fill: r.color
    }));
    const labelInside = w > 92;
    nodes.push(svgEl('text', {
      x: labelInside ? pad.left + w - 8 : pad.left + w + 8,
      y: r.y + 17,
      'text-anchor': labelInside ? 'end' : 'start',
      fill: labelInside ? '#fffef9' : '#252f28',
      'font-size': 11,
      'font-weight': 700
    }, formatShortNzd(r.val)));
  }

  // Binding effective max line
  const capX = xOf(res.effectiveMaxPrice);
  nodes.push(svgEl('line', {
    x1: capX, y1: pad.top - 4, x2: capX, y2: H - pad.bottom,
    stroke: '#252f28', 'stroke-width': 1.5, 'stroke-dasharray': '4 3'
  }));
  nodes.push(svgEl('text', {
    x: Math.min(W - pad.right, Math.max(pad.left + 40, capX)),
    y: pad.top - 8,
    'text-anchor': 'middle', fill: '#252f28', 'font-size': 10.5, 'font-weight': 700
  }, 'Max ' + formatShortNzd(res.effectiveMaxPrice)));

  svg.replaceChildren(...nodes);
}

function buildSummaryText(res) {
  const t = messages[currentLang()];
  const modeMap = {
    'owner-existing': t.modeOwnerExisting,
    'owner-new': t.modeOwnerNew,
    'first-home-loan': t.modeFhl,
    'investor': t.modeInvestor
  };
  const statusMap = {
    pass: t.statusPass,
    caution: t.statusCaution,
    blocked: t.statusBlocked
  };
  const dtiDisplay = Number.isFinite(res.actualDti) ? res.actualDti.toFixed(2) : '>99';
  return t.summaryTemplate
    .replace('{mode}', modeMap[res.config.mode])
    .replace('{price}', formatNzd(res.config.propertyPrice))
    .replace('{income}', formatNzd(res.config.grossIncome))
    .replace('{debt}', formatNzd(res.config.existingDebt))
    .replace('{ksUsable}', formatNzd(res.kiwiSaverWithdrawable))
    .replace('{cash}', formatNzd(res.config.cashSavings))
    .replace('{deposit}', formatNzd(res.totalDeposit))
    .replace('{depPct}', (res.depositPct * 100).toFixed(1))
    .replace('{loan}', formatNzd(res.requiredLoan))
    .replace('{lvr}', (res.lvrPct * 100).toFixed(1))
    .replace('{dti}', dtiDisplay)
    .replace('{dtiCap}', String(res.spec.dtiMultiple))
    .replace('{maxPrice}', formatNzd(res.effectiveMaxPrice))
    .replace('{status}', statusMap[res.status]);
}

function render() {
  const t = messages[currentLang()];
  const res = evaluateFirstHome(state);
  state = res.config;

  const pill = el('statusPill');
  const statusMap = {
    pass: t.statusPass,
    caution: t.statusCaution,
    blocked: t.statusBlocked
  };
  pill.dataset.status = res.status;
  pill.textContent = statusMap[res.status];

  el('maxPriceValue').textContent = formatNzd(res.effectiveMaxPrice);

  let verdict = '';
  const priceStr = formatShortNzd(res.config.propertyPrice);
  if (res.status === 'pass') {
    verdict = t.targetPass
      .replace('{price}', priceStr)
      .replace('{headroom}', formatShortNzd(Math.max(0, res.targetDiff)));
  } else if (res.lvrStatus === 'speed-limit' && res.dtiStatus !== 'over') {
    verdict = t.targetLowDeposit
      .replace('{price}', priceStr)
      .replace('{pct}', (res.depositPct * 100).toFixed(1));
  } else if (res.spec.dtiExempt && res.dtiBenchmarkOver && res.lvrStatus === 'pass') {
    const dtiText = Number.isFinite(res.actualDti) ? res.actualDti.toFixed(1) : '>99';
    verdict = t.targetNewBuildCaution
      .replace('{price}', priceStr)
      .replace('{dti}', dtiText);
  } else {
    const shortAmt = Math.max(0, res.config.propertyPrice - res.effectiveMaxPrice);
    verdict = t.targetShort
      .replace('{price}', priceStr)
      .replace('{short}', formatShortNzd(shortAmt));
  }
  el('targetVerdict').textContent = verdict;

  el('ksHeroLabel').textContent = res.spec.kiwiSaverEligible ? t.ksHeroLabel : t.ksHeroInvestor;
  el('ksHeroValue').textContent = formatNzd(res.kiwiSaverWithdrawable);
  el('depositHeroValue').textContent = formatNzd(res.totalDeposit) + ' (' + (res.depositPct * 100).toFixed(1) + '%)';

  for (const btn of document.querySelectorAll('[data-mode]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
  }

  const syncInput = (id, val) => {
    const node = el(id);
    if (node && document.activeElement !== node) node.value = String(val);
  };
  syncInput('priceInput', state.propertyPrice);
  el('priceRange').value = String(Math.min(1500000, Math.max(300000, state.propertyPrice)));
  syncInput('incomeInput', state.grossIncome);
  syncInput('ksInput', state.kiwiSaver);
  syncInput('cashInput', state.cashSavings);
  syncInput('debtInput', state.existingDebt);

  el('ksSubNote').textContent = res.spec.kiwiSaverEligible
    ? t.ksSubKeep.replace('{usable}', formatNzd(res.kiwiSaverWithdrawable))
    : t.ksSubInvestor;

  el('bdDeposit').textContent = formatNzd(res.totalDeposit);
  el('bdLvr').textContent = (res.lvrPct * 100).toFixed(1) + '%';
  const dtiStr = Number.isFinite(res.actualDti) ? res.actualDti.toFixed(2) + 'x' : '>99x';
  el('bdLoanDti').textContent = formatShortNzd(res.requiredLoan) + ' · ' + dtiStr;

  const bindMap = {
    none: t.bindNone,
    lvr: t.bindLvr,
    dti: t.bindDti,
    both: t.bindBoth,
    'dti-benchmark': t.bindDtiBench,
    'lvr-headroom': t.bindLvrHeadroom,
    'dti-headroom': t.bindDtiHeadroom
  };
  const bindEl = el('bdBinding');
  bindEl.textContent = bindMap[res.bindingConstraint] || t.bindNone;
  bindEl.className = 'num ' + (res.status === 'blocked' ? 'danger-text' : 'accent-text');

  renderChart(res);
}

for (const btn of document.querySelectorAll('[data-mode]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, mode: btn.dataset.mode });
    saveState();
    render();
  };
}

function wireNumberField(inputId, downId, upId, field, stepDelta, minVal) {
  const apply = next => {
    state = normalizeConfig({ ...state, [field]: next });
    saveState();
    render();
  };
  el(downId).onclick = () => apply(Math.max(minVal, state[field] - stepDelta));
  el(upId).onclick = () => apply(state[field] + stepDelta);
  el(inputId).oninput = () => {
    const v = Number(el(inputId).value);
    if (Number.isFinite(v) && v >= minVal) apply(v);
  };
  el(inputId).onblur = () => { el(inputId).value = String(state[field]); };
}

wireNumberField('priceInput', 'priceDown', 'priceUp', 'propertyPrice', 25000, 100000);
wireNumberField('incomeInput', 'incomeDown', 'incomeUp', 'grossIncome', 5000, 0);
wireNumberField('ksInput', 'ksDown', 'ksUp', 'kiwiSaver', 5000, 0);
wireNumberField('cashInput', 'cashDown', 'cashUp', 'cashSavings', 5000, 0);
wireNumberField('debtInput', 'debtDown', 'debtUp', 'existingDebt', 5000, 0);

el('priceRange').oninput = () => {
  state = normalizeConfig({ ...state, propertyPrice: Number(el('priceRange').value) });
  saveState();
  render();
};

async function copyText(text, successMsg) {
  const t = messages[currentLang()];
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
}

el('copySummary').onclick = () => {
  const res = evaluateFirstHome(state);
  copyText(buildSummaryText(res), messages[currentLang()].copied);
};

el('shareBtn').onclick = async () => {
  const t = messages[currentLang()];
  const res = evaluateFirstHome(state);
  const text = buildSummaryText(res);
  if (typeof navigator.share === 'function' && !navigator.webdriver) {
    try {
      await navigator.share({ title: t.appTitle, text });
      return;
    } catch {
      // Fall back to clipboard copy if share is dismissed or unavailable.
    }
  }
  await copyText(text, t.shareCopied);
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
