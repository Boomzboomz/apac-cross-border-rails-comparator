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
  /* Licensing. Two different things, kept apart on purpose:
     - "issuer": a dedicated stablecoin-issuer licence confirmed in the research register
       (today only the HKMA Stablecoins Ordinance licences granted on 10 Apr 2026).
     - "payments": payment-services licensing only (MAS Major Payment Institution licence;
       Japan FSA fund transfer service provider registration). Not a stablecoin-issuer licence.
     No cited primary licensing register confirms a dedicated Singapore stablecoin-issuer licence:
     MAS's single-currency stablecoin framework is still at consultation (P015-2026, 1 Sep 2026). */
  var GENIUS_DATE = "2027-01-18";
  function geniusText() {
    var n = U.daysUntil(GENIUS_DATE, new Date());
    if (n === null) return "The US GENIUS Act licence regime for permitted payment stablecoin issuers (PPSI) has an effective date of 18 Jan 2027.";
    return n > 0
      ? "The US GENIUS Act licence regime for permitted payment stablecoin issuers (PPSI) takes effect on 18 Jan 2027 (in " + n + (n === 1 ? " day" : " days") + ")."
      : "The US GENIUS Act licence regime for permitted payment stablecoin issuers (PPSI) has been in effect since 18 Jan 2027.";
  }
  var CIRCLE_MPI = "Reported; licensing register source not cited in current register.";
  var LEGS = {
    xsgd: { token: "XSGD", issuer: "StraitsX", kind: "payments", mas: true,
      licence: "MAS Major Payment Institution licences (PS20200475, PS20200656, PS20200657, PS20200658)", src: ["xsgd"] },
    usd: { token: "the US dollar token (USDC, USDG or XUSD)", issuer: "Circle, Paxos Digital Singapore or StraitsX", kind: "payments", mas: true,
      licence: "MAS Major Payment Institution licences only. Paxos Digital Singapore (USDG) and StraitsX (XUSD) are listed as MPI entities; Circle’s MPI licence (USDC) is reported only (" + CIRCLE_MPI.charAt(0).toLowerCase() + CIRCLE_MPI.slice(1, -1) + ")",
      extra: function () { return geniusText() + " The cited sources do not confirm a PPSI licence for any of these issuers."; }, src: ["usdg", "xusd", "regwatch"] },
    hkdap: { token: "HKDAP", issuer: "Anchorpoint Financial Limited", kind: "issuer",
      licence: "HKMA stablecoin-issuer licence under the Stablecoins Ordinance, granted 10 Apr 2026", src: ["hkRulebook"] },
    jpyc: { token: "JPYC", issuer: "JPYC Inc.", kind: "payments",
      licence: "registration with Japan’s FSA as a fund transfer service provider (18 Aug 2025) under the Payment Services Act", src: ["jpRoutes"] }
  };
  var LIC_KIND = { issuer: "dedicated stablecoin-issuer licence", payments: "payment-services licence only" };
  var SG_SCS = "MAS’s single-currency stablecoin framework is still at consultation (P015-2026, 1 Sep 2026), so no cited primary licensing register confirms a dedicated Singapore stablecoin-issuer licence as of 21 Dec 2026.";
  function legText(id) {
    var l = LEGS[id];
    return l.token + ", issued by " + l.issuer + ". Licensing cited: " + l.licence + ". " + (l.kind === "issuer" ? "This is a dedicated stablecoin-issuer licence." : "This is payment-services licensing, not a dedicated stablecoin-issuer licence.") + (l.extra ? " " + l.extra() : "");
  }

  // Time zones: standard offsets in minutes from UTC. Daylight saving is not modelled.
  var ZONES = {
    SGT: { off: 480, code: "SGT", utc: "UTC+8", name: "Singapore" },
    MYT: { off: 480, code: "MYT", utc: "UTC+8", name: "Malaysia" },
    WIB: { off: 420, code: "WIB", utc: "UTC+7", name: "Western Indonesia (Jakarta)" },
    ICT: { off: 420, code: "ICT", utc: "UTC+7", name: "Thailand" },
    IST: { off: 330, code: "IST", utc: "UTC+5:30", name: "India" },
    HKT: { off: 480, code: "HKT", utc: "UTC+8", name: "Hong Kong" },
    JST: { off: 540, code: "JST", utc: "UTC+9", name: "Japan" },
    GST: { off: 240, code: "GST", utc: "UTC+4", name: "UAE" },
    EST: { off: -300, code: "EST", utc: "UTC-5", name: "US Eastern, EST UTC-5 assumed, daylight saving not modelled" }
  };
  function zoneLabel(z) { return z.code + " (" + z.utc + ")"; }
  function zoneLong(z) { return z.code === "EST" ? z.name : z.name + ", " + z.code + " " + z.utc; }
  var CALENDAR_CAVEAT = "Business days and public holidays are not modelled: weekends and public holidays in either country are ignored by the cut-off check, and so are non-standard settlement calendars. Check both calendars before relying on a same-day result.";

  // fx: indicative 1 [from] = fx [to]; usd: indicative 1 USD = usd [from]. Both are editable assumptions, not quotes.
  // Where the receive currency is USD, fx is not stored: it is always 1 / usd. Where the send currency is USD, usd is fixed at 1.
  // swiftDay: whether same-day SWIFT gpi value is assumed on this pair when submitted before cut-off (editable).
  // legs: the token legs whose issuers the licensed-issuer filter checks. tz: [sender zone, beneficiary zone].
  var CORRIDORS = [
    { id: "SGD-THB", from: "SGD", to: "THB", link: "PayNow–PromptPay", fx: 25.2, usd: 1.29, swiftDay: false, tz: ["SGT", "ICT"],
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Thai baht stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      legs: ["xsgd"], licNote: "The baht leg is a fiat off-ramp, not a token." },
    { id: "SGD-INR", from: "SGD", to: "INR", link: "PayNow–UPI", fx: 68.5, usd: 1.29, swiftDay: false, tz: ["SGT", "IST"],
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Indian rupee stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      legs: ["xsgd"], licNote: "The rupee leg is a fiat off-ramp, not a token." },
    { id: "SGD-MYR", from: "SGD", to: "MYR", link: "PayNow–DuitNow", fx: 3.27, usd: 1.29, swiftDay: false, tz: ["SGT", "MYT"],
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Malaysian ringgit stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      legs: ["xsgd"], licNote: "The ringgit leg is a fiat off-ramp, not a token." },
    { id: "SGD-IDR", from: "SGD", to: "IDR", link: null, fx: 12800, usd: 1.29, swiftDay: false, tz: ["SGT", "WIB"],
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Indonesian rupiah stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"],
      legs: ["xsgd"], licNote: "The rupiah leg is a fiat off-ramp, not a token." },
    { id: "SGD-HKD", from: "SGD", to: "HKD", link: null, fx: 6.03, usd: 1.29, swiftDay: true, tz: ["SGT", "HKT"],
      token: "XSGD to HKDAP. HKDAP’s issuer is HKMA-licensed and has been rolling out to institutions through Beta Access since 12 Aug 2026, so confirm access first.", tokenSrc: ["xsgd", "hkRulebook"],
      legs: ["xsgd", "hkdap"] },
    { id: "SGD-USD", from: "SGD", to: "USD", link: null, usd: 1.29, swiftDay: true, tz: ["SGT", "EST"],
      token: "XSGD to a US dollar token such as USDC, XUSD or USDG.", tokenFn: function () { return " " + geniusText(); }, tokenSrc: ["xsgd", "usdg", "regwatch"],
      legs: ["xsgd", "usd"] },
    { id: "HKD-USD", from: "HKD", to: "USD", link: null, usd: 7.78, swiftDay: true, tz: ["HKT", "EST"],
      token: "HKDAP to USDC. HKDAP has been rolling out to institutions through Beta Access since 12 Aug 2026, so confirm access first.", tokenSrc: ["hkRulebook", "migration"],
      legs: ["hkdap", "usd"] },
    { id: "JPY-USD", from: "JPY", to: "USD", link: null, usd: 150, swiftDay: true, tz: ["JST", "EST"],
      token: "JPYC to USDC. JPYC’s issuer is an FSA-registered fund transfer service provider; a second exchange registered to distribute USDC in Aug 2026. The cited sources state no per-transfer limit, so confirm it with the issuer.", tokenSrc: ["jpRoutes", "achivx"],
      legs: ["jpyc", "usd"] },
    { id: "USD-AED", from: "USD", to: "AED", link: null, fx: 3.6725, usd: 1, swiftDay: true, tz: ["EST", "GST"],
      token: "A US dollar token such as USDC to an AED off-ramp. In the UAE, AED-pegged payment tokens are reserved to CBUAE licensees, and foreign-currency payment token issuers must register with CBUAE for UAE payments. VARA (Dubai) and ADGM (FSRA) run separate regimes for non-AED tokens.", tokenSrc: ["amlzone", "regalert"],
      legs: ["usd"], blocked: "UAE payments need a payment token issuer registered with the Central Bank of the UAE under its payment token regime. The cited sources do not state that any US dollar token’s issuer is CBUAE-registered, so this filter rules the rail out until you confirm it." }
  ];
  function tokenText(c) { return c.token + (c.tokenFn ? c.tokenFn() : ""); }
  function zonesOf(c) { return { from: ZONES[c.tz[0]], to: ZONES[c.tz[1]] }; }
  function usdOf(c) { return c.from === "USD" ? 1 : val(c.id + ".usd"); }
  function fxOf(c) { return c.to === "USD" ? 1 / usdOf(c) : val(c.id + ".fx"); }
  function fxKey(c) { return c.to === "USD" ? c.id + ".usd" : c.id + ".fx"; }
  // Licensing verdict for a corridor's token legs: "fail", "conditional" (payment-services only) or "pass".
  function licensing(c) {
    var legs = c.legs.map(function (id) { return LEGS[id]; });
    var status = c.blocked ? "fail" : legs.some(function (l) { return l.kind !== "issuer"; }) ? "conditional" : "pass";
    var src = c.legs.reduce(function (a, id) { return a.concat(LEGS[id].src); }, []);
    var mas = legs.some(function (l) { return l.mas; });
    return { status: status, legs: legs, text: (c.blocked ? c.blocked + " " : "") + c.legs.map(legText).join(" ") + (mas ? " " + SG_SCS : "") + (c.licNote ? " " + c.licNote : ""),
      payments: legs.filter(function (l) { return l.kind === "payments"; }).map(function (l) { return l.token; }),
      src: c.blocked ? ["amlzone", "regalert"].concat(src) : src };
  }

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
    { id: "cutoff", name: "Cut-off time", about: "Funds must reach the beneficiary before the off-ramp or bank cut-off in the beneficiary’s local time, on your submission date. Your submission time is converted from the sender’s time zone to the beneficiary’s first. The SWIFT same-day cut-off is in sender local time." },
    { id: "weekend", name: "Weekend settlement", about: "The rail must settle at weekends and on public holidays, 24/7. A stablecoin rail can pass on-chain, but weekend fiat crediting at the off-ramp is not stated in cited sources." },
    { id: "licensed", name: "Licensed issuers only", about: "Every token leg of a stablecoin rail must come from an issuer whose dedicated stablecoin-issuer licence is confirmed in the cited sources. Today that means the HKMA Stablecoins Ordinance licence (Anchorpoint’s HKDAP, granted 10 Apr 2026). Payment-services licensing, such as a MAS Major Payment Institution licence or Japan FSA fund transfer service provider registration, does not count unless you tick the option below. MAS’s single-currency stablecoin framework is still at consultation (P015-2026). The UAE leg needs CBUAE payment token registration, which no cited source confirms for a US dollar token." }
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
  var SPEEDS = { s60: "Under 60 seconds, 24/7", s5m: "Under 5 minutes, 24/7", day: "Same business day if submitted before cut-off", t13: "T+1 to T+3", d25: "2 to 5 days" };
  var FLOAT_DAYS = { s60: 0, s5m: 0, day: 0, t13: 2, d25: 3.5 };
  // Every timing decision and description is derived from the selected speed. Instant speeds run 24/7 and
  // take the minutes below; "day" settles the same business day only before the rail's cut-off (SWIFT:
  // sender-local same-day cut-off; stablecoin: beneficiary-local off-ramp cut-off); t13 and d25 are multi-day,
  // business days only. Each rail offers only the speeds this logic can check: no linkage cut-off is
  // modelled, so the linkage has no "day" option, and SWIFT is never instant 24/7.
  var INSTANT_MINS = { s60: 1, s5m: 5 }, INSTANT_TEXT = { s60: "up to a minute", s5m: "about 5 minutes" };
  var RAIL_SPEEDS = { swift: ["day", "t13", "d25"], link: ["s60", "s5m", "t13", "d25"], coin: ["s60", "s5m", "day", "t13", "d25"] };
  // The speed the timing logic uses: null while an unsupported legacy value awaits the user's choice.
  function speedOf(c, r) { var k = c.id + "." + r.id + ".speed"; return legacyVal(k) !== null ? null : val(k); }
  function isInstant(speed) { return Object.prototype.hasOwnProperty.call(INSTANT_MINS, speed); }
  // Rail-specific wording for a speed: only the stablecoin rail settles "on-chain".
  function speedLabel(speed, r) { return speed === "s5m" && r && r.id === "coin" ? "Under 5 minutes on-chain, 24/7" : SPEEDS[speed]; }
  function speedText(speed, r) { return speed === "t13" ? "T+1 to T+3" : speedLabel(speed, r).toLowerCase(); }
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
  function reg(key, def, kind, opts) { REG[key] = { def: def, kind: kind, min: opts.min, max: opts.max, cited: !!opts.cited, derived: !!opts.derived, label: opts.label, rail: opts.rail }; }
  CORRIDORS.forEach(function (c) {
    reg(c.id + ".swift.b1", 335, "railnum", { max: 10000, derived: true, label: "SWIFT retail spread, bps" });
    reg(c.id + ".swift.b2", 120, "railnum", { max: 10000, label: "SWIFT SME spread, bps" });
    reg(c.id + ".swift.b3", 75, "railnum", { max: 10000, label: "SWIFT corporate spread, bps" });
    reg(c.id + ".swift.b4", 30, "railnum", { max: 10000, label: "SWIFT treasury spread, bps" });
    reg(c.id + ".swift.pct", 0, "railnum", { max: 10000, label: "SWIFT percentage fee, bps" });
    reg(c.id + ".swift.fixed", 32.5, "railnum", { max: 1e6, label: "SWIFT fixed wire fee, USD" });
    reg(c.id + ".swift.speed", c.swiftDay ? "day" : "t13", "speed", { cited: !c.swiftDay, label: "SWIFT settlement time", rail: "swift" });
    ["b1", "b2", "b3", "b4"].forEach(function (b) { reg(c.id + ".link." + b, c.link ? 90 : null, "railnum", { max: 10000, derived: !!c.link, label: "Linkage spread, bps" }); });
    reg(c.id + ".link.pct", c.link ? 0 : null, "railnum", { max: 10000, label: "Linkage percentage fee, bps" });
    reg(c.id + ".link.fixed", c.link ? 0 : null, "railnum", { max: 1e6, cited: !!c.link, label: "Linkage transfer fee, " + c.from });
    reg(c.id + ".link.speed", c.link ? "s60" : null, "speed", { cited: !!c.link, label: "Linkage settlement time", rail: "link" });
    reg(c.id + ".coin.b1", 45, "railnum", { max: 10000, label: "Stablecoin retail spread, bps" });
    reg(c.id + ".coin.b2", 45, "railnum", { max: 10000, label: "Stablecoin SME spread, bps" });
    reg(c.id + ".coin.b3", 27.5, "railnum", { max: 10000, label: "Stablecoin corporate spread, bps" });
    reg(c.id + ".coin.b4", 10, "railnum", { max: 10000, label: "Stablecoin treasury spread, bps" });
    reg(c.id + ".coin.pct", 0, "railnum", { max: 10000, label: "Stablecoin ramp fee, bps" });
    reg(c.id + ".coin.fixed", 1, "railnum", { max: 1e6, label: "Stablecoin network fee, USD" });
    reg(c.id + ".coin.speed", "s5m", "speed", { cited: true, label: "Stablecoin settlement time", rail: "coin" });
    // Receive USD: fx is derived as 1 / usd and never stored. Send USD: usd is fixed at 1 (min = max = 1).
    reg(c.id + ".fx", c.to === "USD" ? 1 / c.usd : c.fx, "num", { min: 1e-9, max: 1e7, label: "FX rate, 1 " + c.from + " in " + c.to });
    reg(c.id + ".usd", c.from === "USD" ? 1 : c.usd, "num", c.from === "USD" ? { min: 1, max: 1, label: "FX rate, 1 USD in USD (fixed)" } : { min: 1e-9, max: 1e7, label: "FX rate, 1 USD in " + c.from });
    var z = zonesOf(c);
    reg(c.id + ".swiftCut", "12:00", "time", { label: "SWIFT same-day cut-off (sender local time, " + zoneLabel(z.from) + ")" });
    reg(c.id + ".rampCut", "16:00", "time", { label: "Stablecoin off-ramp fiat cut-off (beneficiary local time, " + zoneLabel(z.to) + ")" });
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
    if (d.kind === "speed") return v === null || (typeof v === "string" && Object.prototype.hasOwnProperty.call(SPEEDS, v) && RAIL_SPEEDS[d.rail].indexOf(v) >= 0);
    if (d.kind === "railnum" && v === null) return true;
    return typeof v === "number" && isFinite(v) && v >= (d.min || 0) && v <= d.max;
  }
  function cleanEdits(raw) {
    var out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(REG, k) && valid(k, raw[k]) && raw[k] !== REG[k].def) out[k] = raw[k];
    });
    // FX consistency: where the receive currency is USD, fx is always 1 / usd, so a stored fx is
    // turned into the matching usd (if no usd is given) and then dropped. Send-USD usd is fixed at 1
    // by its validator, so any other value was already dropped above.
    CORRIDORS.forEach(function (c) {
      var fk = c.id + ".fx", uk = c.id + ".usd";
      if (c.to !== "USD" || !Object.prototype.hasOwnProperty.call(out, fk)) return;
      var u = 1 / out[fk];
      if (!Object.prototype.hasOwnProperty.call(out, uk) && valid(uk, u) && u !== REG[uk].def) out[uk] = u;
      delete out[fk];
    });
    return out;
  }

  /* ---------------------------------------------------------------- storage */

  var LOG_KEY = "apac-rails-comparator-log", EDIT_KEY = "apac-rails-comparator-edits-v2";
  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  // save and drop report whether the write actually happened (false when storage is blocked or full).
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function drop(key) { try { localStorage.removeItem(key); return true; } catch (e) { return false; } }
  var STORAGE_HELP = "This browser blocked saving (site storage may be full or disabled). Allow site data or free up storage and try again, or export a CSV to keep your figures.";
  var storageFailed = false;

  // edits is the working set. Outside shared view it mirrors localStorage EDIT_KEY. In shared view it
  // holds the link's edits plus anything changed since, in session memory only: nothing is written to
  // EDIT_KEY until the user clicks "Save shared edits as my local defaults".
  // legacy: saved settlement times this version cannot check (for example "day" on a linkage, which an
  // earlier version allowed). They are never silently replaced: the affected rail stays disqualified, a
  // migration warning is shown, and the original value is kept in storage until the user replaces or resets it.
  var edits, legacy;
  function legacySpeeds(raw) {
    var out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(REG, k) && REG[k].kind === "speed" && typeof raw[k] === "string" && !valid(k, raw[k])) out[k] = raw[k];
    });
    return out;
  }
  function loadLocal() { var raw = load(EDIT_KEY); edits = cleanEdits(raw); legacy = legacySpeeds(raw); }
  loadLocal();
  // The unsupported saved value for a speed key, or null. Applies to the user's own saved edits only, not a shared view.
  function legacyVal(key) { return !sharedView && Object.prototype.hasOwnProperty.call(legacy, key) ? legacy[key] : null; }
  function withLegacy(e) {
    var out = {};
    Object.keys(legacy).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(e, k)) out[k] = legacy[k]; });
    Object.keys(e).forEach(function (k) { out[k] = e[k]; });
    return out;
  }
  function isEdited(key) { return Object.prototype.hasOwnProperty.call(edits, key); }
  function val(key) { return isEdited(key) ? edits[key] : REG[key].def; }
  function persist() {
    if (sharedView) return true;
    var ok = save(EDIT_KEY, withLegacy(edits));
    if (!ok && !storageFailed) U.showToast("Edit not saved. " + STORAGE_HELP + " It applies for this visit only.", "error");
    storageFailed = !ok;
    return ok;
  }
  function setVal(key, v) {
    if (!sharedView) delete legacy[key]; // an explicit choice resolves a legacy value
    if (v === REG[key].def) delete edits[key]; else edits[key] = v;
    persist();
  }
  function prov(key) { return isEdited(key) ? "edited" : REG[key].cited ? "cited" : REG[key].derived ? "derived" : "assumption"; }

  /* ---------------------------------------------------------------- state */

  var state = { profile: "corp", model: "wallet", corridor: "SGD-USD", amount: 250000, urgency: "sameday", submit: "10:00", constraints: [], countPayments: false };
  function on(id) { return state.constraints.indexOf(id) >= 0; }

  var MAX_AMOUNT = 1e11;
  // Plain digits, or digits grouped in threes by commas, then an optional decimal point and up to two
  // decimals. The original text is checked before any comma is removed, so "1,50" or "1,2,3" is an error,
  // never a different amount.
  var AMOUNT_RE = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?$/;
  function parseAmount(s) {
    if (typeof s !== "string" && typeof s !== "number") return null;
    s = String(s).trim();
    if (!AMOUNT_RE.test(s)) return null;
    var v = Number(s.replace(/,/g, ""));
    return v >= 1 && v <= MAX_AMOUNT ? v : null;
  }

  // Shared links override local edits for this visit only, in memory. Everything is validated against
  // fixed lists and ranges. If the link's settings cannot be read, the page says so rather than dropping them silently.
  var URL_SCHEMA = { p: "string", m: "string", c: "string", a: "string", u: "string", t: "string", k: "array", l: "boolean", e: "object" };
  var shareWarning = "";
  var sharedView = (function () {
    var s, raw, check = U.inspectUrlState ? U.inspectUrlState() : { present: false, ok: true };
    var inspectFailed = !!(check.present && !check.ok);
    // Repeated params, seen before decoding keeps only the last one (or the readable copy over the packed one).
    var dupes = U.duplicateUrlParams ? U.duplicateUrlParams() : {};
    if (inspectFailed) {
      shareWarning = check.reason === "too-long"
        ? "This shared link is too long to read (its settings are " + check.length.toLocaleString("en-GB") + " characters; the limit is " + check.limit.toLocaleString("en-GB") + "), so its edited assumptions were not loaded. Ask the sender for a shorter link or their CSV export."
        : "This shared link’s settings are damaged or incomplete, so its edited assumptions were not loaded. Ask the sender for a fresh link.";
    }
    try { s = U.decodeUrlState({ schema: URL_SCHEMA, strict: true }); } catch (e) { s = null; }
    // The untyped decode shows every field the link supplied, including ones the typed decode dropped,
    // so each rejected value can be reported instead of silently replaced by a default.
    try { raw = U.decodeUrlState(); } catch (e) { raw = null; }
    s = s || {}; raw = raw || {};
    var supplied = Object.keys(raw), known = supplied.filter(function (k) { return Object.prototype.hasOwnProperty.call(URL_SCHEMA, k); });
    var dupKeys = Object.keys(dupes);
    if (!known.length && !shareWarning && !dupKeys.some(function (k) { return k === "state" || Object.prototype.hasOwnProperty.call(URL_SCHEMA, k); })) return null;
    var rejected = [];
    function show(v) { var t = Array.isArray(v) ? v.join(",") : typeof v === "object" ? JSON.stringify(v) : String(v); return "“" + (t.length > 40 ? t.slice(0, 40) + "…" : t) + "”"; }
    // Repeated hard filters (k) are merged, so a repeat can only add a filter, never silently remove one. Every
    // other repeated setting with differing values is ambiguous: it is rejected, not applied, and named.
    var FIELD_NAMES = { p: "profile", m: "prefunding model", c: "corridor", a: "ticket size", u: "urgency", t: "submission time", l: "“count payment-services licences” setting", e: "edited assumptions", state: "packed settings" };
    var conflict = {};
    dupKeys.forEach(function (k) {
      var vals = dupes[k];
      if (k === "k") {
        var merged = [];
        vals.forEach(function (v) { String(v).split(",").forEach(function (id) { if (id !== "" && merged.indexOf(id) < 0) merged.push(id); }); });
        raw.k = merged; s.k = merged;
        rejected.push("the hard-filter setting appears " + vals.length + " times (" + vals.map(show).join(", ") + "), so every filter listed was applied together" + (merged.length ? "" : ", which is none"));
      } else if (Object.prototype.hasOwnProperty.call(FIELD_NAMES, k) && vals.some(function (v) { return v !== vals[0]; })) {
        conflict[k] = true;
        rejected.push("the " + FIELD_NAMES[k] + " appears " + vals.length + " times with different values (" + vals.map(show).join(", ") + "), so " + (k === "a" || k === "c" ? "it was not applied" : k === "e" || k === "state" ? "the link’s edited assumptions were not applied" : "it was not applied and the default is shown"));
      }
    });
    function has(k) { return Object.prototype.hasOwnProperty.call(raw, k) && !conflict[k]; }
    if (has("p")) { if (profile(s.p)) state.profile = s.p; else rejected.push("profile " + show(raw.p) + " is not recognised, so " + profile(state.profile).name + " is shown"); }
    if (has("m")) { if (model(s.m)) state.model = s.m; else rejected.push("prefunding model " + show(raw.m) + " is not recognised, so " + model(state.model).name.toLowerCase() + " is shown"); }
    var corridorOk = !conflict.c;
    if (has("c")) { if (corridor(s.c)) state.corridor = s.c; else { corridorOk = false; rejected.push("corridor " + show(raw.c) + " is not recognised, so " + pairName(corridor(state.corridor)) + " is shown"); } }
    if (has("u")) { if (urgency(s.u)) state.urgency = s.u; else rejected.push("urgency " + show(raw.u) + " is not recognised, so " + urgency(state.urgency).name.toLowerCase() + " is shown"); }
    if (has("t")) { if (typeof s.t === "string" && TIME_RE.test(s.t)) state.submit = s.t; else rejected.push("submission time " + show(raw.t) + " is not a valid HH:MM time, so " + state.submit + " is shown"); }
    // A rejected or missing ticket is never replaced by a default: the comparison waits for a valid amount.
    var a = typeof s.a === "string" ? parseAmount(s.a) : null;
    if (conflict.a) state.amount = null;
    else if (!has("a")) {
      // No valid ticket recovered from the link: never substitute a default comparison.
      if (known.length || inspectFailed) { state.amount = null; rejected.push("the link has no " + (inspectFailed ? "readable " : "") + "ticket size, so enter one to compare the rails"); }
      else state.amount = profile(state.profile).ticket[corridor(state.corridor).from];
    } else if (a === null) {
      state.amount = null;
      rejected.push("ticket size " + show(raw.a) + " is not a valid amount (1 to 100,000,000,000, at most two decimals, commas only as thousands separators), so no comparison is shown until you enter one");
    } else if (!corridorOk) {
      state.amount = null;
      rejected.push("the ticket size was not applied because its currency depends on the unrecognised corridor, so enter one to compare the rails");
    } else state.amount = a;
    if (has("k")) {
      var ids = CONSTRAINTS.map(function (x) { return x.id; });
      if (!Array.isArray(s.k)) rejected.push("hard filters " + show(raw.k) + " could not be read, so no hard filter from the link is applied. Tick the sender’s filters yourself");
      else {
        var bad = s.k.filter(function (id) { return ids.indexOf(id) < 0; });
        state.constraints = ids.filter(function (id) { return s.k.indexOf(id) >= 0; });
        if (bad.length) rejected.push("hard filter" + (bad.length === 1 ? " " : "s ") + bad.map(show).join(", ") + (bad.length === 1 ? " is" : " are") + " not recognised and could not be applied, so this comparison may pass rails the sender meant to rule out. Tick the sender’s filters yourself");
      }
    }
    if (has("l")) {
      if (typeof s.l !== "boolean") rejected.push("the “count payment-services licences” setting " + show(raw.l) + " could not be read, so it is off");
      else if (s.l && !on("licensed")) rejected.push("“count payment-services licences” was ignored because “Licensed issuers only” is not on");
    }
    state.countPayments = has("l") && s.l === true && on("licensed");
    if (conflict.e || conflict.state) s.e = null;
    if (has("e") && !(s.e && typeof s.e === "object" && !Array.isArray(s.e))) rejected.push("the edited assumptions could not be read, so defaults are shown");
    var rawCount = s.e && typeof s.e === "object" && !Array.isArray(s.e) ? Object.keys(s.e).length : 0;
    edits = cleanEdits(s.e);
    var kept = Object.keys(edits).length;
    if (rawCount > kept) rejected.push((rawCount - kept) + " edited value" + (rawCount - kept === 1 ? "" : "s") + " failed validation or matched the default, and " + (rawCount - kept === 1 ? "was" : "were") + " ignored. Out-of-range values, settlement times a rail does not support, a USD rate other than 1 on a USD-sent corridor, and stored FX rates on USD-receive corridors (which are derived from the USD rate) are not accepted");
    var unknown = supplied.filter(function (k) { return !Object.prototype.hasOwnProperty.call(URL_SCHEMA, k); });
    if (unknown.length) rejected.push("unrecognised setting" + (unknown.length === 1 ? " " : "s ") + unknown.map(show).join(", ") + (unknown.length === 1 ? " was" : " were") + " ignored");
    if (rejected.length) shareWarning = (shareWarning ? shareWarning + " " : "") + "Rejected from this link: " + rejected.join("; ") + ".";
    // A link whose packed settings could not be read counts as a rejection (its warning is set above), so the
    // original URL is never rewritten and a reload still shows the warning.
    return { edits: kept, rejected: rejected.length + (inspectFailed ? 1 : 0) };
  })();
  if (!sharedView) state.amount = profile(state.profile).ticket[corridor(state.corridor).from];

  function urlState() {
    return { p: state.profile, m: state.model, c: state.corridor, a: state.amount === null ? "" : String(state.amount), u: state.urgency, t: state.submit, k: state.constraints.slice(), l: on("licensed") && state.countPayments ? true : null, e: Object.keys(edits).length ? edits : null };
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
  // Fractional minutes (from a fractional JIT funding leg) are shown to the second, rounded up, never down.
  function upToSecond(m) { return Math.ceil(m * 60 - 1e-6) / 60; }
  function hhmm(m) {
    var t = Math.round(((upToSecond(m) % 1440) + 1440) % 1440 * 60), mm = Math.floor(t / 60), sec = t % 60;
    var base = String(Math.floor(mm / 60)).padStart(2, "0") + ":" + String(mm % 60).padStart(2, "0");
    return sec > 0 ? base + ":" + String(sec).padStart(2, "0") : base;
  }
  function dayWord(m) { var d = Math.floor(m / 1440); return d === 0 ? "" : d === -1 ? " the previous day" : d === 1 ? " the next day" : d > 0 ? " " + d + " days later" : " " + (-d) + " days earlier"; }
  // "06:00 GST (UTC+4) the previous day", with m in minutes from midnight of the sender's submission date.
  function fmtZ(m, z) { m = upToSecond(m); return hhmm(m) + " " + zoneLabel(z) + dayWord(m); }
  // Sender local minutes to beneficiary local minutes, both counted from midnight of the sender's date.
  function toBeneficiary(c, m) { var z = zonesOf(c); return m + z.to.off - z.from.off; }
  function submitLine(c, submitMin) {
    var z = zonesOf(c);
    return "Submitted " + hhmm(submitMin) + " " + zoneLabel(z.from) + " = " + fmtZ(toBeneficiary(c, submitMin), z.to);
  }
  function link(id, text) {
    return '<a href="' + esc(SOURCES[id][3]) + '" target="_blank" rel="noopener noreferrer">' + esc(text || SOURCES[id][0]) + "</a>";
  }
  function cites(ids) { return ids.filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (i) { return link(i, CITE[i]); }).join(", "); }
  /* Exact decimal arithmetic (ES5, no BigInt). A finite non-negative number is read as the exact decimal its
     shortest round-trip string denotes ("154", "1.29", "1539999.23"), so the result is the value a person would
     compute on paper, not the binary-float approximation. */
  function decOf(x) {
    var m = String(x).toLowerCase().split("e"), exp = m[1] ? parseInt(m[1], 10) : 0, p = m[0].split(".");
    var digits = (p[0] + (p[1] || "")).replace(/^0+/, "") || "0", scale = (p[1] || "").length - exp;
    if (scale < 0) { digits += new Array(-scale + 1).join("0"); scale = 0; }
    return { d: digits, s: scale };
  }
  function bigCmp(a, b) { return a.length !== b.length ? (a.length > b.length ? 1 : -1) : a === b ? 0 : a > b ? 1 : -1; }
  function bigSub(a, b) { // a >= b, both digit strings without leading zeros
    var out = "", borrow = 0, i = a.length - 1, j = b.length - 1;
    for (; i >= 0; i--, j--) {
      var v = +a.charAt(i) - borrow - (j >= 0 ? +b.charAt(j) : 0);
      borrow = v < 0 ? 1 : 0;
      out = (v + borrow * 10) + out;
    }
    return out.replace(/^0+/, "") || "0";
  }
  function bigMul(a, b) {
    var res = [], i, j;
    for (i = 0; i < a.length + b.length; i++) res.push(0);
    for (i = a.length - 1; i >= 0; i--) for (j = b.length - 1; j >= 0; j--) {
      var sum = res[i + j + 1] + (+a.charAt(i)) * (+b.charAt(j));
      res[i + j + 1] = sum % 10; res[i + j] += Math.floor(sum / 10);
    }
    return res.join("").replace(/^0+/, "") || "0";
  }
  function bigDivRound(n, d) { // round half up of n / d, digit strings, d > 0
    var q = "", rem = "0";
    for (var i = 0; i < n.length; i++) {
      rem = (rem === "0" ? "" : rem) + n.charAt(i);
      var k = 0;
      while (bigCmp(rem, d) >= 0) { rem = bigSub(rem, d); k++; }
      q += k;
    }
    q = q.replace(/^0+/, "") || "0";
    if (bigCmp(bigMul(rem, "2"), d) >= 0) q = addOne(q);
    return q;
  }
  function addOne(a) { var out = "", carry = 1; for (var i = a.length - 1; i >= 0; i--) { var v = +a.charAt(i) + carry; carry = v > 9 ? 1 : 0; out = (v % 10) + out; } return (carry ? "1" : "") + out; }
  // amount × mul ÷ div, rounded half up to the cent, computed exactly in decimal. Non-negative finite inputs; div > 0.
  function mulDivCents(amount, mul, div) {
    var a = decOf(amount), m = decOf(mul), v = decOf(div);
    var num = bigMul(a.d, m.d) + new Array(v.s + 3).join("0"); // × 10^(div scale + 2 for cents)
    var den = v.d + new Array(a.s + m.s + 1).join("0");
    return Number(bigDivRound(num.replace(/^0+/, "") || "0", den)) / 100;
  }
  // USD equivalent rounded half up to the cent, computed exactly. Pricing bands, profile bands, the highlighted
  // band column, the gross USD receive figure and the CSV all use this one value, so JPY 1,539,999.23 at
  // 154 is USD 10,000.00 everywhere (binary division gives 9,999.994999…, which would round down a band).
  function usdEquiv(amount, usdRate) { return mulDivCents(amount, 1, usdRate); }
  function ticketUsd(c, amount) { return usdEquiv(amount, usdOf(c)); }
  // Gross receive before costs: on a USD-receive corridor this is the same rounded USD equivalent.
  function grossReceive(c, amount) { return c.to === "USD" ? ticketUsd(c, amount) : mulDivCents(amount, fxOf(c), 1); }
  function bandFor(usdAmount) { return BANDS.filter(function (b) { return usdAmount >= b.from; }).pop(); }
  var PROV_TEXT = { cited: "Source-cited benchmark", derived: "Derived from cited range", assumption: "Editable institutional assumption", edited: "Your edited input" };
  function provBadge(p) { return '<span class="prov prov-' + p + '">' + PROV_TEXT[p] + "</span>"; }
  // Combined provenance of several inputs: any uncited default makes the figure an assumption.
  function provOf(keys) {
    var ps = keys.map(prov);
    return ps.indexOf("assumption") >= 0 ? "assumption" : ps.indexOf("edited") >= 0 ? "edited" : ps.indexOf("derived") >= 0 ? "derived" : "cited";
  }

  /* ---------------------------------------------------------------- capital model */

  function capRate(m, profileId) {
    if (m === "credit") return { key: "cap.creditRate", label: "credit line rate" };
    if (m === "nostro") return { key: "cap.nostroRate", label: "marginal cost of existing balances" };
    return { key: "cap." + profileId + ".cof", label: "cost of funds" };
  }
  function heldDays(m, r) {
    if (m === "wallet" && r.id === "coin") return { days: val("cap.prefundDays"), key: "cap.prefundDays", what: "held at the ramp" };
    if (m === "credit" && r.id === "coin") return { days: val("cap.creditDays"), key: "cap.creditDays", what: "drawn at the ramp" };
    if (m === "nostro" && r.id !== "link") return { days: val("cap.prefundDays"), key: "cap.prefundDays", what: r.id === "swift" ? "held at the correspondent" : "held at the ramp" };
    return { days: 0, key: null, what: "held" };
  }
  // ctx supplies the prefunding model and profile, so a caller's evaluation context never diverges from global state.
  function workingCapital(c, r, amount, speed, lateForCut, ctx) {
    var m = ctx.model, rt = capRate(m, ctx.profile), h = heldDays(m, r);
    var fl = (FLOAT_DAYS[speed] || 0) + (speed === "day" && lateForCut ? 1 : 0);
    var annual = val(rt.key), days = fl + h.days, cost = amount * days / 365 * annual / 100;
    var formula = amountText(amount, c.from) + " × (" + num(fl, 0, 1) + " in-transit float + " + num(h.days, 0, 1) + " " + h.what + ") days ÷ 365 × " + pct(annual) + " " + rt.label + " = " + money(cost, c.from);
    return { cost: cost, days: days, floatDays: fl, held: h.days, rate: annual, rateLabel: rt.label, formula: formula, keys: [rt.key].concat(h.key ? [h.key] : []).concat(fl ? [c.id + "." + r.id + ".speed"] : []) };
  }

  /* ---------------------------------------------------------------- evaluation
     Layer 1 only: every gate is pass or fail. Nothing is weighted or scored. Eligible rails are then
     ordered by modelled all-in cost alone. */

  // When the rail completes, from the selected speed alone, whether or not the optional cut-off filter is on.
  // Minutes count from midnight of the sender's submission date: doneSender on the sender's clock, done on the
  // beneficiary's. The JIT funding leg delays the start of settlement at every speed; it is kept to the
  // millisecond (rounded up), never floored to whole minutes. start: when settlement can begin.
  // rollover: settlement cannot begin on the submission date (sender local). late (speed "day" only):
  // misses the same-day value, by sender-date rollover or by the rail's cut-off, each checked on its own.
  // lastDay: worst-case completion day, counted in sender calendar days after the submission date
  // (0 = submission date); every urgency deadline is checked against it.
  var JIT_EPS = 1e-6;
  function jitMinutes(hours) { return Math.max(0, Math.ceil(hours * 3600000 - JIT_EPS)) / 60000; }
  function dayIndex(m) { return m <= 1440 ? 0 : Math.ceil(m / 1440) - 1; } // finishing by 24:00 is still that day
  var SPEED_DAYS = { t13: 3, d25: 5 };
  function timing(c, r, speed, ctx) {
    var jit = ctx.model === "jit" && r.id === "coin", jitMin = jit ? jitMinutes(val("cap.jitHours")) : 0;
    var submit = toMin(ctx.submit), start = submit + jitMin;
    var t = { jit: jit, jitMin: jitMin, submit: submit, start: start, done: null, doneSender: null, sameDay: false, late: false, rollover: start > 1440, pastCut: false, lastDay: null };
    if (isInstant(speed)) {
      t.doneSender = start + INSTANT_MINS[speed];
      t.lastDay = dayIndex(t.doneSender);
      t.sameDay = t.lastDay === 0;
    } else if (speed === "day" && r.id === "swift") {
      t.pastCut = submit > toMin(val(c.id + ".swiftCut"));
      t.late = t.pastCut;
      t.lastDay = t.late ? 1 : 0;
      t.sameDay = !t.late;
    } else if (speed === "day") {
      // Same business day only if the funds reach the off-ramp, after any JIT funding leg, by its cut-off
      // on the submission date and before the sender's submission date ends.
      t.doneSender = start;
      t.pastCut = toBeneficiary(c, start) > toMin(val(c.id + ".rampCut"));
      t.late = t.rollover || t.pastCut;
      t.lastDay = t.late ? dayIndex(start) + 1 : 0;
      t.sameDay = !t.late;
    } else if (speed && SPEED_DAYS[speed]) {
      t.lastDay = dayIndex(start) + SPEED_DAYS[speed];
    }
    if (t.doneSender !== null) t.done = toBeneficiary(c, t.doneSender);
    return t;
  }
  // Calendar-day deadlines. "Within minutes" has none: it is a duration, checked by speed and the JIT leg.
  var URGENCY_DAYS = { standard: 3, sameday: 0 };
  function hoursText(r, speed) {
    if (r.id === "swift" || !speed || isInstant(speed)) return HOURS[r.id];
    return "Set to " + speedText(speed, r) + ", so it settles on bank business days, not 24/7. " + (r.id === "coin" ? "Off-ramp fiat cut-off is an editable assumption; " + GAP.toLowerCase() + "." : "No linkage cut-off is modelled.");
  }

  function evaluate(c, r, amount, ctx) {
    ctx = ctx || state;
    var usdRate = usdOf(c), fxRate = fxOf(c), usdAmt = ticketUsd(c, amount), band = bandFor(usdAmt), u = urgency(ctx.urgency);
    var k = c.id + "." + r.id + ".";
    var spread = val(k + band.id), pctFee = val(k + "pct"), fixed = val(k + "fixed"), speed = speedOf(c, r), oldSpeed = legacyVal(k + "speed");
    var m = ctx.model, jit = m === "jit" && r.id === "coin";
    var out = { rail: r, corridor: c, amount: amount, usdAmount: usdAmt, band: band, speed: speed, fails: [], notes: [], cost: null };
    var cons = ctx.constraints, rampCut = toMin(val(c.id + ".rampCut"));
    var tm = timing(c, r, speed, ctx), lateForCut = tm.late;
    out.timing = tm;
    var timingFailed = false;
    var jitText = jit ? "the " + num(val("cap.jitHours"), 0, 1) + "-hour JIT funding leg" : "";
    function fail(tag, text) { out.fails.push({ tag: tag, text: text }); }

    if (r.id === "link" && !c.link) {
      fail("No linkage", "The cited sources show no direct instant-payment linkage for " + pairName(c) + ". The linkages they cover from Singapore are PayNow–PromptPay, PayNow–UPI and PayNow–DuitNow.");
    } else {
      if (r.id === "link") {
        if (amount > LINK_CAP) fail("Over daily cap", amountText(amount, c.from) + " is over the SGD 1,000 a day retail cap on " + c.link + " (Dollars and Sense, ABS; the cap for each linkage was not separately verified).");
        else out.notes.push("Within the SGD 1,000 a day retail cap on " + c.link + ", if nothing else has used it today.");
      }
      if (r.id === "coin" && cons.indexOf("licensed") >= 0) {
        var lic = licensing(c), countPay = !!ctx.countPayments;
        out.licence = lic.status === "conditional" ? (countPay ? "payments-counted" : "payments-only") : lic.status;
        if (lic.status === "fail") fail("Issuer not confirmed licensed", lic.text);
        else if (lic.status === "conditional" && !countPay) fail("No stablecoin-issuer licence confirmed", "The only licensing cited for " + lic.payments.join(" and ") + " is payment-services licensing, and no dedicated stablecoin-issuer licence is confirmed in the cited sources. " + lic.text + " To count payment-services licences, tick the option under “Licensed issuers only”.");
        else if (lic.status === "conditional") out.notes.push("Licensed issuers: passes only because you count payment-services licences. The pass for " + lic.payments.join(" and ") + " rests on a payment-services licence, not a dedicated stablecoin-issuer licence. " + lic.text);
        else out.notes.push("Licensed issuers: every token leg has a dedicated stablecoin-issuer licence confirmed in the cited sources. " + lic.text);
      }
      var zz = zonesOf(c), rCut = val(c.id + ".rampCut") + " " + zoneLabel(zz.to);
      // The sender's submission time on both clocks, then any JIT funding leg and the on-chain time.
      var legs = [jitText, isInstant(speed) ? INSTANT_TEXT[speed] + (r.id === "coin" ? " on-chain" : "") : ""].filter(Boolean).join(" and ");
      var how = speed ? submitLine(c, tm.submit) + (legs ? "; after " + legs : "") + (tm.done === null ? "" : ", " + (r.id !== "coin" ? "settlement would finish around " : isInstant(speed) ? "fiat credit at the off-ramp would finish around " : "funds would reach the off-ramp around ") + fmtZ(tm.done, zz.to)) : "";
      var before = out.fails.length;
      if (oldSpeed !== null) fail("Unsupported saved settlement time", "Your saved settlement time “" + oldSpeed + "” for " + railIn(c, r) + " on " + pairName(c) + " is no longer supported, because this version cannot check it against your urgency and cut-off filters. The rail stays disqualified until you choose a supported settlement time in the assumptions or reset all to defaults. Your original saved value is kept until then.");
      else if (!speed) fail("No settlement time", "No settlement time is set for this rail, so it cannot be checked against your urgency.");
      else if (u.allows.indexOf(speed) < 0) {
        fail("Too slow", "Settles " + speedText(speed, r) + ", which misses " + u.phrase + "." +
          (r.id === "swift" && speed === "t13" && u.id === "sameday" ? " Same-day SWIFT gpi value is not assumed for " + c.to + ", a currency with onshore restrictions; if your bank offers it, change SWIFT’s settlement time in the assumptions." : ""));
      } else if (r.id === "swift" && speed === "day" && u.id === "sameday" && tm.late) {
        fail("Missed same-day cut-off", "Submitted at " + ctx.submit + " " + zoneLabel(zz.from) + ", after the same-day SWIFT cut-off of " + val(c.id + ".swiftCut") + " " + zoneLabel(zz.from) + ", sender local time, assumed for " + pairName(c) + ", so value moves to the next business day.");
      } else if (speed === "day" && u.id === "sameday" && tm.rollover) {
        fail("Misses same day", how + " (" + fmtZ(tm.start, zz.from) + "), after the end of your submission date in sender local time, so fiat credit cannot be the same business day." + (jit ? " Shorten the JIT funding leg, submit earlier or use a prefunded model." : ""));
      } else if (speed === "day" && u.id === "sameday" && tm.late) {
        fail("Missed same-day cut-off", how + ", which is after the " + rCut + " off-ramp cut-off (beneficiary local time; editable assumption), so fiat credit moves to the next business day.");
      } else if (jit && u.id === "minutes" && val("cap.jitHours") > 0) {
        fail("Too slow", "The just-in-time on-ramp waits about " + num(val("cap.jitHours"), 0, 1) + " hours for the fiat funding leg, which misses settlement within minutes.");
      } else if (u.id === "sameday" && isInstant(speed) && !tm.sameDay) {
        fail("Misses same day", how + " (" + fmtZ(tm.doneSender, zz.from) + "), after the end of your submission date in sender local time, so it misses " + u.phrase + "." + (jit ? " Shorten the JIT funding leg, submit earlier or use a prefunded model." : ""));
      } else if (tm.lastDay !== null && Object.prototype.hasOwnProperty.call(URGENCY_DAYS, u.id) && tm.lastDay > URGENCY_DAYS[u.id]) {
        // Every other deadline, including standard T+3: the funding leg delays the start of settlement at every speed.
        fail("Misses " + (u.id === "standard" ? "T+3" : "deadline"), (jit ? submitLine(c, tm.submit) + "; " + jitText + " ends " + fmtZ(tm.start, zz.from) + ", so settlement (" + speedText(speed, r) + ") cannot start until then" : "Settlement (" + speedText(speed, r) + ")") +
          " and could finish as late as T+" + tm.lastDay + " (sender calendar days), which misses " + u.phrase + "." + (jit ? " Shorten the JIT funding leg or use a prefunded model." : ""));
      } else {
        out.notes.push("Settlement (" + speedText(speed, r) + ") meets " + u.phrase + "." +
          (r.id === "swift" && speed === "day" ? " Same-day value assumes SWIFT gpi on a major pair, submitted before the " + val(c.id + ".swiftCut") + " " + zoneLabel(zz.from) + " cut-off, sender local time (editable assumption; " + GAP.toLowerCase() + ")." : "") +
          (jit && tm.done !== null ? " Including " + jitText + ": " + how + "." : ""));
      }
      timingFailed = out.fails.length > before;
      if (cons.indexOf("cutoff") >= 0 && speed) {
        var sCut = val(c.id + ".swiftCut") + " " + zoneLabel(zz.from);
        if (timingFailed) {
          out.notes.push("Cut-off filter: see the settlement-time reason above.");
        } else if (!isInstant(speed) && speed !== "day") {
          fail("Misses cut-off", railStart(c, r) + " on " + pairName(c) + " is set to " + speedLabel(speed, r) + ", so funds cannot reach the beneficiary before today’s local cut-off.");
        } else if (r.id === "swift") {
          if (lateForCut) fail("Misses cut-off", "Submitted at " + ctx.submit + " " + zoneLabel(zz.from) + ", after the same-day SWIFT cut-off of " + sCut + ", sender local time, so funds land next business day.");
          else out.notes.push("Submitted at " + ctx.submit + " " + zoneLabel(zz.from) + ", before the same-day SWIFT cut-off of " + sCut + ", sender local time, so funds should land today (editable assumption).");
        } else if (r.id === "coin") {
          if (tm.done > rampCut) fail("Misses cut-off", how + ", which is after the " + rCut + " off-ramp cut-off on your submission date (beneficiary local time; editable assumption; " + GAP.toLowerCase() + ").");
          else out.notes.push(how + ", before the " + rCut + " off-ramp cut-off on your submission date (beneficiary local time; editable assumption)." + (tm.done < 0 ? " It reaches the off-ramp on the beneficiary’s previous calendar day, so the test is the off-ramp’s next cut-off, which falls on your submission date." : ""));
        } else out.notes.push("Settles " + speedText(speed, r) + ", so no cut-off applies.");
        if (r.id !== "link" || !isInstant(speed)) out.notes.push(CALENDAR_CAVEAT);
      }
      if (cons.indexOf("weekend") >= 0) {
        if (r.id === "swift") fail("No weekend settlement", "Correspondent banking settles on the business days of the banks involved, so weekend and public-holiday settlement is not available.");
        else if (speed && !isInstant(speed)) fail("No weekend settlement", railStart(c, r) + " is set to settle " + speedText(speed, r) + ", on bank business days, so weekend and public-holiday settlement is not available. Choose a 24/7 settlement time in the assumptions only if your provider offers it.");
        else if (r.id === "coin" && (m === "jit" || m === "credit")) fail("No weekend settlement", "The " + model(m).name.toLowerCase() + " model needs a bank funding leg (" + (m === "jit" ? "a fiat transfer into the on-ramp" : "a credit drawdown") + ") that runs in bank hours. Switch to a prefunded wallet or existing balances to settle at weekends.");
        else if (r.id === "coin") { out.weekendCaveat = true; out.notes.push("On-chain settlement runs 24/7 from a balance already held. Whether the beneficiary’s off-ramp credits fiat at weekends is " + GAP.toLowerCase() + ", so confirm it or pay out in tokens."); }
        else if (speed) out.notes.push("Runs 24/7, including weekends.");
      }
    }
    out.pass = !out.fails.length;

    if (spread !== null && pctFee !== null && fixed !== null) {
      var ccyFee = r.feeCcy(c), fixedSend = ccyFee === "USD" ? fixed * usdRate : fixed;
      var jitBps = jit ? val("cap.jitBps") : 0;
      var s = amount * spread / 1e4, j = amount * jitBps / 1e4, p = amount * pctFee / 1e4;
      var tx = s + j + p + fixedSend;
      var wc = workingCapital(c, r, amount, speed, lateForCut, ctx);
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
          jit: prov("cap.jitBps"), wc: provOf(wc.keys), fx: prov(fxKey(c)),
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
    return ["BIS Working Paper 1385 finds that liquidity between US dollar stablecoins and non-US currencies is generally very thin, which can widen the spread.", "The on-chain fee is negligible, but BIS notes that conversion, trading and withdrawal fees at the on-ramp and off-ramp can add substantially to the total.", tokenText(c)];
  }
  // Labels follow the selected speed: a linkage is only called "instant" while its speed is instant.
  function linkInstant(c) { return isInstant(speedOf(c, rail("link"))); }
  function railFull(c, r) { return r.id === "link" && !linkInstant(c) ? "Local payment linkage" : r.name; }
  function railShort(c, r) { return r.id === "link" && !linkInstant(c) ? "Payment linkage" : r.short; }
  function railSub(c, r) {
    var sp = speedOf(c, r);
    if (r.id === "swift") return "Bank wire through correspondents";
    if (r.id === "link") return isInstant(sp) ? "Retail instant payment linkage" : "Retail payment linkage, settling " + (sp ? speedText(sp, r) + " on bank business days" : "at an unstated time");
    return isInstant(sp) ? "Institutional on-chain settlement" : "Institutional stablecoin settlement, off-ramp credit " + (sp ? speedText(sp, r) : "at an unstated time");
  }
  function railName(c, r) { return r.id === "link" && c.link ? c.link + " linkage" : railFull(c, r); }
  // Sentence form: "the regulated stablecoin corridor", "the PayNow–UPI linkage", "SWIFT correspondent banking".
  function railIn(c, r) { var n = railFull(c, r); return r.id === "swift" ? n : "the " + (r.id === "link" && c.link ? c.link + " linkage" : n.charAt(0).toLowerCase() + n.slice(1)); }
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
  function verdictCaveats(pass) {
    var coin = pass.filter(function (x) { return x.rail.id === "coin"; })[0], out = [];
    if (!coin) return "";
    if (coin.weekendCaveat) out.push("The stablecoin corridor is eligible at weekends subject to unverified weekend fiat crediting at the off-ramp, which is not stated in cited sources: confirm it or pay out in tokens.");
    if (coin.licence === "payments-counted") out.push("It passes “Licensed issuers only” only because you chose to count payment-services licences; no dedicated stablecoin-issuer licence is confirmed for " + licensing(coin.corridor).payments.join(" and ") + ".");
    return out.length ? ' <span class="verdict-caveat">' + esc(out.join(" ")) + "</span>" : "";
  }
  function verdictHtml(c, results) {
    var lead = esc(contextLine(c)) + ": ";
    var pass = results.filter(function (x) { return x.pass; });
    if (!pass.length) return lead + "no rail passes every hard filter. Open “Disqualified rails” to see exactly why each was ruled out.";
    lead += pass.length + " of 3 rails " + (pass.length === 1 ? "passes" : "pass") + " every hard filter. ";
    var order = ranked(results), standIn = pass.filter(function (x) { return x.standIn; })[0], cav = verdictCaveats(pass);
    if (!order.length) return lead + esc(standIn ? "The stablecoin working range covers institutional tickets only, so there is no reliable cost for this size." : "None has a complete set of cost inputs.") + cav;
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
    else if (pa === "derived") basis = provBadge("derived") + " Based on source-cited benchmarks and midpoints derived from cited ranges. Still indicative, not a quote.";
    else basis = provBadge("cited") + " Based on source-cited benchmarks only. Still indicative, not a quote.";
    if (standIn) s += " The stablecoin corridor is left out of this ordering because its working range covers institutional tickets only.";
    return lead + esc(s) + cav + ' <span class="verdict-basis">' + basis + "</span>";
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
        esc(railSub(c, r)) + "</p>" + statusBadge(x) + cost +
        (flags.length ? '<p class="rail-flag">' + esc(flags.join(" ")) + "</p>" : "") +
        (k ? '<dl class="facts">' + costLines(c, k, x) + "</dl>" +
          '<p class="wc-formula"><span class="field-label">Working-capital formula</span>' + esc(k.wc.formula) + "</p>" +
          '<dl class="facts">' + line("Receive estimate", money(k.receive, c.to), "at 1 " + c.from + " = " + rate(k.fxRate) + " " + c.to + ", after transaction cost", k.prov.fx) +
          line("Monthly at " + num(k.freq, 0, 1) + " payments", money(k.monthly, c.from), profile(state.profile).name, prov("cap." + state.profile + ".freq")) + "</dl>" : "") +
        '<dl class="facts facts-text"><div><dt>Settlement time</dt><dd>' + esc(x.speed ? speedLabel(x.speed, r) : GAP) + "</dd></div><div><dt>Hours and cut-offs</dt><dd>" + esc(hoursText(r, x.speed)) + "</dd></div><div><dt>Main trade-off</dt><dd>" + esc(tradeOffs(c, r)[0]) + "</dd></div></dl>" +
        '<details data-rail="' + r.id + '"' + (openIds.indexOf(r.id) >= 0 ? " open" : "") + "><summary>More on liquidity and operations</summary><ul>" + tradeOffs(c, r).slice(1).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><p class="cite">Sources: ' + cites(r.src.concat(r.id === "coin" ? c.tokenSrc : [])) + "</p></details></article>";
    }).join("");
  }

  function renderBreakdown(c, results) {
    function two(a, b) { return '<span class="cell-main">' + esc(a) + '</span><span class="cell-sub">' + esc(b) + "</span>"; }
    function row(label, fn, cls) {
      return "<tr" + (cls ? ' class="' + cls + '"' : "") + '><th scope="row">' + esc(label) + "</th>" + results.map(function (x) { return '<td class="num' + (x.pass ? "" : " is-out") + '">' + (x.cost ? fn(x.cost, x) : "–") + "</td>"; }).join("") + "</tr>";
    }
    $("breakdown-head").innerHTML = '<tr><th scope="col">' + esc(amountText(state.amount, c.from) + ", " + pairName(c)) + "</th>" + results.map(function (x) { return '<th scope="col" class="num">' + esc(railShort(c, x.rail)) + (x.pass ? "" : '<span class="cell-sub">Disqualified, indicative only</span>') + "</th>"; }).join("") + "</tr>";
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
      return "<li><strong>" + esc(railShort(c, x.rail)) + (x.pass ? "" : " (disqualified)") + ":</strong> " + esc(x.cost.wc.formula) + "</li>";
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
        '<text class="bar-label" x="6" y="' + (y + 19) + '">' + esc(railShort(c, x.rail)) + '<tspan class="bar-status" dx="8">' + esc(status) + "</tspan></text>";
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
    var p = profile(state.profile), usdRate = usdOf(c);
    var usdAmt = state.amount === null ? null : ticketUsd(c, state.amount);
    // Amount hint: currency, USD equivalent and the profile band (a note, not a filter).
    if (usdAmt === null) $("amount-hint").textContent = "In " + c.from + " (" + CCY_NAMES[c.from] + "), the sending currency. Enter a valid ticket size to compare the rails.";
    else {
      var inBand = usdAmt >= p.band[0] && (p.band[1] === null || usdAmt <= p.band[1]);
      $("amount-hint").textContent = "In " + c.from + " (" + CCY_NAMES[c.from] + "), the sending currency. About " + money(usdAmt, "USD") + (c.from === "USD" ? "" : " at 1 USD = " + rate(usdRate) + " " + c.from) + ". " +
        p.name + " band: " + bandText(p) + (inBand ? "." : ". This ticket is outside it; results are still shown.");
    }
    var fx = fxOf(c), z = zonesOf(c);
    $("fx-pair").textContent = "1 " + c.from + " =";
    $("fx-to").textContent = c.to;
    $("usd-to").textContent = c.from;
    $("fx-rate").dataset.key = c.id + ".fx"; $("fx-usd").dataset.key = c.id + ".usd";
    if (document.activeElement !== $("fx-rate")) $("fx-rate").value = Number(fx.toPrecision(8));
    if (document.activeElement !== $("fx-usd")) $("fx-usd").value = Number(usdRate.toPrecision(8));
    $("fx-usd").disabled = c.from === "USD";
    $("fx-usd-row").hidden = c.from === "USD";
    $("fx-hint").textContent = (state.amount !== null ? "Gross receive estimate before costs: " + money(grossReceive(c, state.amount), c.to) + ". " : "") +
      (c.from === "USD" ? "The USD rate is fixed at 1 on a USD-sent corridor, so USD-denominated fees need no conversion." :
        c.to === "USD" ? "The two rates are linked: 1 " + c.from + " = 1 ÷ (USD rate) USD, so editing either one updates the other. USD-denominated fixed fees (such as the SWIFT wire fee) convert to " + c.from + " at the USD rate." :
        "USD-denominated fixed fees (such as the SWIFT wire fee) convert to " + c.from + " at the USD rate. Together the two rates imply 1 USD ≈ " + rate(usdRate * fx) + " " + c.to + ".");
    $("submit-zones").textContent = "Sender: " + zoneLong(z.from) + ". Beneficiary: " + zoneLong(z.to) + ". " + submitLine(c, toMin(state.submit)) + ". Standard offsets; daylight saving is not modelled.";
    $("count-payments-wrap").hidden = !on("licensed");
    $("count-payments").checked = state.countPayments;
    $("profile-hint").textContent = p.name + ": " + p.use + ". Default ticket " + amountText(p.ticket[c.from], c.from) + ", band " + bandText(p) + ", " + num(val("cap." + p.id + ".freq"), 0, 1) + " payments a month, " + pct(val("cap." + p.id + ".cof")) + " cost of funds. All editable assumptions.";
    $("model-hint").textContent = model(state.model).about;
    $("print-inputs").innerHTML = printSummary(c);
  }
  function bandText(p) { return money(p.band[0], "USD").replace(".00", "") + (p.band[1] ? "–" + num(p.band[1], 0, 0) : "+") + " equivalent"; }
  var COUNT_PAYMENTS_LABEL = "Count payment-services licences (e.g. MAS MPI, Japan FSA registration) as licensed issuers";
  function constraintText() {
    return state.constraints.length ? state.constraints.map(function (id) {
      var n = CONSTRAINTS.filter(function (x) { return x.id === id; })[0].name;
      return id === "licensed" ? n + (state.countPayments ? " (payment-services licences counted: on)" : " (dedicated stablecoin-issuer licences only; payment-services licences counted: off)") : n;
    }).join(", ") : "None";
  }
  function printSummary(c) {
    var rows = [
      ["Profile", profile(state.profile).name + " (" + profile(state.profile).use + ")"],
      ["Ticket", state.amount === null ? "Not set" : amountText(state.amount, c.from)],
      ["Corridor and FX", pairName(c) + ", 1 " + c.from + " = " + rate(fxOf(c)) + " " + c.to + (c.from === "USD" ? "" : "; 1 USD = " + rate(usdOf(c)) + " " + c.from) + " (indicative editable assumptions" + (c.to === "USD" ? "; the FX rate is 1 ÷ the USD rate" : "") + ")"],
      ["Prefunding model", model(state.model).name + ". " + model(state.model).about],
      ["Capital assumptions", "Cost of funds " + pct(val("cap." + state.profile + ".cof")) + "; days held " + num(val("cap.prefundDays"), 0, 1) + "; JIT add-on " + bps(val("cap.jitBps")) + " and " + num(val("cap.jitHours"), 0, 1) + " h; credit line " + pct(val("cap.creditRate")) + " for " + num(val("cap.creditDays"), 0, 1) + " days; existing balances " + pct(val("cap.nostroRate"))],
      ["Urgency and timing", urgency(state.urgency).name + "; " + submitLine(c, toMin(state.submit)) + "; SWIFT same-day cut-off " + val(c.id + ".swiftCut") + " " + zoneLabel(zonesOf(c).from) + " (sender local time); off-ramp cut-off " + val(c.id + ".rampCut") + " " + zoneLabel(zonesOf(c).to) + " (beneficiary local time). Standard offsets; daylight saving not modelled" + (c.tz.indexOf("EST") >= 0 ? "; US Eastern assumed for the US dollar leg" : "")],
      ["Hard filters", constraintText()],
      ["Calendar caveat", CALENDAR_CAVEAT],
      ["Licensing basis", on("licensed") ? (state.countPayments ? "Payment-services licences (MAS MPI, Japan FSA registration) are counted as licensed issuers by your choice. They are not dedicated stablecoin-issuer licences." : "Only dedicated stablecoin-issuer licences confirmed in the cited sources count (HKMA Stablecoins Ordinance licence). Payment-services licences do not count.") + " " + geniusText() : "Licensed-issuer filter off"],
      ["Edited values", Object.keys(edits).length ? Object.keys(edits).length + " (shown as “Your edited input”)" + (sharedView ? ", from a shared view and not saved in this browser" : "") : "None: every figure is a source-cited benchmark, a midpoint derived from a cited range or an editable institutional assumption"],
      ["Day count", "Working capital uses ACT/365 for every currency. USD money markets often use ACT/360, which would raise the USD capital line by about 1.4%."]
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
    $("disq").hidden = !ok;
    syncControls();
    renderInputsSummary(c);
    // Persistence status is independent of the ticket: a failed save must never leave "saved" on screen.
    markEdits();
    if (!ok) {
      // Withdraw every figure computed for the previous ticket, inside #results and outside it (eligibility,
      // disqualification details, amount hint, chart data), so nothing stale can be read, exported or printed.
      $("verdict").textContent = "Enter a ticket size to compare the rails.";
      $("eligibility").innerHTML = "";
      $("disq-count").textContent = "Disqualified rails";
      $("disq-list").innerHTML = "";
      ["cards", "cards-note", "breakdown-head", "breakdown", "wc-formulas", "chart"].forEach(function (id) { $(id).innerHTML = ""; });
      chartResults = [];
      tip.hidden = true;
      return null;
    }
    var results = evaluateAll();
    $("verdict").innerHTML = verdictHtml(c, results);
    renderEligibility(c, results);
    renderCards(c, results);
    renderBreakdown(c, results);
    renderChart(c, results);
    syncSharedUrl();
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
      var k = c.id + "." + r.id + ".", ccy = r.feeCcy(c), name = railFull(c, r);
      function cell(f, label) {
        return '<td class="num" data-label="' + esc(label) + '"' + (f[0] === "b" ? ' data-band="' + f + '"' : "") + ">" + inputHtml(k + f, name + ", " + label) + provBadge(prov(k + f)) + "</td>";
      }
      var sp = speedOf(c, r), old = legacyVal(k + "speed");
      // The cited range is the source benchmark; the current setting is shown separately, so an edited speed never sits under an "instant, 24/7" benchmark unremarked.
      var current = old !== null ? "Current setting: your saved value “" + old + "” is no longer supported, so this rail is disqualified until you choose a settlement time."
        : "Current setting: " + (sp ? speedLabel(sp, r) : GAP) + (isEdited(k + "speed") ? " (your edited input)." : " (default).");
      return '<tr><th scope="row">' + esc(name) + "<small>" + esc(r.id === "link" && !c.link ? "No direct linkage for this corridor. Anything you enter is shown as indicative only." : "Source benchmark: " + r.range) + " " + cites(r.src) + " " + esc(current) + "</small></th>" +
        BANDS.map(function (b) { return cell(b.id, b.name + " spread, bps"); }).join("") + cell("pct", "Ramp or % fee, bps") + cell("fixed", "Fixed fee, " + ccy) +
        '<td data-label="Settlement time"><select data-key="' + esc(k + "speed") + '" aria-label="' + esc(name) + ', settlement time">' +
        (old !== null ? '<option value="" disabled selected>Unsupported saved value “' + esc(old) + "”: choose one</option>" : "") + '<option value=""' + (old === null && !sp ? " selected" : "") + ">" + GAP + "</option>" +
        RAIL_SPEEDS[r.id].map(function (s) { return '<option value="' + s + '"' + (old === null && s === sp ? " selected" : "") + ">" + esc(speedLabel(s, r)) + "</option>"; }).join("") + "</select>" + provBadge(old !== null ? "edited" : prov(k + "speed")) + "</td></tr>";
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
      [c.id + ".swiftCut", "SWIFT same-day cut-off, sender local time, " + zoneLabel(zonesOf(c).from), "Same-day urgency and cut-off filter"],
      [c.id + ".rampCut", "Off-ramp fiat cut-off, beneficiary local time, " + zoneLabel(zonesOf(c).to), "Cut-off filter, stablecoin rail. Your submission time is converted to " + zonesOf(c).to.code + " first."]
    ];
    $("cap-grid").innerHTML = capFields.map(function (f) {
      return '<div class="cap-field"><label>' + esc(f[1]) + inputHtml(f[0], f[1]) + '</label><span class="hint">' + esc(f[2]) + "</span>" + provBadge(prov(f[0])) + "</div>";
    }).join("");
    markEdits();
  }
  function markEdits() {
    var n = Object.keys(edits).length, band = state.amount === null ? null : bandFor(ticketUsd(corridor(state.corridor), state.amount)).id;
    var cur = corridor(state.corridor);
    [].forEach.call(document.querySelectorAll("[data-key]"), function (el) { el.classList.toggle("is-edited", isEdited(el.id === "fx-rate" ? fxKey(cur) : el.dataset.key)); });
    [].forEach.call(document.querySelectorAll("#assume-table [data-band]"), function (el) { el.classList.toggle("in-use", el.dataset.band === band); });
    $("edit-count").textContent = sharedView
      ? (n ? n + (n === 1 ? " value" : " values") + " edited in this shared view, held for this visit only and not saved in this browser" : "Shared view: all values at their defaults. Your own saved edits are untouched.")
      : (n ? n + (n === 1 ? " value" : " values") + (storageFailed ? " edited for this visit only, not saved: this browser blocked storage. Still included in share links" : " edited, saved in this browser and included in share links") : "All values are at their defaults");
    var old = sharedView ? [] : Object.keys(legacy);
    $("reset").disabled = !n && !old.length;
    $("migration-warning").hidden = !old.length;
    $("migration-warning").textContent = old.length ? "Saved settings need your attention. " + old.map(function (k) {
      var parts = k.split("."), c = corridor(parts[0]), r = rail(parts[1]);
      return pairName(c) + ", " + railName(c, r) + ": your saved settlement time “" + legacy[k] + "” is no longer supported, because this version cannot check it against your urgency and cut-off filters";
    }).join("; ") + ". " + (old.length === 1 ? "That rail is" : "Those rails are") + " disqualified until you choose a supported settlement time under Editable assumptions or reset all to defaults. Your original saved value is kept in this browser until then." : "";
    renderSharedBar();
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
      var pass = results.filter(function (x) { return x.pass; }).map(function (x) { return railShort(c, x.rail); });
      var fail = results.filter(function (x) { return !x.pass; }).map(function (x) { return railShort(c, x.rail) + " (" + x.fails.map(function (f) { return f.tag.toLowerCase(); }).join(", ") + ")"; });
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
    var keys = x.cost.keys.concat([fxKey(x.corridor)]).filter(function (k, i, a) { return a.indexOf(k) === i; });
    return keys.map(function (k) { return REG[k].label + ": " + PROV_TEXT[prov(k)]; }).join("; ");
  }
  function exportCsv() {
    var cur = corridor(state.corridor);
    var curUsd = ticketUsd(cur, state.amount); // the one rounded USD equivalent, reused for every corridor
    var rows = [];
    CORRIDORS.forEach(function (c) {
      var same = c.from === cur.from, amt = same ? state.amount : mulDivCents(curUsd, usdOf(c), 1);
      var res = RAILS.map(function (r) { return evaluate(c, r, amt); }), order = ranked(res);
      res.forEach(function (x) {
        var k = x.cost;
        rows.push([AS_OF, profile(state.profile).name, model(state.model).name, c.id, c.from, c.to, fxOf(c), usdOf(c),
          amt, x.usdAmount, c.id === cur.id ? "Entered" : same ? "Entered (same send currency)" : "Converted from the entered ticket via USD equivalent",
          urgency(state.urgency).name, submitLine(c, toMin(state.submit)), constraintText(), on("licensed") ? (state.countPayments ? "Yes" : "No") : "Filter off", val(c.id + ".swiftCut") + " " + zoneLabel(zonesOf(c).from) + " (sender local)", val(c.id + ".rampCut") + " " + zoneLabel(zonesOf(c).to) + " (beneficiary local)",
          railName(c, x.rail), x.pass ? "Eligible" : "Disqualified", x.fails.map(function (f) { return f.tag + ": " + f.text; }).join(" | "), x.notes.join(" | "),
          x.speed ? speedLabel(x.speed, x.rail) : GAP,
          k ? k.spreadBps : "", k ? r2(k.spreadAmt) : "", k ? k.jitBps : "", k ? r2(k.jitAmt) : "", k ? k.pctBps : "", k ? r2(k.pctAmt) : "",
          k ? k.fixedCcy + " " + k.fixedOrig : "", k ? r2(k.fixedAmt) : "", k ? r2(k.tx) : "",
          k ? k.wc.rateLabel + " " + k.wc.rate + "%" : "", k ? k.wc.floatDays : "", k ? k.wc.held : "", k ? k.wc.formula : "", k ? r2(k.wc.cost) : "",
          k ? r2(k.total) : "", k ? Math.round(k.totalBps * 10) / 10 : "", k ? r2(k.receive) : "", k ? r2(k.monthly) : "",
          order.indexOf(x) >= 0 ? order.indexOf(x) + 1 : "", k ? PROV_TEXT[k.prov.total] : "", flagsFor(x), CALENDAR_CAVEAT, "ACT/365 for every currency (USD money markets often use ACT/360)"]);
      });
    });
    var headers = ["As of", "Profile", "Prefunding model", "Corridor", "Send currency", "Receive currency", "FX rate (1 send = x receive, indicative assumption)", "USD rate (1 USD = x send, indicative assumption)",
      "Amount (send currency)", "Amount (USD equivalent)", "Amount basis", "Urgency", "Submission time (sender local = converted beneficiary local; standard offsets, daylight saving not modelled)", "Hard filters active", "Payment-services licences counted as licensed issuers", "SWIFT same-day cut-off", "Off-ramp cut-off",
      "Rail", "Eligibility", "Disqualification reasons", "Eligibility notes", "Settlement time",
      "FX spread (bps)", "FX spread (send ccy)", "JIT add-on (bps)", "JIT add-on (send ccy)", "Ramp or % fee (bps)", "Ramp or % fee (send ccy)",
      "Fixed fee (fee currency)", "Fixed fee (send ccy)", "Transaction cost (send ccy)",
      "Working-capital rate", "Float days", "Held days", "Working-capital formula", "Working-capital cost (send ccy)",
      "All-in cost (send ccy)", "All-in cost (bps)", "Receive estimate (receive ccy)", "Monthly cost at profile frequency (send ccy)",
      "Cost order among eligible (no weights)", "Basis of all-in figure", "Assumption flags", "Calendar caveat", "Day count"];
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
      dateLabel: "Printed",
      filters: { Corridor: pairName(c), Ticket: state.amount === null ? "" : amountText(state.amount, c.from), Urgency: urgency(state.urgency).name, "Submitted": submitLine(c, toMin(state.submit)), "Hard filters": constraintText(), "Data as of": U.formatDate(AS_OF) },
      scope: "Indicative model, not a quote and not advice. Figures badged “Editable institutional assumption” are this page’s own uncited starting points; “Source-cited benchmark” figures come from the sources listed, and “Derived from cited range” figures are midpoints of cited ranges. FX rates are indicative assumptions. " + CALENDAR_CAVEAT,
      source: "APAC Cross-Border Rails Comparator · Public sources as of " + U.formatDate(AS_OF),
      print: doPrint
    };
  }
  var disqWasOpen = false, printing = false;
  function beforePrint() {
    // Browser print (Ctrl+P) cannot be cancelled, but with no valid ticket every previous result has already been
    // cleared, so the brief carries only the inputs and the "enter a ticket size" prompt.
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

  function onEdit(el) {
    var key = el.dataset.key; if (!key || !REG[key]) return;
    var d = REG[key], raw = el.value, v;
    if (d.kind === "speed") v = raw === "" ? null : raw;
    else if (d.kind === "time") v = raw;
    else v = raw === "" ? (d.kind === "railnum" ? null : NaN) : parseFloat(raw);
    // Linked FX: on a USD-receive corridor the FX rate is stored as its USD-rate reciprocal.
    var c = corridor(key.split(".")[0]), linked = c && key === c.id + ".fx" && c.to === "USD";
    var bad = (el.validity && el.validity.badInput) || !valid(key, v) || (linked && !valid(c.id + ".usd", 1 / v));
    el.setAttribute("aria-invalid", String(bad));
    $("assume-error").hidden = !document.querySelector('[data-key][aria-invalid="true"]');
    if (bad) return;
    if (linked) setVal(c.id + ".usd", 1 / v); else setVal(key, v);
    var badge = el.parentNode.querySelector(".prov");
    if (badge) badge.outerHTML = provBadge(prov(linked ? c.id + ".usd" : key));
    update();
  }

  // Shared view keeps the address bar in step, so a reload shows the same view. If the edited state no
  // longer fits a link, the stale state is removed from the address bar (a reload would otherwise show the
  // older shared settings) and a visible notice says so. This never writes to localStorage.
  var urlDropped = null;
  function syncSharedUrl() {
    // While values from the link were rejected, keep the original link in the address bar: rewriting it from the
    // cleaned state would make a reload show this comparison without the rejection warning.
    if (!sharedView || sharedView.rejected) return;
    var st = urlState(), fit = U.stateFitsUrl(st, U.URL_STATE_LIMIT);
    if (fit.fits) {
      U.syncUrlState(st);
      if (urlDropped) { urlDropped = null; renderSharedBar(); }
      return;
    }
    var first = !urlDropped;
    urlDropped = { length: fit.length, limit: fit.limit };
    if (location.search) { try { history.replaceState(history.state, "", location.pathname); } catch (e) { /* file:// in some browsers */ } }
    renderSharedBar();
    if (first) U.showToast("Your shared-view settings are now too long for a link, so they were removed from the address bar. Reloading would open your own saved edits, not this view.", "warn");
  }
  // Shared view: a bar with the two ways out, plus a visible warning when the link's settings were not loaded.
  function renderSharedBar() {
    $("shared-bar").hidden = !sharedView;
    $("share-warning").hidden = !shareWarning;
    $("share-warning").textContent = shareWarning ? "Shared settings not loaded in full. " + shareWarning : "";
    var n = $("url-notice");
    n.hidden = !(sharedView && urlDropped);
    n.textContent = sharedView && urlDropped
      ? "Not in the address bar. These settings need " + urlDropped.length.toLocaleString("en-GB") + " characters and a link holds " + urlDropped.limit.toLocaleString("en-GB") + ", so they were removed from the address bar. Reloading this page now opens your own saved edits, not this shared view. To keep these settings, save them as your local defaults, export a CSV, or reset some edits until they fit again."
      : "";
  }
  function leaveSharedView() {
    sharedView = null;
    $("storage-error").hidden = true;
    shareWarning = "";
    urlDropped = null;
    try { history.replaceState(history.state, "", location.pathname); } catch (e) { /* file:// in some browsers */ }
  }
  $("save-shared").addEventListener("click", function () {
    // Only leave shared view (and clear its link) once the write has really happened.
    if (!save(EDIT_KEY, withLegacy(edits))) {
      $("storage-error").textContent = "Not saved. " + STORAGE_HELP + " You are still in the shared view, and its link is unchanged.";
      $("storage-error").hidden = false;
      U.showToast("Shared edits not saved: this browser blocked storage. See the message under the shared-view bar.", "error");
      return;
    }
    storageFailed = false;
    var n = Object.keys(edits).length;
    leaveSharedView();
    renderAssumptions(); update();
    U.showToast("Saved " + n + " shared value" + (n === 1 ? "" : "s") + " as your local defaults. Further edits now save in this browser.", "success");
    log("adopted", "Shared edits saved as local defaults, " + n + " values");
  });
  $("return-local").addEventListener("click", function () {
    loadLocal();
    leaveSharedView();
    state.countPayments = false;
    $("assume-error").hidden = true;
    renderAssumptions(); update();
    U.showToast("Back to your own saved edits (" + Object.keys(edits).length + "). The shared settings were discarded.", "info");
  });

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
    if (!on("licensed")) state.countPayments = false;
    update();
  });
  $("count-payments").addEventListener("change", function () { state.countPayments = this.checked && on("licensed"); update(); });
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
    // In shared view, reset clears only the in-memory shared edits; the user's saved local edits stay untouched.
    var dropped = sharedView ? true : drop(EDIT_KEY);
    edits = {}; if (!sharedView) legacy = {};
    $("assume-error").hidden = true; renderAssumptions(); update();
    $("edit-count").textContent = sharedView ? "Shared view reset to defaults. Your own saved edits are untouched."
      : dropped ? "All values reset to their defaults" : "Reset for this visit only. " + STORAGE_HELP + " Your old saved edits will return when you reload.";
    if (!dropped) U.showToast("Reset not saved: this browser blocked storage, so your old edits will return on reload.", "error");
    $("assume-corridor").focus();
  });

  $("share").addEventListener("click", function () {
    // A blank or invalid ticket would be dropped from the link, which would then open with a default amount.
    if (state.amount === null) {
      U.showToast("Link not copied: enter a valid ticket size first, so the link opens with your amount.", "warn");
      $("amount").focus();
      return;
    }
    // Check against exactly what the decoder accepts (with a safety margin), and refuse rather than copy a link that would open without its edits.
    var st = urlState(), fit = U.stateFitsUrl(st, U.URL_STATE_LIMIT);
    if (!fit.fits) {
      U.showToast("Link not copied: your settings need " + fit.length.toLocaleString("en-GB") + " characters and a share link holds " + fit.limit.toLocaleString("en-GB") + ". Reset some edits or export a CSV instead.", "warn");
      log("share refused", "Too long, " + fit.length + " characters");
      return;
    }
    U.copyShareLink(st, this, { limit: U.URL_STATE_LIMIT, successMessage: "Share link copied. It carries your inputs and " + Object.keys(edits).length + " edited assumption" + (Object.keys(edits).length === 1 ? "" : "s") + " in the URL." });
    log("shared", "Share link, " + state.corridor + ", " + Object.keys(edits).length + " edited values");
  });
  $("export").addEventListener("click", function () {
    if (state.amount === null) { U.showToast("Enter a valid ticket size before exporting the CSV.", "warn"); $("amount").focus(); return; }
    exportCsv();
  });
  $("print").addEventListener("click", function () {
    if (state.amount === null) { U.showToast("Enter a valid ticket size before printing a brief.", "warn"); $("amount").focus(); return; }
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
    if (d.dataset.rail) log("opened", railShort(corridor(state.corridor), rail(d.dataset.rail)) + " details");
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
  if (sharedView && !shareWarning) U.showToast("Shared view loaded" + (sharedView.edits ? " with " + sharedView.edits + " edited values" : "") + ". Edits here are kept for this visit only; your own saved edits are untouched.", "info");
  else if (shareWarning) U.showToast("Shared settings not loaded in full. See the warning at the top of the page.", "warn");

  // Regression-test hook (tests/regression.test.mjs). Does nothing unless a test harness defines it first.
  if (typeof window.__railsTestHook === "function") {
    window.__railsTestHook({
      state: state, parseAmount: parseAmount, usdEquiv: usdEquiv, bandFor: bandFor, valid: valid, cleanEdits: cleanEdits, setVal: setVal, val: val,
      // ctx is merged over the live state, so every input (including the profile and model behind working
      // capital) comes from one explicit context rather than a mix of ctx and global state.
      evaluate: function (corridorId, railId, amount, ctx) {
        var full = {};
        Object.keys(state).forEach(function (k) { full[k] = state[k]; });
        if (ctx) Object.keys(ctx).forEach(function (k) { full[k] = ctx[k]; });
        return evaluate(corridor(corridorId), rail(railId), amount, full);
      },
      mulDivCents: mulDivCents, ticketUsd: function (corridorId, amount) { return ticketUsd(corridor(corridorId), amount); },
      railSpeeds: RAIL_SPEEDS, urlState: urlState, update: update, renderAssumptions: renderAssumptions,
      edits: function () { return edits; }, legacy: function () { return legacy; }, sharedView: function () { return sharedView; }, shareWarning: function () { return shareWarning; }
    });
  }
})();
