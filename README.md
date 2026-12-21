# Cross-Border Rails Comparator

Interactive Cross-Border Rails Comparator: SWIFT vs local instant rails vs regulated stablecoin corridors across APAC.

A standalone static calculator that compares SWIFT correspondent banking, local instant payment linkages (such as PayNow-PromptPay and PayNow-UPI) and regulated stablecoin corridors across six APAC currency pairs: SGD-THB, SGD-INR, SGD-HKD, SGD-USD, HKD-USD and JPY-USD. Cost benchmarks are drawn from public sources and can be edited on the page.

## Features

- Choose a corridor, amount and settlement urgency, and see each rail's all-in cost in currency and basis points, with a live SVG cost chart.
- Hard eligibility checks (direct linkage exists, amount within cap, settles in time). A rail that fails stays on the page with the reason. Nothing is scored or weighted.
- Editable benchmark inputs so you can test your own assumptions.
- Sources and methodology footer with links to every cited source.

## Run locally

No build step or dependencies. From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content |
| `styles.css` | Layout, components and local font loading |
| `tokens.css` | Shared design tokens (colours, type, spacing) |
| `app.js` | Data, filters and rendering |
| `fonts/` | Inter and Source Serif 4 (SIL Open Font License), served locally so the page works offline |

## Data and sources

All data is as of **21 Dec 2026** and comes from public sources listed in the "Sources and methodology" section at the bottom of the page. Each source is labelled Official (a regulator, standard-setter or industry body), Issuer (the company concerned) or secondary (trade press, industry guides and data aggregators).

Cost figures are public benchmarks and estimates, not live quotes. Bank on-ramp and off-ramp timings for stablecoin corridors are not stated in the sources and are not modelled.

## Privacy

The page makes no network requests after loading. It keeps a short activity log of filters and rows shown or opened in your browser's local storage only; the log is never sent anywhere and can be cleared from the page.

## Disclaimer

All data in this repository is public market and regulatory information. It is provided for information only and is not legal, regulatory, tax or investment advice. Rules and figures change; check the cited sources before relying on anything here.
