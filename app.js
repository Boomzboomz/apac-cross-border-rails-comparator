"use strict";
(function () {
  function $(id) { return document.getElementById(id); }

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
    abs: ["Association of Banks in Singapore: overview of e-payment methods (PDF)", "", "official", "https://abs.org.sg/docs/library/overview-of-all-e-payment-methods.pdf"],
    hitpay: ["HitPay: PromptPay", "", "issuer", "https://hitpayapp.com/sg/promptpay"]
  };

  var SOURCE_GROUPS = [
    ["Rail costs, caps and settlement times (used by the calculator)", ["bis", "remit", "insider", "abs", "dollars", "hitpay"]],
    ["Stablecoin corridors: Singapore", ["mas", "sgRulebook", "rsm", "xsgd", "xusd", "straitsx", "usdg"]],
    ["Stablecoin corridors: Hong Kong", ["hkRulebook", "lawasia", "anchorpoint"]],
    ["Stablecoin corridors: Japan", ["jpRoutes", "theblock", "achivx"]],
    ["Stablecoin corridors: US dollar leg", ["regwatch", "gid", "fdic", "fti", "migration", "maxbit", "cryptoeconomy"]],
    ["Wider source file, not used in this comparison", ["amlzone", "regalert", "usyc", "benji", "ftsg", "castle", "cryptonews", "rwatracker", "rwaf", "ledger", "catalyx", "cammf"]]
  ];

  /* ---------------------------------------------------------------- model */

  var CORRIDORS = [
    { id: "SGD-THB", from: "SGD", to: "THB", unit: "SGD", link: "PayNow–PromptPay",
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Thai baht stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"] },
    { id: "SGD-INR", from: "SGD", to: "INR", unit: "SGD", link: "PayNow–UPI",
      token: "XSGD covers the Singapore dollar leg. The cited sources name no regulated Indian rupee stablecoin, so payout needs a conversion and a local off-ramp.", tokenSrc: ["xsgd"] },
    { id: "SGD-HKD", from: "SGD", to: "HKD", unit: "SGD", link: null,
      token: "XSGD to HKDAP. HKDAP’s issuer is HKMA-licensed and has been rolling out to institutions through Beta Access since 12 Aug 2026, so confirm access first.", tokenSrc: ["xsgd", "hkRulebook"] },
    { id: "SGD-USD", from: "SGD", to: "USD", unit: "SGD", link: null,
      token: "XSGD to a US dollar token such as USDC, XUSD or USDG. US issuers need a licence from 18 Jan 2027, when the GENIUS Act takes effect.", tokenSrc: ["xsgd", "usdg", "regwatch"] },
    { id: "HKD-USD", from: "HKD", to: "USD", unit: "USD", link: null,
      token: "HKDAP to USDC. HKDAP has been rolling out to institutions through Beta Access since 12 Aug 2026, so confirm access first.", tokenSrc: ["hkRulebook", "migration"] },
    { id: "JPY-USD", from: "JPY", to: "USD", unit: "USD", link: null,
      token: "JPYC to USDC. JPYC’s issuer is an FSA-registered fund transfer service provider; a second exchange registered to distribute USDC in Aug 2026. The cited sources state no per-transfer limit, so confirm it with the issuer.", tokenSrc: ["jpRoutes", "achivx"] }
  ];
  var CCY_NAMES = { SGD: "Singapore dollar", THB: "Thai baht", INR: "Indian rupee", HKD: "Hong Kong dollar", USD: "US dollar", JPY: "Japanese yen" };
  var SYMBOL = { SGD: "S$", USD: "US$" };

  var BANDS = [
    { id: "b1", name: "Retail", from: 0, label: "under 10,000" },
    { id: "b2", name: "SME", from: 10000, label: "10,000 and over" },
    { id: "b3", name: "Corporate", from: 100000, label: "100,000 and over" },
    { id: "b4", name: "Treasury", from: 1000000, label: "1,000,000 and over" }
  ];
  var PRESETS = [[500, "Retail"], [10000, "SME"], [100000, "Corporate"], [1000000, "Treasury"]];
  var URGENCY = [
    { id: "standard", name: "Standard (T+1–T+3)", phrase: "standard T+1 to T+3 settlement", allows: ["s60", "s5m", "day", "t13"] },
    { id: "sameday", name: "Same-day business hours", phrase: "same-day settlement in business hours", allows: ["s60", "s5m", "day"] },
    { id: "now", name: "24/7 / weekend immediate", phrase: "immediate settlement at any hour", allows: ["s60", "s5m"] }
  ];
  var SPEEDS = { s60: "Under 60 seconds, 24/7", s5m: "Under 5 minutes, 24/7", day: "Same business day", t13: "T+1 to T+3", d25: "2 to 5 days" };
  var LINK_CAP = 1000;

  // Starting values sit at the top, middle or bottom of each published range. See "How the starting values were set".
  var RAILS = [
    { id: "swift", name: "SWIFT correspondent banking", short: "SWIFT correspondent",
      defaults: function () { return { b1: 335, b2: 120, b3: 75, b4: 30, pct: 0, fixed: 32.5, speed: "t13" }; },
      range: "Retail spread 200–470 bps (BIS). Working ranges: 30–120 bps institutional, US$15–50 wire fee (no direct citation). T+1 to T+3, or 2 to 5 days on multi-hop intra-Asia lanes.", src: ["bis", "insider"] },
    { id: "link", name: "Local instant payment linkage", short: "Instant linkage",
      defaults: function (c) { return c.link ? { b1: 90, b2: 90, b3: 90, b4: 90, pct: 0, fixed: 0, speed: "s60" } : { b1: null, b2: null, b3: null, b4: null, pct: null, fixed: null, speed: null }; },
      range: "Spread typically 30–150 bps. Transfer fee often waived. Under 60 seconds.", src: ["dollars", "abs", "hitpay"] },
    { id: "coin", name: "Regulated stablecoin corridor", short: "Stablecoin corridor",
      defaults: function () { return { b1: 45, b2: 45, b3: 27.5, b4: 10, pct: 0, fixed: 1, speed: "s5m" }; },
      range: "Working range: 10–45 bps for ramps and FX together, institutional tickets only. Network fee under US$1 (no direct citation). Under 5 minutes on-chain.", src: ["bis"] }
  ];
  var FIELDS = ["b1", "b2", "b3", "b4", "pct", "fixed", "speed"];
  function corridor(id) { return CORRIDORS.filter(function (c) { return c.id === id; })[0]; }
  function rail(id) { return RAILS.filter(function (r) { return r.id === id; })[0]; }

  /* ---------------------------------------------------------------- storage */

  var LOG_KEY = "apac-rails-comparator-log", EDIT_KEY = "apac-rails-comparator-edits";
  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked: work without it */ } }
  function drop(key) { try { localStorage.removeItem(key); } catch (e) { /* storage blocked */ } }

  function validValue(field, v) {
    if (v === null) return true;
    return field === "speed" ? Object.prototype.hasOwnProperty.call(SPEEDS, v) : typeof v === "number" && isFinite(v) && v >= 0;
  }
  var edits = (function () {
    var raw = load(EDIT_KEY), out = {};
    if (!raw || typeof raw !== "object") return out;
    CORRIDORS.forEach(function (c) { RAILS.forEach(function (r) { FIELDS.forEach(function (f) {
      var k = c.id + "." + r.id + "." + f;
      if (Object.prototype.hasOwnProperty.call(raw, k) && validValue(f, raw[k])) out[k] = raw[k];
    }); }); });
    return out;
  })();
  function isEdited(c, r, f) { return Object.prototype.hasOwnProperty.call(edits, c.id + "." + r.id + "." + f); }
  function value(c, r, f) { return isEdited(c, r, f) ? edits[c.id + "." + r.id + "." + f] : r.defaults(c)[f]; }
  function setValue(c, r, f, v) {
    var k = c.id + "." + r.id + "." + f;
    if (v === r.defaults(c)[f]) delete edits[k]; else edits[k] = v;
    save(EDIT_KEY, edits);
  }

  /* ---------------------------------------------------------------- state and formatting */

  var state = { corridor: "SGD-THB", amount: 10000, urgency: "standard" };

  function num(v, min, max) { return v.toLocaleString("en-US", { minimumFractionDigits: min, maximumFractionDigits: max }); }
  function bps(v) { return num(v, 0, 1) + " bps"; }
  function money(v, c) { return SYMBOL[c.unit] + num(v, 2, 2); }
  function amountText(v, c) { return SYMBOL[c.unit] + (v % 1 ? num(v, 2, 2) : num(v, 0, 0)); }
  function pairName(c) { return c.from + " to " + c.to; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function link(id, text) {
    return '<a href="' + esc(SOURCES[id][3]) + '" target="_blank" rel="noopener noreferrer">' + esc(text || SOURCES[id][0]) + "</a>";
  }
  var CITE = { bis: "BIS WP 1385", insider: "Stablecoin Insider", dollars: "Dollars and Sense", abs: "ABS", hitpay: "HitPay", remit: "World Bank RPW 54", xsgd: "XSGD", hkRulebook: "HK licences", usdg: "USDC and USDG", regwatch: "GENIUS tracker", migration: "USDC", jpRoutes: "Japan issuer routes", achivx: "Japan register" };
  function cites(ids) { return ids.map(function (i) { return link(i, CITE[i]); }).join(", "); }
  function bandFor(amount) { return BANDS.filter(function (b) { return amount >= b.from; }).pop(); }

  /* ---------------------------------------------------------------- evaluation
     Every gate is pass or fail. Nothing is weighted or scored. */

  function evaluate(c, r, amount, urgency) {
    var band = bandFor(amount), u = URGENCY.filter(function (x) { return x.id === urgency; })[0];
    var spread = value(c, r, band.id), pct = value(c, r, "pct"), fixed = value(c, r, "fixed"), speed = value(c, r, "speed");
    var out = { rail: r, band: band, speed: speed, fails: [], notes: [], cost: null, unpriced: false };

    if (r.id === "link" && !c.link) {
      out.fails.push({ tag: "No linkage", text: "The cited sources show no direct instant-payment linkage for " + pairName(c) + ". The linkages they cover from Singapore are PayNow–PromptPay, PayNow–UPI and PayNow–DuitNow." });
    } else {
      if (r.id === "link") {
        if (amount > LINK_CAP) out.fails.push({ tag: "Over daily cap", text: amountText(amount, c) + " is over the S$1,000 a day retail cap on " + c.link + "." });
        else out.notes.push("Within the S$1,000 a day retail cap on " + c.link + ", if nothing else has used it today.");
      }
      if (!speed) out.fails.push({ tag: "No settlement time", text: "No settlement time is set for this rail, so it cannot be checked against your urgency." });
      else if (u.allows.indexOf(speed) < 0) out.fails.push({ tag: "Too slow", text: "Settles in " + SPEEDS[speed].replace("Same", "the same") + ", which misses " + u.phrase + "." });
      else out.notes.push("Settlement time (" + SPEEDS[speed].replace(/^Under/, "under").replace(/^Same/, "same") + ") meets " + u.phrase + ".");
    }
    if (r.id === "coin" && !out.fails.length && urgency !== "standard") out.notes.push("That is the on-chain leg. Bank on-ramp and off-ramp hours are not stated in the sources, so confirm them.");
    out.pass = !out.fails.length;

    if (spread !== null && pct !== null && fixed !== null) {
      var s = amount * spread / 1e4, p = amount * pct / 1e4;
      out.cost = { spreadBps: spread, spreadAmt: s, pctBps: pct, pctAmt: p, fixedAmt: fixed, fixedBps: fixed / amount * 1e4, total: s + p + fixed, totalBps: (s + p + fixed) / amount * 1e4 };
    }
    // The published stablecoin range is institutional, so a retail figure is a stand-in until the user replaces it.
    out.standIn = r.id === "coin" && band.id === "b1" && !isEdited(c, r, "b1");
    out.edited = [band.id, "pct", "fixed", "speed"].some(function (f) { return isEdited(c, r, f); });
    return out;
  }

  var HOURS = {
    swift: "Bank business hours. Cut-off times: not publicly disclosed in the cited sources; ask your bank.",
    link: "24 hours a day, 7 days a week. No cut-off.",
    coin: "On-chain transfers run 24/7/365. Bank ramp cut-offs: not publicly disclosed in the cited sources."
  };
  function tradeOffs(c, r) {
    if (r.id === "swift") return ["Not subject to the instant linkages’ S$1,000 cap, but slower, and intermediary banks may deduct further charges.", "The size of intermediary deductions is not publicly disclosed. Add it to the fixed fee if you know it.", "Multi-hop intra-Asia B2B payments can take 2 to 5 days."];
    if (r.id === "link") return c.link
      ? ["The S$1,000 a day cap rules out corporate and treasury tickets unless wholesale linkages arrive, for example through Project Nexus.", "The bank’s FX spread still applies even when the transfer fee is waived.", "Merchant QR payments price differently: HitPay discloses about 1.0% FX markup plus a merchant fee."]
      : ["There is no direct linkage to price, so use one of the other rails or a fintech transfer operator.", "The linkages that do exist carry a S$1,000 a day retail cap, so they suit small personal transfers rather than business tickets."];
    return ["BIS Working Paper 1385 finds that liquidity between US dollar stablecoins and non-US currencies is generally very thin, which can widen the spread.", "The on-chain fee is negligible, but BIS notes that conversion, trading and withdrawal fees at the on-ramp and off-ramp can add substantially to the total.", c.token];
  }
  function railName(c, r) { return r.id === "link" && c.link ? c.link + " linkage" : r.name; }

  /* ---------------------------------------------------------------- rendering */

  function verdict(c, results) {
    var pass = results.filter(function (x) { return x.pass; });
    var u = URGENCY.filter(function (x) { return x.id === state.urgency; })[0];
    var lead = amountText(state.amount, c) + ", " + pairName(c) + ", " + u.phrase + ": ";
    if (!pass.length) return lead + "no rail passes every check. The reasons are listed against each rail.";
    lead += pass.length + " of 3 rails " + (pass.length === 1 ? "passes" : "pass") + ". ";
    var priced = pass.filter(function (x) { return x.cost && !x.standIn; }).sort(function (a, b) { return a.cost.total - b.cost.total; });
    var standIn = pass.filter(function (x) { return x.standIn && x.cost; })[0];
    var s = "";
    if (priced.length) {
      var a = priced[0], b = priced[1], fig = bps(a.cost.totalBps) + " (" + money(a.cost.total, c) + ")";
      if (!b) s = (pass.length > 1 && !standIn ? "Only " + railName(c, a.rail).replace(/^Regulated/, "the regulated") + " has a complete cost" : railName(c, a.rail) + (standIn ? " is the only one with a benchmark for this ticket size, at " : " costs ")) + (pass.length > 1 && !standIn ? ", at " : "") + fig + ".";
      else if (Math.abs(a.cost.total - b.cost.total) < 0.005) s = railName(c, a.rail) + " and " + railName(c, b.rail) + " tie at " + fig + ".";
      else s = railName(c, a.rail) + " costs least at " + fig + ", against " + bps(b.cost.totalBps) + " (" + money(b.cost.total, c) + ") for " + railName(c, b.rail).replace(/^Regulated/, "the regulated") + ".";
    }
    if (standIn && !priced.length) return lead + "Only the stablecoin corridor passes, and its benchmark covers institutional tickets only, so there is no reliable cost for this size.";
    if (standIn) s += " The stablecoin figure is left out of this ranking because its benchmark covers institutional tickets only.";
    return lead + s;
  }

  function badge(x) { return x.pass ? '<span class="badge badge-live">Passes all checks</span>' : '<span class="badge badge-adverse">' + esc(x.fails[0].tag) + "</span>"; }

  function renderEligibility(c, results) {
    $("eligibility").innerHTML = results.map(function (x) {
      var lines = x.fails.map(function (f) { return f.text; });
      if (x.pass) lines = x.notes;
      return '<li><div class="elig-head"><strong>' + esc(railName(c, x.rail)) + "</strong>" + badge(x) + "</div><p>" + esc(lines.join(" ")) + "</p></li>";
    }).join("");
  }

  function renderCards(c, results) {
    var openIds = [].map.call(document.querySelectorAll(".rail-card details[open]"), function (d) { return d.dataset.rail; });
    $("cards").innerHTML = results.map(function (x) {
      var r = x.rail, k = x.cost, cost;
      if (k) {
        cost = '<p class="rail-total">' + esc(bps(k.totalBps)) + '</p><p class="rail-amount">' + esc(money(k.total, c)) + " all-in" + (x.pass ? "" : ", indicative only") + "</p>";
      } else {
        cost = '<p class="rail-total is-empty">No cost to show</p><p class="rail-amount">' + (r.id === "link" && !c.link ? "Not publicly disclosed: no linkage to price" : "Fill in every assumption for this rail") + "</p>";
      }
      var flags = [];
      if (x.standIn) flags.push("No retail figure is available. This uses the top of the institutional range, so actual cost may be higher.");
      if (x.edited) flags.push("Includes your edits.");
      return '<article class="card rail-card' + (x.pass ? "" : " is-blocked") + '"><h3>' + esc(r.name) + '</h3><p class="rail-sub">' +
        esc(r.id === "swift" ? "Bank wire through correspondents" : r.id === "link" ? (c.link || "No direct linkage for " + pairName(c)) : "Institutional on-chain settlement") + "</p>" + badge(x) + cost +
        (flags.length ? '<p class="rail-flag">' + esc(flags.join(" ")) + "</p>" : "") +
        '<dl class="facts"><div><dt>FX spread</dt><dd class="n">' + (k ? esc(bps(k.spreadBps)) : "–") + '</dd></div><div><dt>Fixed, network and ramp fees</dt><dd class="n">' + (k ? esc(money(k.fixedAmt + k.pctAmt, c)) : "–") + "</dd></div></dl>" +
        '<dl class="facts facts-text"><div><dt>Settlement time</dt><dd>' + esc(x.speed ? SPEEDS[x.speed] : "Not publicly disclosed") + "</dd></div><div><dt>Hours and cut-offs</dt><dd>" + esc(r.id === "link" && !c.link ? "Not applicable" : HOURS[r.id]) + "</dd></div><div><dt>Main trade-off</dt><dd>" + esc(tradeOffs(c, r)[0]) + "</dd></div></dl>" +
        '<details data-rail="' + r.id + '"' + (openIds.indexOf(r.id) >= 0 ? " open" : "") + "><summary>More on liquidity and operations</summary><ul>" + tradeOffs(c, r).slice(1).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul><p class="cite">Sources: ' + cites(r.src.concat(r.id === "coin" ? c.tokenSrc : [])) + "</p></details></article>";
    }).join("");
  }

  function renderBreakdown(c, results) {
    function two(a, b) { return '<span class="cell-main">' + esc(a) + '</span><span class="cell-sub">' + esc(b) + "</span>"; }
    function row(label, fn, cls) {
      return "<tr" + (cls ? ' class="' + cls + '"' : "") + '><th scope="row">' + label + "</th>" + results.map(function (x) { return '<td class="num">' + (x.cost ? fn(x.cost, x) : "–") + "</td>"; }).join("") + "</tr>";
    }
    $("breakdown-head").innerHTML = '<tr><th scope="col">Cost on ' + esc(amountText(state.amount, c)) + "</th>" + results.map(function (x) { return '<th scope="col" class="num">' + esc(x.rail.short) + "</th>"; }).join("") + "</tr>";
    $("breakdown").innerHTML =
      row("FX spread", function (k) { return two(money(k.spreadAmt, c), bps(k.spreadBps)); }) +
      row("Ramp or percentage fee", function (k, x) { return x.rail.id === "coin" && k.pctBps === 0 ? two("Included", "in the spread range") : two(money(k.pctAmt, c), bps(k.pctBps)); }) +
      row("Fixed wire or network fee", function (k) { return two(money(k.fixedAmt, c), bps(k.fixedBps)); }) +
      row("All-in cost", function (k) { return two(money(k.total, c), bps(k.totalBps)); }, "total-row") +
      "<tr><th scope=\"row\">Eligibility</th>" + results.map(function (x) { return '<td class="num">' + badge(x) + "</td>"; }).join("") + "</tr>";
  }

  function niceStep(max, n) {
    var raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  function renderChart(c, results) {
    var host = $("chart"), W = Math.max(260, host.clientWidth), rowH = 66, top = 4, H = top + rowH * 3 + 26;
    var labels = results.map(function (x) { return x.cost ? bps(x.cost.totalBps) + " · " + money(x.cost.total, c) : ""; });
    var right = Math.max.apply(null, labels.map(function (l) { return l.length; })) * 7.6 + 16;
    var max = Math.max.apply(null, results.map(function (x) { return x.cost ? x.cost.totalBps : 0; })) || 1;
    var plot = Math.max(60, W - right), step = niceStep(max, W < 520 ? 2 : 5), end = max;
    function X(v) { return v / end * plot; }
    var s = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="All-in cost by rail, in basis points and currency">';
    for (var t = 0; t <= end * 1.0001; t += step) {
      s += '<line class="' + (t ? "grid" : "base") + '" x1="' + (X(t) + 0.5) + '" x2="' + (X(t) + 0.5) + '" y1="' + top + '" y2="' + (top + rowH * 3) + '"/>' +
        '<text x="' + X(t) + '" y="' + (H - 8) + '" text-anchor="' + (t ? "middle" : "start") + '">' + num(t, 0, 2) + (t ? "" : " bps") + "</text>";
    }
    results.forEach(function (x, i) {
      var y = top + i * rowH, by = y + 28, h = 20, k = x.cost;
      var status = x.pass ? (x.standIn ? (W < 420 ? "institutional pricing" : "passes; institutional pricing only") : "passes all checks") : x.fails[0].tag.toLowerCase() + (k ? "; indicative only" : "");
      s += '<g class="bar' + (x.pass ? "" : " blocked") + '" data-i="' + i + '"' + (k ? ' tabindex="0" role="img" aria-label="' + esc(railName(c, x.rail) + ": " + labels[i] + ", " + status) + '"' : "") + '><rect class="hit" x="0" y="' + (y + 2) + '" width="' + W + '" height="' + (rowH - 8) + '"/>' +
        '<text class="bar-label" x="6" y="' + (y + 19) + '">' + esc(x.rail.short) + '<tspan class="bar-status" dx="8">' + esc(status) + "</tspan></text>";
      if (k) {
        var fees = k.pctBps + k.fixedBps, w1 = X(k.spreadBps), w2 = X(fees), both = w1 > 3 && w2 > 3;
        if (w1 > 0) s += seg("spread", 0, by, both ? w1 - 1 : w1, h, !both);
        if (w2 > 0.2) s += seg("fees", both ? w1 + 1 : w1, by, Math.max(1, both ? w2 - 1 : w2), h, true);
        s += '<text class="bar-value" x="' + (X(k.totalBps) + 8) + '" y="' + (by + 15) + '">' + esc(labels[i]) + "</text>";
      } else s += '<text class="bar-none" x="6" y="' + (by + 15) + '">No cost to plot</text>';
      s += "</g>";
    });
    host.innerHTML = s + "</svg>";
    chartResults = results;
  }
  function seg(cls, x, y, w, h, round) {
    var q = round ? Math.min(4, w) : 0;
    return '<path class="' + cls + '" d="M' + x + " " + y + "h" + (w - q) + "q" + q + " 0 " + q + " " + q + "v" + (h - 2 * q) + "q0 " + q + " " + -q + " " + q + "h" + -(w - q) + 'z"/>';
  }

  var chartResults = [], tip = $("tooltip");
  function showTip(g, x, y) {
    var r = chartResults[+g.dataset.i], k = r && r.cost, c = corridor(state.corridor);
    if (!k) { tip.hidden = true; return; }
    tip.innerHTML = "<strong>" + esc(bps(k.totalBps) + ", " + money(k.total, c)) + "</strong>" + esc(railName(c, r.rail)) +
      "<br>FX spread: " + esc(bps(k.spreadBps) + ", " + money(k.spreadAmt, c)) + "<br>Fees: " + esc(bps(k.pctBps + k.fixedBps) + ", " + money(k.pctAmt + k.fixedAmt, c));
    tip.hidden = false;
    tip.style.left = Math.max(8, Math.min(x + 14, window.innerWidth - tip.offsetWidth - 8)) + "px";
    tip.style.top = (y + 16 + tip.offsetHeight > window.innerHeight ? y - tip.offsetHeight - 12 : y + 16) + "px";
  }

  function renderResults() {
    var c = corridor(state.corridor), ok = state.amount !== null;
    $("results").hidden = !ok;
    $("amount").setAttribute("aria-invalid", String(!ok));
    $("amount-error").hidden = ok;
    [].forEach.call($("presets").children, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.amount === state.amount)); });
    [].forEach.call($("urgency").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.urgency === state.urgency)); });
    if (!ok) {
      $("verdict").textContent = "Enter a transfer amount to compare the rails.";
      $("eligibility").innerHTML = "";
      return null;
    }
    var results = RAILS.map(function (r) { return evaluate(c, r, state.amount, state.urgency); });
    $("verdict").textContent = verdict(c, results);
    renderEligibility(c, results);
    renderCards(c, results);
    renderBreakdown(c, results);
    renderChart(c, results);
    markEdits();
    return results;
  }

  /* ---------------------------------------------------------------- assumptions */

  function renderAssumptions() {
    var c = corridor(state.corridor), sym = SYMBOL[c.unit];
    $("assume-corridor").value = c.id;
    $("assume-head").innerHTML = '<tr><th scope="col">Rail</th>' + BANDS.map(function (b) { return '<th scope="col" class="num" data-band="' + b.id + '">' + b.name + " spread<small>bps, " + b.label + "</small></th>"; }).join("") +
      '<th scope="col" class="num">Ramp or % fee<small>bps</small></th><th scope="col" class="num">Fixed fee<small>wire or network, ' + sym + '</small></th><th scope="col">Settlement time</th></tr>';
    $("assume").innerHTML = RAILS.map(function (r) {
      function cell(f, label) {
        var v = value(c, r, f);
        return '<td class="num" data-label="' + esc(label) + '"' + (f[0] === "b" ? ' data-band="' + f + '"' : "") + '><input type="number" inputmode="decimal" min="0" step="any" data-rail="' + r.id + '" data-field="' + f + '" value="' + (v === null ? "" : v) + '" placeholder="None" aria-label="' + esc(r.name + ", " + label) + '"></td>';
      }
      var sp = value(c, r, "speed");
      return '<tr><th scope="row">' + esc(r.name) + '<small>' + esc(r.id === "link" && !c.link ? "No direct linkage for this corridor. Anything you enter is shown as indicative only." : r.range) + " " + cites(r.src) + "</small></th>" +
        BANDS.map(function (b) { return cell(b.id, b.name + " spread, bps"); }).join("") + cell("pct", "Ramp or % fee, bps") + cell("fixed", "Fixed fee, " + sym) +
        '<td data-label="Settlement time"><select data-rail="' + r.id + '" data-field="speed" aria-label="' + esc(r.name) + ', settlement time"><option value="">Not publicly disclosed</option>' +
        Object.keys(SPEEDS).map(function (k) { return '<option value="' + k + '"' + (k === sp ? " selected" : "") + ">" + SPEEDS[k] + "</option>"; }).join("") + "</select></td></tr>";
    }).join("");
    markEdits();
  }
  function markEdits() {
    var c = corridor(state.corridor), n = Object.keys(edits).length, band = state.amount === null ? null : bandFor(state.amount).id;
    [].forEach.call($("assume").querySelectorAll("[data-field]"), function (el) { el.classList.toggle("is-edited", isEdited(c, rail(el.dataset.rail), el.dataset.field)); });
    [].forEach.call(document.querySelectorAll("#assume-table [data-band]"), function (el) { el.classList.toggle("in-use", el.dataset.band === band); });
    $("edit-count").textContent = n ? n + (n === 1 ? " value" : " values") + " edited across all corridors, saved in this browser" : "All values are at their public benchmarks";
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
      var c = corridor(state.corridor), ctx = pairName(c) + ", " + amountText(state.amount, c) + ", " + state.urgency;
      var pass = results.filter(function (x) { return x.pass; }).map(function (x) { return x.rail.short; });
      var fail = results.filter(function (x) { return !x.pass; }).map(function (x) { return x.rail.short + " (" + x.fails[0].tag.toLowerCase() + ")"; });
      var key = ctx + pass + fail;
      if (key === lastLogged) return;
      lastLogged = key;
      if (pass.length) log("shown", ctx + ": " + pass.join("; "));
      if (fail.length) log("filtered", ctx + ": " + fail.join("; "));
    }, 600);
  }
  function update() { logResults(renderResults()); }

  /* ---------------------------------------------------------------- reference table and sources */

  var BENCHMARKS = [
    ["World Bank: global average cost of sending US$200", "6.36%", "Q3 2025", "Context", ["remit", "insider"]],
    ["World Bank: International MTO Index", "5.52%", "Q3 2025", "Context", ["remit"]],
    ["World Bank: G20 average", "5.68%", "Q3 2025", "Context", ["remit"]],
    ["UN Sustainable Development Goal target", "3.00%", "Target", "Context", ["remit"]],
    ["Retail bank wire: FX markup, from a small BIS sample", "200–470 bps", "Oct 2026", "SWIFT, Retail", ["bis"]],
    ["Bank wire: explicit fee, before intermediary deductions", "US$15–50", "Not stated", "SWIFT, fixed fee", null],
    ["Institutional bank wire: FX spread", "30–120 bps", "Not stated", "SWIFT, SME and above", null],
    ["Multi-hop intra-Asia B2B wire: settlement", "2–5 days", "Oct 2026", "Settlement option", ["insider"]],
    ["Fintech MTO: median all-in cost on US$10,000 sent from the US to developed-market currencies", "US$40–60 (40–60 bps)", "Oct 2026", "Context", ["bis"]],
    ["Institutional or OTC stablecoin corridor: ramps plus FX", "10–45 bps", "Not stated", "Stablecoin spread", null],
    ["Stablecoin network fee on lower-cost chains", "Under US$1", "Not stated", "Stablecoin, fixed fee", null],
    ["Instant linkage: retail transfer fee", "Often S$0", "Not stated", "Linkage, fixed fee", ["dollars", "abs"]],
    ["Instant linkage: bank FX spread", "30–150 bps", "Not stated", "Linkage spread", ["dollars"]],
    ["Instant linkage: retail daily cap", "S$1,000", "Not stated", "Linkage gate", ["dollars", "abs"]],
    ["HitPay merchant QR: FX markup, before merchant fee", "About 1.0%", "Not stated", "Context", ["hitpay"]]
  ];
  function renderStatic() {
    $("benchmarks").innerHTML = BENCHMARKS.map(function (b) {
      return '<tr><th scope="row">' + esc(b[0]) + '</th><td class="num">' + esc(b[1]) + "</td><td>" + esc(b[2]) + "</td><td>" + esc(b[3]) + "</td><td>" + (b[4] ? cites(b[4]) : "Working range, no direct citation") + "</td></tr>";
    }).join("");
    $("source-groups").innerHTML = SOURCE_GROUPS.map(function (g) {
      return "<section><h3>" + esc(g[0]) + "</h3><ul>" + g[1].map(function (id) {
        var s = SOURCES[id], kind = { official: "Official", issuer: "Issuer", secondary: "Secondary" }[s[2]];
        return "<li>" + link(id) + ' <span class="kind">' + kind + (s[1] ? ", " + esc(s[1]) : "") + '</span><span class="url">' + esc(s[3]) + "</span></li>";
      }).join("") + "</ul></section>";
    }).join("");
  }

  /* ---------------------------------------------------------------- controls */

  var options = CORRIDORS.map(function (c) { return '<option value="' + c.id + '">' + c.from + " → " + c.to + (c.link ? " (" + c.link + ")" : "") + "</option>"; }).join("");
  $("corridor").innerHTML = options;
  $("assume-corridor").innerHTML = options;
  $("urgency").innerHTML = URGENCY.map(function (u) { return '<button type="button" class="filter-pill" data-urgency="' + u.id + '">' + u.name + "</button>"; }).join("");

  function setCorridor(id) {
    state.corridor = id;
    var c = corridor(id), sym = SYMBOL[c.unit];
    $("corridor").value = id;
    $("amount-label").textContent = "Transfer amount, " + sym;
    $("amount-hint").textContent = c.unit === c.from
      ? "In " + CCY_NAMES[c.from] + "s, the sending currency."
      : "In US dollar equivalent of the " + CCY_NAMES[c.from] + " amount you send. Published fees are in US dollars, so no exchange rate is assumed.";
    $("presets").innerHTML = PRESETS.map(function (p) { return '<button type="button" class="filter-pill" data-amount="' + p[0] + '">' + sym + num(p[0], 0, 0) + " " + p[1] + "</button>"; }).join("");
    renderAssumptions();
    update();
  }
  function parseAmount(s) {
    s = s.replace(/[,\s]/g, "");
    if (!/^\d+(\.\d{0,2})?$/.test(s)) return null;
    var v = parseFloat(s);
    return v >= 1 && v <= 1e9 ? v : null;
  }

  $("corridor").addEventListener("change", function () { setCorridor(this.value); });
  $("assume-corridor").addEventListener("change", function () { setCorridor(this.value); });
  $("amount").addEventListener("input", function () { state.amount = parseAmount(this.value); update(); });
  $("amount").addEventListener("blur", function () { if (state.amount !== null) this.value = num(state.amount, 0, 2); });
  $("presets").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    state.amount = +b.dataset.amount; $("amount").value = num(state.amount, 0, 0); update();
  });
  $("urgency").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    state.urgency = b.dataset.urgency; update();
  });
  $("assume").addEventListener("input", function (e) {
    var el = e.target, f = el.dataset.field; if (!f) return;
    var v = el.value === "" ? null : f === "speed" ? el.value : parseFloat(el.value);
    var bad = (el.validity && el.validity.badInput) || !validValue(f, v);
    el.setAttribute("aria-invalid", String(bad));
    $("assume-error").hidden = !$("assume").querySelector('[aria-invalid="true"]');
    if (bad) return;
    setValue(corridor(state.corridor), rail(el.dataset.rail), f, v);
    update();
  });
  $("reset").addEventListener("click", function () {
    edits = {}; drop(EDIT_KEY); $("assume-error").hidden = true; renderAssumptions(); update();
    $("edit-count").textContent = "All values reset to their public benchmarks";
    $("assume-corridor").focus();
  });
  document.addEventListener("toggle", function (e) {
    var d = e.target;
    if (d.id === "log") renderLog();
  }, true);
  // Logged from the click, not the toggle event, which also fires when an open panel is re-rendered.
  document.addEventListener("click", function (e) {
    var sum = e.target.closest("summary"), d = sum && sum.parentNode;
    if (!d || d.open) return;
    if (d.dataset.rail) log("opened", rail(d.dataset.rail).short + " details");
    else if (d.id === "assumptions") log("opened", "Editable assumptions");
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
  setCorridor(state.corridor);
})();
