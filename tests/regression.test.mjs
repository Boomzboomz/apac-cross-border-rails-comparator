// Regression tests for the code-review must-fix items. Zero dependencies: run with `node --test`.
// app.js and suite-utils.js run unmodified inside a node:vm context with a minimal DOM, location,
// history and localStorage. app.js hands its internals to window.__railsTestHook.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SUITE_SRC = readFileSync(join(ROOT, "suite-utils.js"), "utf8");
const APP_SRC = readFileSync(join(ROOT, "app.js"), "utf8");
const EDIT_KEY = "apac-rails-comparator-edits-v2";

class El {
  constructor(id) {
    Object.assign(this, { id, innerHTML: "", textContent: "", hidden: false, value: "", checked: false, disabled: false, open: false,
      dataset: {}, style: {}, children: [], attrs: {}, listeners: {}, parentNode: null, clientWidth: 640 });
    const classes = new Set();
    this.classList = { add: (c) => classes.add(c), remove: (c) => classes.delete(c), contains: (c) => classes.has(c),
      toggle: (c, f) => ((f === undefined ? !classes.has(c) : f) ? classes.add(c) : classes.delete(c)) };
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(t, fn) { (this.listeners[t] ||= []).push(fn); }
  fire(t, extra = {}) { for (const fn of this.listeners[t] || []) fn.call(this, { target: this, ...extra }); }
  querySelector() { return null; }
  querySelectorAll() { return []; }
  insertAdjacentHTML() {}
  focus() {}
  closest() { return null; }
  matches() { return false; }
  contains() { return true; }
  appendChild(c) { this.children.push(c); c.parentNode = this; return c; }
  removeChild() {}
  insertBefore(c) { return c; }
  getBoundingClientRect() { return { left: 0, top: 0, right: 0, bottom: 0 }; }
}

class MemoryStorage {
  constructor(opts = {}) { this.map = new Map(); this.opts = opts; }
  quota() { const e = new Error("The quota has been exceeded."); e.name = "QuotaExceededError"; return e; }
  getItem(k) { if (this.opts.failGet) { const e = new Error("blocked"); e.name = "SecurityError"; throw e; } return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { if (this.opts.failSet) throw this.quota(); this.map.set(k, String(v)); }
  removeItem(k) { if (this.opts.failRemove) throw this.quota(); this.map.delete(k); }
}

function boot({ search = "", storage = new MemoryStorage(), qsa = {} } = {}) {
  const els = new Map();
  const document = {
    title: "", activeElement: null, body: new El("body"),
    getElementById(id) { if (!els.has(id)) els.set(id, new El(id)); return els.get(id); },
    querySelector() { return null; }, querySelectorAll(sel) { return qsa[sel] || []; },
    createElement() { return new El(""); }, addEventListener() {}
  };
  const location = { search, hash: "", pathname: "/index.html", origin: "https://example.test",
    get href() { return this.origin + this.pathname + this.search; } };
  const history = { state: null, replaceState(_s, _t, url) { const i = String(url).indexOf("?"); location.search = i >= 0 ? String(url).slice(i) : ""; } };
  const toasts = [], copied = [];
  let hook = null;
  const sandbox = {
    document, location, history, localStorage: storage, navigator: {}, isSecureContext: true, innerWidth: 1200, innerHeight: 800,
    setTimeout: () => 0, clearTimeout: () => {}, addEventListener() {}, print() {},
    URLSearchParams, TextEncoder, TextDecoder, btoa, atob, console,
    __railsTestHook: (h) => { hook = h; }
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(SUITE_SRC, sandbox, { filename: "suite-utils.js" });
  sandbox.SuiteUtils.showToast = (message, kind) => toasts.push({ message, kind });
  sandbox.SuiteUtils.copyShareLink = (st) => { copied.push(st); return Promise.resolve(true); };
  vm.runInContext(APP_SRC, sandbox, { filename: "app.js" });
  assert.ok(hook, "app.js exposed its test hook");
  return { hook, $: (id) => document.getElementById(id), toasts, copied, location, storage, U: sandbox.SuiteUtils };
}

const tags = (x) => x.fails.map((f) => f.tag);
const plain = (v) => JSON.parse(JSON.stringify(v)); // objects from the vm realm
const allText = (x) => x.fails.map((f) => f.text).concat(x.notes).join(" ");
function ctx(over) { return { profile: "corp", model: "wallet", urgency: "sameday", submit: "10:00", constraints: [], countPayments: false, ...over }; }

/* 1. JIT funding delay vs same-day urgency ---------------------------------------------------- */

test("1: JIT funding at 23:00 cannot pass same-day settlement, with or without the cut-off filter", () => {
  const { hook } = boot();
  const jit = ctx({ model: "jit", submit: "23:00" });
  const r = hook.evaluate("SGD-MYR", "coin", 250000, jit);
  assert.equal(r.pass, false);
  assert.ok(tags(r).includes("Misses same day"), tags(r).join());
  assert.match(allText(r), /01:05 SGT \(UTC\+8\) the next day/);
  const withCut = hook.evaluate("SGD-MYR", "coin", 250000, { ...jit, constraints: ["cutoff"] });
  assert.equal(withCut.pass, false);
  // A 72-hour funding leg also fails, at any submission time.
  hook.setVal("cap.jitHours", 72);
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "00:00" })).pass, false);
  assert.equal(hook.evaluate("SGD-USD", "coin", 250000, ctx({ model: "jit", submit: "09:00" })).pass, false);
});

test("1: midnight rollover boundary for JIT + on-chain time, and no regression for prefunded models", () => {
  const { hook } = boot();
  const at = (submit, model = "jit") => hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model, submit }));
  assert.equal(at("21:50").pass, true, "finishes 23:55");
  assert.equal(at("21:55").pass, true, "finishes by midnight (under 5 minutes)");
  assert.equal(at("21:56").pass, false, "finishes after midnight");
  assert.equal(at("23:00", "wallet").pass, true, "prefunded: 5 minutes on-chain stays on the same day");
  assert.equal(at("23:56", "wallet").pass, false, "even on-chain time can cross midnight");
  // Standard urgency still allows a long funding leg; within-minutes still rejects any JIT leg.
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "23:00", urgency: "standard" })).pass, true);
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", urgency: "minutes" })).pass, false);
});

test("1: same-business-day stablecoin speed waits for the JIT leg before the off-ramp cut-off", () => {
  const { hook } = boot();
  hook.setVal("SGD-MYR.coin.speed", "day");
  const late = hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "15:00" }));
  assert.ok(tags(late).includes("Missed same-day cut-off"), tags(late).join());
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "wallet", submit: "15:00" })).pass, true);
  // Late "day" settlement adds a float day to working capital, as for SWIFT.
  assert.equal(late.cost.wc.floatDays, 1);
});

/* 2. Edited settlement speeds drive the operating constraints ----------------------------------- */

test("2: stablecoin edited to T+1 to T+3 fails today's cut-off and weekend settlement", () => {
  const { hook } = boot();
  hook.setVal("SGD-MYR.coin.speed", "t13");
  const r = hook.evaluate("SGD-MYR", "coin", 250000, ctx({ urgency: "standard", constraints: ["cutoff", "weekend"] }));
  assert.equal(r.pass, false);
  assert.ok(tags(r).includes("Misses cut-off"));
  assert.ok(tags(r).includes("No weekend settlement"));
  assert.doesNotMatch(allText(r), /5 minutes on-chain|runs 24\/7 from a balance/);
});

test("2: linkage edited to T+1 to T+3 is not described as instant or 24/7", () => {
  const { hook, $ } = boot();
  hook.setVal("SGD-MYR.link.speed", "t13");
  const r = hook.evaluate("SGD-MYR", "link", 500, ctx({ urgency: "standard", constraints: ["cutoff", "weekend"] }));
  assert.deepEqual(plain(tags(r).sort()), ["Misses cut-off", "No weekend settlement"]);
  assert.doesNotMatch(allText(r), /Instant 24\/7|Runs 24\/7/);
  // The rail card's operating-hours text follows the selected speed too.
  Object.assign(hook.state, { corridor: "SGD-MYR", amount: 500, urgency: "standard", constraints: [] });
  hook.update();
  const card = $("cards").innerHTML.split("<article").find((a) => a.includes("PayNow–DuitNow linkage"));
  assert.ok(card, "linkage card rendered");
  assert.match(card, /bank business days, not 24\/7/);
  assert.doesNotMatch(card, /24 hours a day/);
});

test("2: only speeds the timing logic supports can be selected, stored or shared", () => {
  const { hook, $ } = boot();
  assert.equal(hook.valid("SGD-MYR.link.speed", "day"), false);
  assert.equal(hook.valid("SGD-USD.swift.speed", "s60"), false);
  assert.equal(hook.valid("SGD-MYR.coin.speed", "day"), true);
  assert.deepEqual(plain(hook.cleanEdits({ "SGD-MYR.link.speed": "day", "SGD-USD.swift.speed": "s5m", "SGD-MYR.coin.speed": "t13" })), { "SGD-MYR.coin.speed": "t13" });
  Object.assign(hook.state, { corridor: "SGD-MYR" });
  hook.renderAssumptions();
  const select = (rail) => $("assume").innerHTML.split('data-key="SGD-MYR.' + rail + '.speed"')[1].split("</select>")[0];
  assert.doesNotMatch(select("link"), /value="day"/);
  assert.doesNotMatch(select("swift"), /value="s60"|value="s5m"/);
  assert.match(select("coin"), /value="d25"/);
});

test("2: every selectable speed gives eligibility that agrees with its description", () => {
  const { hook } = boot();
  const multiDay = (s) => s === "t13" || s === "d25";
  for (const [railId, speeds] of Object.entries(hook.railSpeeds)) {
    for (const speed of speeds) {
      hook.setVal("SGD-MYR." + railId + ".speed", speed);
      for (const urgency of ["standard", "sameday", "minutes"]) {
        for (const model of ["wallet", "jit", "credit", "nostro"]) {
          const r = hook.evaluate("SGD-MYR", railId, 500, ctx({ urgency, model, constraints: ["cutoff", "weekend"] }));
          if (multiDay(speed)) assert.equal(r.pass, false, railId + " " + speed + " passed today's cut-off");
          if (railId !== "swift" && speed !== "s60" && speed !== "s5m") assert.ok(tags(r).includes("No weekend settlement"), railId + " " + speed);
          if (r.pass && railId === "coin") assert.ok(speed === "s60" || speed === "s5m" || speed === "day");
          if (railId === "link" && multiDay(speed)) assert.doesNotMatch(allText(r), /Runs 24\/7|Instant 24\/7|24 hours a day/);
        }
      }
    }
  }
});

/* 3. USD band thresholds are decimal-safe ------------------------------------------------------- */

test("3: SGD 110,000 at 1 USD = 1.10 SGD prices in the corporate band", () => {
  const { hook, $ } = boot();
  assert.equal(110000 / 1.1 < 100000, true, "the raw division really is below the threshold");
  hook.setVal("SGD-USD.usd", 1.1);
  assert.equal(hook.usdEquiv(110000, 1.1), 100000);
  const r = hook.evaluate("SGD-USD", "swift", 110000, ctx({ urgency: "standard" }));
  assert.equal(r.band.id, "b3");
  assert.equal(r.cost.spreadBps, 75);
  assert.equal(hook.evaluate("SGD-USD", "swift", 109999.99, ctx({ urgency: "standard" })).band.id, "b2");
  // The amount hint (profile band check) agrees with pricing.
  Object.assign(hook.state, { corridor: "SGD-USD", amount: 110000, profile: "corp" });
  hook.update();
  assert.match($("amount-hint").textContent, /USD 100,000\.00/);
  assert.doesNotMatch($("amount-hint").textContent, /outside it/);
});

test("3: boundary amounts either side of each band", () => {
  const { hook } = boot();
  const band = (amt) => hook.evaluate("USD-AED", "coin", amt, ctx({ urgency: "standard" })).band.id;
  assert.equal(band(9999.99), "b1");
  assert.equal(band(10000), "b2");
  assert.equal(band(99999.99), "b2");
  assert.equal(band(100000), "b3");
  assert.equal(band(999999.99), "b3");
  assert.equal(band(1000000), "b4");
  assert.equal(hook.bandFor(hook.usdEquiv(1290000, 1.29)).id, "b4");
});

/* 4. Malformed amounts are errors, never different amounts -------------------------------------- */

test("4: amount parser validates the original text before removing separators", () => {
  const { hook } = boot();
  const ok = { "1,234.56": 1234.56, "1234.56": 1234.56, " 1,234 ": 1234, "1,234,567.89": 1234567.89, "100": 100, "100.": 100, "100,000,000,000": 1e11, "1": 1 };
  for (const [s, v] of Object.entries(ok)) assert.equal(hook.parseAmount(s), v, s);
  for (const s of ["1,50", "1,2,3", "12,34", "1 000", ",100", "100,", "1,0000", "1.234", "0.5", "1e5", "-5", "", "abc", "100,000,000,001", "1,234.5.6"]) {
    assert.equal(hook.parseAmount(s), null, JSON.stringify(s));
  }
});

test("4: typing a malformed amount shows the validation error and hides results", () => {
  const { hook, $ } = boot();
  $("amount").value = "1,50";
  $("amount").fire("input");
  assert.equal(hook.state.amount, null);
  assert.equal($("amount-error").hidden, false);
  assert.equal($("amount").getAttribute("aria-invalid"), "true");
  assert.equal($("results").hidden, true);
  $("amount").value = "1,234.56";
  $("amount").fire("input");
  assert.equal(hook.state.amount, 1234.56);
  assert.equal($("amount-error").hidden, true);
});

/* 5. Shared links: invalid fields are reported, never silently replaced --------------------------- */

test("5: invalid amount and unknown hard filter in a link are rejected and reported", () => {
  const { hook, $, toasts } = boot({ search: "?c=SGD-USD&a=invalid&k=licensd" });
  assert.ok(hook.sharedView());
  assert.equal(hook.state.amount, null, "no default ticket substituted");
  assert.equal($("results").hidden, true);
  const w = hook.shareWarning();
  assert.match(w, /“invalid” is not a valid amount/);
  assert.match(w, /“licensd” is not recognised/);
  assert.equal($("share-warning").hidden, false);
  assert.match($("share-warning").textContent, /licensd/);
  assert.ok(toasts.some((t) => t.kind === "warn"));
});

test("5: a link with rejected values keeps its original URL, so a reload still shows the warning", () => {
  const { hook, location } = boot({ search: "?a=1000&c=SGD-USD&k=licensd,cutoff" });
  assert.equal(hook.state.amount, 1000);
  assert.deepEqual(plain(hook.state.constraints), ["cutoff"]);
  hook.update();
  assert.equal(location.search, "?a=1000&c=SGD-USD&k=licensd,cutoff");
  const ok = boot({ search: "?a=1000&c=SGD-USD&k=cutoff" });
  ok.hook.state.amount = 2000;
  ok.hook.update();
  assert.match(ok.location.search, /a=2000/, "valid shared views still follow edits");
});

test("5: every URL field is validated and each rejection named", () => {
  const { hook } = boot({ search: "?a=1000&c=NOPE&p=ceo&m=x&u=fast&t=25:00&l=maybe&zz=1" });
  const w = hook.shareWarning();
  for (const bit of ["corridor “NOPE”", "profile “ceo”", "prefunding model “x”", "urgency “fast”", "submission time “25:00”", "“maybe” could not be read", "“zz”", "unrecognised corridor"]) {
    assert.ok(w.includes(bit), "warning names " + bit + ": " + w);
  }
  assert.equal(hook.state.amount, null, "amount withheld because its currency depended on the rejected corridor");
  const { hook: h2 } = boot({ search: "?a=1,50&c=SGD-USD" });
  assert.equal(h2.state.amount, null);
  const { hook: h3 } = boot({ search: "?c=SGD-USD&u=sameday" });
  assert.equal(h3.state.amount, null);
  assert.match(h3.shareWarning(), /no ticket size/);
  const { hook: h4 } = boot({ search: "?a=1000&c=SGD-USD&l=1" });
  assert.match(h4.shareWarning(), /ignored because “Licensed issuers only” is not on/);
});

test("5: a valid link round-trips with no warning; unrelated params do not open a shared view", () => {
  const first = boot();
  Object.assign(first.hook.state, { corridor: "HKD-USD", amount: 1234567.89, constraints: ["cutoff", "licensed"], countPayments: true, urgency: "standard", submit: "23:15", model: "jit", profile: "bank" });
  first.hook.setVal("HKD-USD.coin.speed", "day");
  const qs = first.U.encodeUrlState(first.hook.urlState());
  const { hook } = boot({ search: "?" + qs });
  assert.equal(hook.shareWarning(), "");
  assert.deepEqual(plain(hook.urlState()), plain(first.hook.urlState()));
  const other = boot({ search: "?utm_source=newsletter" });
  assert.equal(other.hook.sharedView(), null);
  assert.equal(other.hook.shareWarning(), "");
});

test("5: a share link cannot be copied while the ticket is blank or invalid", () => {
  const { hook, $, copied, toasts } = boot();
  $("amount").value = "";
  $("amount").fire("input");
  $("share").fire("click");
  assert.equal(copied.length, 0);
  assert.ok(toasts.some((t) => t.kind === "warn" && /valid ticket size/.test(t.message)));
  $("amount").value = "2,500";
  $("amount").fire("input");
  $("share").fire("click");
  assert.equal(copied.length, 1);
  assert.equal(copied[0].a, "2500");
  assert.equal(hook.state.amount, 2500);
});

/* 6. Storage failures are never reported as saves ------------------------------------------------- */

test("6: saving shared edits with storage full keeps the shared view and its URL", () => {
  const storage = new MemoryStorage({ failSet: true });
  const { hook, $, toasts, location } = boot({ search: "?a=1000&c=SGD-USD", storage });
  assert.ok(hook.sharedView());
  hook.setVal("cap.jitBps", 20);
  const before = location.search;
  $("save-shared").fire("click");
  assert.ok(hook.sharedView(), "still in shared view");
  assert.equal(location.search, before, "shared URL untouched");
  assert.equal($("storage-error").hidden, false);
  assert.match($("storage-error").textContent, /Not saved/);
  assert.ok(toasts.some((t) => t.kind === "error"));
  assert.ok(!toasts.some((t) => t.kind === "success"), "no success message");
  assert.equal(storage.getItem(EDIT_KEY), null);
  // Once storage works, the same click saves and confirms.
  storage.opts.failSet = false;
  $("save-shared").fire("click");
  assert.equal(hook.sharedView(), null);
  assert.equal(location.search, "");
  assert.deepEqual(JSON.parse(storage.getItem(EDIT_KEY)), { "cap.jitBps": 20 });
  assert.ok(toasts.some((t) => t.kind === "success" && /Saved 1 shared value/.test(t.message)));
  assert.equal($("storage-error").hidden, true);
});

test("6: local edits and resets report blocked storage instead of claiming persistence", () => {
  const storage = new MemoryStorage({ failSet: true, failRemove: true });
  const { hook, $, toasts } = boot({ storage });
  hook.setVal("cap.jitBps", 20);
  hook.update();
  assert.ok(toasts.some((t) => t.kind === "error" && /not saved/i.test(t.message)));
  assert.match($("edit-count").textContent, /not saved/);
  assert.doesNotMatch($("edit-count").textContent, /saved in this browser/);
  $("reset").fire("click");
  assert.match($("edit-count").textContent, /Reset for this visit only/);
  // Fully blocked storage (reads throw too) still boots with defaults.
  const blocked = boot({ storage: new MemoryStorage({ failGet: true, failSet: true, failRemove: true }) });
  assert.equal(blocked.hook.state.amount, 250000);
});

/* 7. Printed briefs never include the activity log ---------------------------------------------- */

test("7: the activity log is excluded from print", () => {
  const html = readFileSync(join(ROOT, "index.html"), "utf8");
  const tag = html.match(/<details[^>]*id="log"[^>]*>/);
  assert.ok(tag, "log element present");
  assert.match(tag[0], /class="[^"]*\bno-print\b/);
  const tokens = readFileSync(join(ROOT, "tokens.css"), "utf8");
  assert.match(tokens, /@media print\s*{[\s\S]*\.no-print,[\s\S]*display: none !important/);
  const styles = readFileSync(join(ROOT, "styles.css"), "utf8");
  const print = styles.slice(styles.indexOf("@media print"));
  assert.match(print.slice(0, print.indexOf("\n}") + 2), /#log[^{]*{\s*display: none !important;/);
});

/* ================================================================================================
   Round 2: regression tests for the eight remaining Must-Fix items and the test-hook note.
   ================================================================================================ */

/* R2-1. JIT funding delays every settlement speed and urgency deadline ------------------------------ */

test("R2-1: SGD-USD, JIT, same day, 23:00, 2h, stablecoin 'day' misses same day by sender-date rollover", () => {
  const { hook } = boot();
  hook.setVal("SGD-USD.coin.speed", "day");
  const r = hook.evaluate("SGD-USD", "coin", 250000, ctx({ model: "jit", submit: "23:00", urgency: "sameday" }));
  assert.equal(r.pass, false);
  assert.ok(tags(r).includes("Misses same day"), tags(r).join());
  assert.equal(r.timing.rollover, true);
  assert.equal(r.timing.pastCut, false, "the beneficiary cut-off alone (12:00 EST) would have passed");
  assert.match(allText(r), /01:00 SGT \(UTC\+8\) the next day/);
  // Prefunded at 23:00 stays on the submission date and before the EST cut-off.
  assert.equal(hook.evaluate("SGD-USD", "coin", 250000, ctx({ model: "wallet", submit: "23:00" })).pass, true);
});

test("R2-1: SGD-MYR 'day', 14:00, 2.005h funding misses the 16:00 cut-off (fractional minutes kept)", () => {
  const { hook } = boot();
  hook.setVal("SGD-MYR.coin.speed", "day");
  hook.setVal("cap.jitHours", 2.005);
  const r = hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "14:00" }));
  assert.equal(r.pass, false);
  assert.ok(tags(r).includes("Missed same-day cut-off"), tags(r).join());
  assert.equal(r.timing.jitMin, 120.3);
  assert.match(allText(r), /16:00:18 MYT/);
  const withCut = hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "14:00", urgency: "standard", constraints: ["cutoff"] }));
  assert.ok(tags(withCut).includes("Misses cut-off"), tags(withCut).join());
  // Exactly 2 hours lands at 16:00 and still makes the cut-off.
  hook.setVal("cap.jitHours", 2);
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "14:00" })).pass, true);
  // A sub-minute fraction is never floored away either.
  hook.setVal("cap.jitHours", 2.0001);
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", submit: "14:00" })).pass, false);
});

test("R2-1: SGD-MYR 't13' with 72h funding misses standard T+3; every speed honours the funding delay", () => {
  const { hook } = boot();
  hook.setVal("SGD-MYR.coin.speed", "t13");
  hook.setVal("cap.jitHours", 72);
  const r = hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", urgency: "standard" }));
  assert.equal(r.pass, false);
  assert.ok(tags(r).includes("Misses T+3"), tags(r).join());
  assert.equal(r.timing.lastDay, 6);
  // Prefunded t13 and a 2-hour JIT leg on the submission date still meet T+3.
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "wallet", urgency: "standard" })).pass, true);
  hook.setVal("cap.jitHours", 2);
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", urgency: "standard" })).pass, true);
  // 'day' with 72h funding also misses standard; instant speeds finishing on day 3 still meet it.
  hook.setVal("cap.jitHours", 72);
  hook.setVal("SGD-MYR.coin.speed", "day");
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", urgency: "standard" })).pass, false);
  hook.setVal("SGD-MYR.coin.speed", "s5m");
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", urgency: "standard" })).pass, true);
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "jit", urgency: "standard", submit: "23:56" })).pass, false, "past day 3 misses T+3");
  // "Within minutes" is a duration, not a calendar deadline: a prefunded 5-minute transfer at 23:58 still meets it.
  hook.setVal("SGD-MYR.coin.speed", "s5m");
  assert.equal(hook.evaluate("SGD-MYR", "coin", 250000, ctx({ model: "wallet", urgency: "minutes", submit: "23:58" })).pass, true);
});

/* R2-2. Edited linkage speeds never keep contradictory descriptions -------------------------------- */

test("R2-2: SGD-MYR linkage edited to T+1 to T+3 is not called instant in card, chart, breakdown or assumptions", () => {
  const { hook, $ } = boot();
  hook.setVal("SGD-MYR.link.speed", "t13");
  Object.assign(hook.state, { corridor: "SGD-MYR", amount: 500, urgency: "standard", constraints: [] });
  hook.renderAssumptions();
  hook.update();
  const card = $("cards").innerHTML.split("<article").find((a) => a.includes("PayNow–DuitNow linkage"));
  assert.ok(card, "linkage card rendered");
  assert.doesNotMatch(card, /Retail instant payment linkage/);
  assert.match(card, /Retail payment linkage, settling T\+1 to T\+3 on bank business days/);
  assert.match(card, /<dd>T\+1 to T\+3<\/dd>/);
  for (const id of ["chart", "breakdown-head", "wc-formulas"]) {
    assert.doesNotMatch($(id).innerHTML, /Instant linkage/, id);
    assert.match($(id).innerHTML, /Payment linkage/, id);
  }
  const row = $("assume").innerHTML.split("<tr>").find((t) => t.includes('data-key="SGD-MYR.link.speed"'));
  assert.doesNotMatch(row, /Local instant payment linkage/);
  assert.match(row, /Source benchmark: [^<]*Under 60 seconds, 24\/7/);
  assert.match(row, /Current setting: T\+1 to T\+3 \(your edited input\)/);
});

test("R2-2: under-5-minutes on a bank linkage is never described as on-chain", () => {
  const { hook, $ } = boot();
  hook.setVal("SGD-MYR.link.speed", "s5m");
  for (const urgency of ["standard", "sameday", "minutes"]) {
    const r = hook.evaluate("SGD-MYR", "link", 500, ctx({ urgency, constraints: ["cutoff", "weekend"] }));
    assert.doesNotMatch(allText(r), /on-chain/, urgency);
  }
  Object.assign(hook.state, { corridor: "SGD-MYR", amount: 500, urgency: "standard", constraints: [] });
  hook.renderAssumptions();
  hook.update();
  const select = (rail) => $("assume").innerHTML.split('data-key="SGD-MYR.' + rail + '.speed"')[1].split("</select>")[0];
  assert.doesNotMatch(select("link"), /on-chain/);
  assert.match(select("coin"), /Under 5 minutes on-chain, 24\/7/, "the stablecoin rail keeps its on-chain wording");
  const card = $("cards").innerHTML.split("<article").find((a) => a.includes("PayNow–DuitNow linkage"));
  assert.doesNotMatch(card, /on-chain/);
  assert.match(card, /<dd>Under 5 minutes, 24\/7<\/dd>/);
});

/* R2-3. Decimal-safe currency conversion, one rounded value everywhere ------------------------------ */

test("R2-3: JPY 1,539,999.23 at 154 is USD 10,000.00 in pricing, profile check, band column, gross receive and CSV", () => {
  const bandCells = ["b1", "b2", "b3", "b4"].map((b) => { const e = new El(""); e.dataset.band = b; return e; });
  const { hook, $, U } = boot({ qsa: { "#assume-table [data-band]": bandCells } });
  assert.equal(1539999.23 / 154 * 100, 999999.4999999999, "binary float really rounds the wrong way");
  assert.equal(hook.mulDivCents(1539999.23, 1, 154), 10000);
  hook.setVal("JPY-USD.usd", 154);
  assert.equal(hook.ticketUsd("JPY-USD", 1539999.23), 10000);
  const r = hook.evaluate("JPY-USD", "swift", 1539999.23, ctx({ profile: "psp", urgency: "standard" }));
  assert.equal(r.band.id, "b2");
  assert.equal(r.cost.spreadBps, 120);
  Object.assign(hook.state, { corridor: "JPY-USD", amount: 1539999.23, profile: "psp", urgency: "standard" });
  hook.update();
  assert.match($("amount-hint").textContent, /About USD 10,000\.00/);
  assert.doesNotMatch($("amount-hint").textContent, /outside it/);
  assert.match($("fx-hint").textContent, /Gross receive estimate before costs: USD 10,000\.00/);
  assert.deepEqual(bandCells.filter((e) => e.classList.contains("in-use")).map((e) => e.dataset.band), ["b2"]);
  let csv = null;
  U.downloadCsv = (name, headers, rows) => { csv = { headers, rows }; };
  $("export").fire("click");
  assert.ok(csv, "CSV exported");
  const col = (h) => csv.headers.indexOf(h);
  const jpy = csv.rows.filter((row) => row[col("Corridor")] === "JPY-USD");
  assert.equal(jpy.length, 3);
  for (const row of jpy) {
    assert.equal(row[col("Amount (USD equivalent)")], 10000);
    assert.equal(row[col("FX spread (bps)")], row[col("Rail")] === "SWIFT correspondent banking" ? 120 : row[col("FX spread (bps)")]);
  }
  assert.equal(jpy.find((row) => row[col("Rail")] === "SWIFT correspondent banking")[col("FX spread (bps)")], 120);
  // Converted corridors reuse the same rounded USD figure.
  const sgd = csv.rows.find((row) => row[col("Corridor")] === "SGD-USD");
  assert.equal(sgd[col("Amount (send currency)")], 12900);
  assert.equal(sgd[col("Amount (USD equivalent)")], 10000);
});

test("R2-3: exact half-up cent rounding at other boundaries", () => {
  const { hook } = boot();
  assert.equal(hook.mulDivCents(1, 1, 3), 0.33);
  assert.equal(hook.mulDivCents(0.05, 1, 10), 0.01, "0.005 rounds half up");
  assert.equal(hook.mulDivCents(110000, 1, 1.1), 100000);
  assert.equal(hook.mulDivCents(100, 3.6725, 1), 367.25);
  assert.equal(hook.mulDivCents(1e11, 1, 1e-9), 1e20);
});

/* R2-4. Duplicate URL parameters never silently remove hard constraints ----------------------------- */

test("R2-4: repeated k params are merged, reported, and the URL is not rewritten", () => {
  const search = "?c=SGD-USD&a=100000&k=licensed&k=weekend";
  const { hook, location, $ } = boot({ search });
  assert.deepEqual(plain(hook.state.constraints), ["weekend", "licensed"]);
  assert.ok(hook.sharedView().rejected >= 1);
  assert.match(hook.shareWarning(), /hard-filter setting appears 2 times/);
  assert.equal($("share-warning").hidden, false);
  hook.update();
  assert.equal(location.search, search);
  const blank = boot({ search: "?c=SGD-USD&a=100000&k=licensed&k=" });
  assert.deepEqual(plain(blank.hook.state.constraints), ["licensed"]);
  blank.hook.update();
  assert.equal(blank.location.search, "?c=SGD-USD&a=100000&k=licensed&k=");
  // A k carried inside the packed state plus a readable k: both kept.
  const packed = Buffer.from(JSON.stringify({ k: ["licensed"] })).toString("base64url");
  const mix = boot({ search: "?c=SGD-USD&a=100000&k=weekend&state=" + packed });
  assert.deepEqual(plain(mix.hook.state.constraints).sort(), ["licensed", "weekend"]);
});

test("R2-4: conflicting scalar duplicates are rejected visibly and the original URL kept", () => {
  const search = "?c=SGD-USD&a=100000&a=200";
  const { hook, location, $ } = boot({ search });
  assert.equal(hook.state.amount, null);
  assert.match(hook.shareWarning(), /ticket size appears 2 times with different values \(“100000”, “200”\)/);
  assert.equal($("results").hidden, true);
  hook.update();
  assert.equal(location.search, search);
  const c = boot({ search: "?c=SGD-USD&c=SGD-MYR&a=1000&u=standard&u=minutes" });
  assert.equal(c.hook.state.amount, null, "amount withheld: its currency depends on the ambiguous corridor");
  assert.equal(c.hook.state.urgency, "sameday", "ambiguous urgency not applied");
  assert.match(c.hook.shareWarning(), /corridor appears 2 times/);
  assert.match(c.hook.shareWarning(), /urgency appears 2 times/);
  // Identical repeats are not ambiguous.
  const same = boot({ search: "?c=SGD-USD&a=1000&a=1000" });
  assert.equal(same.hook.state.amount, 1000);
});

/* R2-5. Malformed packed state is a rejection, not a default comparison ----------------------------- */

test("R2-5: ?state=bad withholds the comparison and keeps its URL so a reload still warns", () => {
  const { hook, location, $ } = boot({ search: "?state=bad" });
  assert.ok(hook.sharedView());
  assert.ok(hook.sharedView().rejected >= 1);
  assert.equal(hook.state.amount, null, "no default SGD 250,000 ticket");
  assert.equal($("results").hidden, true);
  assert.equal($("share-warning").hidden, false);
  assert.match(hook.shareWarning(), /damaged or incomplete/);
  hook.update();
  assert.equal(location.search, "?state=bad");
  // Even with a valid readable ticket, a damaged packed state keeps the original link.
  const withA = boot({ search: "?a=1000&c=SGD-USD&state=bad" });
  assert.equal(withA.hook.state.amount, 1000);
  assert.ok(withA.hook.sharedView().rejected >= 1);
  withA.hook.update();
  assert.equal(withA.location.search, "?a=1000&c=SGD-USD&state=bad");
});

/* R2-6. Persistence status refreshes whatever the ticket's validity ---------------------------------- */

test("R2-6: a failed edit while the ticket is invalid replaces the 'saved' indicator", () => {
  const storage = new MemoryStorage();
  const { $, hook } = boot({ storage });
  $("fx-usd").parentNode = $("fx-usd-row");
  $("fx-usd").value = "1.2";
  $("fx-usd").fire("input");
  assert.match($("edit-count").textContent, /1 value edited, saved in this browser/);
  $("amount").value = "";
  $("amount").fire("input");
  assert.equal(hook.state.amount, null);
  storage.opts.failSet = true;
  $("fx-usd").value = "1.3";
  $("fx-usd").fire("input");
  assert.equal(hook.val("SGD-USD.usd"), 1.3);
  assert.doesNotMatch($("edit-count").textContent, /saved in this browser/);
  assert.match($("edit-count").textContent, /not saved/);
});

/* R2-7. No stale result survives an invalid ticket, on screen or in print --------------------------- */

test("R2-7: clearing the ticket removes every previous figure and print is refused", () => {
  const { $, hook, U, toasts } = boot();
  let printed = 0;
  U.preparePrintHeader = (meta) => { if (meta.print !== false) printed++; };
  $("corridor").value = "SGD-MYR";
  $("corridor").fire("change");
  $("amount").value = "543,210.98";
  $("amount").fire("input");
  assert.match($("disq-list").innerHTML, /543,210\.98/, "the linkage disqualification names the amount");
  $("print").fire("click");
  assert.equal(printed, 1);
  $("amount").value = "";
  $("amount").fire("input");
  for (const id of ["disq-list", "eligibility", "cards", "breakdown", "breakdown-head", "chart", "wc-formulas"]) {
    assert.doesNotMatch($(id).innerHTML + $(id).textContent, /543,210|543210/, id);
  }
  assert.equal($("verdict").textContent, "Enter a ticket size to compare the rails."); // textContent replaces the old verdict HTML
  assert.doesNotMatch($("amount-hint").textContent, /USD \d/);
  assert.equal($("disq").hidden, true);
  assert.equal($("results").hidden, true);
  $("print").fire("click");
  assert.equal(printed, 1, "print refused");
  assert.ok(toasts.some((t) => t.kind === "warn" && /ticket size before printing/.test(t.message)));
  assert.equal(hook.state.amount, null);
});

/* R2-8. Unsupported saved speeds are migrated visibly, never silently ------------------------------- */

test("R2-8: a saved linkage 'day' speed keeps the rail disqualified, warns, and is preserved until replaced", () => {
  const storage = new MemoryStorage();
  storage.setItem(EDIT_KEY, JSON.stringify({ "SGD-MYR.link.speed": "day" }));
  const { hook, $ } = boot({ storage });
  assert.deepEqual(plain(hook.legacy()), { "SGD-MYR.link.speed": "day" });
  const r = hook.evaluate("SGD-MYR", "link", 500, ctx({ urgency: "standard" }));
  assert.equal(r.pass, false);
  assert.ok(tags(r).includes("Unsupported saved settlement time"), tags(r).join());
  assert.equal($("migration-warning").hidden, false);
  assert.match($("migration-warning").textContent, /SGD to MYR, PayNow–DuitNow linkage: your saved settlement time “day” is no longer supported/);
  assert.equal($("reset").disabled, false);
  Object.assign(hook.state, { corridor: "SGD-MYR" });
  hook.renderAssumptions();
  assert.match($("assume").innerHTML, /Unsupported saved value “day”: choose one/);
  // Other edits keep the original value in storage.
  hook.setVal("cap.jitBps", 20);
  assert.deepEqual(JSON.parse(storage.getItem(EDIT_KEY)), { "SGD-MYR.link.speed": "day", "cap.jitBps": 20 });
  // An explicit choice resolves it.
  hook.setVal("SGD-MYR.link.speed", "s60");
  hook.update();
  assert.deepEqual(JSON.parse(storage.getItem(EDIT_KEY)), { "cap.jitBps": 20 });
  assert.equal(hook.evaluate("SGD-MYR", "link", 500, ctx({ urgency: "standard" })).pass, true);
  assert.equal($("migration-warning").hidden, true);
});

test("R2-8: reset clears a legacy value; a shared view is unaffected by it", () => {
  const storage = new MemoryStorage();
  storage.setItem(EDIT_KEY, JSON.stringify({ "SGD-MYR.link.speed": "day" }));
  const { hook, $ } = boot({ storage });
  $("reset").fire("click");
  assert.deepEqual(plain(hook.legacy()), {});
  assert.equal(storage.getItem(EDIT_KEY), null);
  assert.equal($("migration-warning").hidden, true);
  assert.equal(hook.evaluate("SGD-MYR", "link", 500, ctx({ urgency: "standard" })).pass, true);
  const s2 = new MemoryStorage();
  s2.setItem(EDIT_KEY, JSON.stringify({ "SGD-MYR.link.speed": "day" }));
  const shared = boot({ storage: s2, search: "?a=500&c=SGD-MYR&u=standard" });
  assert.equal(shared.hook.evaluate("SGD-MYR", "link", 500, ctx({ urgency: "standard" })).pass, true);
  assert.equal(shared.$("migration-warning").hidden, true);
  assert.equal(JSON.parse(s2.getItem(EDIT_KEY))["SGD-MYR.link.speed"], "day", "stored value untouched");
});

/* Test hook: evaluation context drives working capital ---------------------------------------------- */

test("hook: working capital follows the evaluation context, not global state", () => {
  const { hook } = boot();
  assert.equal(hook.state.model, "wallet");
  assert.equal(hook.state.profile, "corp");
  const credit = hook.evaluate("SGD-USD", "coin", 250000, ctx({ model: "credit" }));
  assert.equal(credit.cost.wc.rateLabel, "credit line rate");
  assert.equal(credit.cost.wc.rate, 6);
  const psp = hook.evaluate("SGD-USD", "coin", 250000, ctx({ profile: "psp" }));
  assert.equal(psp.cost.wc.rate, 5.5, "PSP cost of funds, not the corporate default");
  assert.equal(hook.evaluate("SGD-USD", "coin", 250000).cost.wc.rate, 4.5, "no ctx: the live state");
});
