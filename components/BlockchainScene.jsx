'use client';

import { useEffect } from 'react';
import * as THREE from 'three';

export default function BlockchainScene() {
  useEffect(() => {
    let disposed = false;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var canvas = document.getElementById('gl');
    var sections = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
    var railEl = document.querySelector('.rail');
    var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail a'));
    var accentFlags = sections.map(function (s) { return s.getAttribute('data-scene') === 'accent' ? 1 : 0; });
    var lastIdx = -1;
    var pbar = document.getElementById('pbar');
    var hudBlk = document.getElementById('hudBlk');
    var hudHash = document.getElementById('hudHash');
    var hudPrev = document.getElementById('hudPrev');
    var hudVerify = document.getElementById('hudVerify');
    var hudHint = document.getElementById('hudHint');
    var hudFix = document.getElementById('hudFix');
    var chainStatus = document.getElementById('chainStatus');

    /* block HUD: every section is a "block" with a deterministic short hash */
    /* ---------- a real (tiny) blockchain: SHA-256, chained hashes, proof-of-work ---------- */
    var SHA_K = [], SHA_H = [];
    (function () {
      var primes = [], n = 2;
      while (primes.length < 64) {
        var isP = true;
        for (var i = 0; i < primes.length; i++) { if (n % primes[i] === 0) { isP = false; break; } }
        if (isP) primes.push(n);
        n++;
      }
      function frac(x) { return Math.floor((x - Math.floor(x)) * 4294967296) | 0; }
      for (var j = 0; j < 64; j++) SHA_K[j] = frac(Math.cbrt(primes[j]));
      for (var k = 0; k < 8; k++) SHA_H[k] = frac(Math.sqrt(primes[k]));
    })();

    function sha256hex(msg) {
      var utf8 = unescape(encodeURIComponent(msg));
      var l = utf8.length, words = [], i;
      for (i = 0; i < l; i++) words[i >> 2] = (words[i >> 2] | 0) | (utf8.charCodeAt(i) << (24 - (i % 4) * 8));
      words[l >> 2] = (words[l >> 2] | 0) | (0x80 << (24 - (l % 4) * 8));
      words[(((l + 8) >> 6) << 4) + 15] = l * 8;
      var w = new Array(64), h = SHA_H.slice();
      for (var j = 0; j < words.length; j += 16) {
        var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
        for (i = 0; i < 64; i++) {
          if (i < 16) {
            w[i] = words[j + i] | 0;
          } else {
            var g0 = w[i - 15], g1 = w[i - 2];
            var s0 = ((g0 >>> 7) | (g0 << 25)) ^ ((g0 >>> 18) | (g0 << 14)) ^ (g0 >>> 3);
            var s1 = ((g1 >>> 17) | (g1 << 15)) ^ ((g1 >>> 19) | (g1 << 13)) ^ (g1 >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
          }
          var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
          var ch = (e & f) ^ (~e & g);
          var t1 = (hh + S1 + ch + SHA_K[i] + w[i]) | 0;
          var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
          var maj = (a & b) ^ (a & c) ^ (b & c);
          var t2 = (S0 + maj) | 0;
          hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
        }
        h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
        h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
      }
      var out = '';
      for (i = 0; i < 8; i++) out += ('00000000' + (h[i] >>> 0).toString(16)).slice(-8);
      return out;
    }

    var BLOCKS = 33, DIFF = '00';
    var SECTION_NAMES = ['ust', 'hakkimizda', 'faaliyetler', 'etkinlikler', 'ekip', 'katil', 'alt-bilgi'];
    var ZERO_HASH = new Array(65).join('0');
    var CHAIN = [];
    function blockHash(n, prev, payload, nonce) {
      return sha256hex(n + '|' + prev + '|' + payload + '|' + nonce);
    }
    (function mine() {
      var prev = ZERO_HASH;
      for (var n = 0; n < BLOCKS; n++) {
        var payload = n < SECTION_NAMES.length ? SECTION_NAMES[n] : 'ESTU-Blockchain/' + n;
        var nonce = 0, hash = blockHash(n, prev, payload, nonce);
        while (hash.slice(0, DIFF.length) !== DIFF) { nonce++; hash = blockHash(n, prev, payload, nonce); }
        CHAIN.push({ n: n, prev: prev, payload: payload, nonce: nonce, hash: hash });
        prev = hash;
      }
    })();
    /* validation as a node would do it: walk from genesis, stop at the first bad block */
    var brokenFrom = -1, brokenT = 0, dirtyFrom = -1, repairMsg = '';
    function firstBad() {
      var prev = ZERO_HASH;
      for (var n = 0; n < CHAIN.length; n++) {
        var b = CHAIN[n];
        var good = b.prev === prev && b.hash.slice(0, DIFF.length) === DIFF &&
          blockHash(b.n, b.prev, b.payload, b.nonce) === b.hash;
        if (!good) return n;
        prev = b.hash;
      }
      return -1;
    }
    function announce(msg) { if (chainStatus) chainStatus.textContent = msg; }
    function syncFix() {
      if (hudFix) hudFix.hidden = brokenFrom < 0;
      if (hudHint) hudHint.hidden = brokenFrom >= 0;
    }
    /* change a block's data: its hash is recomputed, proof-of-work is lost, the next block no longer links to it */
    function tamperBlock(n) {
      var b = CHAIN[n];
      if (!b || b.tampered) return false;
      b.tampered = true;
      b.payload = b.payload + '*';
      b.hash = blockHash(b.n, b.prev, b.payload, b.nonce);
      brokenFrom = firstBad();
      brokenT = performance.now() / 1000;
      dirtyFrom = n;
      repairMsg = '';
      announce('Blok ' + n + ' değiştirildi. Zincir ' + brokenFrom + ' numaralı blokta bozuldu.');
      hudUpdate(lastIdx < 0 ? 0 : lastIdx);
      syncFix();
      return true;
    }
    /* repair = re-mine every block from the first bad one, and every later block too */
    function repairChain() {
      var f = firstBad();
      if (f < 0) return 0;
      var tries = 0, prev = f === 0 ? ZERO_HASH : CHAIN[f - 1].hash;
      for (var n = f; n < CHAIN.length; n++) {
        var b = CHAIN[n], nonce = 0, h = blockHash(b.n, prev, b.payload, nonce);
        tries++;
        while (h.slice(0, DIFF.length) !== DIFF) { nonce++; h = blockHash(b.n, prev, b.payload, nonce); tries++; }
        b.prev = prev; b.nonce = nonce; b.hash = h; prev = h;
      }
      for (var q = 0; q < CHAIN.length; q++) CHAIN[q].tampered = false;
      dirtyFrom = f;
      brokenFrom = -1;
      repairMsg = tries.toLocaleString('tr-TR') + ' hash denemesi ile yeniden kazıldı';
      announce('Zincir onarıldı. ' + repairMsg + '.');
      hudUpdate(lastIdx < 0 ? 0 : lastIdx);
      syncFix();
      return tries;
    }
    if (hudFix) hudFix.addEventListener('click', repairChain);
    function hexFor(i) { return CHAIN[i] ? CHAIN[i].hash : ZERO_HASH; }
    function shortHash(i) {
      if (i < 0) return '0x0000…0000';
      var h = hexFor(i);
      return '0x' + h.slice(0, 4) + '…' + h.slice(-4);
    }
    function scramble(el, target) {
      if (!el) return;
      if (reduce) { el.textContent = target; return; }
      clearInterval(el._t);
      var chars = '0123456789abcdef', frame = 0, total = 16;
      el._t = setInterval(function () {
        frame++;
        var r = Math.floor(target.length * frame / total), out = '';
        for (var i = 0; i < target.length; i++) {
          var ch = target.charAt(i);
          out += (ch === '…' || i < 2 || i < r) ? ch : chars.charAt(Math.floor(Math.random() * 16));
        }
        el.textContent = out;
        if (frame >= total) { clearInterval(el._t); el.textContent = target; }
      }, 30);
    }
    function hudUpdate(idx) {
      if (hudBlk) hudBlk.textContent = 'blok #00' + idx;
      if (hudPrev) hudPrev.textContent = '↳ önceki ' + shortHash(idx - 1);
      scramble(hudHash, shortHash(idx));
      if (hudVerify && CHAIN[idx]) {
        if (brokenFrom >= 0) {
          hudVerify.className = 'bad';
          hudVerify.textContent = '✗ zincir #' + brokenFrom + ' bloğunda bozuldu · geçerli ' + brokenFrom + '/' + CHAIN.length;
        } else {
          hudVerify.className = '';
          hudVerify.textContent = 'nonce ' + CHAIN[idx].nonce + ' · ✓ ' + CHAIN.length + '/' + CHAIN.length + ' blok doğrulandı' + (repairMsg ? ' · ' + repairMsg : '');
        }
      }
    }
    function setBar(v) { if (pbar) pbar.style.transform = 'scaleX(' + v.toFixed(4) + ')'; }
    function pageProgress() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      return h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    }

    function progress() {
      var c = window.innerHeight / 2;
      var mids = sections.map(function (s) {
        var r = s.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      if (c <= mids[0]) return 0;
      for (var i = 0; i < mids.length - 1; i++) {
        if (c < mids[i + 1]) return i + (c - mids[i]) / (mids[i + 1] - mids[i]);
      }
      return mids.length - 1;
    }

    function updateRail(p) {
      var idx = Math.round(p);
      if (idx === lastIdx) return;
      lastIdx = idx;
      hudUpdate(idx);
      railLinks.forEach(function (a, i) { a.classList.toggle('on', i === idx); });
      if (railEl) railEl.classList.toggle('on-accent', accentFlags[idx] === 1);
    }

    /* staggered reveals */
    var revealSel = ['.hero .eyebrow', '.hero h1', '.hero .tag', '.hero .lead', '.hero .btns',
      '.sec:not(.hero) .label', '.sec:not(.hero) h2', '.statement', '.code', '.stack-l', '.stack',
      '.row', '.ev', '.team > div', '.contact', '#katil .lead', '#katil .btns'].join(',');
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(revealSel));
    var codeCard = document.querySelector('.code');
    var codeEl = document.querySelector('.code code');

    if (codeEl && !reduce) {
      codeEl.innerHTML = codeEl.innerHTML.split('\n').map(function (l) {
        return '<span class="ln">' + l + '</span>';
      }).join('\n');
    }
    function typeCode() {
      if (!codeCard || codeCard.classList.contains('typed')) return;
      var lns = codeCard.querySelectorAll('.ln');
      for (var i = 0; i < lns.length; i++) lns[i].style.transitionDelay = (300 + i * 170) + 'ms';
      codeCard.classList.add('typed');
    }

    var io = null;
    if ('IntersectionObserver' in window && !reduce) {
      revealEls.forEach(function (el) { el.classList.add('rv'); });
      io = new IntersectionObserver(function (entries) {
        var n = 0;
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.style.transitionDelay = (n++ * 90) + 'ms';
          en.target.classList.add('in');
          if (en.target === codeCard) typeCode();
          io.unobserve(en.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      typeCode();
    }

    var renderer = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) {
      document.documentElement.classList.add('no-gl');
    }

    function fallbackScroll() { updateRail(progress()); setBar(pageProgress()); }

    if (!renderer) {
      window.addEventListener('scroll', fallbackScroll, { passive: true });
      updateRail(progress());
      return function () {
        disposed = true;
        window.removeEventListener('scroll', fallbackScroll);
        if (io) io.disconnect();
        if (hudFix) hudFix.removeEventListener('click', repairChain);
        if (hudHash) clearInterval(hudHash._t);
      };
    }

    /* ---------- scene ---------- */
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    var FOV = 38, DIST = 10;
    var camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 0, DIST);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    var key = new THREE.DirectionalLight(0xffffff, 0.95);
    key.position.set(3, 5, 6);
    scene.add(key);
    var rim = new THREE.PointLight(0xA0D8E0, 0.6, 40);
    rim.position.set(-5, -3, 5);
    scene.add(rim);

    var group = new THREE.Group();
    scene.add(group);

    /* ---------- the club logo's "B", built from blocks ---------- */
    var GLYPH = [
      '#######.',
      '#...#..#',
      '#...#..#',
      '#######.',
      '#...#..#',
      '#...#..#',
      '#######.'
    ];
    var STEP = 1.0, CUBE = 0.9;
    var bPos = [];
    GLYPH.forEach(function (row, r) {
      for (var c = 0; c < row.length; c++) {
        if (row.charAt(c) === '#') bPos.push(new THREE.Vector3((c - 3.5) * STEP, (3 - r) * STEP, 0));
      }
    });
    var N = bPos.length;
    var SLOTS = 7;
    var slotOf = [], isMember = [], memberIdx = [];
    for (var i = 0; i < N; i++) {
      if (i < SLOTS) {
        slotOf.push(i); isMember.push(true); memberIdx[i] = i;
      } else {
        slotOf.push(Math.min(SLOTS - 1, Math.floor((i - SLOTS) * SLOTS / (N - SLOTS))));
        isMember.push(false);
      }
    }

    var cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    var edgeGeo = new THREE.EdgesGeometry(cubeGeo);
    var linkGeo = new THREE.TorusGeometry(0.24, 0.06, 12, 32);
    var cubes = [], links = [];

    /* every block carries its number and a short hash (emissive, so it glows on the dark body) */
    var faces = [];
    var maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    function drawFace(o, n) {
      var g = o.canvas.getContext('2d');
      g.fillStyle = '#000000';
      g.fillRect(0, 0, 128, 128);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#A0D8E0';
      g.font = '700 38px "JetBrains Mono", ui-monospace, monospace';
      g.fillText('#' + ('00' + n).slice(-3), 64, 52);
      g.globalAlpha = 0.72;
      g.font = '500 22px "JetBrains Mono", ui-monospace, monospace';
      g.fillText(hexFor(n).slice(0, 6), 64, 88);
      g.globalAlpha = 1;
      o.tex.needsUpdate = true;
    }

    for (var ci = 0; ci < N; ci++) {
      var fc = document.createElement('canvas');
      fc.width = 128; fc.height = 128;
      var ftex = new THREE.CanvasTexture(fc);
      ftex.anisotropy = maxAniso;
      var fo = { canvas: fc, tex: ftex };
      faces.push(fo);
      drawFace(fo, ci);
      var cm = new THREE.MeshStandardMaterial({
        color: 0x1F2B78, roughness: 0.55, metalness: 0.15,
        emissive: 0xffffff, emissiveMap: ftex, emissiveIntensity: 0.9
      });
      var cube0 = new THREE.Mesh(cubeGeo, cm);
      var em = new THREE.LineBasicMaterial({ color: 0xA0D8E0 });
      var edges = new THREE.LineSegments(edgeGeo, em);
      edges.scale.setScalar(1.002);
      cube0.add(edges);
      cube0.userData.edgeMat = em;
      cube0.userData.off = new THREE.Vector3();
      cube0.userData.hw = 0;
      cube0.userData.bad = 0;
      cube0.position.copy(bPos[ci]);
      group.add(cube0);
      cubes.push(cube0);
    }
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('700 38px "JetBrains Mono"'),
        document.fonts.load('500 22px "JetBrains Mono"')
      ]).then(function () {
        faces.forEach(function (o, n) { drawFace(o, n); });
      }).catch(function () {});
    }
    for (var lj = 0; lj < SLOTS - 1; lj++) {
      var lm = new THREE.MeshStandardMaterial({ color: 0xA0D8E0, roughness: 0.35, metalness: 0.3 });
      var link0 = new THREE.Mesh(linkGeo, lm);
      link0.visible = false;
      group.add(link0);
      links.push(link0);
    }

    /* the two translucent vertical bars of the logo */
    var barGeo = new THREE.BoxGeometry(0.85, 9.2, 0.1);
    var barMat = new THREE.MeshBasicMaterial({ color: 0x9FB0F0, transparent: true, opacity: 0.28, depthWrite: false });
    var bars = new THREE.Group();
    var barA = new THREE.Mesh(barGeo, barMat);
    var barB = new THREE.Mesh(barGeo, barMat);
    barA.position.set((2 - 3.5) * STEP, 0, 0.75);
    barB.position.set((4 - 3.5) * STEP, 0, 0.75);
    bars.add(barA); bars.add(barB);
    group.add(bars);

    /* ---------- star field ---------- */
    var STAR_COUNT = window.innerWidth < 900 ? 900 : 2200;
    var sPos = new Float32Array(STAR_COUNT * 3);
    var sSize = new Float32Array(STAR_COUNT);
    var sPhase = new Float32Array(STAR_COUNT);
    var sBright = new Float32Array(STAR_COUNT);
    for (var d = 0; d < STAR_COUNT; d++) {
      sPos[d * 3] = (Math.random() - 0.5) * 56;
      sPos[d * 3 + 1] = (Math.random() - 0.5) * 34;
      sPos[d * 3 + 2] = -4 - Math.random() * 30;
      var big = Math.random() < 0.07;
      sSize[d] = big ? 3.4 + Math.random() * 2.2 : 0.9 + Math.random() * 1.7;
      sPhase[d] = Math.random();
      sBright[d] = big ? 1.0 : 0.5 + Math.random() * 0.5;
    }
    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(sPhase, 1));
    starGeo.setAttribute('aBright', new THREE.BufferAttribute(sBright, 1));
    var starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPR: { value: renderer.getPixelRatio() },
        uColor: { value: new THREE.Color(0xFFFFFF) },
        uTwinkle: { value: reduce ? 0 : 1 },
        uAlpha: { value: 1 }
      },
      vertexShader: [
        'attribute float aSize; attribute float aPhase; attribute float aBright;',
        'uniform float uTime; uniform float uPR; uniform float uTwinkle;',
        'varying float vA;',
        'void main() {',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  gl_Position = projectionMatrix * mv;',
        '  float tw = 1.0 - uTwinkle * 0.5 * (0.5 + 0.5 * sin(uTime * (0.8 + aPhase * 1.8) + aPhase * 40.0));',
        '  vA = aBright * tw;',
        '  gl_PointSize = aSize * uPR * 40.0 / (-mv.z);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uColor; uniform float uAlpha; varying float vA;',
        'void main() {',
        '  float dd = length(gl_PointCoord - 0.5);',
        '  float core = smoothstep(0.5, 0.12, dd);',
        '  float halo = smoothstep(0.5, 0.0, dd) * 0.35;',
        '  float a = clamp(core + halo, 0.0, 1.0);',
        '  gl_FragColor = vec4(uColor, a * vA * uAlpha);',
        '}'
      ].join('\n')
    });
    var stars = new THREE.Points(starGeo, starMat);
    stars.frustumCulled = false;
    scene.add(stars);

    /* ---------- poses: one per section (x is a fraction of half the viewport width) ---------- */
    var poses = [
      { x: 0.46, s: 1.00, open: 1.00, stretch: 1.00, tilt: 0.12 },
      { x: -0.58, s: 0.95, open: 0.70, stretch: 1.15, tilt: -0.10 },
      { x: 0.58, s: 0.90, open: 1.25, stretch: 0.90, tilt: 0.25 },
      { x: -0.58, s: 0.90, open: 0.55, stretch: 1.20, tilt: 0.00 },
      { x: 0.58, s: 0.95, open: 0.95, stretch: 1.00, tilt: -0.20 },
      { x: 0.50, s: 1.15, open: 1.30, stretch: 0.95, tilt: 0.10 }
    ];
    var cur = { x: 0.46, s: 1, open: 1, stretch: 1, tilt: 0.12, m: 0 };

    /* ---------- palette ---------- */
    function isLight() {
      return document.documentElement.getAttribute('data-theme') === 'light';
    }
    var C = function (h) { return new THREE.Color(h); };
    var accentPal = { fill: C(0x1F2B78), edge: C(0x7FC3D4), link: C(0xA0D8E0), hi: C(0xF2FBFD), star: C(0xFFFFFF) };
    var darkPal = { fill: C(0x1F2B78), edge: C(0x7FC3D4), link: C(0xA0D8E0), hi: C(0xF2FBFD), star: C(0xFFFFFF) };
    var lightPal = { fill: C(0x0E0C71), edge: C(0xA0D8E0), link: C(0x405098), hi: C(0x5FB3C6), star: C(0x405098) };
    var activeEdge = C(0x0A0940);
    var tmpFill = new THREE.Color(), tmpEdge = new THREE.Color(), tmpLink = new THREE.Color(), tmpHi = new THREE.Color(), tmpStar = new THREE.Color(), tmpCube = new THREE.Color();

    /* ---------- sizing ---------- */
    var vw = 0, vh = 0, narrow = false;
    function resize() {
      vw = window.innerWidth; vh = window.innerHeight;
      narrow = vw < 900;
      /* the scene is a faint decorative layer on mobile (see #gl opacity in
         globals.css) — there's no visual reason to render it at full DPI there,
         so cap it to save GPU/battery on phones */
      if (!lowQ) {
        var targetPR = narrow ? 1 : Math.min(window.devicePixelRatio || 1, 2);
        if (renderer.getPixelRatio() !== targetPR) {
          renderer.setPixelRatio(targetPR);
          starMat.uniforms.uPR.value = targetPR;
        }
      }
      renderer.setSize(vw, vh, false);
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize);
    resize();

    /* ---------- pointer ---------- */
    var mx = 0, my = 0, tmx = 0, tmy = 0;
    var ptrX = 0, ptrY = 0, hasPtr = false, clickX = 0, clickY = 0, impulse = 0, clickReq = false;
    var interactive = !reduce && window.matchMedia('(pointer: fine)').matches;
    var downX = 0, downY = 0, downT = 0, tapCandidate = false;
    function onPointerMove(e) {
      tmx = (e.clientX / vw - 0.5) * 2;
      tmy = (e.clientY / vh - 0.5) * 2;
      ptrX = e.clientX; ptrY = e.clientY; hasPtr = true;
    }
    function onMouseLeave() { hasPtr = false; }
    /* tap-to-tamper works with mouse and touch alike; on touch we only count it as a
       tap (not the start of a scroll) if the finger didn't move or linger too long */
    function onPointerDown(e) {
      if (e.target && e.target.closest && e.target.closest('a,button,input,textarea,select')) return;
      downX = e.clientX; downY = e.clientY; downT = performance.now();
      tapCandidate = true;
      if (interactive) impulse = 1;
    }
    function onPointerUp(e) {
      if (!tapCandidate) return;
      tapCandidate = false;
      var dx = e.clientX - downX, dy = e.clientY - downY;
      if (dx * dx + dy * dy > 100 || performance.now() - downT > 600) return;
      clickX = e.clientX; clickY = e.clientY; clickReq = true;
    }
    function onPointerCancel() { tapCandidate = false; }
    if (!reduce) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onMouseLeave);
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      window.addEventListener('pointercancel', onPointerCancel, { passive: true });
    }
    var wp = new THREE.Vector3(), push = new THREE.Vector3(), qInv = new THREE.Quaternion();
    var raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
    var emWhite = new THREE.Color(0xffffff), badGlow = new THREE.Color(0xFF6B78), badFill = new THREE.Color(0x8F1D2E);

    /* ---------- helpers ---------- */
    var CH_STEP = 0.9, RADIUS = 1.5;
    var xAxis = new THREE.Vector3(1, 0, 0);
    var dir = new THREE.Vector3(), a3 = new THREE.Vector3(), b3 = new THREE.Vector3();
    var chainP = [];
    for (var cp = 0; cp < SLOTS; cp++) chainP.push(new THREE.Vector3());

    function lerp(a, b, t) { return a + (b - a) * t; }
    function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

    function layout(open, stretch, m) {
      var k, n;
      for (k = 0; k < SLOTS; k++) {
        var ang = k * 0.95;
        chainP[k].set(
          Math.cos(ang) * RADIUS * open,
          (k - (SLOTS - 1) / 2) * CH_STEP * stretch,
          Math.sin(ang) * RADIUS * open
        );
      }
      for (n = 0; n < N; n++) cubes[n].position.lerpVectors(bPos[n], chainP[slotOf[n]], m);
      for (k = 0; k < SLOTS - 1; k++) {
        a3.copy(cubes[memberIdx[k]].position);
        b3.copy(cubes[memberIdx[k + 1]].position);
        dir.subVectors(b3, a3);
        if (dir.lengthSq() < 1e-6) dir.set(1, 0, 0);
        dir.normalize();
        links[k].position.addVectors(a3, b3).multiplyScalar(0.5);
        links[k].quaternion.setFromUnitVectors(xAxis, dir);
        links[k].rotateX(k % 2 ? Math.PI / 2 : 0);
      }
    }

    /* ---------- loop ---------- */
    var t = 0, last = performance.now();
    var pS = progress(), barS = pageProgress();
    var perfAcc = 0, perfN = 0, lowQ = false;
    var rafId = 0;
    function frame(now) {
      if (disposed) return;
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) t += dt;

      var pRaw = progress();
      updateRail(pRaw);

      /* click on a block = tamper with it */
      if (clickReq) {
        clickReq = false;
        ndc.set((clickX / vw) * 2 - 1, -(clickY / vh) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        var vis = cubes.filter(function (c) { return c.visible && c.scale.x > 0.3; });
        var hits = raycaster.intersectObjects(vis, false);
        if (hits.length) tamperBlock(cubes.indexOf(hits[0].object));
      }
      if (dirtyFrom >= 0) {
        for (var fi = dirtyFrom; fi < N; fi++) drawFace(faces[fi], fi);
        dirtyFrom = -1;
      }
      var kS = reduce ? 1 : 1 - Math.exp(-dt * 5.5);
      pS += (pRaw - pS) * kS;
      var p = pS;
      barS += (pageProgress() - barS) * kS;
      setBar(barS);

      var i0 = Math.min(Math.floor(p), poses.length - 1);
      var i1 = Math.min(i0 + 1, poses.length - 1);
      var f = p - i0;
      var A = poses[i0], B = poses[i1];
      var k = reduce ? 1 : 1 - Math.exp(-dt * 7);

      cur.x += (lerp(A.x, B.x, f) - cur.x) * k;
      cur.s += (lerp(A.s, B.s, f) - cur.s) * k;
      cur.open += (lerp(A.open, B.open, f) - cur.open) * k;
      cur.stretch += (lerp(A.stretch, B.stretch, f) - cur.stretch) * k;
      cur.tilt += (lerp(A.tilt, B.tilt, f) - cur.tilt) * k;
      cur.m += (smooth(p / 0.75) - cur.m) * k;
      var m = cur.m;

      mx += (tmx - mx) * k * 0.6;
      my += (tmy - my) * k * 0.6;

      /* the "B" morphs into the chain as you scroll */
      var halfW = Math.tan(FOV * Math.PI / 360) * DIST * camera.aspect;
      var bScale = narrow ? 0.3 : Math.min(0.58, 0.1 * halfW);
      var s = cur.s * (bScale + (1 - bScale) * m) * (narrow ? 0.72 : 1);
      group.position.x = narrow ? 0 : cur.x * halfW;
      group.position.y = narrow ? 0.4 : 0;
      group.scale.setScalar(s);

      var swayY = mx * 0.5 + (reduce ? 0 : Math.sin(t * 0.35) * 0.22);
      var drift = p * 0.2 + (reduce ? 0 : Math.sin(t * 0.25) * 0.3);
      group.rotation.y = swayY + drift * m;
      group.rotation.x = cur.tilt + my * 0.14;

      layout(cur.open, cur.stretch, m);

      /* pointer interaction: blocks are nudged away from the cursor and light up near it */
      if (interactive && !narrow) {
        var gs = group.scale.x || 1;
        group.updateMatrixWorld(true);
        qInv.copy(group.quaternion).invert();
        impulse *= Math.exp(-dt * 3.2);
        var ko = 1 - Math.exp(-dt * 9);
        for (var q = 0; q < N; q++) {
          var cb = cubes[q], ud = cb.userData;
          if (!cb.visible) { ud.off.multiplyScalar(0.8); ud.hw *= 0.8; continue; }
          wp.setFromMatrixPosition(cb.matrixWorld).project(camera);
          var sx = (wp.x * 0.5 + 0.5) * vw, sy = (-wp.y * 0.5 + 0.5) * vh;
          var tx = 0, ty = 0, tz = 0, tw = 0;
          if (hasPtr) {
            var dx = sx - ptrX, dy = sy - ptrY, dd = Math.sqrt(dx * dx + dy * dy) || 1;
            var fh = Math.max(0, 1 - dd / 150); fh *= fh;
            tx += (dx / dd) * fh * 0.45; ty += (-dy / dd) * fh * 0.45; tz += fh * 0.35;
            tw = Math.max(0, 1 - dd / 80);
          }
          if (impulse > 0.01) {
            var cx = sx - clickX, cy = sy - clickY, cd = Math.sqrt(cx * cx + cy * cy) || 1;
            var fk = Math.max(0, 1 - cd / 320) * impulse;
            tx += (cx / cd) * fk; ty += (-cy / cd) * fk; tz += fk * 0.6;
          }
          push.set(tx, ty, tz).applyQuaternion(qInv).multiplyScalar(1 / gs);
          ud.off.lerp(push, ko);
          ud.hw += (tw - ud.hw) * ko;
          cb.position.add(ud.off);
        }
      }

      /* palette by section type + theme */
      var mix = lerp(accentFlags[i0], accentFlags[i1], f);
      var gp = isLight() ? lightPal : darkPal;
      tmpFill.copy(gp.fill).lerp(accentPal.fill, mix);
      tmpEdge.copy(gp.edge).lerp(accentPal.edge, mix);
      tmpLink.copy(gp.link).lerp(accentPal.link, mix);
      tmpHi.copy(gp.hi).lerp(accentPal.hi, mix);
      tmpStar.copy(gp.star).lerp(accentPal.star, mix);

      var nowS = performance.now() / 1000, waveStep = reduce ? 0 : 0.045, kBad = 1 - Math.exp(-dt * 8);
      for (var n = 0; n < N; n++) {
        var cube = cubes[n];
        var member = isMember[n];
        var w = member ? Math.max(0, 1 - Math.abs(p - slotOf[n])) * m : 0;
        var hw = cube.userData.hw;
        var tb = (brokenFrom >= 0 && n >= brokenFrom && (nowS - brokenT) > (n - brokenFrom) * waveStep) ? 1 : 0;
        var bd = cube.userData.bad + (tb - cube.userData.bad) * kBad;
        cube.userData.bad = bd;
        tmpCube.copy(tmpFill).lerp(tmpHi, Math.max(w, hw * 0.5)).lerp(badFill, bd * 0.85);
        cube.material.color.copy(tmpCube);
        cube.material.emissive.copy(emWhite).lerp(badGlow, bd);
        cube.material.emissiveIntensity = 0.9 * (1 - w * (1 - bd)) * (1 + hw * 0.6);
        if (w > 0.5 && bd < 0.5) cube.userData.edgeMat.color.copy(activeEdge);
        else cube.userData.edgeMat.color.copy(tmpEdge).lerp(tmpHi, hw * 0.9).lerp(badGlow, bd);
        var base = member ? (CUBE + (0.82 - CUBE) * m) : CUBE * (1 - smooth((m - 0.25) / 0.6));
        cube.scale.setScalar(base * (1 + 0.22 * w + 0.12 * hw));
        cube.visible = base > 0.01;
        cube.rotation.y = m * (((n * 37) % 7 - 3) * 0.1 + (reduce ? 0 : Math.sin(t * 0.5 + n) * 0.3));
        cube.rotation.x = m * (reduce ? 0 : Math.sin(t * 0.4 + n) * 0.12);
      }

      var ls = smooth((m - 0.55) / 0.4);
      for (var j = 0; j < links.length; j++) {
        links[j].material.color.copy(tmpLink);
        links[j].scale.set(1.55 * ls, ls, ls);
        links[j].visible = ls > 0.01;
      }

      var barFade = 1 - smooth(m * 2.5);
      barMat.opacity = 0.28 * barFade;
      bars.visible = barFade > 0.01;

      /* stars */
      starMat.uniforms.uColor.value.copy(tmpStar);
      starMat.uniforms.uTime.value = t;
      starMat.uniforms.uAlpha.value = gp === lightPal ? 1 - 0.45 * (1 - mix) : 1;
      stars.rotation.z = t * 0.003;
      stars.position.x = -mx * 0.6;
      stars.position.y = p * 0.9 - my * 0.3;

      /* adaptive quality: drop to 1x pixel ratio if the device struggles */
      perfN++;
      if (perfN > 60) {
        perfAcc += dt;
        if (perfN === 150) {
          if (!lowQ && perfAcc / 90 > 1 / 38 && renderer.getPixelRatio() > 1) {
            lowQ = true;
            renderer.setPixelRatio(1);
            starMat.uniforms.uPR.value = 1;
            resize();
          }
          perfAcc = 0; perfN = 61;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    return function () {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (!reduce) {
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerCancel);
      }
      if (io) io.disconnect();
      if (hudFix) hudFix.removeEventListener('click', repairChain);
      if (hudHash) clearInterval(hudHash._t);
      cubes.forEach(function (c) { c.material.dispose(); });
      cubeGeo.dispose();
      edgeGeo.dispose();
      linkGeo.dispose();
      starGeo.dispose();
      starMat.dispose();
      barGeo.dispose();
      barMat.dispose();
      renderer.dispose();
      if (renderer.forceContextLoss) renderer.forceContextLoss();
    };
  }, []);

  return (
    <>
      <canvas id="gl" aria-hidden="true"></canvas>
      <div className="pbar" id="pbar" aria-hidden="true"></div>
      <div className="hud" aria-hidden="true">
        <div><b id="hudBlk">blok #000</b><span className="hud-sep"> · </span><span id="hudHash">0x0000…0000</span></div>
        <div id="hudPrev">↳ önceki 0x0000…0000</div>
        <div id="hudVerify">nonce 0 · doğrulanıyor…</div>
        <div id="hudHint">↯ bir bloğa tıkla: veriyi değiştir, zinciri boz</div>
      </div>
      <div className="hudctl">
        <button type="button" className="hudfix" id="hudFix" hidden>Zinciri onar · yeniden kaz</button>
      </div>
      <div className="sr" id="chainStatus" aria-live="polite"></div>
    </>
  );
}
