/* Living places of the Legendary Guardians (Kimuro Tales). No libraries.
   1. Place: a WebGL layer moves the painting itself (water, heat, wind, reflections, light).
   2. Air:   a 2D layer adds what floats in that place (fireflies, bubbles, sand, petals, rain).
   Without WebGL, or when the visitor prefers less motion, the plain painting stays. */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAU = Math.PI * 2, rnd = function (a, b) { return a + Math.random() * (b - a); };

  /* ---------- the air ---------- */
  function Air(cv, kind, power) {
    this.cv = cv; this.c = cv.getContext('2d'); this.kind = kind; this.power = power || 1;
    this.p = []; this.extra = []; this.bolt = null; this.nextBolt = 3.5; this.t = 0; this.on = false; this.flash = 0;
    this.size();
  }
  Air.prototype.size = function () {
    var r = this.cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    this.cv.width = this.w * k; this.cv.height = this.h * k; this.c.setTransform(k, 0, 0, k, 0, 0);
    var n = { akilla: 46, axon: 52, hunter: 90, jack: 44, riku: 170 }[this.kind];
    n = Math.round(n * this.power * Math.min(1.25, Math.max(.4, this.w * this.h / 1000000)));
    this.p = []; for (var i = 0; i < n; i++) this.p.push(this.make(true, i));
  };
  Air.prototype.make = function (any, i) {
    var w = this.w, h = this.h, z = Math.random(), k = this.kind, o = { z: z, a: rnd(0, TAU), s: 0 };
    o.x = rnd(0, w); o.y = rnd(0, h);
    if (k === 'akilla') {
      o.leaf = i % 4 === 0;
      if (o.leaf) { o.s = 5 + z * 11; o.vx = rnd(-18, -6); o.vy = 14 + z * 26; o.r = rnd(-1.4, 1.4); if (!any) { o.y = -20; o.x = rnd(0, w * 1.2); } o.col = ['#4f9a3a', '#2f7a4a', '#7a4fb0'][i % 3]; }
      else { o.s = 1.2 + z * 2.4; o.vx = rnd(-9, 9); o.vy = rnd(-8, 5); }
    } else if (k === 'axon') {
      o.mote = i % 3 === 0; o.s = o.mote ? .7 + z * 1.4 : 2 + z * z * 11; o.vy = o.mote ? rnd(-6, 3) : -(24 + o.s * 6); o.vx = rnd(4, 14); if (!any) { o.y = h + 20; }
    } else if (k === 'hunter') {
      o.ember = i % 4 === 0;
      if (o.ember) { o.s = 1 + z * 2.3; o.vx = rnd(10, 46); o.vy = -rnd(14, 48); if (!any) { o.y = h + 8; } }
      else { o.s = 20 + z * 90; o.vx = 170 + z * 380; o.vy = rnd(-14, 10); o.y = h * (.42 + .58 * Math.sqrt(Math.random())); if (!any) o.x = -o.s; }
    } else if (k === 'jack') {
      o.streak = i % 7 === 0; o.feather = !o.streak && i % 5 === 0;
      o.s = o.streak ? rnd(90, 240) : 5 + z * 10; o.vx = o.streak ? rnd(300, 520) : 60 + z * 150; o.vy = rnd(-14, 18); o.r = rnd(-2, 2);
      if (!any) { o.x = -o.s - rnd(0, 200); }
    } else {
      o.s = 12 + z * 30; o.vy = 620 + z * 760; o.vx = -(150 + z * 190); if (!any) { o.y = -o.s; } o.x = rnd(0, w * 1.4);
    }
    return o;
  };
  function glow(c, x, y, r, rgb, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(.35, 'rgba(' + rgb + ',' + a * .35 + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  function leaf(c, s, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * .75, s, 0); c.quadraticCurveTo(0, s * .75, -s, 0); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = .8; c.beginPath(); c.moveTo(-s * .8, 0); c.lineTo(s * .8, 0); c.stroke();
  }
  Air.prototype.draw = function (dt) {
    var c = this.c, w = this.w, h = this.h, k = this.kind, i, o, t = (this.t += dt);
    c.clearRect(0, 0, w, h);
    for (i = 0; i < this.p.length; i++) {
      o = this.p[i]; o.a += dt * (.8 + o.z); o.x += (o.vx || 0) * dt; o.y += o.vy * dt;
      if (k === 'akilla') {
        if (o.leaf) {
          o.x += Math.sin(o.a) * 26 * dt; c.save(); c.translate(o.x, o.y); c.rotate(o.a * o.r); c.scale(1, .35 + .65 * Math.abs(Math.cos(o.a * 1.3))); c.globalAlpha = .55 + .4 * o.z; leaf(c, o.s, o.col); c.restore();
        } else {
          o.x += Math.cos(o.a * .7) * 16 * dt; o.y += Math.sin(o.a) * 12 * dt; var pu = .25 + .75 * Math.pow(.5 + .5 * Math.sin(o.a * 1.7), 2);
          glow(c, o.x, o.y, o.s * 8, i % 3 ? '170,255,150' : '255,226,120', pu * .85);
          c.fillStyle = 'rgba(250,255,220,' + pu + ')'; c.beginPath(); c.arc(o.x, o.y, o.s * .8, 0, TAU); c.fill();
        }
      } else if (k === 'axon') {
        o.x += Math.sin(o.a * 1.6) * (o.mote ? 6 : 20) * dt;
        if (o.mote) { c.fillStyle = 'rgba(215,255,255,' + (.25 + .4 * o.z) + ')'; c.beginPath(); c.arc(o.x, o.y, o.s, 0, TAU); c.fill(); }
        else {
          c.globalAlpha = .4 + .5 * o.z; var g = c.createRadialGradient(o.x - o.s * .35, o.y - o.s * .4, o.s * .1, o.x, o.y, o.s);
          g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(.3, 'rgba(190,245,255,.12)'); g.addColorStop(.82, 'rgba(150,230,255,.18)'); g.addColorStop(1, 'rgba(225,252,255,.85)');
          c.fillStyle = g; c.beginPath(); c.arc(o.x, o.y, o.s, 0, TAU); c.fill(); c.globalAlpha = 1;
        }
      } else if (k === 'hunter') {
        if (o.ember) { var e = .35 + .65 * Math.abs(Math.sin(o.a * 2.2)); o.x += Math.sin(o.a * 2) * 22 * dt; glow(c, o.x, o.y, o.s * 6, '255,120,30', e * .8); c.fillStyle = 'rgba(255,236,150,' + e + ')'; c.beginPath(); c.arc(o.x, o.y, o.s * .7, 0, TAU); c.fill(); }
        else {
          var y = o.y + Math.sin(o.x / 130 + o.a * .4) * 9, l = c.createLinearGradient(o.x - o.s, 0, o.x, 0);
          l.addColorStop(0, 'rgba(255,214,150,0)'); l.addColorStop(1, 'rgba(255,222,165,' + (.12 + .3 * o.z) + ')');
          c.strokeStyle = l; c.lineWidth = .6 + o.z * 1.5; c.beginPath(); c.moveTo(o.x - o.s, y); c.lineTo(o.x, y + 1); c.stroke();
        }
      } else if (k === 'jack') {
        var wy = o.y + Math.sin(o.x / 190 + o.z * 6) * 34;
        if (o.streak) {
          c.strokeStyle = 'rgba(255,255,255,' + (.16 + .2 * o.z) + ')'; c.lineWidth = 1 + o.z * 1.5; c.beginPath();
          for (var q = 0; q <= 12; q++) { var sx = o.x - o.s + o.s * q / 12; c.lineTo(sx, o.y + Math.sin(sx / 120 + o.z * 6) * 22); } c.stroke();
        } else {
          c.save(); c.translate(o.x, wy); c.rotate(o.a * o.r); c.scale(1, .3 + .7 * Math.abs(Math.cos(o.a * 1.5))); c.globalAlpha = .6 + .4 * o.z;
          if (o.feather) { leaf(c, o.s * 1.5, '#1c8fb0'); c.fillStyle = '#2b2450'; c.beginPath(); c.ellipse(-o.s * .7, 0, o.s * .55, o.s * .25, 0, 0, TAU); c.fill(); }
          else { c.fillStyle = i % 2 ? '#ffb3dc' : '#ffe3f3'; c.beginPath(); c.ellipse(0, 0, o.s * .8, o.s * .48, 0, 0, TAU); c.fill(); }
          c.restore();
        }
      } else {
        c.strokeStyle = 'rgba(205,220,255,' + (.14 + .34 * o.z) + ')'; c.lineWidth = .6 + o.z * 1.1;
        c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(o.x + o.vx * o.s / o.vy, o.y + o.s); c.stroke();
      }
      if (o.x < -260 || o.x > w * 1.5 + 260 || o.y < -60 || o.y > h + 60 || ((k === 'hunter' || k === 'jack') && o.x > w + 260)) this.p[i] = this.make(false, i);
    }
    /* what flies out when the Guardian wakes up */
    for (i = this.extra.length - 1; i >= 0; i--) {
      o = this.extra[i]; o.life -= dt; if (o.life <= 0) { this.extra.splice(i, 1); continue; }
      o.vx *= 1 - .7 * dt; o.vy = o.vy * (1 - .7 * dt) + o.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += dt * 5;
      var f = Math.min(1, o.life / .8);
      if (k === 'akilla' || k === 'jack') {
        c.save(); c.translate(o.x, o.y); c.rotate(o.a); c.globalAlpha = f; c.scale(1, .4 + .6 * Math.abs(Math.cos(o.a * .6)));
        leaf(c, o.s, k === 'akilla' ? (o.n % 2 ? '#79d04f' : '#9a5fe0') : (o.n % 3 ? '#25a5c8' : '#ff4fc3')); c.restore();
      } else if (k === 'axon') { c.globalAlpha = f; c.strokeStyle = 'rgba(225,252,255,.95)'; c.lineWidth = 1.4; c.fillStyle = 'rgba(170,240,255,.2)'; c.beginPath(); c.arc(o.x, o.y, o.s * .7, 0, TAU); c.fill(); c.stroke(); c.globalAlpha = 1; }
      else { glow(c, o.x, o.y, o.s * 2.2, k === 'hunter' ? '255,130,30' : '255,225,110', f); }
    }
    if (k === 'riku') {
      this.nextBolt -= dt; if (this.nextBolt <= 0) { this.strike(rnd(.62, .96), .55); }
      if (this.bolt) {
        var b = this.bolt; b.life -= dt; this.flash = Math.max(0, b.life / b.max) * b.k;
        if (b.life <= 0) { this.bolt = null; this.flash = 0; }
        else { c.save(); c.globalCompositeOperation = 'lighter'; var al = Math.pow(b.life / b.max, .8);
          b.paths.forEach(function (pa, n) { [[n ? 7 : 16, .12], [n ? 3 : 7, .3], [n ? 1.2 : 2.6, 1]].forEach(function (st) {
            c.strokeStyle = (st[1] === 1 ? 'rgba(255,250,215,' : 'rgba(255,200,80,') + st[1] * al + ')'; c.lineWidth = st[0]; c.lineJoin = 'round'; c.beginPath();
            pa.forEach(function (pt) { c.lineTo(pt[0], pt[1]); }); c.stroke(); }); }); c.restore(); }
      }
    }
  };
  /* one soft flash, never closer than about 7 seconds by itself */
  Air.prototype.strike = function (fx, k) {
    var w = this.w, h = this.h, x = w * fx, y = -10, main = [[x, y]], paths = [main], end = h * rnd(.36, .5);
    while (y < end) { y += rnd(14, 34); x += rnd(-24, 22); main.push([x, y]);
      if (Math.random() < .2) { var bx = x, by = y, br = [[bx, by]], dir = Math.random() < .5 ? -1 : 1; for (var n = 0; n < 5; n++) { bx += dir * rnd(8, 30); by += rnd(8, 24); br.push([bx, by]); } paths.push(br); } }
    this.bolt = { paths: paths, life: .75, max: .75, k: k }; this.nextBolt = rnd(8, 13);
  };
  Air.prototype.burst = function (fx, fy) {
    var x = this.w * fx, y = this.h * fy, k = this.kind, n = this.w < 700 ? 60 : 120;
    this.extra = [];
    for (var i = 0; i < n; i++) {
      var a = rnd(0, TAU), v = rnd(120, 820);
      this.extra.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .75, g: k === 'axon' ? -170 : k === 'jack' ? 10 : 70, s: rnd(4, 14), a: a, n: i, life: rnd(1.4, 3.6) });
    }
    if (k === 'riku') this.strike(this.w < 700 ? .8 : .7, .8);
  };

  /* ---------- the place (the painting itself moves) ---------- */
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision highp float;varying vec2 v;uniform sampler2D im;uniform vec2 cs,is,fo,pa;uniform float t,mode,wide,fl,age;uniform vec2 ce;' +
    'float caus(vec2 q){float s=0.;for(int i=0;i<3;i++){float f=float(i)+1.;q+=vec2(sin(q.y*1.7+t*.55+f),cos(q.x*1.5-t*.45+f));s+=abs(.06/(sin(q.x+t*.2)+cos(q.y*1.1)+.0001));}return clamp(s*.45,0.,1.);}' +
    'void main(){float ca=cs.x/cs.y,ia=is.x/is.y;vec2 sc=ca>ia?vec2(1.,ia/ca):vec2(ca/ia,1.);sc/=1.05;' +
    'vec2 u=v*sc+(1.-sc)*fo+pa*(1.-sc)*.0+pa*.02;vec2 d=vec2(0.);vec2 asp=vec2(ia,1.);' +
    'if(mode<1.5){float m=smoothstep(.80,.90,u.y);d.x+=m*(.0030*sin(u.y*120.-t*2.1)+.0022*sin(u.y*61.+t*1.3+u.x*9.));}' +
    'else if(mode<2.5){d+=vec2(.0034*sin(u.y*9.+t*.9)+.0016*sin(u.y*27.-t*1.4),.0030*cos(u.x*8.+t*.75));}' +
    'else if(mode<3.5){float m=wide>.5?smoothstep(.50,.66,u.x)*smoothstep(.30,.42,u.y)*(1.-smoothstep(.66,.80,u.y)):smoothstep(.66,.78,u.y);d+=m*vec2(.0016*sin(u.y*170.+t*5.),.0010*sin(u.x*90.-t*4.));}' +
    'else if(mode<4.5){float g=smoothstep(.84,1.,u.y);d.x+=g*(.0065*sin(t*1.7+u.x*7.)+.0025*sin(t*3.9+u.x*21.));if(wide>.5){float m=smoothstep(.70,.86,u.x)*(1.-g);d+=m*vec2(.0032*sin(t*.5+u.y*11.),.0022*cos(t*.42+u.x*9.));}}' +
    'else{float m=smoothstep(.86,.95,u.y);d.x+=m*(.0034*sin(u.y*105.-t*3.)+.0020*sin(u.x*38.+t*2.3));}' +
    'if(age<2.6){vec2 q=(u-ce)*asp;float r=length(q),w=age*.75;float ring=exp(-pow((r-w)*11.,2.))*exp(-age*1.15);d-=normalize(q+.0001)/asp*ring*.011*smoothstep(.10,.40,r);}' +
    'vec4 c=texture2D(im,clamp(u+d,.001,.999));' +
    'if(mode>1.5&&mode<2.5){float k=caus(u*asp*5.5);c.rgb+=vec3(.55,.95,1.)*k*k*.17;float ry=sin((u.x+u.y*.28)*21.+t*.35)*sin((u.x+u.y*.28)*9.-t*.22);c.rgb+=vec3(.75,.95,.8)*max(ry,0.)*.10*(1.-u.y);}' +
    'if(mode<1.5){float ry=sin((u.x+u.y*.5)*13.+t*.25);c.rgb+=vec3(.35,.5,.9)*max(ry,0.)*.055*(1.-u.y);}' +
    'if(mode>2.5&&mode<3.5){float hot=smoothstep(.35,.85,c.r-c.b)*smoothstep(.75,1.,c.r);c.rgb+=vec3(.30,.11,.0)*hot*(.35+.35*sin(t*1.8+u.y*9.));}' +
    'if(mode>4.5){c.rgb=c.rgb*(1.+fl*.55)+vec3(.20,.17,.10)*fl*(1.-u.y);}' +
    'if(age<2.6){float r=length((u-ce)*asp);c.rgb*=1.+.34*exp(-pow((r-age*.75)*9.,2.))*exp(-age*1.1)*smoothstep(.02,.35,r);}' +
    'gl_FragColor=vec4(c.rgb,1.);}';
  function Place(cv, img, mode) {
    var g = this.g = cv.getContext('webgl', { alpha: false, antialias: false }); if (!g) return;
    this.cv = cv; this.img = img; this.mode = mode; this.age = 9; this.ce = [.4, .5]; this.pa = [0, 0]; this.to = [0, 0];
    function sh(ty, src) { var s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) { console.warn(g.getShaderInfoLog(s)); return null; } return s; }
    var a = sh(g.VERTEX_SHADER, VS), b = sh(g.FRAGMENT_SHADER, FS); if (!a || !b) { this.g = null; return; }
    var pr = this.pr = g.createProgram(); g.attachShader(pr, a); g.attachShader(pr, b); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) { this.g = null; return; }
    g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
    var l = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    this.u = {}; var self = this; ['cs', 'is', 'fo', 'pa', 't', 'mode', 'wide', 'fl', 'age', 'ce'].forEach(function (n) { self.u[n] = g.getUniformLocation(pr, n); });
    this.tex = g.createTexture(); this.src = '';
  }
  Place.prototype.load = function () {
    var g = this.g, im = this.img; if (!im.complete || !im.naturalWidth || this.src === im.currentSrc) return !!this.src;
    try {
      g.bindTexture(g.TEXTURE_2D, this.tex); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im);
      [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); });
      this.src = im.currentSrc; this.wide = im.naturalWidth > im.naturalHeight; return true;
    } catch (e) { this.g = null; return false; }
  };
  Place.prototype.size = function () {
    if (!this.g) return; var r = this.cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5);
    this.cv.width = Math.max(1, r.width * k); this.cv.height = Math.max(1, r.height * k); this.g.viewport(0, 0, this.cv.width, this.cv.height);
  };
  Place.prototype.draw = function (t, dt, flash) {
    if (!this.g || !this.load()) return false; var g = this.g, u = this.u; this.age += dt;
    this.pa[0] += (this.to[0] - this.pa[0]) * Math.min(1, dt * 3); this.pa[1] += (this.to[1] - this.pa[1]) * Math.min(1, dt * 3);
    g.uniform2f(u.cs, this.cv.width, this.cv.height); g.uniform2f(u.is, this.img.naturalWidth, this.img.naturalHeight);
    g.uniform2f(u.fo, this.wide ? .22 : .5, this.wide ? .42 : .3); g.uniform2f(u.pa, this.pa[0], this.pa[1]); g.uniform1f(u.t, t); g.uniform1f(u.mode, this.mode);
    g.uniform1f(u.wide, this.wide ? 1 : 0); g.uniform1f(u.fl, flash || 0); g.uniform1f(u.age, this.age); g.uniform2f(u.ce, this.ce[0], this.ce[1]);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4); return true;
  };

  var MODE = { akilla: 1, axon: 2, hunter: 3, jack: 4, riku: 5 };
  var CENTRE = { akilla: [.3, .42], axon: [.45, .42], hunter: [.4, .4], jack: [.42, .4], riku: [.35, .45] };

  /* ---------- a Guardian's page ---------- */
  var hero = document.querySelector('.realm');
  if (hero) {
    var kind = hero.dataset.g, btn = document.getElementById('wake'), quote = document.getElementById('quote');
    requestAnimationFrame(function () { hero.classList.add('in'); });
    var air = null, place = null, wakeUntil = 0;
    if (!calm) {
      air = new Air(document.getElementById('air'), kind, 1);
      place = new Place(document.getElementById('place'), hero.querySelector('.rp img'), MODE[kind]); place.size && place.size();
      var below = document.getElementById('air2'), air2 = below ? new Air(below, kind, .45) : null;
      var seen = true, last = 0, shown = false;
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(hero);
      addEventListener('resize', function () { air.size(); if (place.g) place.size(); if (air2) air2.size(); });
      if (matchMedia('(pointer:fine)').matches) hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); if (place.g) place.to = [(e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5]; });
      var loop = function (now) {
        requestAnimationFrame(loop); var t = now / 1000, dt = Math.min(.05, t - last || 0); last = t; if (document.hidden) return;
        if (seen) { air.draw(dt); if (place.g && place.draw(t % 1000, dt, air.flash) && !shown) { shown = true; place.cv.classList.add('on'); } }
        else if (air2) air2.draw(dt);
      };
      requestAnimationFrame(loop);
    }
    var cryA = null; /* each Guardian's own legendary cry (owner picks 3.12.2026) */
    btn.addEventListener('click', function () {
      try { if (!cryA) cryA = new Audio('../audio/guardians/' + kind + '.mp3'); if (cryA.paused || cryA.ended) { cryA.currentTime = 0; document.dispatchEvent(new CustomEvent('kimuro-cry', { detail: cryA })); var pp = cryA.play(); if (pp && pp.catch) pp.catch(function () {}); } } catch (e) {}
      quote.classList.remove('say'); void quote.offsetWidth; quote.classList.add('say');
      if (calm || performance.now() < wakeUntil) return;
      wakeUntil = performance.now() + 3000; /* no fast repeated flashes */
      var ce = CENTRE[kind]; air.burst(innerWidth < 721 ? .5 : ce[0], innerWidth < 721 ? .3 : ce[1]);
      if (place.g) { place.ce = place.wide ? [ce[0] * .95, ce[1]] : [.5, .4]; place.age = .12; }
      hero.classList.remove('shake'); void hero.offsetWidth; hero.classList.add('shake');
    });
  }

  /* ---------- all five: the place wakes up under the pointer ---------- */
  var gates = document.querySelectorAll('.gate');
  if (gates.length && !calm) {
    var list = [].map.call(gates, function (el) { return { el: el, air: new Air(el.querySelector('canvas'), el.dataset.g, .8), vis: false, hot: false }; });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { list.forEach(function (x) { if (x.el === e.target) x.vis = e.isIntersecting; }); }); }, { threshold: .35 });
    list.forEach(function (x) {
      io.observe(x.el);
      ['pointerenter', 'focus'].forEach(function (n) { x.el.addEventListener(n, function () { x.hot = true; }); });
      ['pointerleave', 'blur'].forEach(function (n) { x.el.addEventListener(n, function () { x.hot = false; }); });
      new ResizeObserver(function () { x.air.size(); }).observe(x.el);
    });
    var touch = matchMedia('(hover:none)').matches, lt = 0;
    var go = function (now) {
      requestAnimationFrame(go); var t = now / 1000, dt = Math.min(.05, t - lt || 0); lt = t; if (document.hidden) return;
      list.forEach(function (x) { if (x.vis && (touch || x.hot)) { x.air.draw(dt); x.el.classList.add('live'); } else x.el.classList.remove('live'); });
    };
    requestAnimationFrame(go);
  }

  /* ---------- foil shine on Legendary cards ---------- */
  if (!calm && matchMedia('(pointer:fine)').matches) [].forEach.call(document.querySelectorAll('.lcard'), function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      el.style.transform = 'perspective(800px) rotateY(' + (x - .5) * 14 + 'deg) rotateX(' + (.5 - y) * 12 + 'deg) translateY(-6px)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });
})();
