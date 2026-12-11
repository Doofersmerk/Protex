'use strict';
// Tests the real-money Neurochip routes of server.js against a fake Stripe (no network, no real key).  Run: node test_pay.js
const http = require('http'), crypto = require('crypto'), fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.log('FAIL', m); } }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pay-')), ORD = path.join(tmp, 'orders.json');
const DEV = 'a1b2c3d4e5f6a7b8c9d0e1f2', DEV2 = 'ffffffffffffffffffffffff', SECRET = 'whsec_test';
const seen = [];
const stripe = http.createServer(function (req, res) {
  const parts = []; req.on('data', function (d) { parts.push(d); });
  req.on('end', function () {
    const f = new URLSearchParams(Buffer.concat(parts).toString()); seen.push({ auth: req.headers.authorization, f: f });
    const id = 'cs_test_' + seen.length;
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ id: id, url: 'https://checkout.example/' + id }));
  });
});
function req(port, method, p, body, headers) {
  return new Promise(function (resolve) {
    const r = http.request({ port: port, method: method, path: p, headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}) }, function (rs) {
      const parts = []; rs.on('data', function (d) { parts.push(d); }); rs.on('end', function () { let j = null; const t = Buffer.concat(parts).toString(); try { j = JSON.parse(t); } catch (e) { /* html */ } resolve({ s: rs.statusCode, j: j, t: t, loc: rs.headers.location }); });
    });
    r.on('error', function () { resolve({ s: 0 }); }); r.end(body);
  });
}
function start(port, env) {
  const p = cp.spawn(process.execPath, [path.join(__dirname, 'server.js')], { env: Object.assign({}, process.env, { PORT: String(port), NAMES_FILE: path.join(tmp, 'names.json'), ORDERS_FILE: ORD }, env), stdio: process.env.DBG ? 'inherit' : 'ignore' });
  return new Promise(function (r) { setTimeout(function () { r(p); }, 800); });
}
function signed(port, ev, t, key) {
  const raw = JSON.stringify(ev), ts = String(t || Math.floor(Date.now() / 1000));
  const sig = crypto.createHmac('sha256', key || SECRET).update(ts + '.' + raw).digest('hex');
  return req(port, 'POST', '/pay/hook', raw, { 'Stripe-Signature': 't=' + ts + ',v1=' + sig });
}
const done = function (o, amount) { return { type: 'checkout.session.completed', data: { object: { id: o.sid, client_reference_id: o.code, payment_status: 'paid', amount_total: amount, currency: 'usd', metadata: { order: o.code } } } }; };
(async function () {
  await new Promise(function (r) { stripe.listen(0, '127.0.0.1', r); });
  const sp = stripe.address().port;
  // 1. no key: everything is off
  let srv = await start(18701, {});
  let r = await req(18701, 'POST', '/pay/start', JSON.stringify({ dev: DEV, pack: 0 }));
  ok(r.s === 503, 'no key -> 503, got ' + r.s);
  r = await signed(18701, { type: 'x' }); ok(r.s === 400, 'webhook without secret refused');
  srv.kill();
  // 2. with a key
  const env = { STRIPE_SECRET_KEY: 'sk_test_x', STRIPE_WEBHOOK_SECRET: SECRET, STRIPE_API: 'http://127.0.0.1:' + sp, PUBLIC_URL: 'https://play.example' };
  srv = await start(18702, env);
  r = await req(18702, 'POST', '/pay/start', JSON.stringify({ dev: 'short', pack: 0 })); ok(r.s === 400, 'bad device id -> 400');
  r = await req(18702, 'POST', '/pay/start', JSON.stringify({ dev: DEV, pack: 9 })); ok(r.s === 400, 'bad pack -> 400');
  r = await req(18702, 'POST', '/pay/start', JSON.stringify({ dev: DEV, pack: 'x' })); ok(r.s === 400, 'non-number pack -> 400');
  r = await req(18702, 'POST', '/pay/start', 'not json'); ok(r.s === 400, 'bad json -> 400');
  const want = [[140, 299], [350, 599], [710, 999], [1350, 1499]], codes = [];
  for (let i = 0; i < 4; i++) {
    r = await req(18702, 'POST', '/pay/start', JSON.stringify({ dev: DEV, pack: i }));
    ok(r.s === 200 && /^[A-Z0-9]{6}$/.test(r.j.code) && r.j.chips === want[i][0], 'pack ' + i + ' started: ' + r.t);
    ok(r.j.link === 'play.example/pay/' + r.j.code, 'link shown without https://: ' + r.j.link);
    const s = seen[seen.length - 1];
    ok(s.auth === 'Bearer sk_test_x', 'stripe got the key');
    ok(s.f.get('line_items[0][price_data][unit_amount]') === String(want[i][1]), 'pack ' + i + ' amount ' + s.f.get('line_items[0][price_data][unit_amount]'));
    ok(s.f.get('line_items[0][price_data][currency]') === 'usd' && s.f.get('mode') === 'payment', 'usd payment');
    codes.push(r.j.code);
  }
  const code = codes[0];
  r = await req(18702, 'GET', '/pay/' + code); ok(r.s === 302 && /^https:\/\/checkout\.example\/cs_test_/.test(r.loc), 'short link redirects to stripe: ' + r.s + ' ' + r.loc);
  r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.s === 200 && r.j.status === 'open', 'open before paying');
  r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV2); ok(r.s === 404, 'another device cannot see the order');
  r = await req(18702, 'GET', '/pay/status?code=ZZZZZZ&dev=' + DEV); ok(r.s === 404, 'unknown code');
  await new Promise(function (z) { setTimeout(z, 400); });
  const ord = JSON.parse(fs.readFileSync(ORD, 'utf8'))[code];
  ok(ord && ord.status === 'open' && ord.sid.indexOf('cs_test_') === 0, 'order saved to the file');
  // webhook checks
  r = await req(18702, 'POST', '/pay/hook', JSON.stringify(done(ord, 299)), { 'Stripe-Signature': 't=1,v1=00' }); ok(r.s === 400, 'bad signature refused');
  r = await signed(18702, done(ord, 299), Math.floor(Date.now() / 1000) - 4000); ok(r.s === 400, 'old timestamp refused');
  r = await signed(18702, done(ord, 299), 0, 'whsec_other'); ok(r.s === 400, 'wrong secret refused');
  r = await signed(18702, done(ord, 100)); ok(r.s === 200, 'wrong amount is answered');
  r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'open', 'wrong amount gives nothing');
  const unpaid = Object.assign({}, ord, { payment: 'unpaid' }); const ev = done(ord, 299); ev.data.object.payment_status = 'unpaid';
  await signed(18702, ev); r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'open', 'unpaid session gives nothing');
  const ev2 = done(ord, 299); ev2.data.object.id = 'cs_other'; await signed(18702, ev2); r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'open', 'wrong session id gives nothing');
  r = await signed(18702, done(ord, 299)); ok(r.s === 200, 'real payment accepted');
  r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'paid' && r.j.chips === 140, 'paid, 140 chips: ' + r.t);
  r = await req(18702, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'paid', 'still paid until the game confirms');
  srv.kill(); srv = await start(18703, env);      // the paid order survives a restart
  r = await req(18703, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j && r.j.status === 'paid', 'paid order kept after restart');
  r = await req(18703, 'GET', '/pay/ack?code=' + code + '&dev=' + DEV2); ok(r.s === 404, 'other device cannot confirm');
  r = await req(18703, 'GET', '/pay/ack?code=' + code + '&dev=' + DEV); ok(r.s === 200, 'ack ok');
  r = await req(18703, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'done', 'done after ack');
  await signed(18703, done(ord, 299)); r = await req(18703, 'GET', '/pay/status?code=' + code + '&dev=' + DEV); ok(r.j.status === 'done', 'a repeated webhook does not pay twice');
  r = await req(18703, 'GET', '/pay/' + code); ok(r.s === 200 && /already paid/.test(r.t), 'paid link says so');
  r = await req(18703, 'GET', '/pay/done'); ok(r.s === 200 && /Thank you/.test(r.t), 'thank-you page');
  // rate limit: 20 new payments an hour from one address (counted since this server started), so the 21st is refused
  let last = 0; for (let i = 0; i < 21; i++) { r = await req(18703, 'POST', '/pay/start', JSON.stringify({ dev: DEV, pack: 1 })); last = r.s; }
  ok(last === 429, 'more than 20 an hour refused, last ' + last);
  r = await req(18703, 'GET', '/health'); ok(r.s === 200, 'server still fine');
  srv.kill(); stripe.close(); fs.rmSync(tmp, { recursive: true, force: true });
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
