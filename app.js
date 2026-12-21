"use strict";
(function () {
  function $(id) { return document.getElementById(id); }
  var U = window.SuiteUtils;
  if (!U) {
    var shell = document.querySelector(".page-shell");
    if (shell) shell.insertAdjacentHTML("afterbegin", '<p class="error">The shared utilities (suite-utils.js) did not load, so the calculator cannot run.</p>');
    return;
  }
  var esc = U.escapeHtml;
  var AS_OF = "2026-12-21";
  var GAP = "Not stated in cited sources";

  /* ---------------------------------------------------------------- sources
     [title, date, kind, url]. Every URL in the public research file. */

  var SOURCES = {
    mas: ["MAS media release: consultation on stablecoin legislative amendments", "1 Sep 2026", "official", "https://www.mas.gov.sg/news/media-releases/2026/mas-consults-on-legislative-amendments-to-implement-stablecoin-regulatory-framework"],
    sgRulebook: ["Stablecoin Rulebook: Singapore framework and MAS consultation", "", "secondary", "https://stablecoinrulebook.com/singapore-stablecoin-framework-mas-consultation/"],
    rsm: ["RSM Singapore: what P015-2026 proposes", "", "secondary", "https://www.rsm.global/singapore/insights/mas-regulated-stablecoins-what-p015-2026-proposes-and-what-prepare"],
    hkRulebook: ["Stablecoin Rulebook: Hong Kong ordinance and first licences", "updated 15 Dec 2026", "secondary", "https://stablecoinrulebook.com/hong-kong-stablecoins-ordinance-first-licences/"],
    lawasia: ["Law.asia: Hong Kong stablecoin licensing regime", "", "secondary", "https://law.asia/hong-kong-stablecoin-licensing-regime/"],
    anchorpoint: ["Anchorpoint / ChinaAMC: HKDAP digital fund announcement (PDF)", "18 Sep 2026", "issuer", "https://anchorpoint.hk/uploads/2026/09/ChinaAMC-Completes-Hong-Kongs-First-Investment-Use-Case-Enabled-by-HKDAP-for-Digital-Fund-Transactions.pdf"],
    jpRoutes: ["Pro-Innovation: Japan stablecoin issuer routes", "23 Sep 2026", "secondary", "https://www.pro-innovation.net/blogs/posts/japan-stablecoin-issuer-routes-2026"],
    theblock: ["The Block: Japan tax reporting for trust-type stablecoins", "18 Dec 2026", "secondary", "https://www.theblock.co/news/regulation/2026-12-18-japan-tax-reporting-trust-type-stablecoins-456092"],
    achivx: ["Achivx: Japan Payment Services Act register overview", "Nov 2026", "secondary", "https://achivx.org/regulation/japan/"],
    amlzone: ["AML Zone: UAE stablecoin licensing guide", "updated 26 Nov 2026", "secondary", "https://amlzone.com/blog/stablecoin-licence-uae"],
    regalert: ["RegAlert: UAE stablecoin guide", "2026", "secondary", "https://regalert.today/guides/stablecoins/AE"],
    regwatch: ["RegWatch: GENIUS Act implementation tracker", "2 Oct 2026", "secondary", "https://www.regwatch.io/blog/genius-act-implementation-tracker"],
    gid: ["Global Investor Daily: 18 Jan 2027 effective date", "", "secondary", "https://globalinvestordaily.com/688/"],
    fdic: ["FDIC board memo on permitted payment stablecoin issuers (PDF)", "", "official", "https://www.fdic.gov/board/board-memo-genius-ppsi.pdf"],
    fti: ["FTI Treasury: stablecoins and treasury policy", "", "secondary", "https://www.ftitreasury.com/stablecoins-treasury-policy/"],
    insider: ["Stablecoin Insider: stablecoin corridors in Asia 2026", "6 Oct 2026", "secondary", "https://stablecoininsider.org/stablecoin-corridors-in-asia/"],
    migration: ["The Migration: USDC market cap", "20 Dec 2026", "secondary", "https://themigration.org/assets/usdc/"],
    maxbit: ["MaxBit / DefiLlama: stablecoin supply snapshot", "20 Dec 2026", "secondary", "https://maxbit.cc/stablecoin-market-cap"],
    usyc: ["Crypto Briefing: Circle USYC", "", "secondary", "https://cryptobriefing.com/circle-usyc-largest-tokenized-treasury-product/"],
    usdg: ["Stable Registry: USDC and USDG compared", "", "secondary", "https://stableregistry.com/compare/usdc-vs-usdg/"],
    cryptoeconomy: ["Crypto Economy: EBA data on Europe’s regulated stablecoins", "", "secondary", "https://crypto-economy.com/circles-usdc-holds-95-of-europes-regulated-stablecoin-market-eba-data-shows/"],
    xusd: ["CryptoCoin.news: StraitsX XUSD", "", "secondary", "https://cryptocoin.news/stablecoins/straitsx-xusd/"],
    xsgd: ["CryptoCoin.news: XSGD", "", "secondary", "https://cryptocoin.news/stablecoins/xsgd/"],
    straitsx: ["Fintech News Singapore: StraitsX expansion to Monad", "", "secondary", "https://fintechnews.sg/138322/digitalassets/straitsx-xsgd-xusd-monad-2027/"],
    benji: ["Crypto Briefing: Franklin Templeton tokenised T-bills", "", "secondary", "https://cryptobriefing.com/franklin-templeton-tokenized-t-bills-3-3-billion/"],
    ftsg: ["Franklin Templeton: tokenised retail fund with DBS", "announced 10 Nov 2025", "issuer", "https://www.franklintempleton.com.sg/press-releases/franklin-templeton-collaborates-with-dbs-bank-to-launch-singapores-first-tokenized-retail-fund"],
    castle: ["Castle Labs: tokenised Treasuries", "", "secondary", "https://castlelabs.io/research/tokenized-treasuries"],
    cryptonews: ["CryptoNews.net: tokenised fund coverage", "", "secondary", "https://cryptonews.net/news/finance/33900244/"],
    rwatracker: ["RWA Tracker", "", "secondary", "https://www.rwatracker.app/"],
    rwaf: ["RWAF: Ondo Finance and RWA issuers", "Dec 2026", "secondary", "https://www.rwaf.xyz/research/ondo-finance-rwa-issuers-dec-2026/"],
    ledger: ["Ledger Insights: 24/7 trading of retail tokenised MMFs in Hong Kong", "", "secondary", "https://www.ledgerinsights.com/hong-kong-launches-regulated-24-7-trading-of-retail-tokenized-money-market-funds/"],
    catalyx: ["Catalyx: Standard Chartered tokenised money market funds", "", "secondary", "https://tokenization.catalyx.solutions/use-cases/standard-chartered-tokenized-money-market-funds"],
    cammf: ["RWA.xyz: CAMMF asset page", "", "secondary", "https://app.rwa.xyz/assets/CAMMF"],
    remit: ["RemitRoutes: World Bank remittance cost report", "Issue 54, Q3 2025", "secondary", "https://remitroutes.com/blog/world-bank-remittance-cost-report-2026"],
    bis: ["BIS Working Paper 1385: competing rails for crossborder payments", "19 Oct 2026", "official", "https://www.bis.org/publications/working-paper-1385-competing-rails-crossborder-payments-banks-fintechs-and-stablecoins"],
    dollars: ["Dollars and Sense: overseas PayNow transfers", "", "secondary", "https://dollarsandsense.sg/duitnow-promptpay-upi-guide-overseas-paynow-transfers/"],
    abs: ["Association of Banks in Singapore (industry association): overview of e-payment methods (PDF)", "", "official", "https://abs.org.sg/docs/library/overview-of-all-e-payment-methods.pdf"],
    hitpay: ["HitPay: PromptPay", "", "issuer", "https://hitpayapp.com/sg/promptpay"]
  };

  var SOURCE_GROUPS = [
    ["Rail costs, caps and settlement times (used by the calculator)", ["bis", "remit", "insider", "abs", "dollars", "hitpay"]],
    ["Stablecoin corridors: Singapore", ["mas", "sgRulebook", "rsm", "xsgd", "xusd", "straitsx", "usdg"]],
    ["Stablecoin corridors: Hong Kong", ["hkRulebook", "lawasia", "anchorpoint"]],
    ["Stablecoin corridors: Japan", ["jpRoutes", "theblock", "achivx"]],
    ["Stablecoin corridors: UAE", ["amlzone", "regalert"]],
    ["Stablecoin corridors: US dollar leg", ["regwatch", "gid", "fdic", "fti", "migration", "maxbit", "cryptoeconomy"]],
    ["Wider source file, not used in this comparison", ["usyc", "benji", "ftsg", "castle", "cryptonews", "rwatracker", "rwaf", "ledger", "catalyx", "cammf"]]
  ];
  var CITE = { bis: "BIS WP 1385", insider: "Stablecoin Insider", dollars: "Dollars and Sense", abs: "ABS", hitpay: "HitPay", remit: "World Bank RPW 54", xsgd: "XSGD", xusd: "XUSD", hkRulebook: "HK licences", usdg: "USDC and USDG", regwatch: "GENIUS tracker", migration: "USDC", jpRoutes: "Japan issuer routes", achivx: "Japan register", amlzone: "AML Zone UAE", regalert: "RegAlert UAE" };

  /* ---------------------------------------------------------------- model */

  var CCY_NAMES = { SGD: "Singapore dollar", THB: "Thai baht", INR: "Indian rupee", MYR: "Malaysian ringgit", IDR: "Indonesian rupiah", HKD: "Hong Kong dollar", USD: "US dollar", JPY: "Japanese yen", AED: "UAE dirham", PHP: "Philippine peso" };
  var MPI_USD = "USD token whose issuer the research register lists as holding a MAS Major Payment Institution licence: USDC (Circle), USDG (Paxos Digital Singapore) or XUSD (StraitsX)";

  // fx: indicative 1 [from] = fx [to]; usd: indicative 1 USD = usd [from]. Both are editable assumptions, not quotes.
  // swiftDay: whether same-day SWIFT gpi value is assumed on this pair when submitted before cut-off (editable).
  var CORRIDORS = [
    { id: "SGD-THB", from: "SGD", to: "THB", link: "PayNow–PromptPay", fx: 25.2, usd: 1.29, swiftDay: false,
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Thai baht stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      lic: { ok: true, text: "XSGD’s issuer, StraitsX, holds MAS Major Payment Institution licences. The baht leg is a fiat off-ramp, not a token." }, licSrc: ["xsgd"] },
    { id: "SGD-INR", from: "SGD", to: "INR", link: "PayNow–UPI", fx: 68.5, usd: 1.29, swiftDay: false,
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Indian rupee stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      lic: { ok: true, text: "XSGD’s issuer, StraitsX, holds MAS Major Payment Institution licences. The rupee leg is a fiat off-ramp, not a token." }, licSrc: ["xsgd"] },
    { id: "SGD-MYR", from: "SGD", to: "MYR", link: "PayNow–DuitNow", fx: 3.27, usd: 1.29, swiftDay: false,
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Malaysian ringgit stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      lic: { ok: true, text: "XSGD’s issuer, StraitsX, holds MAS Major Payment Institution licences. The ringgit leg is a fiat off-ramp, not a token." }, licSrc: ["xsgd"] },
    { id: "SGD-IDR", from: "SGD", to: "IDR", link: null, fx: 12800, usd: 1.29, swiftDay: false,
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Indonesian rupiah stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      lic: { ok: true, text: "XSGD’s issuer, StraitsX, holds MAS Major Payment Institution licences. The rupiah leg is a fiat off-ramp, not a token." }, licSrc: ["xsgd"] },
    { id: "SGD-HKD", from: "SGD", to: "HKD", link: null, fx: 6.03, usd: 1.29, swiftDay: true,
      token: "XSGD to HKDAP. HKDAP’s issuer is HKMA-licensed and has been rolling out to institutions through Beta Access since 12 Aug 2026, so confirm access first.", tokenSrc: ["xsgd", "hkRulebook"],
      lic: { ok: true, text: "XSGD (StraitsX, MAS Major Payment Institution licences) to HKDAP (Anchorpoint, HKMA licence granted 10 Apr 2026)." }, licSrc: ["xsgd", "hkRulebook"] },
    { id: "SGD-USD", from: "SGD", to: "USD", link: null, fx: 0.7752, usd: 1.29, swiftDay: true,
      token: "XSGD to a US dollar token such as USDC, XUSD or USDG. US issuers need a licence from 18 Jan 2027, when the GENIUS Act takes effect.", tokenSrc: ["xsgd", "usdg", "regwatch"],
      lic: { ok: true, text: "XSGD (MAS Major Payment Institution licences) to a " + MPI_USD + ". No GENIUS Act PPSI licence exists before 18 Jan 2027." }, licSrc: ["xsgd", "usdg", "xusd", "regwatch"] },
    { id: "HKD-USD", from: "HKD", to: "USD", link: null, fx: 0.1285, usd: 7.78, swiftDay: true,
      token: "HKDAP to USDC. HKDAP has been rolling out to institutions through Beta Access since 12 Aug 2026, so confirm access first.", tokenSrc: ["hkRulebook", "migration"],
      lic: { ok: true, text: "HKDAP (Anchorpoint, HKMA licence) to a " + MPI_USD + "." }, licSrc: ["hkRulebook", "usdg"] },
    { id: "JPY-USD", from: "JPY", to: "USD", link: null, fx: 0.006667, usd: 150, swiftDay: true,
      token: "JPYC to USDC. JPYC’s issuer is an FSA-registered fund transfer service provider; a second exchange registered to distribute USDC in Aug 2026. The cited sources state no per-transfer limit, so confirm it with the issuer.", tokenSrc: ["jpRoutes", "achivx"],
      lic: { ok: true, text: "JPYC (registered with Japan’s FSA as a fund transfer service provider, 18 Aug 2025) to a " + MPI_USD + "." }, licSrc: ["jpRoutes", "usdg"] },
    { id: "USD-AED", from: "USD", to: "AED", link: null, fx: 3.6725, usd: 1, swiftDay: true,
      token: "A US dollar token such as USDC to an AED off-ramp. In the UAE, AED-pegged payment tokens are reserved to CBUAE licensees, and foreign-currency payment token issuers must register with CBUAE for UAE payments. VARA (Dubai) and ADGM (FSRA) run separate regimes for non-AED tokens.", tokenSrc: ["amlzone", "regalert"],
      lic: { ok: false, text: "UAE payments need a payment token issuer registered with the Central Bank of the UAE. The cited sources do not state that any US dollar token’s issuer is CBUAE-registered, so this filter rules the rail out until you confirm it." }, licSrc: ["amlzone", "regalert"] }
  ];

  var PROFILES = [
    { id: "corp", name: "Corporate Treasurer", use: "supplier and treasury payments", band: [100000, 5000000],
      ticket: { SGD: 250000, USD: 200000, HKD: 1500000, JPY: 30000000 }, freq: 8, cof: 4.5 },
    { id: "psp", name: "PSP Batched Payouts", use: "remittance or aggregator batched payouts", band: [10000, 500000],
      ticket: { SGD: 100000, USD: 75000, HKD: 600000, JPY: 12000000 }, freq: 22, cof: 5.5 },
    { id: "bank", name: "Bank Institutional Settlement", use: "correspondent or FI-to-FI settlement", band: [1000000, null],
      ticket: { SGD: 2000000, USD: 1500000, HKD: 12000000, JPY: 230000000 }, freq: 22, cof: 4.0 }
  ];
  var MODELS = [
    { id: "wallet", name: "Prefunded wallet / ramp", short: "Prefunded wallet",
      about: "You hold a balance at the stablecoin wallet or ramp before paying. Cost = amount × (in-transit float days + days held) ÷ 365 × annual cost of funds." },
    { id: "jit", name: "Just-in-time on-ramp", short: "JIT on-ramp",
      about: "No balance held at the ramp. You buy tokens when you pay, so the stablecoin spread carries a JIT add-on and execution waits for the fiat funding leg. Bank wires still carry in-transit float at your cost of funds." },
    { id: "credit", name: "Credit line", short: "Credit line",
      about: "A bank credit line or overdraft funds the payment. Cost = amount × (in-transit float days + days drawn at the ramp) ÷ 365 × credit line rate." },
    { id: "nostro", name: "Existing correspondent balances", short: "Existing balances",
      about: "Nostro, vostro or ramp balances are already held for other reasons, so the marginal cost is 0% by default. Cost = amount × (float days + days held) ÷ 365 × marginal rate." }
  ];
  var CONSTRAINTS = [
    { id: "cutoff", name: "Cut-off time", about: "Funds must reach the beneficiary before the local business-day cut-off on the day you submit." },
    { id: "weekend", name: "Weekend settlement", about: "The rail must settle at weekends and on public holidays, 24/7." },
    { id: "licensed", name: "Licensed issuers only", about: "Stablecoin rails may only use tokens from licensed or registered issuers (HKMA licence, MAS Major Payment Institution licence, Japan FSA registration; GENIUS Act PPSI from 18 Jan 2027)." }
  ];

  // Bands are measured in US dollar equivalent, so a yen or rupiah amount lands in the right band.
  var BANDS = [
    { id: "b1", name: "Retail", from: 0, label: "under USD 10,000 equiv." },
    { id: "b2", name: "SME", from: 10000, label: "USD 10,000+ equiv." },
    { id: "b3", name: "Corporate", from: 100000, label: "USD 100,000+ equiv." },
    { id: "b4", name: "Treasury", from: 1000000, label: "USD 1,000,000+ equiv." }
  ];
  var URGENCY = [
    { id: "standard", name: "Standard (T+1 to T+3)", phrase: "standard T+1 to T+3 settlement", allows: ["s60", "s5m", "day", "t13"] },
    { id: "sameday", name: "Same business day", phrase: "same-business-day settlement", allows: ["s60", "s5m", "day"] },
    { id: "minutes", name: "Within minutes", phrase: "settlement within minutes", allows: ["s60", "s5m"] }
  ];
  var SPEEDS = { s60: "Under 60 seconds, 24/7", s5m: "Under 5 minutes on-chain, 24/7", day: "Same business day if submitted before cut-off", t13: "T+1 to T+3", d25: "2 to 5 days" };
  var FLOAT_DAYS = { s60: 0, s5m: 0, day: 0, t13: 2, d25: 3.5 };
  var LINK_CAP = 1000; // SGD a day, retail

  var RAILS = [
    { id: "swift", name: "SWIFT correspondent banking", short: "SWIFT correspondent", feeCcy: function () { return "USD"; },
      range: "Retail spread 200–470 bps (BIS, cited). Institutional 30–120 bps and the US$15–50 wire fee are working ranges with no direct citation. T+1 to T+3, or 2 to 5 days on multi-hop intra-Asia lanes (cited); same-day gpi value on major pairs is an editable assumption.", src: ["bis", "insider"] },
    { id: "link", name: "Local instant payment linkage", short: "Instant linkage", feeCcy: function (c) { return c.from; },
      range: "Bank FX spread typically 30–150 bps and transfer fee often waived (cited). Under 60 seconds, 24/7. S$1,000 a day retail cap.", src: ["dollars", "abs", "hitpay"] },
    { id: "coin", name: "Regulated stablecoin corridor", short: "Stablecoin corridor", feeCcy: function () { return "USD"; },
      range: "Working range 10–45 bps for ramps and FX together, institutional tickets only, and a network fee under US$1: no direct citation. Near-instant on-chain settlement (BIS, cited).", src: ["bis"] }
  ];
  var RAIL_FIELDS = ["b1", "b2", "b3", "b4", "pct", "fixed", "speed"];
  function corridor(id) { return CORRIDORS.filter(function (c) { return c.id === id; })[0]; }
  function rail(id) { return RAILS.filter(function (r) { return r.id === id; })[0]; }
  function profile(id) { return PROFILES.filter(function (p) { return p.id === id; })[0]; }
  function model(id) { return MODELS.filter(function (m) { return m.id === id; })[0]; }
  function urgency(id) { return URGENCY.filter(function (u) { return u.id === id; })[0]; }

  /* ---------------------------------------------------------------- assumption registry
     Every editable value has one key, one default, one validator and one provenance:
     cited = a default taken from a cited source; otherwise it is an editable institutional assumption. */

  var REG = {};
  function reg(key, def, kind, opts) { REG[key] = { def: def, kind: kind, min: opts.min, max: opts.max, cited: !!opts.cited, label: opts.label }; }
  CORRIDORS.forEach(function (c) {
    reg(c.id + ".swift.b1", 335, "railnum", { max: 10000, cited: true, label: "SWIFT retail spread, bps" });
    reg(c.id + ".swift.b2", 120, "railnum", { max: 10000, label: "SWIFT SME spread, bps" });
    reg(c.id + ".swift.b3", 75, "railnum", { max: 10000, label: "SWIFT corporate spread, bps" });
    reg(c.id + ".swift.b4", 30, "railnum", { max: 10000, label: "SWIFT treasury spread, bps" });
    reg(c.id + ".swift.pct", 0, "railnum", { max: 10000, label: "SWIFT percentage fee, bps" });
    reg(c.id + ".swift.fixed", 32.5, "railnum", { max: 1e6, label: "SWIFT fixed wire fee, USD" });
    reg(c.id + ".swift.speed", c.swiftDay ? "day" : "t13", "speed", { cited: !c.swiftDay, label: "SWIFT settlement time" });
    ["b1", "b2", "b3", "b4"].forEach(function (b) { reg(c.id + ".link." + b, c.link ? 90 : null, "railnum", { max: 10000, cited: !!c.link, label: "Linkage spread, bps" }); });
    reg(c.id + ".link.pct", c.link ? 0 : null, "railnum", { max: 10000, label: "Linkage percentage fee, bps" });
    reg(c.id + ".link.fixed", c.link ? 0 : null, "railnum", { max: 1e6, cited: !!c.link, label: "Linkage transfer fee, " + c.from });
    reg(c.id + ".link.speed", c.link ? "s60" : null, "speed", { cited: !!c.link, label: "Linkage settlement time" });
    reg(c.id + ".coin.b1", 45, "railnum", { max: 10000, label: "Stablecoin retail spread, bps" });
    reg(c.id + ".coin.b2", 45, "railnum", { max: 10000, label: "Stablecoin SME spread, bps" });
    reg(c.id + ".coin.b3", 27.5, "railnum", { max: 10000, label: "Stablecoin corporate spread, bps" });
    reg(c.id + ".coin.b4", 10, "railnum", { max: 10000, label: "Stablecoin treasury spread, bps" });
    reg(c.id + ".coin.pct", 0, "railnum", { max: 10000, label: "Stablecoin ramp fee, bps" });
    reg(c.id + ".coin.fixed", 1, "railnum", { max: 1e6, label: "Stablecoin network fee, USD" });
    reg(c.id + ".coin.speed", "s5m", "speed", { cited: true, label: "Stablecoin settlement time" });
    reg(c.id + ".fx", c.fx, "num", { min: 1e-9, max: 1e7, label: "FX rate, 1 " + c.from + " in " + c.to });
    reg(c.id + ".usd", c.usd, "num", { min: 1e-9, max: 1e7, label: "FX rate, 1 USD in " + c.from });
    reg(c.id + ".swiftCut", "12:00", "time", { label: "SWIFT same-day cut-off (sender local time)" });
    reg(c.id + ".rampCut", "16:00", "time", { label: "Stablecoin off-ramp fiat cut-off (beneficiary local time)" });
  });
  PROFILES.forEach(function (p) {
    reg("cap." + p.id + ".freq", p.freq, "num", { min: 0, max: 10000, label: p.name + ": payments a month" });
    reg("cap." + p.id + ".cof", p.cof, "num", { min: 0, max: 100, label: p.name + ": annual cost of funds, %" });
  });
  reg("cap.prefundDays", 2, "num", { min: 0, max: 365, label: "Days held prefunded" });
  reg("cap.jitBps", 10, "num", { min: 0, max: 10000, label: "JIT on-ramp spread add-on, bps" });
  reg("cap.jitHours", 2, "num", { min: 0, max: 72, label: "JIT funding leg, hours" });
  reg("cap.creditRate", 6.0, "num", { min: 0, max: 100, label: "Credit line annual rate, %" });
  reg("cap.creditDays", 1, "num", { min: 0, max: 365, label: "Days drawn on the credit line at the ramp" });
  reg("cap.nostroRate", 0, "num", { min: 0, max: 100, label: "Marginal cost of existing balances, %" });

  var TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
  function valid(key, v) {
    var d = REG[key];
    if (!d) return false;
    if (d.kind === "time") return typeof v === "string" && TIME_RE.test(v);
    if (d.kind === "speed") return v === null || (typeof v === "string" && Object.prototype.hasOwnProperty.call(SPEEDS, v));
    if (d.kind === "railnum" && v === null) return true;
    return typeof v === "number" && isFinite(v) && v >= (d.min || 0) && v <= d.max;
  }
  function cleanEdits(raw) {
    var out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(REG, k) && valid(k, raw[k]) && raw[k] !== REG[k].def) out[k] = raw[k];
    });
    return out;
  }

  /* ---------------------------------------------------------------- storage */

  var LOG_KEY = "apac-rails-comparator-log", EDIT_KEY = "apac-rails-comparator-edits-v2";
  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked: work without it */ } }
  function drop(key) { try { localStorage.removeItem(key); } catch (e) { /* storage blocked */ } }

  var edits = cleanEdits(load(EDIT_KEY));
  function isEdited(key) { return Object.prototype.hasOwnProperty.call(edits, key); }
  function val(key) { return isEdited(key) ? edits[key] : REG[key].def; }
  function setVal(key, v) {
    if (v === REG[key].def) delete edits[key]; else edits[key] = v;
    save(EDIT_KEY, edits);
  }
  function prov(key) { return isEdited(key) ? "edited" : REG[key].cited ? "cited" : "assumption"; }

  /* ---------------------------------------------------------------- state */

  var state = { profile: "corp", model: "wallet", corridor: "SGD-USD", amount: 250000, urgency: "sameday", submit: "10:00", constraints: [] };
  function on(id) { return state.constraints.indexOf(id) >= 0; }

  var MAX_AMOUNT = 1e11;
  function parseAmount(s) {
    s = String(s).replace(/[,\s]/g, "");
    if (!/^\d+(\.\d{0,2})?$/.test(s)) return null;
    var v = parseFloat(s);
    return v >= 1 && v <= MAX_AMOUNT ? v : null;
  }

  // Shared links override local edits for this visit. Everything is validated against fixed lists and ranges.
  var URL_SCHEMA = { p: "string", m: "string", c: "string", a: "string", u: "string", t: "string", k: "array", e: "object" };
  var sharedView = (function () {
    var s;
    try { s = U.decodeUrlState({ schema: URL_SCHEMA, strict: true }); } catch (e) { return null; }
    if (!s || !Object.keys(s).length) return null;
    if (profile(s.p)) state.profile = s.p;
    if (model(s.m)) state.model = s.m;
    if (corridor(s.c)) state.corridor = s.c;
    if (urgency(s.u)) state.urgency = s.u;
    if (typeof s.t === "string" && TIME_RE.test(s.t)) state.submit = s.t;
    var a = typeof s.a === "string" ? parseAmount(s.a) : null;
    state.amount = a !== null ? a : profile(state.profile).ticket[corridor(state.corridor).from];
    if (Array.isArray(s.k)) state.constraints = CONSTRAINTS.map(function (x) { return x.id; }).filter(function (id) { return s.k.indexOf(id) >= 0; });
    edits = cleanEdits(s.e);
    return { edits: Object.keys(edits).length };
  })();
  if (!sharedView) state.amount = profile(state.profile).ticket[corridor(state.corridor).from];

  function urlState() {
    return { p: state.profile, m: state.model, c: state.corridor, a: state.amount === null ? "" : String(state.amount), u: state.urgency, t: state.submit, k: state.constraints.slice(), e: Object.keys(edits).length ? edits : null };
  }

  /* ---------------------------------------------------------------- formatting */

  function num(v, min, max) { return v.toLocaleString("en-GB", { minimumFractionDigits: min, maximumFractionDigits: max }); }
  function bps(v) { return num(v, 0, 1) + " bps"; }
  function money(v, ccy) { return ccy + " " + num(v, 2, 2); }
  function amountText(v, ccy) { return ccy + " " + (v % 1 ? num(v, 2, 2) : num(v, 0, 0)); }
  function rate(v) { return v >= 100 ? num(v, 0, 2) : v >= 1 ? num(v, 2, 4) : num(v, 4, 6); }
  function pct(v) { return num(v, 2, 2) + "%"; }
  function pairName(c) { return c.from + " to " + c.to; }
  function toMin(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function fmtMin(m) { var d = Math.floor(m / 1440), r = m % 1440; return String(Math.floor(r / 60)).padStart(2, "0") + ":" + String(r % 60).padStart(2, "0") + (d ? " the next day" : ""); }
  function link(id, text) {
    return '<a href="' + esc(SOURCES[id][3]) + '" target="_blank" rel="noopener noreferrer">' + esc(text || SOURCES[id][0]) + "</a>";
  }
  function cites(ids) { return ids.filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (i) { return link(i, CITE[i]); }).join(", "); }
  function bandFor(usdAmount) { return BANDS.filter(function (b) { return usdAmount >= b.from; }).pop(); }
  var PROV_TEXT = { cited: "Source-cited benchmark", assumption: "Editable institutional assumption", edited: "Your edited input" };
  function provBadge(p) { return '<span class="prov prov-' + p + '">' + PROV_TEXT[p] + "</span>"; }
  // Combined provenance of several inputs: any uncited default makes the figure an assumption.
  function provOf(keys) {
    var ps = keys.map(prov);
    return ps.indexOf("assumption") >= 0 ? "assumption" : ps.indexOf("edited") >= 0 ? "edited" : "cited";
  }

  /* ---------------------------------------------------------------- capital model */

  function capRate(m) {
    if (m === "credit") return { key: "cap.creditRate", label: "credit line rate" };
    if (m === "nostro") return { key: "cap.nostroRate", label: "marginal cost of existing balances" };
    return { key: "cap." + state.profile + ".cof", label: "cost of funds" };
  }
  function heldDays(m, r) {
    if (m === "wallet" && r.id === "coin") return { days: val("cap.prefundDays"), key: "cap.prefundDays", what: "held at the ramp" };
    if (m === "credit" && r.id === "coin") return { days: val("cap.creditDays"), key: "cap.creditDays", what: "drawn at the ramp" };
    if (m === "nostro" && r.id !== "link") return { days: val("cap.prefundDays"), key: "cap.prefundDays", what: r.id === "swift" ? "held at the correspondent" : "held at the ramp" };
    return { days: 0, key: null, what: "held" };
  }
  function workingCapital(c, r, amount, speed, lateForCut) {
    var m = state.model, rt = capRate(m), h = heldDays(m, r);
    var fl = (FLOAT_DAYS[speed] || 0) + (speed === "day" && lateForCut ? 1 : 0);
    var annual = val(rt.key), days = fl + h.days, cost = amount * days / 365 * annual / 100;
    var formula = amountText(amount, c.from) + " × (" + num(fl, 0, 1) + " in-transit float + " + num(h.days, 0, 1) + " " + h.what + ") days ÷ 365 × " + pct(annual) + " " + rt.label + " = " + money(cost, c.from);
    return { cost: cost, days: days, floatDays: fl, held: h.days, rate: annual, rateLabel: rt.label, formula: formula, keys: [rt.key].concat(h.key ? [h.key] : []).concat(fl ? [c.id + "." + r.id + ".speed"] : []) };
  }

  /* ---------------------------------------------------------------- evaluation
     Layer 1 only: every gate is pass or fail. Nothing is weighted or scored. Eligible rails are then
     ordered by modelled all-in cost alone. */

  function evaluate(c, r, amount, ctx) {
    ctx = ctx || state;
    var usdRate = val(c.id + ".usd"), fxRate = val(c.id + ".fx"), usdAmt = amount / usdRate, band = bandFor(usdAmt), u = urgency(ctx.urgency);
    var k = c.id + "." + r.id + ".";
    var spread = val(k + band.id), pctFee = val(k + "pct"), fixed = val(k + "fixed"), speed = val(k + "speed");
    var m = ctx.model, jit = m === "jit" && r.id === "coin";
    var out = { rail: r, corridor: c, amount: amount, band: band, speed: speed, fails: [], notes: [], cost: null };
    var cons = ctx.constraints, submit = toMin(ctx.submit), swiftCut = toMin(val(c.id + ".swiftCut")), rampCut = toMin(val(c.id + ".rampCut"));
    var lateForCut = r.id === "swift" && speed === "day" && submit > swiftCut;
    var timingFailed = false;
    function fail(tag, text) { out.fails.push({ tag: tag, text: text }); }

    if (r.id === "link" && !c.link) {
      fail("No linkage", "The cited sources show no direct instant-payment linkage for " + pairName(c) + ". The linkages they cover from Singapore are PayNow–PromptPay, PayNow–UPI and PayNow–DuitNow.");
    } else {
      if (r.id === "link") {
        if (amount > LINK_CAP) fail("Over daily cap", amountText(amount, c.from) + " is over the SGD 1,000 a day retail cap on " + c.link + " (Dollars and Sense, ABS; the cap for each linkage was not separately verified).");
        else out.notes.push("Within the SGD 1,000 a day retail cap on " + c.link + ", if nothing else has used it today.");
      }
      if (r.id === "coin" && cons.indexOf("licensed") >= 0) {
        if (!c.lic.ok) fail("Issuer not confirmed licensed", c.lic.text);
        else out.notes.push("Licensed issuers: " + c.lic.text);
      }
      var before = out.fails.length;
      if (!speed) fail("No settlement time", "No settlement time is set for this rail, so it cannot be checked against your urgency.");
      else if (u.allows.indexOf(speed) < 0) {
        fail("Too slow", "Settles " + (speed === "t13" ? "T+1 to T+3" : SPEEDS[speed].toLowerCase()) + ", which misses " + u.phrase + "." +
          (r.id === "swift" && speed === "t13" && u.id === "sameday" ? " Same-day SWIFT gpi value is not assumed for " + c.to + ", a currency with onshore restrictions; if your bank offers it, change SWIFT’s settlement time in the assumptions." : ""));
      } else if (r.id === "swift" && speed === "day" && u.id === "sameday" && lateForCut) {
        fail("Missed same-day cut-off", "Submitted at " + ctx.submit + ", after the " + val(c.id + ".swiftCut") + " same-day SWIFT cut-off assumed for " + pairName(c) + ", so value moves to the next business day.");
      } else if (jit && u.id === "minutes" && val("cap.jitHours") > 0) {
        fail("Too slow", "The just-in-time on-ramp waits about " + num(val("cap.jitHours"), 0, 1) + " hours for the fiat funding leg, which misses settlement within minutes.");
      } else {
        out.notes.push("Settlement (" + SPEEDS[speed].toLowerCase() + ") meets " + u.phrase + "." +
          (r.id === "swift" && speed === "day" ? " Same-day value assumes SWIFT gpi on a major pair, submitted before the " + val(c.id + ".swiftCut") + " cut-off (editable assumption; " + GAP.toLowerCase() + ")." : ""));
      }
      timingFailed = out.fails.length > before;
      if (cons.indexOf("cutoff") >= 0 && speed) {
        if (r.id === "swift" && timingFailed) {
          out.notes.push("Cut-off filter: see the settlement-time reason above.");
        } else if (r.id === "swift") {
          if (speed !== "day") fail("Misses cut-off", "SWIFT on " + pairName(c) + " is set to " + SPEEDS[speed] + ", so funds cannot reach the beneficiary before today’s local cut-off.");
          else if (lateForCut) fail("Misses cut-off", "Submitted at " + ctx.submit + ", after the " + val(c.id + ".swiftCut") + " same-day SWIFT cut-off, so funds land next business day.");
          else out.notes.push("Submitted before the " + val(c.id + ".swiftCut") + " same-day cut-off, so funds should land today (editable assumption).");
        } else if (r.id === "coin") {
          var done = submit + (jit ? Math.round(val("cap.jitHours") * 60) : 0) + 5;
          if (done > rampCut) fail("Misses cut-off", "Fiat credit at the off-ramp would finish around " + fmtMin(done) + (jit ? ", after the JIT funding leg," : "") + " which is after the " + val(c.id + ".rampCut") + " off-ramp cut-off (editable assumption; " + GAP.toLowerCase() + ").");
          else out.notes.push("Fiat credit by about " + fmtMin(done) + ", before the " + val(c.id + ".rampCut") + " off-ramp cut-off (editable assumption).");
        } else out.notes.push("Instant 24/7, so no cut-off applies.");
      }
      if (cons.indexOf("weekend") >= 0) {
        if (r.id === "swift") fail("No weekend settlement", "Correspondent banking settles on the business days of the banks involved, so weekend and public-holiday settlement is not available.");
        else if (r.id === "coin" && (m === "jit" || m === "credit")) fail("No weekend settlement", "The " + model(m).name.toLowerCase() + " model needs a bank funding leg (" + (m === "jit" ? "a fiat transfer into the on-ramp" : "a credit drawdown") + ") that runs in bank hours. Switch to a prefunded wallet or existing balances to settle at weekends.");
        else if (r.id === "coin") out.notes.push("On-chain settlement runs 24/7 from a balance already held. Whether the beneficiary’s off-ramp credits fiat at weekends is " + GAP.toLowerCase() + ", so confirm it or pay out in tokens.");
        else out.notes.push("Runs 24/7, including weekends.");
      }
    }
    out.pass = !out.fails.length;

    if (spread !== null && pctFee !== null && fixed !== null) {
      var ccyFee = r.feeCcy(c), fixedSend = ccyFee === "USD" ? fixed * usdRate : fixed;
      var jitBps = jit ? val("cap.jitBps") : 0;
      var s = amount * spread / 1e4, j = amount * jitBps / 1e4, p = amount * pctFee / 1e4;
      var tx = s + j + p + fixedSend;
      var wc = workingCapital(c, r, amount, speed, lateForCut);
      var total = tx + wc.cost;
      var costKeys = [k + band.id, k + "pct", k + "fixed"].concat(ccyFee === "USD" && c.from !== "USD" ? [c.id + ".usd"] : []).concat(jit ? ["cap.jitBps"] : []);
      out.cost = {
        spreadBps: spread, spreadAmt: s, jitBps: jitBps, jitAmt: j, pctBps: pctFee, pctAmt: p,
        fixedOrig: fixed, fixedCcy: ccyFee, fixedAmt: fixedSend, fixedBps: fixedSend / amount * 1e4, usdRate: usdRate,
        tx: tx, txBps: tx / amount * 1e4, wc: wc, total: total, totalBps: total / amount * 1e4,
        receive: Math.max(0, amount - tx) * fxRate, fxRate: fxRate,
        monthly: total * val("cap." + ctx.profile + ".freq"), freq: val("cap." + ctx.profile + ".freq"),
        prov: {
          spread: prov(k + band.id), pct: prov(k + "pct"), fixed: provOf([k + "fixed"].concat(ccyFee === "USD" && c.from !== "USD" ? [c.id + ".usd"] : [])),
          jit: prov("cap.jitBps"), wc: provOf(wc.keys), fx: prov(c.id + ".fx"),
          total: provOf(costKeys.concat(wc.keys))
        },
        keys: costKeys.concat(wc.keys)
      };
    }
    // The stablecoin working range is institutional, so a retail figure is a stand-in until replaced.
    out.standIn = r.id === "coin" && band.id === "b1" && !isEdited(k + "b1");
    out.edited = [band.id, "pct", "fixed", "speed"].some(function (f) { return isEdited(k + f); });
    return out;
  }

  var HOURS = {
    swift: "Bank business days. Same-day cut-off is an editable assumption; " + GAP.toLowerCase() + ", so ask your bank.",
    link: "24 hours a day, 7 days a week. No cut-off.",
    coin: "On-chain transfers run 24/7/365. Off-ramp fiat cut-off is an editable assumption; " + GAP.toLowerCase() + "."
  };
  function tradeOffs(c, r) {
    if (r.id === "swift") return ["Not subject to the instant linkages’ SGD 1,000 cap, but intermediary banks may deduct further charges.", "The size of intermediary deductions is " + GAP.toLowerCase() + ". Add it to the fixed fee if you know it.", "Multi-hop intra-Asia B2B payments can take 2 to 5 days.", "The fixed fee is set in USD and converted to " + c.from + " at your editable USD rate."];
    if (r.id === "link") return c.link
      ? ["The SGD 1,000 a day retail cap rules out institutional tickets unless wholesale linkages arrive, for example through Project Nexus.", "The bank’s FX spread still applies even when the transfer fee is waived.", "Merchant QR payments price differently: HitPay discloses about 1.0% FX markup plus a merchant fee."]
      : ["There is no direct linkage to price, so use one of the other rails or a fintech transfer operator.", "The linkages that do exist carry a SGD 1,000 a day retail cap, so they suit small personal transfers rather than institutional tickets."];
    return ["BIS Working Paper 1385 finds that liquidity between US dollar stablecoins and non-US currencies is generally very thin, which can widen the spread.", "The on-chain fee is negligible, but BIS notes that conversion, trading and withdrawal fees at the on-ramp and off-ramp can add substantially to the total.", c.token];
  }
  function railName(c, r) { return r.id === "link" && c.link ? c.link + " linkage" : r.name; }
  // Sentence form: "the regulated stablecoin corridor", "the PayNow–UPI linkage", "SWIFT correspondent banking".
  function railIn(c, r) { return r.id === "swift" ? r.name : "the " + (r.id === "link" && c.link ? c.link + " linkage" : r.name.charAt(0).toLowerCase() + r.name.slice(1)); }
  function railStart(c, r) { var n = railIn(c, r); return n.charAt(0).toUpperCase() + n.slice(1); }

  function evaluateAll() {
    var c = corridor(state.corridor);
    return RAILS.map(function (r) { return evaluate(c, r, state.amount); });
  }
  function ranked(results) {
    return results.filter(function (x) { return x.pass && x.cost && !x.standIn; }).sort(function (a, b) { return a.cost.total - b.cost.total; });
  }

  /* ---------------------------------------------------------------- rendering */

  function contextLine(c) {
    var u = urgency(state.urgency), p = profile(state.profile), m = model(state.model);
    return amountText(state.amount, c.from) + " to " + c.to + ", " + p.name + ", " + m.name.toLowerCase() + ", " + u.phrase;
  }
  function verdictHtml(c, results) {
    var lead = esc(contextLine(c)) + ": ";
    var pass = results.filter(function (x) { return x.pass; });
    if (!pass.length) return lead + "no rail passes every hard filter. Open “Disqualified rails” to see exactly why each was ruled out.";
    lead += pass.length + " of 3 rails " + (pass.length === 1 ? "passes" : "pass") + " every hard filter. ";
    var order = ranked(results), standIn = pass.filter(function (x) { return x.standIn; })[0];
    if (!order.length) return lead + (standIn ? "The stablecoin working range covers institutional tickets only, so there is no reliable cost for this size." : "None has a complete set of cost inputs.");
    var a = order[0], b = order[1], pa = a.cost.prov.total, basis;
    var fig = money(a.cost.total, c.from) + " (" + bps(a.cost.totalBps) + ", including " + money(a.cost.wc.cost, c.from) + " working capital)";
    var s;
    if (!b) s = "Only " + railIn(c, a.rail) + " has a complete modelled cost: " + fig + ".";
    else if (Math.abs(a.cost.total - b.cost.total) < 0.005) s = railStart(c, a.rail) + " and " + railIn(c, b.rail) + " tie on modelled cost at " + fig + ".";
    else s = railStart(c, a.rail) + " shows the lowest modelled all-in cost of the " + order.length + " eligible rails with a complete cost, " + fig + ", against " + money(b.cost.total, c.from) + " (" + bps(b.cost.totalBps) + ") for " + railIn(c, b.rail) + ".";
    if (pa === "assumption") {
      var uncited = a.cost.keys.concat(b ? b.cost.keys : []).filter(function (k2, i, arr) { return arr.indexOf(k2) === i && prov(k2) === "assumption"; }).map(function (k2) { return REG[k2].label.replace(/^[^:]+: /, ""); });
      basis = provBadge("assumption") + " This ranking rests on uncited default assumptions (" + esc(uncited.slice(0, 4).join("; ") + (uncited.length > 4 ? "; and " + (uncited.length - 4) + " more" : "")) + "). It is not a quote or a lowest-cost finding: replace them with your own quotes before relying on it.";
    } else if (pa === "edited") basis = provBadge("edited") + " Based on your edited inputs and source-cited benchmarks. Still indicative, not a quote.";
    else basis = provBadge("cited") + " Based on source-cited benchmarks only. Still indicative, not a quote.";
    if (standIn) s += " The stablecoin corridor is left out of this ordering because its working range covers institutional tickets only.";
    return lead + esc(s) + ' <span class="verdict-basis">' + basis + "</span>";
  }

  function statusBadge(x) { return x.pass ? '<span class="badge badge-live">Passes all hard filters</span>' : '<span class="badge badge-adverse">' + esc(x.fails[0].tag) + "</span>"; }

  function renderEligibility(c, results) {
    $("eligibility").innerHTML = results.map(function (x) {
      var lines = x.pass ? x.notes : x.fails.map(function (f) { return f.text; });
      return '<li><div class="elig-head"><strong>' + esc(railName(c, x.rail)) + "</strong>" + statusBadge(x) + "</div><p>" + esc(lines.join(" ")) + "</p></li>";
    }).join("");
    var out = results.filter(function (x) { return !x.pass; });
    $("disq-count").textContent = out.length ? "Disqualified rails (" + out.length + "): why each was ruled out" : "Disqualified rails (none)";
    $("disq-list").innerHTML = out.length ? out.map(function (x) {
      var k = x.cost;
      return '<li><strong>' + esc(railName(c, x.rail)) + "</strong><ul>" + x.fails.map(function (f) { return "<li><span class=\"disq-tag\">" + esc(f.tag) + ":</span> " + esc(f.text) + "</li>"; }).join("") + "</ul>" +
        '<p class="hint">' + (k ? "Indicative cost if the filters were relaxed: " + esc(money(k.total, c.from) + " (" + bps(k.totalBps) + ")") + ". Not ranked." : "No cost: " + (x.rail.id === "link" && !c.link ? "no linkage to price." : "fill in every assumption for this rail.")) + "</p></li>";
    }).join("") : '<li class="hint">Every rail passes the active hard filters.</li>';
  }

  function line(label, value, sub, p) {
    return '<div><dt>' + esc(label) + (p ? " " + provBadge(p) : "") + '</dt><dd class="n">' + esc(value) + (sub ? '<span class="cell-sub">' + esc(sub) + "</span>" : "") + "</dd></div>";
  }
  function costLines(c, k, x) {
    var s = line("FX spread", money(k.spreadAmt, c.from), bps(k.spreadBps) + ", " + x.band.name.toLowerCase() + " band", k.prov.spread);
    if (k.jitBps) s += line("JIT on-ramp add-on", money(k.jitAmt, c.from), bps(k.jitBps), k.prov.jit);
    if (k.pctBps) s += line("Ramp or percentage fee", money(k.pctAmt, c.from), bps(k.pctBps), k.prov.pct);
    s += line(x.rail.id === "coin" ? "Network fee" : x.rail.id === "link" ? "Transfer fee" : "Fixed wire fee", money(k.fixedAmt, c.from),
      k.fixedCcy !== c.from ? money(k.fixedOrig, k.fixedCcy) + " at 1 USD = " + rate(k.usdRate) + " " + c.from : bps(k.fixedBps), k.prov.fixed);
    s += line("Transaction cost", money(k.tx, c.from), bps(k.txBps));
    s += line("Working-capital cost", money(k.wc.cost, c.from), model(state.model).short + ", " + num(k.wc.days, 0, 1) + " days at " + pct(k.wc.rate), k.prov.wc);
    return s;
  }

  function renderCards(c, results) {
    var openIds = [].map.call(document.querySelectorAll(".rail-card details[open]"), function (d) { return d.dataset.rail; });
    var order = ranked(results), elig = results.filter(function (x) { return x.pass; });
    $("cards-note").textContent = elig.length === results.length ? "All three rails pass the hard filters." : elig.length ? (results.length - elig.length) + " disqualified rail" + (results.length - elig.length === 1 ? " is" : "s are") + " listed under “Disqualified rails” with the reasons." : "No rail passes the hard filters.";
    $("cards").innerHTML = elig.map(function (x) {
      var r = x.rail, k = x.cost, pos = order.indexOf(x), cost;
      if (k) {
        cost = '<p class="rail-total">' + esc(money(k.total, c.from)) + '</p><p class="rail-amount">' + esc(bps(k.totalBps)) + " all-in, modelled" + (pos >= 0 && order.length > 1 ? " · " + (pos + 1) + " of " + order.length + " by cost" : "") + "</p>" +
          '<p class="rail-basis">' + provBadge(k.prov.total) + "</p>";
      } else cost = '<p class="rail-total is-empty">No cost to show</p><p class="rail-amount">Fill in every assumption for this rail</p>';
      var flags = [];
      if (x.standIn) flags.push("No retail figure is available. This uses the top of the institutional working range, so actual cost may be higher.");
      if (x.edited) flags.push("Includes your edits.");
      return '<article class="card rail-card"><h3>' + esc(railName(c, r)) + '</h3><p class="rail-sub">' +
        esc(r.id === "swift" ? "Bank wire through correspondents" : r.id === "link" ? "Retail instant payment linkage" : "Institutional on-chain settlement") + "</p>" + statusBadge(x) + cost +
        (flags.length ? '<p class="rail-flag">' + esc(flags.join(" ")) + "</p>" : "") +
        (k ? '<dl class="facts">' + costLines(c, k, x) + "</dl>" +
          '<p class="wc-formula"><span class="field-label">Working-capital formula</span>' + esc(k.wc.formula) + "</p>" +
          '<dl class="facts">' + line("Receive estimate", money(k.receive, c.to), "at 1 " + c.from + " = " + rate(k.fxRate) + " " + c.to + ", after transaction cost", k.prov.fx) +
          line("Monthly at " + num(k.freq, 0, 1) + " payments", money(k.monthly, c.from), profile(state.profile).name, prov("cap." + state.profile + ".freq")) + "</dl>" : "") +
        '<dl class="facts facts-text"><div><dt>Settlement time</dt><dd>' + esc(x.speed ? SPEEDS[x.speed] : GAP) + "</dd></div><div><dt>Hours and cut-offs</dt><dd>" + esc(HOURS[r.id]) + "</dd></div><div><dt>Main trade-off</dt><dd>" + esc(tradeOffs(c, r)[0]) + "</dd></div></dl>" +
        '<details data-rail="' + r.id + '"' + (openIds.indexOf(r.id) >= 0 ? " open" : "") + "><summary>More on liquidity and operations</summary><ul>" + tradeOffs(c, r).slice(1).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><p class="cite">Sources: ' + cites(r.src.concat(r.id === "coin" ? c.tokenSrc : [])) + "</p></details></article>";
    }).join("");
  }

  function renderBreakdown(c, results) {
    function two(a, b) { return '<span class="cell-main">' + esc(a) + '</span><span class="cell-sub">' + esc(b) + "</span>"; }
    function row(label, fn, cls) {
      return "<tr" + (cls ? ' class="' + cls + '"' : "") + '><th scope="row">' + esc(label) + "</th>" + results.map(function (x) { return '<td class="num' + (x.pass ? "" : " is-out") + '">' + (x.cost ? fn(x.cost, x) : "–") + "</td>"; }).join("") + "</tr>";
    }
    $("breakdown-head").innerHTML = '<tr><th scope="col">' + esc(amountText(state.amount, c.from) + ", " + pairName(c)) + "</th>" + results.map(function (x) { return '<th scope="col" class="num">' + esc(x.rail.short) + (x.pass ? "" : '<span class="cell-sub">Disqualified, indicative only</span>') + "</th>"; }).join("") + "</tr>";
    $("breakdown").innerHTML =
      "<tr><th scope=\"row\">Hard filters</th>" + results.map(function (x) { return '<td class="num">' + statusBadge(x) + "</td>"; }).join("") + "</tr>" +
      row("FX spread", function (k) { return two(money(k.spreadAmt, c.from), bps(k.spreadBps)); }) +
      row("JIT on-ramp add-on", function (k) { return k.jitBps ? two(money(k.jitAmt, c.from), bps(k.jitBps)) : two(money(0, c.from), "Not applicable"); }) +
      row("Ramp or percentage fee", function (k, x) { return x.rail.id === "coin" && k.pctBps === 0 ? two("Included", "in the spread range") : two(money(k.pctAmt, c.from), bps(k.pctBps)); }) +
      row("Fixed wire, transfer or network fee", function (k) { return two(money(k.fixedAmt, c.from), k.fixedCcy !== c.from ? money(k.fixedOrig, k.fixedCcy) + " at " + rate(k.usdRate) : bps(k.fixedBps)); }) +
      row("Transaction cost", function (k) { return two(money(k.tx, c.from), bps(k.txBps)); }) +
      row("Working-capital cost (" + model(state.model).short + ")", function (k) { return two(money(k.wc.cost, c.from), num(k.wc.floatDays, 0, 1) + " float + " + num(k.wc.held, 0, 1) + " held days × " + pct(k.wc.rate)); }) +
      row("All-in cost", function (k) { return two(money(k.total, c.from), bps(k.totalBps)); }, "total-row") +
      row("Receive estimate", function (k) { return two(money(k.receive, c.to), "at " + rate(k.fxRate) + " " + c.to + " per " + c.from); }) +
      row("Monthly at profile frequency", function (k) { return two(money(k.monthly, c.from), num(k.freq, 0, 1) + " payments"); }) +
      row("Basis", function (k) { return provBadge(k.prov.total); });
    $("wc-formulas").innerHTML = results.filter(function (x) { return x.cost; }).map(function (x) {
      return "<li><strong>" + esc(x.rail.short) + (x.pass ? "" : " (disqualified)") + ":</strong> " + esc(x.cost.wc.formula) + "</li>";
    }).join("");
  }

  function niceStep(max, n) {
    var raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  var chartResults = [];
  function renderChart(c, results) {
    var host = $("chart"), rows = results.filter(function (x) { return x.pass && x.cost; });
    chartResults = rows;
    if (!rows.length) { host.innerHTML = '<p class="hint">No eligible rail with a complete cost to plot.</p>'; return; }
    var W = Math.max(260, host.clientWidth || 640), rowH = 66, top = 4, H = top + rowH * rows.length + 26;
    var labels = rows.map(function (x) { return bps(x.cost.totalBps) + " · " + money(x.cost.total, c.from); });
    var right = Math.max.apply(null, labels.map(function (l) { return l.length; })) * 7.6 + 16;
    var max = Math.max.apply(null, rows.map(function (x) { return x.cost.totalBps; })) || 1;
    var plot = Math.max(60, W - right), step = niceStep(max, W < 520 ? 2 : 5), end = max;
    function X(v) { return v / end * plot; }
    var s = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="Modelled all-in cost of eligible rails, in basis points and ' + c.from + '">';
    for (var t = 0; t <= end * 1.0001; t += step) {
      s += '<line class="' + (t ? "grid" : "base") + '" x1="' + (X(t) + 0.5) + '" x2="' + (X(t) + 0.5) + '" y1="' + top + '" y2="' + (top + rowH * rows.length) + '"/>' +
        '<text x="' + X(t) + '" y="' + (H - 8) + '" text-anchor="' + (t ? "middle" : "start") + '">' + num(t, 0, 2) + (t ? "" : " bps") + "</text>";
    }
    rows.forEach(function (x, i) {
      var y = top + i * rowH, by = y + 28, h = 20, k = x.cost;
      var parts = [["spread", k.spreadBps + k.jitBps], ["fees", k.pctBps + k.fixedBps], ["wc", k.wc.cost / state.amount * 1e4]], at = 0;
      var status = x.standIn ? "institutional pricing only" : PROV_TEXT[k.prov.total].toLowerCase();
      s += '<g class="bar" data-i="' + i + '" tabindex="0" role="img" aria-label="' + esc(railName(c, x.rail) + ": " + labels[i] + ", " + status) + '"><rect class="hit" x="0" y="' + (y + 2) + '" width="' + W + '" height="' + (rowH - 8) + '"/>' +
        '<text class="bar-label" x="6" y="' + (y + 19) + '">' + esc(x.rail.short) + '<tspan class="bar-status" dx="8">' + esc(status) + "</tspan></text>";
      parts.forEach(function (p, j) {
        var w = X(p[1]);
        if (w > 0.2) { s += seg(p[0], at + (at ? 1 : 0), by, Math.max(1, w - (at ? 1 : 0)), h, j === parts.length - 1 || !parts.slice(j + 1).some(function (q) { return X(q[1]) > 0.2; })); at += w; }
      });
      s += '<text class="bar-value" x="' + (X(k.totalBps) + 8) + '" y="' + (by + 15) + '">' + esc(labels[i]) + "</text></g>";
    });
    host.innerHTML = s + "</svg>";
  }
  function seg(cls, x, y, w, h, round) {
    var q = round ? Math.min(4, w) : 0;
    return '<path class="' + cls + '" d="M' + x + " " + y + "h" + (w - q) + "q" + q + " 0 " + q + " " + q + "v" + (h - 2 * q) + "q0 " + q + " " + -q + " " + q + "h" + -(w - q) + 'z"/>';
  }

  var tip = $("tooltip");
  function showTip(g, x, y) {
    var r = chartResults[+g.dataset.i], k = r && r.cost, c = corridor(state.corridor);
    if (!k) { tip.hidden = true; return; }
    tip.innerHTML = "<strong>" + esc(money(k.total, c.from) + ", " + bps(k.totalBps)) + "</strong>" + esc(railName(c, r.rail)) +
      "<br>FX spread" + (k.jitBps ? " and JIT add-on" : "") + ": " + esc(money(k.spreadAmt + k.jitAmt, c.from)) + "<br>Fees: " + esc(money(k.pctAmt + k.fixedAmt, c.from)) + "<br>Working capital: " + esc(money(k.wc.cost, c.from));
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 14, window.innerWidth - tip.offsetWidth - 8)) + "px";
    tip.style.top = (y + 16 + tip.offsetHeight > window.innerHeight ? y - tip.offsetHeight - 12 : y + 16) + "px";
  }

  function renderInputsSummary(c) {
    var p = profile(state.profile), usdRate = val(c.id + ".usd");
    var usdAmt = state.amount === null ? null : state.amount / usdRate;
    // Amount hint: currency, USD equivalent and the profile band (a note, not a filter).
    if (usdAmt !== null) {
      var inBand = usdAmt >= p.band[0] && (p.band[1] === null || usdAmt <= p.band[1]);
      $("amount-hint").textContent = "In " + c.from + " (" + CCY_NAMES[c.from] + "), the sending currency. About " + money(usdAmt, "USD") + (c.from === "USD" ? "" : " at 1 USD = " + rate(usdRate) + " " + c.from) + ". " +
        p.name + " band: " + bandText(p) + (inBand ? "." : ". This ticket is outside it; results are still shown.");
    }
    var fx = val(c.id + ".fx");
    $("fx-pair").textContent = "1 " + c.from + " =";
    $("fx-to").textContent = c.to;
    $("usd-to").textContent = c.from;
    $("fx-rate").dataset.key = c.id + ".fx"; $("fx-usd").dataset.key = c.id + ".usd";
    if (document.activeElement !== $("fx-rate")) $("fx-rate").value = fx;
    if (document.activeElement !== $("fx-usd")) $("fx-usd").value = usdRate;
    $("fx-usd").disabled = c.from === "USD";
    $("fx-usd-row").hidden = c.from === "USD";
    $("fx-hint").textContent = (state.amount !== null ? "Gross receive estimate before costs: " + money(state.amount * fx, c.to) + ". " : "") +
      (c.from === "USD" ? "USD-denominated fees need no conversion on this corridor." : "USD-denominated fixed fees (such as the SWIFT wire fee) convert to " + c.from + " at the USD rate.");
    $("profile-hint").textContent = p.name + ": " + p.use + ". Default ticket " + amountText(p.ticket[c.from], c.from) + ", band " + bandText(p) + ", " + num(val("cap." + p.id + ".freq"), 0, 1) + " payments a month, " + pct(val("cap." + p.id + ".cof")) + " cost of funds. All editable assumptions.";
    $("model-hint").textContent = model(state.model).about;
    $("print-inputs").innerHTML = printSummary(c);
  }
  function bandText(p) { return money(p.band[0], "USD").replace(".00", "") + (p.band[1] ? "–" + num(p.band[1], 0, 0) : "+") + " equivalent"; }
  function constraintText() { return state.constraints.length ? state.constraints.map(function (id) { return CONSTRAINTS.filter(function (x) { return x.id === id; })[0].name; }).join(", ") : "None"; }
  function printSummary(c) {
    var rows = [
      ["Profile", profile(state.profile).name + " (" + profile(state.profile).use + ")"],
      ["Ticket", state.amount === null ? "Not set" : amountText(state.amount, c.from)],
      ["Corridor and FX", pairName(c) + ", 1 " + c.from + " = " + rate(val(c.id + ".fx")) + " " + c.to + (c.from === "USD" ? "" : "; 1 USD = " + rate(val(c.id + ".usd")) + " " + c.from) + " (indicative editable assumptions)"],
      ["Prefunding model", model(state.model).name + ". " + model(state.model).about],
      ["Capital assumptions", "Cost of funds " + pct(val("cap." + state.profile + ".cof")) + "; days held " + num(val("cap.prefundDays"), 0, 1) + "; JIT add-on " + bps(val("cap.jitBps")) + " and " + num(val("cap.jitHours"), 0, 1) + " h; credit line " + pct(val("cap.creditRate")) + " for " + num(val("cap.creditDays"), 0, 1) + " days; existing balances " + pct(val("cap.nostroRate"))],
      ["Urgency and timing", urgency(state.urgency).name + "; submitted " + state.submit + "; SWIFT same-day cut-off " + val(c.id + ".swiftCut") + "; off-ramp cut-off " + val(c.id + ".rampCut")],
      ["Hard filters", constraintText()],
      ["Edited values", Object.keys(edits).length ? Object.keys(edits).length + " (shown as “Your edited input”)" : "None: every figure is a source-cited benchmark or an editable institutional assumption"]
    ];
    return "<h2>Inputs and assumptions in this brief</h2><dl>" + rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
  }

  function syncControls() {
    [].forEach.call($("profile").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.profile === state.profile)); });
    [].forEach.call($("prefund").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.model === state.model)); });
    [].forEach.call($("urgency").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.urgency === state.urgency)); });
    [].forEach.call(document.querySelectorAll("#constraints input"), function (el) { el.checked = on(el.value); });
    if (document.activeElement !== $("submit")) $("submit").value = state.submit;
    $("corridor").value = state.corridor;
  }

  function renderResults() {
    var c = corridor(state.corridor), ok = state.amount !== null;
    $("results").hidden = !ok;
    $("amount").setAttribute("aria-invalid", String(!ok));
    $("amount-error").hidden = ok;
    syncControls();
    renderInputsSummary(c);
    if (!ok) {
      $("verdict").textContent = "Enter a ticket size to compare the rails.";
      $("eligibility").innerHTML = "";
      return null;
    }
    var results = evaluateAll();
    $("verdict").innerHTML = verdictHtml(c, results);
    renderEligibility(c, results);
    renderCards(c, results);
    renderBreakdown(c, results);
    renderChart(c, results);
    markEdits();
    // Keep the address bar in step only when the page was opened from a shared link, so a reload shows the same view.
    if (sharedView) U.syncUrlState(urlState());
    return results;
  }

  /* ---------------------------------------------------------------- assumptions editor */

  function inputHtml(key, label, extra) {
    var v = val(key), d = REG[key];
    if (d.kind === "time") return '<input type="time" data-key="' + esc(key) + '" value="' + esc(v) + '" aria-label="' + esc(label) + '"' + (extra || "") + ">";
    return '<input type="number" inputmode="decimal" min="0" step="any" data-key="' + esc(key) + '" value="' + (v === null ? "" : v) + '" placeholder="None" aria-label="' + esc(label) + '"' + (extra || "") + ">";
  }
  function renderAssumptions() {
    var c = corridor(state.corridor);
    $("assume-corridor").value = c.id;
    $("assume-head").innerHTML = '<tr><th scope="col">Rail</th>' + BANDS.map(function (b) { return '<th scope="col" class="num" data-band="' + b.id + '">' + b.name + " spread<small>bps, " + b.label + "</small></th>"; }).join("") +
      '<th scope="col" class="num">Ramp or % fee<small>bps</small></th><th scope="col" class="num">Fixed fee<small>in fee currency</small></th><th scope="col">Settlement time</th></tr>';
    $("assume").innerHTML = RAILS.map(function (r) {
      var k = c.id + "." + r.id + ".", ccy = r.feeCcy(c);
      function cell(f, label) {
        return '<td class="num" data-label="' + esc(label) + '"' + (f[0] === "b" ? ' data-band="' + f + '"' : "") + ">" + inputHtml(k + f, r.name + ", " + label) + provBadge(prov(k + f)) + "</td>";
      }
      var sp = val(k + "speed");
      return '<tr><th scope="row">' + esc(r.name) + "<small>" + esc(r.id === "link" && !c.link ? "No direct linkage for this corridor. Anything you enter is shown as indicative only." : r.range) + " " + cites(r.src) + "</small></th>" +
        BANDS.map(function (b) { return cell(b.id, b.name + " spread, bps"); }).join("") + cell("pct", "Ramp or % fee, bps") + cell("fixed", "Fixed fee, " + ccy) +
        '<td data-label="Settlement time"><select data-key="' + esc(k + "speed") + '" aria-label="' + esc(r.name) + ', settlement time"><option value="">' + GAP + "</option>" +
        Object.keys(SPEEDS).map(function (s) { return '<option value="' + s + '"' + (s === sp ? " selected" : "") + ">" + SPEEDS[s] + "</option>"; }).join("") + "</select>" + provBadge(prov(k + "speed")) + "</td></tr>";
    }).join("");
    var p = profile(state.profile);
    var capFields = [
      ["cap." + p.id + ".cof", "Annual cost of funds, % (" + p.name + ")", "Wallet and JIT models"],
      ["cap." + p.id + ".freq", "Payments a month (" + p.name + ")", "Monthly cost line"],
      ["cap.prefundDays", "Days held prefunded", "Wallet and existing-balances models"],
      ["cap.jitBps", "JIT on-ramp spread add-on, bps", "JIT model, stablecoin rail"],
      ["cap.jitHours", "JIT funding leg, hours", "JIT model: slower execution"],
      ["cap.creditRate", "Credit line annual rate, %", "Credit line model"],
      ["cap.creditDays", "Days drawn at the ramp", "Credit line model, stablecoin rail"],
      ["cap.nostroRate", "Marginal cost of existing balances, %", "Existing-balances model"],
      [c.id + ".swiftCut", "SWIFT same-day cut-off, " + c.from + " sender local time", "Same-day urgency and cut-off filter"],
      [c.id + ".rampCut", "Off-ramp fiat cut-off, " + c.to + " beneficiary local time", "Cut-off filter, stablecoin rail"]
    ];
    $("cap-grid").innerHTML = capFields.map(function (f) {
      return '<div class="cap-field"><label>' + esc(f[1]) + inputHtml(f[0], f[1]) + '</label><span class="hint">' + esc(f[2]) + "</span>" + provBadge(prov(f[0])) + "</div>";
    }).join("");
    markEdits();
  }
  function markEdits() {
    var n = Object.keys(edits).length, band = state.amount === null ? null : bandFor(state.amount / val(state.corridor + ".usd")).id;
    [].forEach.call(document.querySelectorAll("[data-key]"), function (el) { el.classList.toggle("is-edited", isEdited(el.dataset.key)); });
    [].forEach.call(document.querySelectorAll("#assume-table [data-band]"), function (el) { el.classList.toggle("in-use", el.dataset.band === band); });
    $("edit-count").textContent = n ? n + (n === 1 ? " value" : " values") + " edited" + (sharedView && !savedSinceShare ? " (from the shared link)" : ", saved in this browser and included in share links") : "All values are at their defaults";
    $("reset").disabled = !n;
  }

  /* ---------------------------------------------------------------- interaction log */

  function log(type, detail) {
    var v = load(LOG_KEY), entries = Array.isArray(v) ? v : [];
    entries.push({ at: new Date().toISOString(), type: type, detail: detail });
    save(LOG_KEY, entries.slice(-200));
    renderLog();
  }
  function renderLog() {
    if (!$("log").open) return;
    var v = load(LOG_KEY), entries = Array.isArray(v) ? v : [];
    $("log-count").textContent = entries.length ? entries.length + (entries.length === 1 ? " entry" : " entries") + ". Latest 20:" : "Nothing recorded.";
    $("log-list").innerHTML = entries.slice(-20).reverse().map(function (e) {
      return "<li>" + esc(String(e && e.at).slice(0, 19).replace("T", " ")) + " UTC, " + esc(e && e.type) + ": " + esc(e && e.detail) + "</li>";
    }).join("");
    $("log-clear").hidden = !entries.length;
  }
  var lastLogged = "", logTimer;
  function logResults(results) {
    clearTimeout(logTimer);
    if (!results) return;
    logTimer = setTimeout(function () {
      var c = corridor(state.corridor), ctx = pairName(c) + ", " + amountText(state.amount, c.from) + ", " + state.profile + ", " + state.model + ", " + state.urgency + (state.constraints.length ? ", " + state.constraints.join("+") : "");
      var pass = results.filter(function (x) { return x.pass; }).map(function (x) { return x.rail.short; });
      var fail = results.filter(function (x) { return !x.pass; }).map(function (x) { return x.rail.short + " (" + x.fails.map(function (f) { return f.tag.toLowerCase(); }).join(", ") + ")"; });
      var key = ctx + pass + fail;
      if (key === lastLogged) return;
      lastLogged = key;
      if (pass.length) log("shown", ctx + ": " + pass.join("; "));
      if (fail.length) log("filtered", ctx + ": " + fail.join("; "));
    }, 600);
  }
  function update() { logResults(renderResults()); }

  /* ---------------------------------------------------------------- CSV, print, share */

  function flagsFor(x) {
    if (!x.cost) return "";
    var keys = x.cost.keys.concat([x.corridor.id + ".fx"]).filter(function (k, i, a) { return a.indexOf(k) === i; });
    return keys.map(function (k) { return REG[k].label + ": " + PROV_TEXT[prov(k)]; }).join("; ");
  }
  function exportCsv() {
    var cur = corridor(state.corridor);
    var curUsd = state.amount / val(cur.id + ".usd");
    var rows = [];
    CORRIDORS.forEach(function (c) {
      var same = c.from === cur.from, amt = same ? state.amount : Math.round(curUsd * val(c.id + ".usd") * 100) / 100;
      var res = RAILS.map(function (r) { return evaluate(c, r, amt); }), order = ranked(res);
      res.forEach(function (x) {
        var k = x.cost;
        rows.push([AS_OF, profile(state.profile).name, model(state.model).name, c.id, c.from, c.to, val(c.id + ".fx"), c.from === "USD" ? 1 : val(c.id + ".usd"),
          amt, Math.round(amt / val(c.id + ".usd") * 100) / 100, c.id === cur.id ? "Entered" : same ? "Entered (same send currency)" : "Converted from the entered ticket via USD equivalent",
          urgency(state.urgency).name, state.submit, constraintText(), val(c.id + ".swiftCut"), val(c.id + ".rampCut"),
          railName(c, x.rail), x.pass ? "Eligible" : "Disqualified", x.fails.map(function (f) { return f.tag + ": " + f.text; }).join(" | "), x.notes.join(" | "),
          x.speed ? SPEEDS[x.speed] : GAP,
          k ? k.spreadBps : "", k ? r2(k.spreadAmt) : "", k ? k.jitBps : "", k ? r2(k.jitAmt) : "", k ? k.pctBps : "", k ? r2(k.pctAmt) : "",
          k ? k.fixedCcy + " " + k.fixedOrig : "", k ? r2(k.fixedAmt) : "", k ? r2(k.tx) : "",
          k ? k.wc.rateLabel + " " + k.wc.rate + "%" : "", k ? k.wc.floatDays : "", k ? k.wc.held : "", k ? k.wc.formula : "", k ? r2(k.wc.cost) : "",
          k ? r2(k.total) : "", k ? Math.round(k.totalBps * 10) / 10 : "", k ? r2(k.receive) : "", k ? r2(k.monthly) : "",
          order.indexOf(x) >= 0 ? order.indexOf(x) + 1 : "", k ? PROV_TEXT[k.prov.total] : "", flagsFor(x)]);
      });
    });
    var headers = ["As of", "Profile", "Prefunding model", "Corridor", "Send currency", "Receive currency", "FX rate (1 send = x receive, indicative assumption)", "USD rate (1 USD = x send, indicative assumption)",
      "Amount (send currency)", "Amount (USD equivalent)", "Amount basis", "Urgency", "Submission time", "Hard filters active", "SWIFT same-day cut-off", "Off-ramp cut-off",
      "Rail", "Eligibility", "Disqualification reasons", "Eligibility notes", "Settlement time",
      "FX spread (bps)", "FX spread (send ccy)", "JIT add-on (bps)", "JIT add-on (send ccy)", "Ramp or % fee (bps)", "Ramp or % fee (send ccy)",
      "Fixed fee (fee currency)", "Fixed fee (send ccy)", "Transaction cost (send ccy)",
      "Working-capital rate", "Float days", "Held days", "Working-capital formula", "Working-capital cost (send ccy)",
      "All-in cost (send ccy)", "All-in cost (bps)", "Receive estimate (receive ccy)", "Monthly cost at profile frequency (send ccy)",
      "Cost order among eligible (no weights)", "Basis of all-in figure", "Assumption flags"];
    U.downloadCsv("apac-rails-comparator-" + AS_OF + "-" + state.profile + "-" + state.model + ".csv", headers, rows);
    U.showToast("CSV exported: " + rows.length + " rows across " + CORRIDORS.length + " corridors", "success");
    log("exported", "CSV, " + rows.length + " rows, " + state.profile + ", " + state.model);
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  function printMeta(doPrint) {
    var c = corridor(state.corridor);
    return {
      kicker: "External Engine · APAC cross-border rails",
      title: "Cross-border rails brief: " + pairName(c),
      subtitle: state.amount === null ? "" : amountText(state.amount, c.from) + " · " + profile(state.profile).name + " · " + model(state.model).name,
      filters: { Corridor: pairName(c), Ticket: state.amount === null ? "" : amountText(state.amount, c.from), Urgency: urgency(state.urgency).name, "Submitted": state.submit, "Hard filters": constraintText(), "Data as of": U.formatDate(AS_OF) },
      scope: "Indicative model, not a quote and not advice. Figures badged “Editable institutional assumption” are this page’s own uncited starting points; “Source-cited benchmark” figures come from the sources listed. FX rates are indicative assumptions.",
      source: "APAC Cross-Border Rails Comparator · Public sources as of " + U.formatDate(AS_OF),
      print: doPrint
    };
  }
  var disqWasOpen = false, printing = false;
  function beforePrint() {
    if (printing) return;
    printing = true;
    disqWasOpen = $("disq").open; $("disq").open = true;
    U.preparePrintHeader(printMeta(false));
  }
  function afterPrint() { if (!printing) return; printing = false; $("disq").open = disqWasOpen; }

  /* ---------------------------------------------------------------- reference table and sources */

  var BENCHMARKS = [
    ["World Bank: global average cost of sending US$200", "6.36%", "Q3 2025", "Context only", ["remit", "insider"]],
    ["World Bank: International MTO Index", "5.52%", "Q3 2025", "Context only", ["remit"]],
    ["World Bank: G20 average", "5.68%", "Q3 2025", "Context only", ["remit"]],
    ["UN Sustainable Development Goal target", "3.00%", "Target", "Context only", ["remit"]],
    ["Retail bank wire: FX markup, from a small BIS sample", "200–470 bps", "Oct 2026", "SWIFT, retail band", ["bis"]],
    ["Fintech MTO: median all-in cost on US$10,000 across developed-market currency groups", "US$40–60 (40–60 bps)", "Oct 2026", "Context only", ["bis"]],
    ["Multi-hop intra-Asia B2B wire: settlement", "2–5 days", "Oct 2026", "Settlement option", ["insider"]],
    ["Instant linkage: retail transfer fee", "Often SGD 0", GAP, "Linkage, fixed fee", ["dollars", "abs"]],
    ["Instant linkage: bank FX spread", "30–150 bps", GAP, "Linkage spread", ["dollars"]],
    ["Instant linkage: retail daily cap (PayNow–PromptPay, –UPI, –DuitNow)", "SGD 1,000", GAP, "Linkage gate", ["dollars", "abs"]],
    ["HitPay merchant QR: FX markup, before merchant fee", "About 1.0%", GAP, "Context only", ["hitpay"]],
    ["Bank wire: explicit fee, before intermediary deductions", "USD 15–50", GAP, "SWIFT fixed fee (converted to send currency)", null],
    ["Institutional bank wire: FX spread", "30–120 bps", GAP, "SWIFT, SME band and above", null],
    ["Institutional or OTC stablecoin corridor: ramps plus FX", "10–45 bps", GAP, "Stablecoin spread", null],
    ["Stablecoin network fee on lower-cost chains", "Under USD 1", GAP, "Stablecoin fixed fee", null],
    ["FX rates, cost of funds, prefund days, credit rate, cut-offs, JIT add-on", "See assumptions", "Set 21 Dec 2026", "Every corridor and capital line", null]
  ];
  function renderStatic() {
    $("benchmarks").innerHTML = BENCHMARKS.map(function (b) {
      return '<tr><th scope="row">' + esc(b[0]) + '</th><td class="num">' + esc(b[1]) + "</td><td>" + esc(b[2]) + "</td><td>" + esc(b[3]) + "</td><td>" + (b[4] ? provBadge("cited") + " " + cites(b[4]) : provBadge("assumption")) + "</td></tr>";
    }).join("");
    $("source-groups").innerHTML = SOURCE_GROUPS.map(function (g) {
      return "<section><h3>" + esc(g[0]) + "</h3><ul>" + g[1].map(function (id) {
        var s = SOURCES[id], kind = { official: "Official", issuer: "Issuer", secondary: "Secondary" }[s[2]];
        return "<li>" + link(id) + ' <span class="kind">' + kind + (s[1] ? ", " + esc(s[1]) : "") + '</span><span class="url">' + esc(s[3]) + "</span></li>";
      }).join("") + "</ul></section>";
    }).join("");
    $("freshness").innerHTML = U.formatFreshnessBadge(AS_OF, 30) || U.formatVerifiedPill(AS_OF, 30);
  }

  /* ---------------------------------------------------------------- controls */

  var options = CORRIDORS.map(function (c) { return '<option value="' + c.id + '">' + c.from + " → " + c.to + (c.link ? " (" + c.link + ")" : "") + "</option>"; }).join("");
  $("corridor").innerHTML = options;
  $("assume-corridor").innerHTML = options;
  $("profile").innerHTML = PROFILES.map(function (p) { return '<button type="button" class="filter-pill" data-profile="' + p.id + '">' + esc(p.name) + "</button>"; }).join("");
  $("prefund").innerHTML = MODELS.map(function (m) { return '<button type="button" class="filter-pill" data-model="' + m.id + '">' + esc(m.name) + "</button>"; }).join("");
  $("urgency").innerHTML = URGENCY.map(function (u) { return '<button type="button" class="filter-pill" data-urgency="' + u.id + '">' + esc(u.name) + "</button>"; }).join("");
  $("constraints").innerHTML = CONSTRAINTS.map(function (x) {
    return '<label class="constraint"><input type="checkbox" value="' + x.id + '"><span><strong>' + esc(x.name) + "</strong>" + esc(x.about) + "</span></label>";
  }).join("");

  function setAmount(v) { state.amount = v; $("amount").value = v === null ? "" : num(v, 0, 2); }
  function setCorridor(id) {
    var prev = corridor(state.corridor), c = corridor(id);
    state.corridor = id;
    if (prev.from !== c.from) setAmount(profile(state.profile).ticket[c.from]);
    $("amount-label").textContent = "Ticket size, " + c.from;
    renderAssumptions();
    update();
  }

  var savedSinceShare = false;
  function onEdit(el) {
    var key = el.dataset.key; if (!key || !REG[key]) return;
    var d = REG[key], raw = el.value, v;
    if (d.kind === "speed") v = raw === "" ? null : raw;
    else if (d.kind === "time") v = raw;
    else v = raw === "" ? (d.kind === "railnum" ? null : NaN) : parseFloat(raw);
    var bad = (el.validity && el.validity.badInput) || !valid(key, v);
    el.setAttribute("aria-invalid", String(bad));
    $("assume-error").hidden = !document.querySelector('[data-key][aria-invalid="true"]');
    if (bad) return;
    setVal(key, v);
    savedSinceShare = true;
    var badge = el.parentNode.querySelector(".prov");
    if (badge) badge.outerHTML = provBadge(prov(key));
    update();
  }

  $("corridor").addEventListener("change", function () { setCorridor(this.value); });
  $("assume-corridor").addEventListener("change", function () { setCorridor(this.value); });
  $("amount").addEventListener("input", function () { state.amount = parseAmount(this.value); update(); });
  $("amount").addEventListener("blur", function () { if (state.amount !== null) this.value = num(state.amount, 0, 2); });
  $("profile").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    state.profile = b.dataset.profile; setAmount(profile(state.profile).ticket[corridor(state.corridor).from]);
    renderAssumptions(); update();
  });
  $("prefund").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; state.model = b.dataset.model; update(); });
  $("urgency").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; state.urgency = b.dataset.urgency; update(); });
  $("constraints").addEventListener("change", function () {
    state.constraints = [].filter.call(document.querySelectorAll("#constraints input"), function (el) { return el.checked; }).map(function (el) { return el.value; });
    update();
  });
  $("submit").addEventListener("change", function () {
    var ok = TIME_RE.test(this.value);
    this.setAttribute("aria-invalid", String(!ok));
    if (ok) { state.submit = this.value; update(); }
  });
  $("fx-rate").addEventListener("input", function () { this.dataset.key = state.corridor + ".fx"; onEdit(this); });
  $("fx-usd").addEventListener("input", function () { this.dataset.key = state.corridor + ".usd"; onEdit(this); });
  $("assume").addEventListener("input", function (e) { onEdit(e.target); });
  $("assume").addEventListener("change", function (e) { if (e.target.tagName === "SELECT") onEdit(e.target); });
  $("cap-grid").addEventListener("input", function (e) { onEdit(e.target); });
  $("reset").addEventListener("click", function () {
    edits = {}; drop(EDIT_KEY); savedSinceShare = true; $("assume-error").hidden = true; renderAssumptions(); update();
    $("edit-count").textContent = "All values reset to their defaults";
    $("assume-corridor").focus();
  });

  $("share").addEventListener("click", function () {
    var url = U.buildShareUrl(urlState());
    if (url.length > 8000) { U.showToast("Too many edits to fit in a link. Export CSV instead.", "warn"); return; }
    U.copyShareLink(urlState(), this);
    log("shared", "Share link, " + state.corridor + ", " + Object.keys(edits).length + " edited values");
  });
  $("export").addEventListener("click", exportCsv);
  $("print").addEventListener("click", function () {
    beforePrint();
    log("printed", "A4 brief, " + state.corridor);
    U.preparePrintHeader(printMeta(true));
    afterPrint();
  });
  window.addEventListener("beforeprint", beforePrint);
  window.addEventListener("afterprint", afterPrint);

  document.addEventListener("toggle", function (e) { if (e.target.id === "log") renderLog(); }, true);
  // Logged from the click, not the toggle event, which also fires when an open panel is re-rendered.
  document.addEventListener("click", function (e) {
    var sum = e.target.closest("summary"), d = sum && sum.parentNode;
    if (!d || d.open) return;
    if (d.dataset.rail) log("opened", rail(d.dataset.rail).short + " details");
    else if (d.id === "assumptions") log("opened", "Editable assumptions");
    else if (d.id === "disq") log("opened", "Disqualified rails");
  });
  $("log-clear").addEventListener("click", function () { drop(LOG_KEY); renderLog(); });

  $("chart").addEventListener("pointermove", function (e) { var g = e.target.closest(".bar"); if (g) showTip(g, e.clientX, e.clientY); else tip.hidden = true; });
  $("chart").addEventListener("pointerleave", function () { tip.hidden = true; });
  $("chart").addEventListener("focusin", function (e) { var g = e.target.closest(".bar"); if (g && g.matches(":focus-visible")) { var b = g.getBoundingClientRect(); showTip(g, b.left + 40, b.bottom - 16); } });
  $("chart").addEventListener("focusout", function () { tip.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") tip.hidden = true; });
  window.addEventListener("scroll", function () { tip.hidden = true; }, { passive: true });
  var lastW = window.innerWidth;
  window.addEventListener("resize", function () { if (window.innerWidth !== lastW) { lastW = window.innerWidth; renderResults(); } });

  renderStatic();
  setAmount(state.amount);
  $("amount-label").textContent = "Ticket size, " + corridor(state.corridor).from;
  renderAssumptions();
  update();
  if (sharedView) U.showToast("Shared view loaded" + (sharedView.edits ? " with " + sharedView.edits + " edited values. Your own saved edits are paused until you edit or reset." : "."), "info");
})();
