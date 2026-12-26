'use strict';

// (A)-class New Zealand-specific app: UI supports English (en) per NZ primary language.
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "NZ First Home & DTI Check",
    "regionBadge": "NZ Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "heroLabel": "Estimated max property price",
    "targetPass": "Target {price} clears LVR & DTI (+{headroom} room)",
    "targetLowDeposit": "Target {price} via <20% low-deposit tier ({pct}% deposit)",
    "targetNewBuildCaution": "Target {price} LVR-ok · DTI {dti}x (>6x servicing risk)",
    "targetShort": "Target {price} exceeds cap by {short}",
    "statusPass": "Cleared (LVR + DTI)",
    "statusCaution": "Speed-limit / Servicing watch",
    "statusBlocked": "Deposit or DTI shortfall",
    "ksHeroLabel": "Withdrawable KiwiSaver (keeps $1,000 min)",
    "ksHeroInvestor": "KiwiSaver blocked (owner-occupier only)",
    "depositHeroLabel": "Total deposit available",
    "modeLabel": "Buyer & RBNZ LVR / DTI rule",
    "modeOwnerExisting": "Owner · Existing",
    "modeOwnerExistingSub": "20% std LVR · 6x DTI",
    "modeOwnerNew": "Owner · New Build",
    "modeOwnerNewSub": "10% tier · DTI exempt",
    "modeFhl": "First Home Loan",
    "modeFhlSub": "5% Kāinga Ora · 6x DTI",
    "modeInvestor": "Investor · Existing",
    "modeInvestorSub": "30% LVR · 7x DTI",
    "priceLabel": "Target property price (NZD)",
    "incomeLabel": "Household gross income / yr (NZD)",
    "ksLabel": "KiwiSaver balance (NZD)",
    "ksSubKeep": "Usable: {usable} (retains $1,000 minimum)",
    "ksSubInvestor": "Not usable for investment properties",
    "cashLabel": "Cash savings & gifts (NZD)",
    "debtLabel": "Existing debt & card limits (NZD)",
    "chartTitle": "Bottleneck Radar: LVR Deposit vs. DTI Cap",
    "chartLegendLvr": "LVR cap",
    "chartLegendDti": "DTI cap",
    "chartLegendTarget": "Target price",
    "bdDeposit": "Total deposit",
    "bdLvr": "Required LVR",
    "bdLoanDti": "Loan / DTI max",
    "bdBinding": "Binding limit",
    "bindNone": "Cleared",
    "bindLvr": "Deposit / LVR",
    "bindDti": "DTI cap",
    "bindBoth": "Deposit + DTI",
    "bindDtiBench": "6x serviceability watch",
    "bindLvrHeadroom": "Deposit tighter",
    "bindDtiHeadroom": "DTI tighter",
    "shareBtn": "Share result",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "shareCopied": "Result copied for sharing.",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset to NZ baseline.",
    "undo": "Undo",
    "disclaimerShort": "Local estimation only (New Zealand 2025–2026 RBNZ LVR/DTI & KiwiSaver rules). Not official financial, mortgage, or legal advice.",
    "regionHeading": "New Zealand (NZ) Rules & Disclaimer",
    "regionNotice": "Designed strictly for New Zealand residential property rules (NZ). Constants reflect 2025–2026 RBNZ settings (including the Dec 2025 LVR speed-limit easing), KiwiSaver First Home Withdrawal ($1,000 minimum retained balance; 3+ years membership), and Kāinga Ora First Home Loan (5% deposit; note the First Home Grant closed in May 2024). Confirm bank serviceability and exact eligibility with a registered NZ lender or mortgage adviser.",
    "rulesHeading": "2025–2026 Official Constants Used",
    "ruleKs": "KiwiSaver First Home Withdrawal: balance minus NZ$1,000 minimum retained (owner-occupiers only).",
    "ruleLvr": "RBNZ LVR Tiers: 20% Owner Existing (25% bank speed-limit slot for <20%), 10%–20% New Build (exempt), 5% Kāinga Ora FHL (exempt), 30% Investor Existing (10% bank speed-limit slot).",
    "ruleDti": "RBNZ DTI Caps: 6x gross income (Owner-Occupier) and 7x (Investor), including existing loans and credit card limits; New Builds are RBNZ DTI exempt.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "NZ First Home & DTI Check ({mode})\nTarget: {price} · Income: {income}/yr · Debt: {debt}\nKiwiSaver usable: {ksUsable} (keeps $1,000) + Cash {cash} = {deposit} ({depPct}%)\nLoan needed: {loan} ({lvr}% LVR) · DTI: {dti}x / {dtiCap}x\nEst. Max Property Price: {maxPrice} · Status: {status}"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
