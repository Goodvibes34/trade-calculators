// Trade calculators - plain client-side JavaScript. No data leaves the page.
// Money is rounded half-up to whole cents.
function roundCents(x) {
  // Exponent-string shift avoids float errors such as 1.005 -> 1.00
  return Number(Math.round(Number(x + 'e2')) + 'e-2');
}
function money(x) {
  return '$' + roundCents(x).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function readNum(id, opts) {
  var el = document.getElementById(id);
  var raw = (el.value || '').trim();
  var v = Number(raw);
  var label = el.getAttribute('data-label') || id;
  if (raw === '' || !isFinite(v)) return { err: label + ': enter a number.' };
  if (opts.positive && !(v > 0)) return { err: label + ': must be greater than 0.' };
  if (!opts.positive && v < 0) return { err: label + ': cannot be negative.' };
  if (opts.max !== undefined && v >= opts.max) return { err: label + ': must be less than ' + opts.max + '.' };
  return { v: v };
}
function readAll(spec) {
  var out = {}, errs = [];
  for (var k in spec) { var r = readNum(k, spec[k]); if (r.err) errs.push(r.err); else out[k] = r.v; }
  return { vals: out, errs: errs };
}
function show(outId, errs, html) {
  var o = document.getElementById(outId);
  o.innerHTML = errs.length ? '<p class="err">' + errs.join('<br>') + '</p>' : html;
}

// 1. Handyman / job quote
function quoteCalc(h, rate, mat, markupPct, minimum) {
  var labour = roundCents(h * rate);
  var materials = roundCents(mat * (1 + markupPct / 100));
  var subtotal = roundCents(labour + materials);
  var total = Math.max(subtotal, roundCents(minimum));
  return { labour: labour, materials: materials, subtotal: subtotal, total: total, minApplied: total > subtotal };
}
// 2. Hourly rate from target income
function rateCalc(income, overhead, hoursPerWeek, weeks) {
  var billable = hoursPerWeek * weeks;
  return { billable: billable, rate: roundCents((income + overhead) / billable) };
}
// 3. Markup and margin
function marginCalc(cost, markupPct) {
  var price = roundCents(cost * (1 + markupPct / 100));
  var profit = roundCents(price - cost);
  return { price: price, profit: profit, marginPct: Math.round(profit / price * 10000) / 100 };
}
function priceForMargin(cost, marginPct) {
  return roundCents(cost / (1 - marginPct / 100));
}
if (typeof module !== 'undefined') module.exports = { roundCents: roundCents, quoteCalc: quoteCalc, rateCalc: rateCalc, marginCalc: marginCalc, priceForMargin: priceForMargin };
