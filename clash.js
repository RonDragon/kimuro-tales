/* Kimuro Clash demo vs the computer. Rules = battle/rules.md (owner-approved, tie -> Player 1 decides first).
   Player index 0 = you (Player 1, orange), 1 = the computer (Player 2, blue).
   Owner 15.12.2026 upgrade (with GPT's advice, clash_upgrade/PLAN.md): land arena with big Kimuro, sounds,
   cards that flip together, an effect for each type, an evolution moment, and the Switch card.
   Switch (balance-tested 15.12.2026, ~60,000 computer-vs-computer games): 2 sparks, 2 per game, the Kimuro that rests heals 4 hearts,
   the new one still gets hit. Without the heal, switching was a trap (never switching won 60/34). */
(function () {
  var D = window.CLASH, F = D.fam, GD = D.guard, root = document.getElementById('game');
  if (!D || !root) return;
  var ACT = ['attack', 'guard', 'charge', 'switch', 'signature'];
  var LBL = {attack: 'Attack', guard: 'Guard', charge: 'Charge', 'switch': 'Switch', signature: 'Signature Move'};
  var DRAFT = [0, 1, 1, 0, 0, 1]; // rules: P1, P2, P2, P1, P1, P2
  var SWN = D.switches || 2;
  function SWC() { return D.switch_cost != null ? D.switch_cost : 2; } // read each time so dev balance tests can try other values
  var S;

  function h(t, c, html) { var e = document.createElement(t); if (c) e.className = c; if (html != null) e.innerHTML = html; return e; }
  function cimg(src, alt) { return '<img src="img/clash/' + src + '.webp" alt="' + (alt || '') + '">'; }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  // ---------- sounds (made in the browser, no files) ----------
  var AU = {on: store('kcSound') !== '0', c: null};
  function ac() {
    if (!AU.on) return null;
    if (!AU.c) { try { AU.c = new (window.AudioContext || window.webkitAudioContext)(); AU.out = AU.c.createGain(); AU.out.gain.value = 0.55; AU.out.connect(AU.c.destination); } catch (e) { AU.on = false; return null; } }
    if (AU.c.state === 'suspended') AU.c.resume();
    return AU.c;
  }
  function tone(f0, f1, dur, type, vol, dl) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (dl || 0), o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(AU.out); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, ft, f0, f1, vol, dl, q) {
    var c = ac(); if (!c) return;
    if (!AU.nb) { var n = c.sampleRate, b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; AU.nb = b; }
    var t = c.currentTime + (dl || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = AU.nb; s.loop = true; f.type = ft; f.Q.value = q || 1; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.3, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(AU.out); s.start(t); s.stop(t + dur + 0.05);
  }
  function sfx(n, el) {
    if (!AU.on) return;
    switch (n) {
      case 'tap': tone(660, 880, 0.08, 'triangle', 0.14); break;
      case 'flip': noise(0.14, 'highpass', 1800, 4200, 0.18); tone(520, 760, 0.07, 'square', 0.04, 0.05); break;
      case 'hit': noise(0.22, 'lowpass', 1400, 180, 0.5); tone(190, 60, 0.22, 'sine', 0.45); break;
      case 'bighit': noise(0.4, 'lowpass', 1600, 120, 0.7); tone(130, 38, 0.45, 'sine', 0.6); tone(260, 90, 0.2, 'square', 0.08); break;
      case 'block': tone(1250, 1150, 0.3, 'triangle', 0.24); tone(1870, 1800, 0.22, 'sine', 0.12); noise(0.07, 'highpass', 3000, 3000, 0.2); break;
      case 'spark': tone(1100, 1700, 0.1, 'sine', 0.13); tone(1400, 2100, 0.1, 'sine', 0.11, 0.08); break;
      case 'charge': tone(220, 880, 0.55, 'sawtooth', 0.06); tone(440, 1760, 0.55, 'sine', 0.1); break;
      case 'tired': tone(520, 160, 0.7, 'triangle', 0.2); tone(390, 120, 0.7, 'sine', 0.12, 0.1); break;
      case 'miss': tone(900, 500, 0.18, 'sine', 0.12); break;
      case 'switch': noise(0.3, 'bandpass', 500, 2400, 0.22, 0, 2); tone(420, 840, 0.14, 'sine', 0.14); tone(840, 420, 0.14, 'sine', 0.14, 0.16); break;
      case 'evolve': [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0, 0.32, 'triangle', 0.16, i * 0.11); }); noise(1, 'highpass', 4000, 9000, 0.08, 0.3); break;
      case 'guardian': [392, 494, 587, 784].forEach(function (f, i) { tone(f, 0, 1.1, 'sine', 0.12, i * 0.05); }); noise(0.8, 'bandpass', 300, 2500, 0.15, 0, 1.5); break;
      case 'win': [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { tone(f, 0, i === 5 ? 0.7 : 0.18, 'triangle', 0.18, i * 0.14); }); break;
      case 'lose': [392, 330, 262].forEach(function (f, i) { tone(f, 0, 0.35, 'triangle', 0.15, i * 0.22); }); break;
      case 'sig':
        tone(90, 40, 0.8, 'sine', 0.5, 0.1);
        if (el === 'fire' || el === 'blueflame') noise(0.9, 'lowpass', 600, 2400, 0.55);
        else if (el === 'water') { noise(0.8, 'bandpass', 1400, 300, 0.5, 0, 1.2); noise(0.3, 'highpass', 3000, 5000, 0.2, 0.5); }
        else if (el === 'bolt') for (var i = 0; i < 6; i++) noise(0.05, 'highpass', 2500, 2500, 0.45, 0.2 + i * 0.07);
        else if (el === 'wind') noise(1, 'bandpass', 300, 2600, 0.5, 0, 3);
        else noise(0.8, 'highpass', 2500, 6000, 0.25);
        break;
    }
  }

  // ---------- state helpers ----------
  function player(team, g) { return {team: team, tired: [false, false, false], cur: -1, st: 0, d: 0, k: 0, last: null, g: g, gs: 'sleep', wake: 0, sw: SWN, mem: [{st: 0, d: 0}, {st: 0, d: 0}, {st: 0, d: 0}]}; }
  function fam(p) { return F[p.team[p.cur]]; }
  function nm(p) { return fam(p).names[p.st]; }
  function hearts(p) { return fam(p).hearts[p.st]; }
  function left(p) { return p.tired.filter(function (x) { return !x; }).length; }
  function mate(p, j) { return j === p.cur ? {st: p.st, d: p.d} : p.mem[j]; } // stage and hits of team member j
  function remOf(p, j) { var m = mate(p, j); return F[p.team[j]].hearts[m.st] - m.d; }
  function rem(p) { var s = 0; for (var j = 0; j < 3; j++) if (!p.tired[j]) s += Math.max(0, remOf(p, j)); return s; }
  function others(p) { return [0, 1, 2].filter(function (j) { return j !== p.cur && !p.tired[j]; }); }
  function legal(p, a) {
    if (a === p.last) return false;
    if (a === 'switch') return p.sw > 0 && p.k >= SWC() && others(p).length > 0;
    return a !== 'signature' || (p.st === 2 && p.k >= fam(p).move.cost);
  }
  function why(p, a) {
    if (a === p.last) return 'used last round';
    if (a === 'switch') return !p.sw ? 'no switches left' : (!others(p).length ? 'no one to switch to' : 'needs ' + SWC() + ' sparks');
    if (a === 'signature' && p.st < 2) return 'final form only';
    if (a === 'signature') return 'needs ' + fam(p).move.cost + ' sparks';
    return '';
  }
  function ready(p) { return p.gs === 'awake' && S.round >= p.wake; }
  function cap(p) { p.k = Math.max(0, Math.min(D.cap, p.k)); }
  function who(i, p) { return (i === 0 ? 'Your ' : 'Rival ') + nm(p); }
  function evolve(p, i, say) {
    var f = fam(p);
    while (p.st < 2 && p.k >= f.evolve[p.st]) {
      var old = nm(p); p.k -= f.evolve[p.st]; p.st++;
      if (say) say('<b>' + (i === 0 ? 'Your ' : 'Rival ') + old + ' evolves into ' + nm(p) + '!</b>', 'big');
    }
  }
  function clone(p) { return JSON.parse(JSON.stringify(p)); }
  function doSwitch(p, t) { p.mem[p.cur] = {st: p.st, d: D.switch_rest == null ? 0 : Math.max(0, p.d - D.switch_rest)}; /* the Kimuro that goes to rest heals (4 hearts in game.json terms, see make_clash_page.py) */ p.cur = t; p.st = p.mem[t].st; p.d = p.mem[t].d; p.k -= SWC(); p.sw--; }

  // ---------- one round (after the reveal); same order as rules.md, Switch happens first ----------
  function clash(P, a, gr, say, tg) {
    say = say || function () {};
    var i, j;
    for (i = 0; i < 2; i++) if (a[i] === 'switch') { var o = nm(P[i]); doSwitch(P[i], tg[i]); say((i === 0 ? 'You switch ' : 'The computer switches ') + o + ' for <b>' + nm(P[i]) + '</b>! ' + o + ' rests and heals ' + (D.switch_rest || 'all its') + ' hearts.'); }
    var f = [fam(P[0]), fam(P[1])], G = [null, null], X = [0, 0], res = {heal: [0, 0], drain: [false, false], miss: [false, false]};
    if (gr) { G[gr.by] = gr.name; X[gr.by] = GD[gr.name].bonus; }
    for (i = 0; i < 2; i++) if (a[i] === 'signature') {
      say(who(i, P[i]) + ' uses <b>' + f[i].move.name + '</b>!');
      P[i].k -= f[i].move.cost;
      if (f[i].move.heal) { var hl = Math.min(P[i].d, f[i].move.heal); P[i].d -= hl; res.heal[i] = hl; if (hl) say(who(i, P[i]) + ' heals ' + hl + ' hits.'); }
    }
    var hit = [0, 0];
    for (i = 0; i < 2; i++) {
      hit[i] = a[i] === 'attack' ? f[i].attack[P[i].st] : (a[i] === 'signature' ? f[i].move.hits : 0);
      if (G[i] && hit[i]) hit[i] += X[i];
    }
    var stop = [false, false];
    for (i = 0; i < 2; i++) { j = 1 - i; if (a[j] === 'attack' && a[i] === 'guard' && G[j] !== 'hunter') { stop[i] = true; hit[j] = 0; } }
    for (i = 0; i < 2; i++) if (a[i] === 'signature' && f[i].move.shield && hit[1 - i]) { hit[1 - i] = 0; res.miss[1 - i] = true; say(f[i].move.name + ': nothing can hit ' + who(i, P[i]) + ' this round!'); }
    var ll = [a[0] === 'signature' && !!f[0].move.first, a[1] === 'signature' && !!f[1].move.first];
    for (i = 0; i < 2; i++) { j = 1 - i; if (ll[i] && !ll[j] && hit[j] && P[j].d + hit[i] >= hearts(P[j]) && G[j] !== 'akilla') { hit[j] = 0; res.miss[j] = true; say('Lightning Leap is faster! The rival\'s hit doesn\'t land.'); } }
    for (i = 0; i < 2; i++) {
      j = 1 - i;
      if (stop[i]) say(who(i, P[i]) + ' blocks the Attack! <span class="y">+1 spark</span>');
      else if (a[j] === 'attack' && a[i] === 'guard') say('Hunter\'s power: Guard can\'t stop this Attack!');
      if (hit[i]) { P[j].d += hit[i]; say(who(i, P[i]) + ' hits for <b class="r">' + hit[i] + '</b>!'); }
    }
    for (i = 0; i < 2; i++) if (G[i] === 'akilla' && P[i].d >= hearts(P[i])) { P[i].d = hearts(P[i]) - 1; say('Akilla keeps ' + who(i, P[i]) + ' standing with 1 heart!'); }
    for (i = 0; i < 2; i++) {
      if (a[i] === 'charge') { P[i].k += D.charge; say(who(i, P[i]) + ' charges up. <span class="y">+' + D.charge + ' sparks</span>'); }
      if (stop[i]) P[i].k += D.block;
      cap(P[i]);
    }
    for (i = 0; i < 2; i++) if (a[i] === 'signature' && f[i].move.drain && P[1 - i].k) { P[1 - i].k = Math.max(0, P[1 - i].k - f[i].move.drain); res.drain[i] = true; say(who(1 - i, P[1 - i]) + ' loses all its sparks!'); }
    if (a[0] === 'guard' && a[1] === 'guard') say('Guard against Guard: nothing happens.');
    res.hit = hit; res.stop = stop;
    return res;
  }

  // ---------- the computer ----------
  function value(Pb, Pa) { // how good the change Pb -> Pa is for the computer (index 1)
    var v = 0, me = Pa[1], you = Pa[0];
    var youT = you.d >= hearts(you), meT = me.d >= hearts(me);
    v += (rem(Pb[0]) - rem(Pa[0])) + (youT ? 5 : 0);
    v -= (rem(Pb[1]) - rem(Pa[1])) + (meT ? 5 : 0);
    v += (me.k - Pb[1].k) * 0.8 - (you.k - Pb[0].k) * 0.5;
    var c1 = clone(me), c0 = clone(you); evolve(c1, 1); evolve(c0, 0);
    v += (c1.st - me.st) * 3 - (c0.st - you.st) * 2.5;
    return v;
  }
  function swTarget(p) { // the team mate with the most hearts left
    var o = others(p); o.sort(function (x, y) { return remOf(p, y) - remOf(p, x); }); return o[0];
  }
  function aiCard(known, knownTg) {
    var P = S.P, mine = ACT.filter(function (a) { return legal(P[1], a); });
    if (Math.random() < 0.3) { var nm2 = mine.filter(function (a) { return a !== 'switch'; }); return rnd(nm2.length ? nm2 : mine); } // a friendly computer for kids: sometimes it just guesses
    var yours = known ? [known] : ACT.filter(function (a) { return legal(P[0], a); });
    var wt = {attack: 1.2, guard: 1, charge: 1, 'switch': 0.5, signature: 1.6};
    var sc = mine.map(function (m) {
      var tot = 0, ws = 0;
      yours.forEach(function (y) {
        var Q = [clone(P[0]), clone(P[1])];
        clash(Q, [y, m], S.gr, null, [y === 'switch' ? (known ? knownTg : swTarget(P[0])) : null, m === 'switch' ? swTarget(P[1]) : null]);
        tot += wt[y] * value(P, Q); ws += wt[y];
      });
      return tot / ws;
    });
    var T = known ? 1.2 : 2.4, mx = Math.max.apply(null, sc);
    var ex = sc.map(function (s) { return Math.exp((s - mx) / T); }), sum = ex.reduce(function (a, b) { return a + b; }), r = Math.random() * sum;
    for (var i = 0; i < mine.length; i++) { r -= ex[i]; if (r <= 0) return mine[i]; }
    return mine[mine.length - 1];
  }
  function aiCallsGuardian() {
    var p = S.P[1];
    if (left(p) === 1 || left(S.P[0]) === 1) return true;
    return Math.random() < 0.55;
  }
  function aiNext(p) { return rnd([0, 1, 2].filter(function (i) { return !p.tired[i]; })); }

  // ---------- battle effects ----------
  var ECOL = {fire: ['#ff4b1f', '#ff9a1f', '#ffe14d'], wind: ['#bff4ff', '#7fe0ff', '#ffffff'], bolt: ['#fff36b', '#c9a0ff', '#ffffff'],
    leaf: ['#5fd35a', '#a6ef6b', '#2f9e44'], water: ['#3fb0ff', '#9be2ff', '#ffffff'], blueflame: ['#3b5bff', '#6fa8ff', '#d6e4ff']};
  var SLOW = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FAST = store('kcFast') === '1';
  var FX = {parts: [], on: false};
  var SPEED = /[?&]slow\b/.test(location.search) ? 0.2 : (/[?&]fast\b/.test(location.search) ? 50 : 1); // test-only speeds
  function later(f, ms) { return setTimeout(f, ms / SPEED / (FAST ? 1.7 : 1)); }
  function wait(ms) { return new Promise(function (r) { later(r, SLOW ? ms * 0.4 : ms); }); }
  if (SPEED < 1) setInterval(function () { document.getAnimations().forEach(function (x) { x.playbackRate = SPEED; }); }, 30);
  function rr(a, b) { return a + Math.random() * (b - a); }
  var pick = rnd;
  function fxInit() {
    var b = root.querySelector('.board'); if (!b) return null;
    if (FX.b === b && FX.cv && FX.cv.isConnected) return b;
    var cv = h('canvas', 'fxc'); b.appendChild(cv);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = b.offsetWidth * dpr; cv.height = b.offsetHeight * dpr;
    FX.cv = cv; FX.ctx = cv.getContext('2d'); FX.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); FX.b = b; FX.parts = [];
    return b;
  }
  function spot(i) { // centre of side i's Kimuro, in board coordinates
    var im = document.getElementById('act' + i), br = FX.b.getBoundingClientRect(), r = im.getBoundingClientRect();
    return {x: r.left - br.left + r.width / 2, y: r.top - br.top + r.height / 2, w: r.width, h: r.height};
  }
  function add(p) {
    p.t = p.t || 0; FX.parts.push(p);
    if (!FX.on) { FX.on = true; FX.last = performance.now(); requestAnimationFrame(loop); }
  }
  function loop(now) {
    var dt = Math.min(50, now - FX.last) * SPEED; FX.last = now;
    var c = FX.ctx; if (!c || !FX.cv.isConnected) { FX.on = false; FX.parts = []; return; }
    c.clearRect(0, 0, FX.cv.width, FX.cv.height);
    FX.parts = FX.parts.filter(function (p) {
      p.t += dt; if (p.t < 0) return true;
      var k = p.t / p.life; if (k >= 1) return false;
      draw(c, p, k, dt); return true;
    });
    if (FX.parts.length) requestAnimationFrame(loop); else { FX.on = false; c.clearRect(0, 0, FX.cv.width, FX.cv.height); }
  }
  function draw(c, p, k, dt) {
    var s = dt / 16;
    if (p.vx != null) { p.vy += (p.g || 0) * s; p.vx *= p.drag || 1; p.vy *= p.drag || 1; p.x += p.vx * s; p.y += p.vy * s; }
    if (p.home) { p.x += (p.home.x - p.x) * 0.08 * s; p.y += (p.home.y - p.y) * 0.08 * s; }
    c.save(); c.globalAlpha = p.fade === false ? 1 : Math.max(0, 1 - k * k);
    if (p.type === 'dot' || p.type === 'spark') {
      c.globalCompositeOperation = 'lighter';
      var r = p.size * (p.shrink ? 1 - k * 0.8 : 1);
      var g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, p.col); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill();
    } else if (p.type === 'leaf') {
      p.rot += p.vr * s; c.translate(p.x, p.y); c.rotate(p.rot); c.fillStyle = p.col;
      c.beginPath(); c.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, 7); c.fill();
      c.strokeStyle = '#1d6b2a'; c.lineWidth = 1; c.beginPath(); c.moveTo(-p.size, 0); c.lineTo(p.size, 0); c.stroke();
    } else if (p.type === 'drop') {
      c.fillStyle = p.col; c.translate(p.x, p.y); c.rotate(Math.atan2(p.vy, p.vx) + Math.PI / 2);
      c.beginPath(); c.moveTo(0, -p.size * 1.6); c.quadraticCurveTo(p.size, 0, 0, p.size); c.quadraticCurveTo(-p.size, 0, 0, -p.size * 1.6); c.fill();
    } else if (p.type === 'ring') {
      c.globalCompositeOperation = 'lighter';
      c.strokeStyle = p.col; c.lineWidth = p.width * (1 - k); c.beginPath(); c.arc(p.x, p.y, p.r0 + (p.r1 - p.r0) * Math.sqrt(k), 0, 7); c.stroke();
    } else if (p.type === 'slash') { // a claw mark drawn quickly, then fading
      var d = Math.min(1, k * 3), x2 = p.x + (p.x2 - p.x) * d, y2 = p.y + (p.y2 - p.y) * d;
      c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      c.strokeStyle = p.col; c.lineWidth = p.width; c.shadowColor = p.col; c.shadowBlur = 18;
      c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(x2, y2); c.stroke();
      c.strokeStyle = '#fff'; c.lineWidth = p.width * 0.35; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(x2, y2); c.stroke();
    } else if (p.type === 'bolt') {
      c.globalCompositeOperation = 'lighter'; c.strokeStyle = p.col; c.shadowColor = p.col; c.shadowBlur = 22; c.lineWidth = p.width; c.lineJoin = 'round';
      c.beginPath(); var n = 9; c.moveTo(p.x, p.y);
      for (var i = 1; i <= n; i++) { var q = i / n; c.lineTo(p.x + (p.x2 - p.x) * q + (i < n ? rr(-26, 26) : 0), p.y + (p.y2 - p.y) * q); }
      c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = p.width * 0.35; c.stroke();
    } else if (p.type === 'streak') { // wind line curling along its way
      c.globalCompositeOperation = 'lighter'; c.strokeStyle = p.col; c.lineWidth = p.width; c.lineCap = 'round';
      c.beginPath(); for (var j = 0; j < 14; j++) { var u = Math.max(0, k * 1.4 - j * 0.03); var xx = p.x + (p.x2 - p.x) * u, yy = p.y + (p.y2 - p.y) * u + Math.sin(u * 9 + p.ph) * p.amp; if (j) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke();
    }
    c.restore();
  }
  function burst(x, y, cols, n, sp, size, extra) {
    for (var i = 0; i < n; i++) {
      var a = rr(0, 6.283), v = rr(sp * 0.3, sp);
      var p = {type: 'dot', x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: 0.93, col: pick(cols), size: rr(size * 0.5, size), life: rr(450, 800), shrink: true};
      if (extra) for (var e in extra) p[e] = extra[e];
      add(p);
    }
  }
  function float(i, html, cls, dy) { // big text popping over side i's Kimuro
    var s = spot(i), e = h('div', 'fxt ' + (cls || ''), html);
    e.style.left = s.x + 'px'; e.style.top = (s.y + (dy || 0)) + 'px'; FX.b.appendChild(e);
    later(function () { e.remove(); }, 1500);
  }
  function banner(text, col) {
    var e = h('div', 'fxban', text); e.style.setProperty('--c', col); FX.b.appendChild(e);
    later(function () { e.remove(); }, 1300);
  }
  function quake(big) { FX.b.classList.remove('quake', 'quake2'); void FX.b.offsetWidth; FX.b.classList.add(big ? 'quake2' : 'quake'); }
  function flash(col) { var e = h('div', 'fxflash'); e.style.background = col || '#fff'; FX.b.appendChild(e); later(function () { e.remove(); }, 450); }
  function shield(i, col) {
    var s = spot(i), e = h('div', 'fxshield'); e.id = 'sh' + i;
    e.style.left = s.x + 'px'; e.style.top = s.y + 'px'; e.style.width = s.w * 1.1 + 'px'; e.style.height = s.h * 1.05 + 'px';
    if (col) e.style.setProperty('--c', col);
    FX.b.appendChild(e);
  }
  function lunge(i) { var im = document.getElementById('act' + i); if (!im) return; im.classList.remove('lunge0', 'lunge1'); void im.offsetWidth; im.classList.add('lunge' + i); }
  function claw(j, col, blocked) {
    var s = spot(j), w = s.w * (blocked ? 0.75 : 0.62);
    for (var n = 0; n < 3; n++) (function (n) {
      later(function () {
        var off = (n - 1) * w * 0.32;
        add({type: 'slash', x: s.x + off - w * 0.25, y: s.y - s.h * 0.32, x2: s.x + off + w * 0.25, y2: s.y + s.h * 0.3, col: col, width: 9, life: 420});
      }, n * 70);
    })(n);
    later(function () { burst(s.x, s.y, blocked ? ['#9fd4ff', '#ffffff'] : [col, '#ffffff', '#ffd52a'], blocked ? 26 : 18, 7, 10); }, 200);
  }
  function accent(j, el) { // a small touch of the attacker's type on every Attack that lands
    var b = spot(j), C = ECOL[el] || ECOL.fire, m;
    if (el === 'fire' || el === 'blueflame') for (m = 0; m < 26; m++) add({type: 'dot', x: b.x + rr(-b.w / 3, b.w / 3), y: b.y + rr(-10, 30), vx: rr(-1, 1), vy: rr(-5, -1.5), drag: 0.96, col: pick(C), size: rr(8, 16), life: rr(500, 800), shrink: true});
    else if (el === 'water') for (m = 0; m < 22; m++) { var an = rr(3.4, 6.0); add({type: 'drop', x: b.x, y: b.y, vx: Math.cos(an) * rr(3, 7), vy: Math.sin(an) * rr(4, 9), g: 0.5, col: pick(C), size: rr(4, 7), life: 700}); }
    else if (el === 'bolt') for (m = 0; m < 2; m++) add({type: 'bolt', x: b.x + rr(-40, 40), y: b.y - b.h * 0.7, x2: b.x + rr(-10, 10), y2: b.y, col: pick(C), width: 4, life: 200, t: -m * 90});
    else if (el === 'wind') for (m = 0; m < 6; m++) add({type: 'streak', x: b.x - b.w * 0.8, y: b.y + rr(-50, 50), x2: b.x + b.w * 0.8, y2: b.y + rr(-50, 50), col: pick(C), width: rr(2, 3), amp: rr(6, 16), ph: rr(0, 6), life: 500, t: -m * 40});
    else if (el === 'leaf') for (m = 0; m < 14; m++) { var a2 = rr(0, 6.283), v = rr(2, 6); add({type: 'leaf', x: b.x, y: b.y, vx: Math.cos(a2) * v, vy: Math.sin(a2) * v, g: 0.12, drag: 0.95, rot: rr(0, 6), vr: rr(-0.3, 0.3), col: pick(C), size: rr(6, 10), life: 800}); }
  }
  function chargeFx(i) {
    var s = spot(i);
    for (var n = 0; n < 34; n++) {
      var a = rr(0, 6.283), r = rr(s.w * 0.7, s.w * 1.1);
      add({type: 'spark', x: s.x + Math.cos(a) * r, y: s.y + Math.sin(a) * r, home: {x: s.x, y: s.y}, col: pick(['#ffd52a', '#fff3a0', '#ffb300']), size: rr(6, 12), life: 700, t: -rr(0, 250)});
    }
    later(function () { burst(s.x, s.y, ['#ffd52a', '#fff7c2'], 22, 6, 12); }, 520);
  }
  function sigFx(i, j, el) { // the travelling part of a signature move, by type
    var a = spot(i), b = spot(j), C = ECOL[el], k;
    if (el === 'fire' || el === 'blueflame') {
      for (k = 0; k < 26; k++) (function (k) {
        later(function () {
          var q = k / 25, x = a.x + (b.x - a.x) * q, y = a.y + (b.y - a.y) * q + Math.sin(q * 3.14) * -40;
          for (var m = 0; m < 4; m++) add({type: 'dot', x: x + rr(-10, 10), y: y + rr(-10, 10), vx: rr(-1, 1), vy: rr(-2.6, -0.6), drag: 0.97, col: pick(C), size: rr(12, 24), life: rr(400, 700), shrink: true});
        }, k * 18);
      })(k);
      if (el === 'blueflame') later(function () {
        quake(true); flash('rgba(90,120,255,.5)');
        add({type: 'ring', x: b.x, y: b.y + b.h * 0.3, r0: 10, r1: b.w * 1.6, col: '#6fa8ff', width: 14, life: 650});
        add({type: 'ring', x: b.x, y: b.y + b.h * 0.3, r0: 10, r1: b.w * 1.1, col: '#ffffff', width: 8, life: 500, t: -120});
        for (var m = 0; m < 50; m++) add({type: 'dot', x: b.x + rr(-b.w / 2, b.w / 2), y: b.y + b.h * 0.4, vx: rr(-0.6, 0.6), vy: rr(-7, -2.5), drag: 0.97, col: pick(C), size: rr(14, 28), life: rr(500, 900), shrink: true});
      }, 470);
      else later(function () { burst(b.x, b.y, C, 50, 9, 18); quake(); }, 470);
    } else if (el === 'bolt') {
      flash('rgba(255,250,200,.55)');
      add({type: 'spark', x: a.x, y: a.y, vx: (b.x - a.x) / 18, vy: (b.y - a.y) / 18, col: '#fff36b', size: 40, life: 300});
      for (k = 0; k < 4; k++) (function (k) {
        later(function () { add({type: 'bolt', x: b.x + rr(-30, 30), y: -10, x2: b.x + rr(-15, 15), y2: b.y, col: pick(C), width: 6, life: 220}); if (k === 1) flash('rgba(255,255,255,.6)'); }, 250 + k * 90);
      })(k);
      later(function () { burst(b.x, b.y, C, 40, 10, 14); quake(); }, 420);
    } else if (el === 'wind') {
      for (k = 0; k < 10; k++) add({type: 'streak', x: a.x, y: a.y + rr(-60, 60), x2: b.x, y2: b.y + rr(-60, 60), col: pick(C), width: rr(2, 4), amp: rr(10, 28), ph: rr(0, 6), life: rr(600, 800), t: -k * 30});
      later(function () { burst(b.x, b.y, ['#e8fbff', '#9be8ff'], 36, 9, 14); for (var m = 0; m < 14; m++) add({type: 'dot', x: b.x, y: b.y, vx: rr(-6, 6), vy: rr(-6, 6), drag: 0.95, col: '#c8f3ff', size: rr(4, 8), life: 900}); }, 520);
    } else if (el === 'leaf') {
      for (k = 0; k < 22; k++) {
        var ang = rr(0, 6.283);
        add({type: 'leaf', x: a.x + Math.cos(ang) * 70, y: a.y + Math.sin(ang) * 90, vx: 0, vy: 0, home: {x: b.x + rr(-30, 30), y: b.y + rr(-40, 40)}, rot: rr(0, 6), vr: rr(-0.25, 0.25), col: pick(C), size: rr(8, 13), life: 1000, t: -rr(0, 300)});
      }
      later(function () { burst(b.x, b.y, C, 24, 7, 12); }, 650);
    } else if (el === 'water') {
      for (k = 0; k < 30; k++) {
        var T = rr(26, 34);
        add({type: 'drop', x: a.x + rr(-20, 20), y: a.y, vx: (b.x - a.x) / T + rr(-0.6, 0.6), vy: -9 + rr(-1.5, 1.5), g: (2 * ((b.y - a.y) + 9 * T)) / (T * T), col: pick(C), size: rr(5, 9), life: 900, t: -rr(0, 200), fade: false});
      }
      later(function () {
        add({type: 'ring', x: b.x, y: b.y, r0: 10, r1: b.w, col: '#9be2ff', width: 10, life: 600});
        for (var m = 0; m < 30; m++) { var an = rr(3.4, 6.0); add({type: 'drop', x: b.x, y: b.y + 20, vx: Math.cos(an) * rr(3, 8), vy: Math.sin(an) * rr(4, 10), g: 0.5, col: pick(C), size: rr(4, 7), life: 700}); }
        quake();
      }, 560);
    }
  }
  function heartsFx(i, lost, healed) { // break (or mend) hearts one by one in side i's heart row
    var row = root.querySelector('.side.s' + i + ' .hearts'), full = row.querySelectorAll('.h'), empty = row.querySelectorAll('.x');
    for (var n = 0; n < lost && n < full.length; n++) (function (e, n) {
      later(function () { e.className = 'x brk'; }, n * 130);
    })(full[full.length - 1 - n], n);
    for (n = 0; n < healed && n < empty.length; n++) (function (e, n) {
      later(function () { e.className = 'h mend'; }, n * 130);
    })(empty[n], n);
  }
  function sparksFx(i, gain) {
    var row = root.querySelector('.side.s' + i + ' .sparks'), sp = row.querySelectorAll('span');
    if (gain === 'drain') { [].forEach.call(sp, function (e) { if (e.className === 'on') e.className = 'off drain'; }); return; }
    var on = row.querySelectorAll('.on').length;
    for (var n = 0; n < gain && on + n < sp.length; n++) (function (e, n) { later(function () { e.className = 'on pop'; sfx('spark'); }, n * 120); })(sp[on + n], n);
  }

  async function roundFx(a, res, pre, tg, tired) {
    if (!fxInit()) return;
    var key = [pre[0].team[pre[0].cur], pre[1].team[pre[1].cur]], i, j, sig = false;
    // 1. both cards flip at the same moment
    await wait(320);
    sfx('flip');
    [].forEach.call(root.querySelectorAll('.rev img'), function (im) {
      im.classList.add('flipping'); later(function () { im.src = im.getAttribute('data-face'); im.classList.remove('down'); }, 150);
    });
    await wait(520);
    // 2. Switch happens first: the new Kimuro jumps in (and still gets hit this round)
    var swd = false;
    for (i = 0; i < 2; i++) if (a[i] === 'switch') {
      swd = true; var mid = clone(pre[i]); doSwitch(mid, tg[i]);
      var im = document.getElementById('act' + i); im.classList.add('swout');
      (function (i, mid, im) {
        later(function () {
          im.src = F[mid.team[mid.cur]].art[mid.st]; im.alt = nm(mid); im.classList.remove('swout'); im.classList.add('swin');
          root.querySelector('.side.s' + i + ' .hud').innerHTML = hudHtml(mid, i);
          float(i, 'SWITCH!', 'swt', -40);
        }, 260);
      })(i, mid, im);
      key[i] = mid.team[mid.cur];
    }
    if (swd) { sfx('switch'); await wait(700); }
    var el = [F[key[0]].el, F[key[1]].el];
    for (i = 0; i < 2; i++) if (a[i] === 'guard') shield(i);
    for (i = 0; i < 2; i++) if (a[i] === 'signature') {
      sig = true; banner(F[key[i]].move.name + '!', F[key[i]].col); sfx('sig', el[i]);
      if (F[key[i]].move.shield) shield(i, '#bff4ff');
      if (res.heal[i]) { heartsFx(i, 0, res.heal[i]); float(i, '+' + res.heal[i] + ' &#9829;', 'heal', -40); for (var m = 0; m < 16; m++) { var s0 = spot(i); add({type: 'dot', x: s0.x + rr(-50, 50), y: s0.y + 60, vx: 0, vy: rr(-3, -1.5), col: '#9dff8a', size: rr(6, 11), life: 900}); } }
    }
    if (sig) await wait(650);
    var blocked = false;
    for (i = 0; i < 2; i++) {
      j = 1 - i;
      if (a[i] === 'charge') { chargeFx(i); sfx('charge'); }
      if (a[i] === 'attack') {
        var col = F[key[i]].col; lunge(i);
        if (res.stop[j]) { blocked = true; claw(j, col, true); later(function (j) { return function () { float(j, 'BLOCK!', 'blk', -20); sfx('block'); }; }(j), 260); }
        else { claw(j, res.hit[i] ? '#ff3b5c' : col, !res.hit[i]); if (res.hit[i]) later(function (j, e) { return function () { accent(j, e); }; }(j, el[i]), 180); }
      }
      if (a[i] === 'signature') sigFx(i, j, el[i]);
    }
    await wait(sig ? 700 : 420);
    var big = 0;
    for (i = 0; i < 2; i++) {
      j = 1 - i;
      if (res.hit[i]) {
        big = Math.max(big, res.hit[i]);
        var ti = document.getElementById('act' + j); ti.classList.remove('hit'); void ti.offsetWidth; ti.classList.add('hit');
        float(j, '-' + res.hit[i], 'dmg' + (res.hit[i] >= 4 ? ' huge' : '')); heartsFx(j, res.hit[i], 0);
      } else if (res.miss[i]) { float(j, 'MISS!', 'blk', -20); sfx('miss'); }
      if (res.stop[i]) { sparksFx(i, D.block); float(i, '+1 &#9889;', 'spk', 50); }
      if (a[i] === 'charge') { sparksFx(i, D.charge); float(i, '+' + D.charge + ' &#9889;', 'spk', 50); }
      if (res.drain[i]) { sparksFx(j, 'drain'); float(j, 'Sparks lost!', 'blk', 60); }
    }
    if (big) { sfx(big >= 4 ? 'bighit' : 'hit'); if (big >= 4 && !sig) quake(true); else if (!sig) quake(); }
    await wait(650);
    for (var t = 0; t < tired.length; t++) {
      var tt = tired[t], img = document.getElementById('act' + tt);
      img.classList.add('tiredimg'); float(tt, 'TIRED!', 'tir', -10); float(tt, 'Z z z', 'zzz', -70);
    }
    if (tired.length) { sfx('tired'); await wait(800); }
  }
  async function evoFx(list) { // the evolution moment: the arena dims, the old and new shapes flash, the new form bursts out
    if (!list.length || !fxInit()) return;
    S.evoBusy = true;
    var b = FX.b, items = list.map(function (e) {
      var im = document.getElementById('act' + e.i), p = S.P[e.i];
      return {i: e.i, im: im, to: im.src, from: F[p.team[p.cur]].art[e.from], name: nm(p), col: fam(p).col};
    });
    b.classList.add('evodark'); sfx('evolve');
    items.forEach(function (it) { it.im.classList.add('sil'); });
    for (var n = 0; n < 6; n++) { items.forEach(function (it) { it.im.src = n % 2 ? it.to : it.from; }); await wait(n < 3 ? 190 : 130); if (!b.isConnected) { S.evoBusy = false; return; } }
    items.forEach(function (it) {
      it.im.src = it.to; it.im.classList.remove('sil'); it.im.classList.add('evo');
      var s = spot(it.i);
      add({type: 'ring', x: s.x, y: s.y, r0: 20, r1: s.w * 1.4, col: '#fff6b0', width: 14, life: 750});
      add({type: 'ring', x: s.x, y: s.y, r0: 10, r1: s.w, col: '#ffffff', width: 8, life: 600, t: -120});
      burst(s.x, s.y, ['#fff6b0', '#ffffff', '#ffd52a', it.col], 60, 11, 16);
      float(it.i, it.name + '!', 'evol', -s.h * 0.45);
    });
    flash('rgba(255,250,210,.6)');
    await wait(500);
    b.classList.remove('evodark');
    await wait(500);
    S.evoBusy = false;
  }
  function guardianFx(i) { // the Guardian card swoops in
    sfx('guardian');
    return new Promise(function (done) {
      var g = S.P[i].g, e = h('div', 'fxguard', '<img src="img/clash/g_' + g + '.webp" alt="' + GD[g].name + '"><b>' + GD[g].name + '!</b>');
      root.appendChild(e); later(function () { e.remove(); done(); }, SLOW ? 700 : 1700);
    });
  }

  // ---------- which characters players pick (counted only when the owner turns on GoatCounter) ----------
  function track(path) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({path: 'clash/' + path, title: path, event: true}); } catch (e) {}
  }

  // ---------- screens ----------
  function screen() { root.innerHTML = ''; return root; }
  function btn(html, cls, fn) { var b = h('button', cls, html); b.onclick = function () { sfx('tap'); fn(); }; return b; }

  function start() {
    var r = screen();
    r.appendChild(h('h3', '', 'Kimuro Clash demo'));
    r.appendChild(h('p', 'muted', 'First you build your team, then you battle. Every round, pick a card. The computer picks at the same time.'));
    r.appendChild(btn('Build my team', 'gbtn', function () { track('start/build'); draft(); }));
    r.appendChild(btn('Quick start (random teams)', 'gbtn ghost', function () { track('start/quick'); quick(); }));
  }

  function quick() {
    var fs = shuffle(Object.keys(F)), gs = shuffle(Object.keys(GD));
    S = {P: [player(fs.slice(0, 3), gs[0]), player(fs.slice(3), gs[1])], round: 1};
    firstPick();
  }

  function draft() {
    S = {picks: [[], []], n: 0};
    draftStep();
  }
  function draftStep() {
    var r = screen(), taken = S.picks[0].concat(S.picks[1]);
    if (S.n === 6) return guardPick();
    var turn = DRAFT[S.n];
    if (turn === 1) {
      var opts = Object.keys(F).filter(function (f) { return taken.indexOf(f) < 0; });
      S.picks[1].push(rnd(opts)); S.n++; return setTimeout(draftStep, 450);
    }
    r.appendChild(h('h3', '', 'Pick your team'));
    r.appendChild(h('p', 'muted', 'Take turns: you, computer, computer, you, you, computer. Pick a family (' + S.picks[0].length + ' of 3).'));
    var g = h('div', 'pickgrid');
    Object.keys(F).forEach(function (f) {
      var b = btn(cimg(f + '_1', F[f].names[0]), 'pk2', function () { S.picks[0].push(f); S.n++; track('team/' + f); draftStep(); });
      var mine = S.picks[0].indexOf(f) >= 0, cpu = S.picks[1].indexOf(f) >= 0;
      if (mine || cpu) { b.disabled = true; b.className += mine ? ' me' : ' cpu gone'; b.appendChild(h('span', 'tg', mine ? 'Your team' : 'Computer')); }
      g.appendChild(b);
    });
    r.appendChild(g);
  }
  function guardPick() {
    var gs = Object.keys(GD), cpuG = rnd(gs), r = screen();
    r.appendChild(h('h3', '', 'Pick your Guardian'));
    r.appendChild(h('p', 'muted', 'Player 2 chooses first: the computer took <b>' + GD[cpuG].name + '</b>. Now pick a different one. It wakes up when your first Kimuro gets tired.'));
    var g = h('div', 'pickgrid g5');
    gs.forEach(function (n) {
      var b = btn(cimg('g_' + n, GD[n].name), 'pk2', function () { track('guardian/' + n); S = {P: [player(S.picks[0], n), player(S.picks[1], cpuG)], round: 1}; firstPick(); });
      if (n === cpuG) { b.disabled = true; b.className += ' cpu gone'; b.appendChild(h('span', 'tg', 'Computer')); }
      g.appendChild(b);
    });
    r.appendChild(g);
  }
  function firstPick() {
    var r = screen();
    r.appendChild(h('h3', '', 'Who goes first?'));
    r.appendChild(h('p', 'muted', 'Choose your first Kimuro. The computer chooses in secret, then both are shown together.'));
    var g = h('div', 'pickgrid g3');
    S.P[0].team.forEach(function (f, i) {
      g.appendChild(btn(cimg(f + '_1', F[f].names[0]), 'pk2', function () {
        S.P[0].cur = i; S.P[1].cur = aiNext(S.P[1]); track('first/' + f);
        S.land = F[S.P[1].team[S.P[1].cur]]; // the battle happens in the rival's home land
        S.log = ['<p class="big">Battle start in ' + S.land.landName + '!</p><p>Your ' + nm(S.P[0]) + ' against Rival ' + nm(S.P[1]) + '.</p>'];
        roundStart();
      }));
    });
    r.appendChild(g);
  }

  // ---------- the arena ----------
  function hudHtml(p, i) {
    var f = fam(p), hs = hearts(p), k;
    var hh = ''; for (k = 0; k < hs; k++) hh += k < hs - p.d ? '<span class="h">&#9829;</span>' : '<span class="x">&#9829;</span>';
    var ss = ''; for (k = 0; k < D.cap; k++) ss += k < p.k ? '<span class="on">&#9889;</span>' : '<span class="off">&#9889;</span>';
    var tip = p.st < 2 ? 'Evolves at ' + f.evolve[p.st] + ' sparks' : f.move.name + ': ' + f.move.cost + ' sparks. ' + f.rule;
    var bench = p.team.map(function (t, j) {
      var m = mate(p, j), cls = (p.tired[j] ? 't' : '') + (j === p.cur ? ' now' : '');
      return '<span class="bm ' + cls + '"><img src="img/clash/' + t + '_' + (m.st + 1) + '.webp" alt="' + F[t].names[m.st] + '"><i>' + (p.tired[j] ? 'Zz' : '&#9829;' + Math.max(0, F[t].hearts[m.st] - m.d)) + '</i></span>';
    }).join('');
    var sw = ''; for (k = 0; k < SWN; k++) sw += '<span class="' + (k < p.sw ? 'on' : 'off') + '">&#8644;</span>';
    var gst = p.gs === 'used' ? 'used' : (ready(p) ? 'ready!' : (p.gs === 'awake' ? 'next round' : 'asleep'));
    var html = '<div class="who">' + (i === 0 ? 'You' : 'Computer') + ' <span class="stg">Stage ' + (p.st + 1) + '</span></div>';
    html += '<div class="nm">' + nm(p) + '</div><div class="hearts" title="hearts">' + hh + '</div><div class="sparks" title="sparks">' + ss + '</div>';
    html += '<div class="tip">Attack hits for ' + f.attack[p.st] + '. ' + tip + '</div>';
    html += '<div class="bench">' + bench + '<div class="swt" title="switches left">' + sw + '</div><div class="gd ' + (p.gs === 'used' ? 'used' : (ready(p) ? '' : 'sleep')) + '"><img src="img/clash/g_' + p.g + '.webp" alt="' + GD[p.g].name + '"><br>' + GD[p.g].name + ': ' + gst + '</div></div>';
    return html;
  }
  function sideHtml(i) {
    var p = S.P[i];
    // owner 17.12.2026: the two Kimuro face each other. Most stickers look left; Magmox's look right.
    var src = fam(p).art[p.st], lookRight = /\/magmox_/.test(src), flip = i === 0 ? !lookRight : lookRight;
    var stage = '<div class="stage"><span class="face' + (flip ? ' flip' : '') + '"><img id="act' + i + '" class="mon' + (p.tired[p.cur] ? ' tiredimg' : '') + '" src="' + src + '" alt="' + nm(p) + '"></span></div>';
    var hud = '<div class="hud">' + hudHtml(p, i) + '</div>';
    return i === 0 ? hud + stage : stage + hud; // the rival stands high on the right, your Kimuro low on the left
  }
  function board(rev, still) {
    var r = screen(), L = S.land, b = h('div', 'board arena');
    b.style.setProperty('--bg', 'url(img/lands/' + L.land + '.webp)');
    var top = h('div', 'atop', '<span class="land">&#127956; ' + L.landName + '</span><span class="rnd">Round ' + S.round + '</span>');
    var opt = h('span', 'opts');
    var bs = h('button', 'ob', AU.on ? '&#128266;' : '&#128263;'); bs.title = 'Sound on/off';
    bs.onclick = function () { AU.on = !AU.on; store('kcSound', AU.on ? '1' : '0'); bs.innerHTML = AU.on ? '&#128266;' : '&#128263;'; sfx('tap'); };
    var bf = h('button', 'ob' + (FAST ? ' on' : ''), '&#9193; Fast'); bf.title = 'Faster effects';
    bf.onclick = function () { FAST = !FAST; store('kcFast', FAST ? '1' : '0'); bf.classList.toggle('on', FAST); sfx('tap'); };
    opt.appendChild(bs); opt.appendChild(bf); top.appendChild(opt); b.appendChild(top);
    b.appendChild(h('div', 'side me s0', sideHtml(0)));
    var mid = h('div', 'mid', '<div class="vs">VS</div>');
    if (rev) mid.appendChild(h('div', 'rev', [0, 1].map(function (i) {
      var face = 'img/clash/a_' + rev[i] + '_' + i + '.webp';
      return '<img class="' + (still ? '' : 'down') + '" src="' + (still ? face : 'img/clash/back.webp') + '" data-face="' + face + '" alt="' + LBL[rev[i]] + '">';
    }).join('')));
    b.appendChild(mid);
    b.appendChild(h('div', 'side cpu s1', sideHtml(1)));
    r.appendChild(b);
    var c = h('div', 'ctl'); r.appendChild(c);
    r.appendChild(h('div', 'log', S.log.join('')));
    return c;
  }

  // ---------- a round ----------
  function roundStart() {
    S.gr = null; S.shown = null; S.shownTg = null;
    var a = left(S.P[0]), b = left(S.P[1]);
    S.order = a < b ? [0, 1] : (b < a ? [1, 0] : [0, 1]); // fewer Kimuro decides first; tie -> Player 1
    S.oi = 0; guardStep();
  }
  function guardStep() {
    if (S.gr || S.oi > 1) return chooseStep();
    var i = S.order[S.oi++], p = S.P[i];
    if (!ready(p)) return guardStep();
    if (i === 1) { if (!aiCallsGuardian()) return guardStep(); callGuardian(1); board(); return guardianFx(1).then(guardStep); }
    var c = board();
    c.appendChild(h('div', 'q', 'Your Guardian ' + GD[p.g].name + ' is ready!'));
    c.appendChild(h('p', 'muted', GD[p.g].power + ' (Only once in the game.)'));
    c.appendChild(btn('Call ' + GD[p.g].name + '!', 'gbtn', function () { callGuardian(0); board(); guardianFx(0).then(guardStep); }));
    c.appendChild(btn('Not now', 'gbtn ghost', guardStep));
  }
  function callGuardian(i) {
    var p = S.P[i], o = S.P[1 - i], g = GD[p.g], out = [];
    function say(t, cls) { out.push('<p' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</p>'); }
    S.gr = {by: i, name: p.g}; p.gs = 'used';
    say((i === 0 ? 'You call ' : 'The computer calls ') + g.name + ' ' + g.epi + '!', 'big');
    if (g.heal) { p.d = 0; say(g.name + ' removes all hit tokens.'); }
    if (g.take && o.k) { p.k += o.k; say(g.name + ' takes ' + o.k + ' sparks.'); o.k = 0; }
    p.k += g.sparks; cap(p); say('+' + g.sparks + ' sparks. Hits for ' + g.bonus + ' more this round!');
    var st0 = p.st; evolve(p, i, say); if (p.st > st0) { S.evo = S.evo || []; S.evo.push({i: i, from: st0}); }
    S.log = out;
  }
  function chooseStep() {
    if (S.gr && S.gr.name === 'jack' && S.gr.by === 0 && !S.shown) {
      S.shown = aiCard(null); if (S.shown === 'switch') S.shownTg = swTarget(S.P[1]);
      S.log.push('<p>Jack\'s power: the computer shows its card first: <b>' + LBL[S.shown] + '</b>.</p>');
    }
    var c = board(), p = S.P[0];
    if (S.evo && S.evo.length) { evoFx(S.evo); S.evo = []; }
    c.appendChild(h('div', 'q', S.shown ? 'The computer will play ' + LBL[S.shown] + '. Your card?' : 'Choose your card!'));
    var hand = h('div', 'hand');
    ACT.forEach(function (a) {
      var b = btn(cimg('a_' + a + '_0', LBL[a]), 'pk2', function () { if (a === 'switch') switchPick(c); else play(a); });
      if (!legal(p, a)) { b.disabled = true; b.className += ' gone'; b.appendChild(h('span', 'tg', why(p, a))); }
      hand.appendChild(b);
    });
    c.appendChild(hand);
    if (S.round === 1) c.appendChild(h('p', 'muted', 'Tip: Charge gives sparks, and sparks make your Kimuro evolve. Switch lets a hurt Kimuro rest and heal while a team mate fights.'));
  }
  function switchPick(c) {
    var p = S.P[0];
    c.innerHTML = '';
    c.appendChild(h('div', 'q', 'Who jumps in? ' + nm(p) + ' goes to rest and heals ' + (D.switch_rest || 'all its') + ' hearts. The new one still gets hit this round.'));
    var g = h('div', 'pickgrid g3');
    others(p).forEach(function (j) {
      var m = mate(p, j), t = p.team[j];
      var b = btn(cimg(t + '_' + (m.st + 1), F[t].names[m.st]), 'pk2', function () { play('switch', j); });
      b.appendChild(h('span', 'tg', '&#9829; ' + (F[t].hearts[m.st] - m.d) + ' left'));
      g.appendChild(b);
    });
    c.appendChild(g);
    c.appendChild(btn('&larr; Back', 'gbtn ghost', chooseStep));
  }
  function play(mine, tg) {
    if (S.busy || S.evoBusy) return;
    var jack1 = S.gr && S.gr.name === 'jack' && S.gr.by === 1;
    var cpu = S.shown || (jack1 ? aiCard(mine, tg) : aiCard(null));
    var cpuTg = cpu === 'switch' ? (S.shownTg != null ? S.shownTg : swTarget(S.P[1])) : null;
    var out = [], P = S.P, pre = [clone(P[0]), clone(P[1])];
    function say(t, cls) { out.push('<p' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</p>'); }
    if (jack1) say('Jack saw your card before the computer chose.');
    say('You: <b>' + LBL[mine] + '</b>. Computer: <b>' + LBL[cpu] + '</b>.', 'big');
    var res = clash(P, [mine, cpu], S.gr, say, [tg, cpuTg]);
    P[0].last = mine; P[1].last = cpu;
    var tired = [0, 1].filter(function (i) { return P[i].d >= hearts(P[i]); });
    tired.forEach(function (i) {
      var p = P[i];
      say(who(i, p) + ' is tired!', 'big');
      p.tired[p.cur] = true; p.last = null;
      p.k += D.comeback; cap(p);
      if (p.gs === 'sleep') { p.gs = 'awake'; p.wake = S.round + 1; say(GD[p.g].name + ' wakes up! ' + (i === 0 ? 'You' : 'The computer') + ' can call it from the next round.'); }
    });
    var evo = [];
    [0, 1].forEach(function (i) { if (tired.indexOf(i) < 0) { var st = P[i].st; evolve(P[i], i, say); if (P[i].st > st) evo.push({i: i, from: st}); } });
    // draw the arena as it was, play the effects, then draw the result
    var real = S.P; S.P = pre; S.log = ['<p class="big">You: ' + LBL[mine] + '. Computer: ' + LBL[cpu] + '.</p>'];
    board([mine, cpu]); S.P = real; S.log = out; S.busy = true;
    roundFx([mine, cpu], res, pre, [tg, cpuTg], tired).catch(function (e) { console.error(e); }).then(function () { S.busy = false; endRound(mine, cpu, tired, evo); });
  }
  function endRound(mine, cpu, tired, evo) {
    var P = S.P, c = board([mine, cpu], true);
    evoFx(evo);
    var over0 = left(P[0]) === 0, over1 = left(P[1]) === 0;
    if (over0 || over1) {
      track('result/' + (over0 && over1 ? 'tie' : (over1 ? 'win' : 'loss')));
      c.appendChild(h('div', 'q', over0 && over1 ? 'It\'s a tie! Both last Kimuro got tired together.' : (over1 ? '&#127942; You win! All 3 rival Kimuro are tired.' : 'The computer wins this time. Try again!')));
      sfx(over1 && !over0 ? 'win' : 'lose');
      if (over1 && !over0 && fxInit()) { for (var n = 0; n < 6; n++) setTimeout(function () { burst(rr(40, FX.b.offsetWidth - 40), rr(30, 200), ['#ffd52a', '#ff6b9a', '#6fe3ff', '#9dff8a'], 40, 10, 12); }, n * 250); }
      c.appendChild(btn('Play again', 'gbtn', start));
      return;
    }
    c.appendChild(btn(tired.indexOf(0) >= 0 ? 'Choose your next Kimuro' : 'Next round &#9654;', 'gbtn', function () { if (!S.evoBusy) afterRound(tired); }));
  }
  function afterRound(tired) {
    var P = S.P, out = [];
    function say(t, cls) { out.push('<p' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</p>'); }
    function finish() {
      if (tired.indexOf(1) >= 0) P[1].cur = aiNext(P[1]);
      tired.forEach(function (i) { var m = P[i].mem[P[i].cur]; P[i].st = m.st; P[i].d = m.d; }); // a Kimuro that was switched out keeps its hits and stage
      if (tired.indexOf(1) >= 0) say('The computer sends in ' + nm(P[1]) + '. <span class="y">+' + D.comeback + ' comeback sparks</span>');
      if (tired.indexOf(0) >= 0) say('You send in ' + nm(P[0]) + '. <span class="y">+' + D.comeback + ' comeback sparks</span>');
      S.evo = S.evo || [];
      [0, 1].forEach(function (i) { var st = P[i].st; evolve(P[i], i, say); if (P[i].st > st) S.evo.push({i: i, from: st}); });
      if (!out.length) say('Round ' + (S.round + 1) + '. Choose wisely!');
      S.log = out; S.round++; roundStart();
    }
    if (tired.indexOf(0) < 0) return finish();
    var r = screen();
    r.appendChild(h('h3', '', 'Choose your next Kimuro'));
    r.appendChild(h('p', 'muted', 'You get ' + D.comeback + ' comeback sparks. With enough sparks, it evolves right away!'));
    var g = h('div', 'pickgrid g3');
    P[0].team.forEach(function (f, i) {
      var m = P[0].mem[i];
      var b = btn(cimg(f + '_' + (m.st + 1), F[f].names[m.st]), 'pk2', function () { P[0].cur = i; finish(); });
      if (P[0].tired[i]) { b.disabled = true; b.className += ' gone'; b.appendChild(h('span', 'tg', 'Tired')); }
      else if (m.d || m.st) b.appendChild(h('span', 'tg', '&#9829; ' + (F[f].hearts[m.st] - m.d) + ' left'));
      g.appendChild(b);
    });
    r.appendChild(g);
  }

  if (/[?&]dev\b/.test(location.search)) window.__clash = {S: function () { return S; }, board: board, chooseStep: chooseStep, play: play, guardianFx: guardianFx, evoFx: evoFx, aiCard: aiCard,
    sim: {clash: clash, player: player, legal: legal, evolve: evolve, hearts: hearts, left: left, cap: cap, swTarget: swTarget, aiNext: aiNext, aiCallsGuardian: aiCallsGuardian, ready: ready, callGuardian: callGuardian, setS: function (x) { S = x; }, ACT: ACT}};
  start();
})();
