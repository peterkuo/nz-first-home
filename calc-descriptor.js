'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nz-first-home",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NZ",
    "jurisdiction": "New Zealand — Kāinga Ora & Inland Revenue (IRD)",
    "taxYear": 2026,
    "effectiveFrom": "2024-05-22",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-04-01",
    "authority": "Kāinga Ora – Homes and Communities & Inland Revenue (IRD New Zealand)",
    "officialUrl": "https://kaingaora.govt.nz/en_NZ/home-ownership/first-home-loan/",
    "checkedAt": "2026-12-31",
    "timeZone": "Pacific/Auckland",
    "sources": [
      "Kāinga Ora – Homes and Communities: First Home Loan — 5% minimum deposit, gross annual income caps NZ$95,000 (single, no dependents) / NZ$150,000 (single with dependents or joint buyers), 1.2% Lender's Mortgage Insurance (LMI) fee.",
      "Inland Revenue (IRD New Zealand): Getting Your First Home With KiwiSaver — 3-year minimum membership, leave at least NZ$1,000 in account, Australian complying super transfer funds excluded; First Home Grant discontinued 22 May 2024."
    ],
    "exclusions": [
      "Does not replace participating bank lending criteria, serviceability stress tests, or RBNZ bank-level DTI/LVR policies.",
      "Excludes solicitor/conveyancing fees, LIM/building inspection reports, and KiwiSaver previous-homeowner second-chance exceptions."
    ],
    "assumptions": [
      "All NZD amounts are computed in exact integer cents (1 NZD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "LMI (1.2%) is calculated on the 95% base First Home Loan principal (property price minus 5% minimum deposit) and can be paid upfront or capitalised onto the loan."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nz-first-home-2026",
      "from": "2024-05-22",
      "toExclusive": "2027-01-01",
      "paramsRef": "nz2026"
    }
  ],
  "format": {
    "currency": "NZD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "kiwisaverBalanceNzd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "35000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "kiwisaverYears",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "8000",
      "default": "4",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "ausTransferNzd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "householdType",
      "type": "enum",
      "options": [
        "single_no_dep",
        "single_with_dep",
        "joint"
      ],
      "default": "single_no_dep",
      "privacy": "private",
      "required": true
    },
    {
      "id": "grossAnnualIncomeNzd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "90000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "propertyPriceNzd",
      "type": "money",
      "min": "100",
      "max": "5000000000",
      "default": "600000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "nz2026": {
      "zero": "0",
      "one": "1",
      "five": "5",
      "twelve": "12",
      "twenty": "20",
      "hundred": "100",
      "thousand": "1000",
      "minKsYearsScaled": "300",
      "minKsRetainedCents": "100000",
      "singleIncomeCapCents": "9500000",
      "higherIncomeCapCents": "15000000",
      "validHouseholdTable": {
        "single_no_dep": "1",
        "single_with_dep": "1",
        "joint": "1"
      },
      "isSingleNoDepTable": {
        "single_no_dep": "1",
        "single_with_dep": "0",
        "joint": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "guardKsBalance",
      "op": "round.clamp",
      "args": [
        "$in.kiwisaverBalanceNzd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "kiwisaverBalanceNzd"
    },
    {
      "id": "guardKsYears",
      "op": "round.clamp",
      "args": [
        "$in.kiwisaverYears"
      ],
      "hardMin": "0",
      "hardMax": "8000",
      "errorField": "kiwisaverYears"
    },
    {
      "id": "guardAusTransfer",
      "op": "round.clamp",
      "args": [
        "$in.ausTransferNzd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "ausTransferNzd"
    },
    {
      "id": "hhValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validHouseholdTable",
        "$in.householdType"
      ]
    },
    {
      "id": "guardHousehold",
      "op": "round.clamp",
      "args": [
        "$n.hhValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "householdType"
    },
    {
      "id": "guardIncome",
      "op": "round.clamp",
      "args": [
        "$in.grossAnnualIncomeNzd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "grossAnnualIncomeNzd"
    },
    {
      "id": "guardPrice",
      "op": "round.clamp",
      "args": [
        "$in.propertyPriceNzd"
      ],
      "hardMin": "100",
      "hardMax": "5000000000",
      "errorField": "propertyPriceNzd"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "ksMeets3YrRule",
      "op": "logic.gte",
      "args": [
        "$in.kiwisaverYears",
        "$p.minKsYearsScaled"
      ],
      "requires": [
        "$n.guardKsYears"
      ]
    },
    {
      "id": "ksAfterMinBal",
      "op": "math.sub",
      "args": [
        "$in.kiwisaverBalanceNzd",
        "$p.minKsRetainedCents"
      ],
      "requires": [
        "$n.guardKsBalance"
      ]
    },
    {
      "id": "ksAfterAus",
      "op": "math.sub",
      "args": [
        "$n.ksAfterMinBal",
        "$in.ausTransferNzd"
      ],
      "requires": [
        "$n.guardAusTransfer"
      ]
    },
    {
      "id": "ksClampedPositive",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.ksAfterAus"
      ]
    },
    {
      "id": "ksWithdrawableNzd",
      "op": "logic.if",
      "args": [
        "$n.ksMeets3YrRule",
        "$n.ksClampedPositive",
        "$n.zeroVal"
      ]
    },
    {
      "id": "ksRetainedNzd",
      "op": "math.sub",
      "args": [
        "$in.kiwisaverBalanceNzd",
        "$n.ksWithdrawableNzd"
      ],
      "requires": [
        "$n.guardKsBalance"
      ]
    },
    {
      "id": "firstHomeGrantNzd",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "isSingleNoDepNum",
      "op": "lookup.exact",
      "args": [
        "$p.isSingleNoDepTable",
        "$in.householdType"
      ],
      "requires": [
        "$n.guardHousehold"
      ]
    },
    {
      "id": "isSingleNoDep",
      "op": "logic.eq",
      "args": [
        "$n.isSingleNoDepNum",
        "$p.one"
      ]
    },
    {
      "id": "incomeCapRaw",
      "op": "logic.if",
      "args": [
        "$n.isSingleNoDep",
        "$p.singleIncomeCapCents",
        "$p.higherIncomeCapCents"
      ]
    },
    {
      "id": "incomeCapNzd",
      "op": "math.add",
      "args": [
        "$n.incomeCapRaw",
        "$p.zero"
      ]
    },
    {
      "id": "fhlEligible",
      "op": "logic.lte",
      "args": [
        "$in.grossAnnualIncomeNzd",
        "$n.incomeCapNzd"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "incomeHeadroomRaw",
      "op": "math.sub",
      "args": [
        "$n.incomeCapNzd",
        "$in.grossAnnualIncomeNzd"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "incomeHeadroomNzd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.incomeHeadroomRaw"
      ]
    },
    {
      "id": "incomeOverCapRaw",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualIncomeNzd",
        "$n.incomeCapNzd"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "incomeOverCapNzd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.incomeOverCapRaw"
      ]
    },
    {
      "id": "minDeposit5PctNzd",
      "op": "math.mulDivRound",
      "args": [
        "$in.propertyPriceNzd",
        "$p.five",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "fhlBaseLoanNzd",
      "op": "math.sub",
      "args": [
        "$in.propertyPriceNzd",
        "$n.minDeposit5PctNzd"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    },
    {
      "id": "lmi12PctNzd",
      "op": "math.mulDivRound",
      "args": [
        "$n.fhlBaseLoanNzd",
        "$p.twelve",
        "$p.thousand"
      ]
    },
    {
      "id": "totalFhlLoanWithLmiNzd",
      "op": "math.add",
      "args": [
        "$n.fhlBaseLoanNzd",
        "$n.lmi12PctNzd"
      ]
    },
    {
      "id": "ksShortfallRaw",
      "op": "math.sub",
      "args": [
        "$n.minDeposit5PctNzd",
        "$n.ksWithdrawableNzd"
      ]
    },
    {
      "id": "ksDepositShortfallNzd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.ksShortfallRaw"
      ]
    },
    {
      "id": "ksSurplusRaw",
      "op": "math.sub",
      "args": [
        "$n.ksWithdrawableNzd",
        "$n.minDeposit5PctNzd"
      ]
    },
    {
      "id": "ksDepositSurplusNzd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.ksSurplusRaw"
      ]
    },
    {
      "id": "stdDeposit20PctNzd",
      "op": "math.mulDivRound",
      "args": [
        "$in.propertyPriceNzd",
        "$p.twenty",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardPrice"
      ]
    }
  ],
  "outputs": [
    {
      "id": "ksMeets3YrRule",
      "ref": "$n.ksMeets3YrRule",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "ksWithdrawableNzd",
      "ref": "$n.ksWithdrawableNzd",
      "type": "money",
      "primary": true
    },
    {
      "id": "ksRetainedNzd",
      "ref": "$n.ksRetainedNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "firstHomeGrantNzd",
      "ref": "$n.firstHomeGrantNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "incomeCapNzd",
      "ref": "$n.incomeCapNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhlEligible",
      "ref": "$n.fhlEligible",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "incomeHeadroomNzd",
      "ref": "$n.incomeHeadroomNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "incomeOverCapNzd",
      "ref": "$n.incomeOverCapNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "minDeposit5PctNzd",
      "ref": "$n.minDeposit5PctNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "fhlBaseLoanNzd",
      "ref": "$n.fhlBaseLoanNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "lmi12PctNzd",
      "ref": "$n.lmi12PctNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalFhlLoanWithLmiNzd",
      "ref": "$n.totalFhlLoanWithLmiNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "ksDepositShortfallNzd",
      "ref": "$n.ksDepositShortfallNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "ksDepositSurplusNzd",
      "ref": "$n.ksDepositSurplusNzd",
      "type": "money",
      "primary": false
    },
    {
      "id": "stdDeposit20PctNzd",
      "ref": "$n.stdDeposit20PctNzd",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
