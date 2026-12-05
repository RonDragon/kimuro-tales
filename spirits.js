(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
  var TAU = Math.PI * 2, rnd = function (a, b) { return a + Math.random() * (b - a); };
  function hex(c) { c = (c || '#ffd46b').trim().replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }); }

  /* ---------- sound: a soft bell, only after the visitor clicked or tapped once ---------- */
  var ac = null;
  function unlock() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } }
  addEventListener('pointerdown', unlock, { once: true }); addEventListener('keydown', unlock, { once: true });
  function chime() {
    if (!ac || ac.state !== 'running') return; var t = ac.currentTime;
    [1318.5, 1568, 1975.5, 2637, 3136].forEach(function (f, i) {
      var o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t + i * .08); g.gain.linearRampToValueAtTime(.05, t + i * .08 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .08 + 1.4);
      o.connect(g); g.connect(ac.destination); o.start(t + i * .08); o.stop(t + i * .08 + 1.5);
    });
  }

  /* ---------- the Spirit sits exactly where it stood in the painting ---------- */
  function placer(root) {
    var img = root.querySelector('img.gi, .rp img'), sp = root.querySelector('.spr');
    function go() {
      if (!img || !sp || !img.naturalWidth) return;
      var tall = (img.currentSrc || img.src).indexOf('_tall') > -1 || (img.currentSrc || img.src).indexOf('_gate') > -1;
      var d = (sp.dataset[tall ? 'tall' : 'wide'] || '').split(',').map(Number); if (d.length < 3) return;
      var r = img.getBoundingClientRect(), host = sp.offsetParent ? sp.offsetParent.getBoundingClientRect() : r;
      var s = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s;
      var op = getComputedStyle(img).objectPosition.split(' '), px = parseFloat(op[0]) / 100, py = parseFloat(op[1] || op[0]) / 100;
      if (isNaN(px)) px = .5; if (isNaN(py)) py = .5;
      var ox = r.left - host.left + (r.width - w) * px, oy = r.top - host.top + (r.height - h) * py;
      sp.style.left = (ox + d[0] * w) + 'px'; sp.style.top = (oy + d[1] * h) + 'px';
      sp.style.height = sp.style.width = (d[2] * h) + 'px'; sp.classList.add('on');
    }
    if (img) { if (img.complete) go(); img.addEventListener('load', go); }
    if (window.ResizeObserver) new ResizeObserver(go).observe(root);
    addEventListener('resize', go);
    return go;
  }
  function centre(root) {
    var sp = root.querySelector('.spr'), a = sp.getBoundingClientRect(), b = root.getBoundingClientRect();
    return [(a.left + a.width / 2 - b.left) / b.width, (a.top + a.height * .55 - b.top) / b.height, a.width / b.width / 2, a.height / b.height / 2];
  }

  /* ---------- the air: pixie dust ---------- */
  function Air(cv, col, power) {
    this.cv = cv; this.c = cv.getContext('2d'); this.base = hex(col); this.power = power || 1; this.p = []; this.size();
    this.cols = [this.base, mix(this.base, [255, 255, 255], .55), [255, 255, 255], mix(this.base, [255, 226, 140], .5)];
  }
  Air.prototype.size = function () {
    var r = this.cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height); this.cv.width = this.w * k; this.cv.height = this.h * k; this.c.setTransform(k, 0, 0, k, 0, 0);
  };
  Air.prototype.add = function (o) { o.col = this.cols[Math.floor(Math.random() * 4)]; o.age = 0; o.tw = rnd(0, TAU); this.p.push(o); };
  Air.prototype.burst = function (fx, fy, n) {
    var x = this.w * fx, y = this.h * fy; n = n || (this.w < 700 ? 70 : 140);
    for (var i = 0; i < n; i++) { var a = rnd(0, TAU), v = rnd(60, 520); this.add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .8 - 60, g: 120, dr: .2, s: rnd(1.4, 5.5), star: Math.random() < .6, life: rnd(1.1, 2.6) }); }
  };
  Air.prototype.dust = function (x, y, n, spread) {
    for (var i = 0; i < n; i++) this.add({ x: x + rnd(-spread, spread), y: y + rnd(-spread, spread), vx: rnd(-14, 14), vy: rnd(10, 46), g: 6, dr: .6, s: rnd(1, 3.2), star: Math.random() < .45, life: rnd(1.4, 3) });
  };
  Air.prototype.ambient = function (dt, awake, c) {
    if (calm || !c) return;
    if (!awake) { if (Math.random() < 1.2 * dt * this.power) this.add({ x: this.w * (c[0] + rnd(-c[2], c[2]) * .6), y: this.h * (c[1] + c[3] * .6), vx: rnd(-6, 6), vy: -rnd(10, 26), g: 0, dr: 0, s: rnd(1, 2.2), star: false, life: 3, dim: .45 }); return; }
    var n = 34 * dt * this.power; while (n > 0) { if (Math.random() < n) this.dust(this.w * (c[0] + rnd(-c[2], c[2]) * 1.1), this.h * (c[1] + rnd(-c[3], c[3]) * 1.1), 1, 4); n -= 1; }
  };
  function star(c, x, y, r) { c.beginPath(); c.moveTo(x, y - r * 2.3); c.quadraticCurveTo(x, y, x + r * 2.3, y); c.quadraticCurveTo(x, y, x, y + r * 2.3); c.quadraticCurveTo(x, y, x - r * 2.3, y); c.quadraticCurveTo(x, y, x, y - r * 2.3); c.fill(); }
  Air.prototype.draw = function (dt, now) {
    var c = this.c; c.clearRect(0, 0, this.w, this.h); if (!this.p.length) return; c.globalCompositeOperation = 'lighter';
    for (var i = this.p.length - 1; i >= 0; i--) {
      var o = this.p[i]; o.age += dt; if (o.age > o.life) { this.p.splice(i, 1); continue; }
      var d = Math.max(0, 1 - o.dr * dt); o.vx *= d; o.vy = o.vy * d + o.g * dt; o.x += o.vx * dt; o.y += o.vy * dt;
      var f = 1 - o.age / o.life, tw = .55 + .45 * Math.sin(o.tw + now * 8), a = f * tw * (o.dim || 1), k = o.col, rgba = 'rgba(' + k[0] + ',' + k[1] + ',' + k[2] + ',' + a.toFixed(3) + ')';
      c.fillStyle = rgba; c.shadowColor = rgba; c.shadowBlur = 9;
      if (o.star) star(c, o.x, o.y, o.s * (.6 + .4 * tw)); else { c.beginPath(); c.arc(o.x, o.y, o.s * .7, 0, TAU); c.fill(); }
    }
    c.shadowBlur = 0; c.globalCompositeOperation = 'source-over';
  };

  /* ---------- waking up: stir, squash, jump with joy, wave and talk, then float (Brock walks) ---------- */
  function say(el, line, done) {
    var k = 0; el.textContent = '';
    (function type() { if (k <= line.length) { el.textContent = line.slice(0, k); k += calm ? line.length : 1; setTimeout(type, calm ? 0 : 34); } else setTimeout(done, 1900); })();
  }
  function voice(root, cb) {  /* the Spirit's own voice; silent if the browser blocks sound before the first click */
    var src = root.dataset.voice, fin = false, f = function () { if (!fin) { fin = true; cb(); } };
    if (!src) { f(); return; }
    var a = root._a || (root._a = new Audio(src)); a.currentTime = 0; a.onended = f; a.onerror = f;
    var p = a.play(); if (p && p.catch) p.catch(f); setTimeout(f, 15000);
  }
  function speak(root, talk, done) { var n = 2, one = function () { if (--n === 0) done(); }; voice(root, one); talk(one); }
  function wakeUp(root, air, talk, done) {
    var cl = root.classList; chime();
    if (calm) { cl.remove('sleep'); cl.add('up', 's-wave', 'float'); speak(root, talk, function () { cl.add('awake'); done(); }); return; }
    cl.add('stir');
    setTimeout(function () { cl.remove('stir'); cl.add('squash'); }, 1100);
    setTimeout(function () { cl.remove('sleep', 'squash'); cl.add('up', 's-cheer', 'jump', 'pop'); var c = centre(root); air.burst(c[0], c[1]); }, 1350);
    setTimeout(function () { cl.remove('jump'); cl.add('float'); }, 2300);
    setTimeout(function () { cl.remove('s-cheer', 'pop'); cl.add('s-wave', 'wave'); speak(root, talk, function () { cl.remove('wave'); cl.add('awake'); done(); }); }, 2700);
  }

  /* ---------- one Spirit's page ---------- */
  var hero = document.querySelector('.realm.sx');
  if (hero) {
    var col = hero.style.getPropertyValue('--c'), btn = document.getElementById('wake'), quote = document.getElementById('quote'), name = hero.dataset.name, busy = false;
    placer(hero);
    requestAnimationFrame(function () { hero.classList.add('in'); });
    var air = new Air(document.getElementById('air'), col, 1), below = document.getElementById('air2'), air2 = below ? new Air(below, col, .5) : null, last = 0, seen = true;
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(hero);
    addEventListener('resize', function () { air.size(); if (air2) air2.size(); });
    if (fine) hero.addEventListener('pointermove', function (e) { if (!hero.classList.contains('awake') || calm) return; var r = hero.getBoundingClientRect(); if (Math.random() < .6) air.dust(e.clientX - r.left, e.clientY - r.top, 1, 3); });
    var loop = function (now) {
      requestAnimationFrame(loop); var t = now / 1000, dt = Math.min(.05, t - last || 0); last = t; if (document.hidden) return;
      if (seen) { air.ambient(dt, !hero.classList.contains('sleep'), centre(hero)); air.draw(dt, t); }
      if (air2) { air2.ambient(dt, !hero.classList.contains('sleep'), [.5, .5, .5, .5]); air2.draw(dt, t); }
    };
    requestAnimationFrame(loop);
    var talk = function (done) { quote.classList.add('talk'); say(quote.querySelector('span'), hero.dataset.say, done); };
    var wake = function () {
      if (busy) return; busy = true; unlock();
      if (hero.classList.contains('sleep')) wakeUp(hero, air, talk, function () { busy = false; btn.textContent = 'Say hi to ' + name + ' again'; });
      else { chime(); var c = centre(hero); air.burst(c[0], c[1], 60); hero.classList.add('wave'); speak(hero, talk, function () { hero.classList.remove('wave'); busy = false; }); }
    };
    btn.addEventListener('click', wake);
    hero.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && hero.classList.contains('sleep')) wake(); });
  }

  /* ---------- all the Spirits: the gates ---------- */
  var gates = [].slice.call(document.querySelectorAll('.gate.sg'));
  if (gates.length) {
    var touch = !fine, busyG = null, hovered = null, lastG = 0;
    var list = gates.map(function (el) { placer(el); return { el: el, air: new Air(el.querySelector('canvas'), el.style.getPropertyValue('--c'), .8), vis: false }; });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { list.forEach(function (x) { if (x.el === e.target) x.vis = e.isIntersecting; }); }); }, { threshold: .2 });
    list.forEach(function (x) { io.observe(x.el); new ResizeObserver(function () { x.air.size(); }).observe(x.el); });
    function shush(x) {
      if (x.sh) return; x.sh = 1; x.el.querySelector('.shh').textContent = 'Shh... ' + busyG.el.dataset.name + ' is talking'; x.el.classList.add('shush');
      setTimeout(function () { x.el.classList.remove('shush'); x.sh = 0; }, 1600);
    }
    function wakeG(x) {
      var el = x.el; busyG = x; unlock(); el.classList.add('talk');
      wakeUp(el, x.air, function (done) { say(el.querySelector('.bub span'), el.dataset.say, function () { el.classList.remove('talk'); done(); }); },
        function () { setTimeout(function () { busyG = null; if (hovered && hovered.el.classList.contains('sleep')) tryG(hovered); }, 450); });
    }
    function tryG(x) { if (!x.el.classList.contains('sleep') || x.el.classList.contains('stir')) return; if (busyG) { shush(x); return; } wakeG(x); }
    list.forEach(function (x) {
      var el = x.el;
      el.addEventListener('pointerenter', function (e) { hovered = x; if (e.pointerType === 'mouse') tryG(x); });
      el.addEventListener('pointerleave', function () { if (hovered === x) hovered = null; });
      el.addEventListener('focus', function () { if (!touch) tryG(x); });
      el.addEventListener('click', function (e) { if (!el.classList.contains('awake')) { e.preventDefault(); tryG(x); } });
      el.addEventListener('pointermove', function (e) { if (!el.classList.contains('awake') || calm || e.pointerType !== 'mouse') return; var r = el.getBoundingClientRect(); if (Math.random() < .5) x.air.dust(e.clientX - r.left, e.clientY - r.top, 1, 3); });
    });
    var go = function (now) {
      requestAnimationFrame(go); var t = now / 1000, dt = Math.min(.05, t - lastG || 0); lastG = t; if (document.hidden) return;
      list.forEach(function (x) { if (!x.vis) return; x.air.ambient(dt, !x.el.classList.contains('sleep'), centre(x.el)); x.air.draw(dt, t); });
    };
    requestAnimationFrame(go);
  }
})();
