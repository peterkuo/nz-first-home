# HANDOFF — nz-first-home

- **Status**: `PUBLISHED_LEGACY_UPGRADE_V003` (T1-URGENT #38 statutory fix + `calculator-kit v1.2` upgrade)
- **Updated**: `2026-12-31`
- **Release**: `v003` (`version.js` aligned with `tools/test-profile.json`)
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs nz-first-home` (`SHELL_VERIFIED: true`, `34` Oracles, `0` errors, `0` warnings, CDP `overflow: false`)
- **Independent Jury 2.2 Audit**: `97/100 PASS` (R1 · `0 P0 · 0 P1 · 1 P2`)

## T1-URGENT #38 Statutory Fixes Implemented
1. **KiwiSaver 3-Year Membership Rule (IRD)**: `< 3.00` years yields `NZ$0.00` withdrawable (Case 2 fixed).
2. **Australian Complying Super Exclusion (IRD)**: `ausTransferNzd` deducted from withdrawable KiwiSaver alongside `NZ$1,000.00` minimum retained balance; First Home Grant explicitly `NZ$0.00` (discontinued 22 May 2024).
3. **Kāinga Ora First Home Loan Income Caps**: `NZ$95,000.00` (`single_no_dep`) / `NZ$150,000.00` (`single_with_dep` or `joint`) (Case 4 fixed).
4. **Kāinga Ora 1.2% LMI Fee**: `round2((propertyPriceNzd - minDeposit5PctNzd) * 0.012)` on the 95% base loan (Case 5: `NZ$7,980.00` on `NZ$700,000` home).
