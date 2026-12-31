# LAW-SPEC: New Zealand KiwiSaver First-Home Withdrawal & Kāinga Ora First Home Loan (`nz-first-home`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-first-home`
- **Jurisdiction**: New Zealand (NZ — Kāinga Ora & Inland Revenue / IRD)
- **Statute / Scheme**: KiwiSaver Act 2006 (3-Year Membership, Leave NZ$1,000 Minimum; First Home Grant Discontinued May 2024) & Kāinga Ora First Home Loan (5% Deposit, Income Caps NZ$95,000 / NZ$150,000, 1.2% LMI)
- **Active Law Window**: `2024-05-22` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Kāinga Ora – Homes and Communities | First Home Loan — 5% Deposit, Income Caps (NZ$95,000 Single / NZ$150,000 Couple or With Dependents), & 1.2% LMI | https://kaingaora.govt.nz/en_NZ/home-ownership/first-home-loan/ |
| S2 | Inland Revenue (IRD New Zealand) | Getting Your First Home With KiwiSaver (3 Years Membership, Leave NZ$1,000 Minimum) | https://www.ird.govt.nz/kiwisaver/kiwisaver-individuals/getting-my-kiwisaver-funds-early/getting-my-kiwisaver-funds-for-my-first-home |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `kiwisaverBalanceNzd` | number | `>= 0` | `35000` | Total KiwiSaver balance in NZD. |
| `kiwisaverYears` | number | `>= 0` | `4` | Years of KiwiSaver membership (`>= 3` required for first-home withdrawal). |
| `ausTransferNzd` | number | `>= 0` | `0` | Funds transferred from Australian complying super (cannot be withdrawn). |
| `householdType` | enum | `single_no_dep` \| `single_with_dep` \| `joint` | `single_no_dep` | Controls First Home Loan gross income cap (`$95,000` vs `$150,000`). |
| `grossAnnualIncomeNzd` | number | `>= 0` | `90000` | Prior 12-month gross household income in NZD. |
| `propertyPriceNzd` | number | `> 0` | `600000` | Target home purchase price (regional price caps abolished). |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **KiwiSaver Withdrawal (S2)**: Eligible if `kiwisaverYears >= 3`; max withdrawable = `max(0, kiwisaverBalanceNzd - 1000 - ausTransferNzd)` (First Home Grant = `NZ$0`, discontinued May 2024).
2. **Kāinga Ora First Home Loan (S1)**:
   - Income cap: **`NZ$95,000`** (`single_no_dep`), **`NZ$150,000`** (`single_with_dep` or `joint`).
   - Minimum deposit: **`5%`** of `propertyPriceNzd`; Lender's Mortgage Insurance (LMI) premium: **`1.2%`** of loan amount.

### 3.3 Exact Calculation Algorithm
```text
ksWithdrawableNzd = (kiwisaverYears >= 3) ? round2(max(0, kiwisaverBalanceNzd - 1000 - ausTransferNzd)) : 0
incomeCapNzd = (householdType == 'single_no_dep') ? 95000 : 150000
fhlEligible = (grossAnnualIncomeNzd <= incomeCapNzd)
minDeposit5PctNzd = round2(propertyPriceNzd * 0.05)
lmi12PctNzd = round2((propertyPriceNzd - minDeposit5PctNzd) * 0.012)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (KiwiSaver NZ$35,000, 4 yrs, NZ$0 AUS -> leave NZ$1,000 -> NZ$34,000 withdrawable)**: `kiwisaverBalanceNzd=35000, kiwisaverYears=4, ausTransferNzd=0, ksWithdrawableNzd=34000` (S2).
2. **Case 2 (KiwiSaver NZ$35,000, 2 yrs < 3-year rule -> NZ$0 withdrawable)**: `kiwisaverBalanceNzd=35000, kiwisaverYears=2, ksWithdrawableNzd=0` (S2).
3. **Case 3 (Single no dep, income NZ$90,000 <= NZ$95,000, NZ$600k home -> FHL eligible, 5% deposit NZ$30,000)**: `householdType=single_no_dep, grossAnnualIncomeNzd=90000, propertyPriceNzd=600000, fhlEligible=true, minDeposit5PctNzd=30000` (S1).
4. **Case 4 (Single no dep, income NZ$100,000 > NZ$95,000 -> FHL ineligible)**: `householdType=single_no_dep, grossAnnualIncomeNzd=100000, fhlEligible=false` (S1).
5. **Case 5 (Couple combined NZ$145,000 <= NZ$150,000, NZ$700k home -> 5% deposit NZ$35,000, loan NZ$665k -> 1.2% LMI = NZ$7,980)**: `householdType=joint, grossAnnualIncomeNzd=145000, propertyPriceNzd=700000, fhlEligible=true, minDeposit5PctNzd=35000, lmi12PctNzd=7980` (S1).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): `calc.js` (lines 3-156) omits the 3-year KiwiSaver membership check (Case 2 yields `$34,000` instead of `$0`), Australian super deduction, Kāinga Ora `$95,000`/`$150,000` FHL income caps (Case 4 at `$100,000` returns pass), and `1.2%` LMI (`$7,980` in Case 5), applying 6× DTI instead.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ KiwiSaver first-home withdrawal ($1,000 min balance, 3-yr rule) and Kāinga Ora First Home Loan (5% deposit, $95k/$150k caps, 1.2% LMI) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js omits 3-yr KiwiSaver rule (Case 2), AUS super exclusion, Kāinga Ora $95k/$150k FHL income caps (Case 4), and 1.2% LMI (Case 5). | S1, S2 |
