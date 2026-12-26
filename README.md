# NZ First Home & DTI Check (`nz-first-home`)

**Live App**: https://peterkuo.github.io/nz-first-home/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable New Zealand home-buying feasibility checker (`NZ` region only). Combines **KiwiSaver First Home Withdrawal** (retaining the mandatory NZ$1,000 minimum balance), **RBNZ LVR deposit tiers** (Owner-Occupier 20% + <20% speed limit, New Build 10%–20% LVR-exempt, Kāinga Ora First Home Loan 5%, Investor 30%), and **RBNZ Debt-to-Income (DTI)** caps (**6x** owner-occupier / **7x** investor, including existing debt) to pinpoint your maximum property price and binding bottleneck.

> **Disclaimer**: For local estimation reference only — not official financial, mortgage, tax, or legal advice. Models 2025–2026 New Zealand RBNZ LVR/DTI settings (including the Dec 2025 LVR speed-limit easing), KiwiSaver First Home Withdrawal rules, and Kāinga Ora First Home Loan criteria.

## Features

- **KiwiSaver $1,000 Minimum Rule**: Automatically deducts the mandatory NZ$1,000 retained balance from your KiwiSaver savings for owner-occupier modes, and excludes KiwiSaver withdrawal when evaluating investment properties.
- **4 NZ Buyer & RBNZ LVR/DTI Modes**: Switch between **Owner · Existing** (20% LVR / 6x DTI), **Owner · New Build** (10% tier / RBNZ LVR & DTI exempt with 6x servicing watch), **First Home Loan** (5% Kāinga Ora / 6x DTI), and **Investor · Existing** (30% LVR / 7x DTI).
- **Bottleneck Radar Chart**: Pure SVG comparison bar chart showing Deposit/LVR Max Price vs. DTI Borrowing Max Price against your target property price.
- **Share & Copy Summary**: One-tap share/copy from the result card, plus Undo-protected Reset.
- **100% Local & Offline**: All numbers stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nz-first-home/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
