# Cross-Border Rails Comparator: APAC Institutional Corridors

A standalone static calculator. It first checks whether a rail is allowed for an institutional payment, then models what the ticket costs on that rail, including the working capital tied up to fund it. It compares three rails:

- SWIFT correspondent banking
- local instant payment linkages (PayNow–PromptPay, PayNow–UPI, PayNow–DuitNow)
- regulated stablecoin corridors

This is an indicative model, not a quote and not advice. Data is as of **21 Dec 2026**.

## Corridors

Nine corridors, each with editable FX:

| Corridor | Instant linkage | Sender time zone | Beneficiary time zone |
|---|---|---|---|
| SGD-THB | PayNow–PromptPay | SGT, UTC+8 | ICT (Thailand), UTC+7 |
| SGD-INR | PayNow–UPI | SGT, UTC+8 | IST (India), UTC+5:30 |
| SGD-MYR | PayNow–DuitNow | SGT, UTC+8 | MYT, UTC+8 |
| SGD-IDR | None | SGT, UTC+8 | WIB, UTC+7 |
| SGD-HKD | None | SGT, UTC+8 | HKT, UTC+8 |
| SGD-USD | None | SGT, UTC+8 | US Eastern, EST UTC-5 assumed |
| HKD-USD | None | HKT, UTC+8 | US Eastern, EST UTC-5 assumed |
| JPY-USD | None | JST, UTC+9 | US Eastern, EST UTC-5 assumed |
| USD-AED | None | US Eastern, EST UTC-5 assumed | GST (UAE), UTC+4 |

All zones use standard offsets. Daylight saving is not modelled.

### FX rates

Each corridor has two indicative FX rates, and you can edit both:

- `1 send = x receive`
- `1 USD = x send`, used to convert USD-denominated fees and to place a ticket in a USD-equivalent size band

They are round numbers set on 21 Dec 2026, not market quotes. The page keeps the two rates consistent:

- **The receive currency is USD** (SGD-USD, HKD-USD, JPY-USD): the FX rate is always 1 ÷ the USD rate. The two are linked, so editing either one updates the other. Only the USD rate is stored.
- **The send currency is USD** (USD-AED): the USD rate is fixed at 1 and the field is hidden. A share link or saved edit with any other value is rejected.
- **Neither currency is USD**: the two rates measure different things, so they cannot contradict each other. The page shows the USD-to-receive cross rate they imply.

## Inputs: cited, derived and assumed

Every figure carries a badge that says which kind of input it rests on.

- **Source-cited benchmark.** A public figure from a cited source:
  - World Bank Remittance Prices Worldwide, Issue 54 (retail context only);
  - BIS Working Paper 1385 (retail bank-wire FX markups of 200–470 bps; near-instant on-chain settlement);
  - the Association of Banks in Singapore, an industry association, and a consumer guide (the SGD 1,000 a day retail cap on PayNow linkages; the transfer fee is often waived).
- **Derived from cited range.** A midpoint of a cited range:
  - the SWIFT retail spread of 335 bps, the midpoint of 200–470 bps;
  - the linkage spread of 90 bps, the midpoint of the cited 30–150 bps bank FX spread.
- **Editable institutional assumption.** The page's own uncited starting points:
  - institutional FX spreads (SWIFT 30–120 bps; stablecoin 10–45 bps including ramps);
  - the USD 32.50 wire fee (midpoint of a USD 15–50 working range);
  - the USD 1 network fee;
  - FX rates, ticket sizes, payment frequency, cost of funds, prefunding days, credit rates, the JIT add-on and hours, and cut-off times.

  None of these comes from BIS, the World Bank, ABS or MAS, and the register attributes none of them to a specific source. Replace them with your own quotes.
- **Your edited input.** Any value you have changed.

When the cost order rests on uncited assumptions, the verdict says so and states that it is not a quote or a lowest-cost finding.

## User profiles

You can select one of three profiles. Each sets a default ticket, an indicative band, payments a month and an annual cost of funds. All of these are editable assumptions. The band is shown as a note and never hides a rail.

| Profile | Band (USD equivalent) | Payments a month | Cost of funds |
|---|---|---|---|
| Corporate Treasurer | 100,000 to 5,000,000 | 8 | 4.5% |
| PSP Batched Payouts | 10,000 to 500,000 | 22 | 5.5% |
| Bank Institutional Settlement | 1,000,000 and above | 22 | 4.0% |

## Prefunding models and working-capital cost

The working-capital cost, in the send currency, is:

```
amount × (in-transit float days + held days) ÷ 365 × annual rate ÷ 100
```

- **In-transit float days** come from the rail's settlement time:
  - same-day, under 60 seconds or under 5 minutes: 0 days;
  - T+1 to T+3: 2 days;
  - 2 to 5 days: 3.5 days;
  - a same-day SWIFT payment submitted after its cut-off: 1 extra day.

The four models change the rate and the held days:

| Model | Annual rate | Held days |
|---|---|---|
| Prefunded wallet / ramp | Profile cost of funds | Stablecoin rail: days held prefunded (default 2) |
| Just-in-time on-ramp | Profile cost of funds | None. The stablecoin spread gets a JIT add-on (default 10 bps) and execution waits for the fiat funding leg (default 2 hours) |
| Credit line | Credit line rate (default 6%) | Stablecoin rail: days drawn at the ramp (default 1) |
| Existing correspondent balances | Marginal cost of existing balances (default 0%) | SWIFT and stablecoin rails: days held prefunded |

- The model's rate also applies to SWIFT in-transit float.
- The JIT funding-leg hours are not costed. They feed only the urgency and cut-off checks.
- **Day count.** The formula uses ACT/365 for every currency. USD money markets often use ACT/360, which would raise a USD capital line by about 1.4%.

The all-in cost is the transaction cost (spread, any JIT add-on, the percentage fee and the fixed fee converted to the send currency) plus the working-capital cost. Eligible rails are listed by modelled all-in cost alone. Nothing is weighted or scored.

## Hard filters

Each rail faces pass or fail gates before any cost comparison:

- Does a direct linkage exist?
- Is the amount within the SGD 1,000 a day linkage cap?
- Does the rail settle in time for the urgency you chose? This is worked out from the rail's selected settlement time whether or not the cut-off filter is on. Under the just-in-time model the fiat funding leg counts too, so same-business-day urgency fails if funding plus settlement finishes after midnight on your submission date (sender local time), and within-minutes urgency fails for any funding leg.

You can switch on three operating constraints. One failure rules a rail out, and every disqualified rail is listed with the exact reasons.

### 1. Cut-off time (with time-zone conversion)

- **Stablecoin rail.** The page first converts your submission time from the sender's time zone to the beneficiary's. It then adds the JIT funding leg (JIT model only) and the on-chain time of the selected settlement speed, and compares the result with the off-ramp's fiat cut-off in beneficiary local time, on your submission date.
  - Previous-day and next-day wraps are handled.
  - The reason shows both clocks, for example "Submitted 10:00 SGT (UTC+8) = 21:00 EST (UTC-5) the previous day".
- **SWIFT.** The same-day cut-off is in sender local time and is shown with its zone label.
- **Edited settlement times.** Every timing check and operating-hours text follows the selected speed. A rail set to T+1 to T+3 or 2 to 5 days fails the cut-off and weekend filters and is never described as instant or 24/7. Each rail offers only the speeds the checks support: SWIFT has no instant 24/7 option, and the linkage has no same-business-day option because no linkage cut-off is modelled.
- **Limits:**
  - Standard offsets only. Daylight saving is not modelled, and US Eastern (EST, UTC-5) is assumed for the US dollar leg.
  - **Business days and public holidays are not modelled.** The cut-off check ignores weekends and public holidays in either country, and non-standard settlement calendars.
  - Both cut-offs are editable assumptions. The cited sources do not state them.

### 2. Weekend settlement

- SWIFT fails, and so does any rail whose settlement time is set to a business-day speed.
- The stablecoin rail fails under the just-in-time or credit-line models, because they need a bank funding leg.
- With a prefunded wallet or existing balances, the stablecoin rail passes on-chain. The verdict then states that it is eligible subject to unverified weekend fiat crediting at the off-ramp, which the cited sources do not state.
- Public holidays are not modelled separately.

### 3. Licensed issuers only

The research register shows two different kinds of licensing, and the page keeps them apart.

**Payment-services licensing**

- A MAS Major Payment Institution (MPI) licence:
  - StraitsX for XSGD and XUSD (licence numbers cited);
  - Paxos Digital Singapore for USDG;
  - Circle for USDC. This one is reported only: the register cites no licensing register source.
- Japan FSA registration as a fund transfer service provider (JPYC, 18 Aug 2025).

**Dedicated stablecoin-issuer regimes**

- The HKMA Stablecoins Ordinance licence. Anchorpoint (HKDAP) and HSBC were granted the first licences on 10 Apr 2026.
- MAS's proposed single-currency stablecoin framework. It is still at consultation (P015-2026, 1 Sep 2026), so no cited primary licensing register confirms a dedicated Singapore stablecoin-issuer licence as of 21 Dec 2026.
- The US GENIUS Act licence for permitted payment stablecoin issuers (PPSI). The page works out its wording from today's date: before 18 Jan 2027 it says the regime takes effect on that date and counts the days; from that date it says the regime has been in effect since 18 Jan 2027. The cited sources confirm a PPSI licence for none of the US dollar token issuers.
- The CBUAE payment token regime for the UAE.

**How the gate works**

- A stablecoin rail passes only if every token leg's issuer holds a dedicated stablecoin-issuer licence confirmed in the cited sources. A HKDAP leg passes this test.
- A leg whose only cited licensing is payment-services licensing disqualifies the rail. The reason names the payment-services licence and states that no dedicated stablecoin-issuer licence is confirmed.
- An opt-in, **"Count payment-services licences (e.g. MAS MPI, Japan FSA registration) as licensed issuers"**, appears only while this constraint is on.
  - It is off by default.
  - It is carried in share links, validated, and listed in the CSV and the print brief.
  - With it on, such rails pass, but the note and the verdict say the pass rests on a payment-services licence, not a dedicated stablecoin-issuer licence.
- USD-AED always fails: no cited source states that a US dollar token's issuer is registered with the CBUAE.
- Every current corridor route has at least one token leg on payment-services licensing only: XSGD, a US dollar token or JPYC. So with the opt-in off, no stablecoin rail currently passes this filter. On SGD-HKD and HKD-USD, the HKDAP leg is shown as passing and the other leg as payment-services only.

## Shared utilities (`suite-utils.js`)

The page loads `./suite-utils.js`, the suite's shared helper file, for these jobs:

- **CSV export.** RFC 4180 quoting, a formula-injection guard and a UTF-8 BOM. The export covers all 9 corridors × 3 rails, with eligibility, reasons, cost lines, the working-capital formula, provenance flags, the licensing opt-in, the calendar caveat and the day-count convention. It is blocked with a message while the ticket size is blank or invalid.
- **A4 print brief.** The header labels today's date "Printed", separately from "Data as of 21 Dec 2026". The brief also includes an inputs summary with sender and beneficiary times, the licensing basis and the calendar caveat. The activity log is never printed.
- **Share links and URL state.** Details below.
- **30-day freshness badge.** It flags the data once it is more than 30 days past 21 Dec 2026.
- HTML escaping and the toast messages.

### Share links

A share link carries your inputs and edited assumptions in the URL, so anyone with the link can read them.

- **Length limit.** `SuiteUtils.URL_STATE_LIMIT` (3,900 characters, measured on the encoded `state` parameter) sits below the decoder's own 4,000-character limit. The share button checks with `SuiteUtils.stateFitsUrl` and refuses with a message, copying nothing, when a link would be too long.
- **Bad links.** If a page opens with a `state` parameter that is too long or malformed, or one carrying values that fail validation, a visible warning says the shared settings were not loaded. They are not dropped silently.
- **Validation.** Every value is checked against fixed lists and ranges. For example, a USD rate other than 1 on USD-AED is rejected. Each rejected field (profile, model, corridor, ticket, urgency, time, hard filters, licence opt-in, edits, unknown settings) is named in the warning. An invalid or missing ticket is never replaced by a default; the comparison waits for a valid amount. While anything was rejected, the original link stays in the address bar.
- **Ticket format.** Digits with an optional decimal point and up to two decimals; commas only as thousands separators in groups of three (1,234,567.89). Anything else, such as 1,50, is an error rather than a different amount. The share button refuses while the ticket is blank or invalid.
- **Shared view.** A page opened from a share link works on the link's settings in session memory only. Neither the link's edits nor edits you make in shared view are ever written to your saved edits in local storage. A bar offers two choices:
  - **Save shared edits as my local defaults** writes the current shared-view edits to local storage, only when clicked. If the browser blocks the write (storage full or disabled), the page says so, stays in shared view and keeps the link; it never reports a failed save as saved.
  - **Return to my local edits** leaves shared view, restores your saved edits and clears the URL state.

  The address bar follows your shared-view edits so a reload shows the same view. If the edits grow too long for a link, the settings are removed from the address bar rather than left stale, and a notice in the bar says that a reload would now open your own saved edits. Nothing is written to local storage either way.

  Reset in shared view clears only the shared-view edits. Edits made outside shared view save in this browser as before.

## Run locally

No build step or dependencies. From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

## Tests

```bash
node --test
```

`tests/regression.test.mjs` runs `app.js` and `suite-utils.js` in a `node:vm` context with a minimal DOM and storage mock. It needs no dependencies.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure, banner, methodology and source notes |
| `app.js` | Corridors, profiles, models, constraints, assumption registry, evaluation and rendering |
| `suite-utils.js` | Shared suite helpers: CSV, URL state and share links, toast, dates and freshness, print header, escaping |
| `styles.css` | Layout and components |
| `tokens.css` | Shared design tokens (colours, type, spacing) and print rules |
| `fonts/` | Inter and Source Serif 4 (SIL Open Font License), served locally so the page works offline |
| `README.md` | This file |

## Data and sources

All data is public market and regulatory information only, as of **21 Dec 2026**. The "Sources and methodology" section at the bottom of the page links every source. Sources are labelled in three groups:

- **Official:** a regulator, standard-setter or industry body.
- **Issuer:** the company concerned.
- **Secondary:** trade press, industry guides and data aggregators.

Only some inputs are cited. The rest are derived midpoints or editable institutional assumptions, as set out above. Cost figures are indicative, not live quotes. Gaps in the public record are marked "Not stated in cited sources".

## Privacy

- The page makes no network requests after loading, and its Content Security Policy sets `connect-src 'none'`. Fonts are served locally.
- The page keeps a short activity log and your edited assumptions in your browser's local storage only. The log is never sent anywhere and can be cleared from the page.
- Share links put your inputs and edited assumptions in the URL. Share them only with people who should see them.

## Disclaimer

All data in this repository is public market and regulatory information. It is provided for information only and is not legal, regulatory, tax or investment advice. Rules and figures change; check the cited sources before relying on anything here.
