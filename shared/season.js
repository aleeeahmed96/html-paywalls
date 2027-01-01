/*
 * Moving scenes and discount shapes for the seasonal designs; adds blocks to shared/kit.js:
 *   scene   { kind: snow | stars | fireworks | confetti | embers, count, colors, behind the page }
 *   rays, lights, lanterns, tapes, gift, tag, ticket, star, percent
 * Plain ES5, like the kit. Everything stands still when the phone asks for less motion.
 */
(function () {
  'use strict';
  var B = window.Kit.blocks, still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, scenes = [], begun;
  /** Little memory (Android Go and the like): half as much falls, half as often, and the light stands still. */
  var weak = navigator.deviceMemory <= 2, gap = weak ? 30 : 14, last = -99, next = 0;
  if (weak) document.documentElement.classList.add('weak');
  function svg(box, body, cls) { return '<svg class="' + (cls || '') + '" viewBox="' + box + '">' + body + '</svg>'; }
  function many(n, fn) { var s = ''; for (var i = 0; i < n; i++) s += fn(i); return s; }
  function rand(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

  var GOLD = '<linearGradient id="gld" x2="0" y2="1"><stop stop-color="#ffedb5"/><stop offset=".5" stop-color="#e9b949"/><stop offset="1" stop-color="#a8741a"/></linearGradient>';
  var PCT = '<span class="num" data-k="number"></span>';

  /** "50% OFF" as big figures. look: gold, lines, white, flat, ribbon */
  B.percent = function (b) {
    return '<div class="percent ' + (b.look || '') + '" dir="ltr" data-if="save"' + (b.size ? ' style="font-size:' + b.size + 'px"' : '') + '><b>' + PCT + '</b><span><i>%</i><u data-k="t:off_word"></u></span></div><div class="no-saving ' + (b.look || '') + '-text" data-if="!save" data-k="t:' + (b.alt || 'unlock_premium') + '" data-lines="2"></div>';
  };
  /** Two tapes across the page. */
  B.tapes = function () {
    function tape(cls) { return '<div class="tape ' + cls + '"><div>' + many(6, function () { return '<span data-k="t:black_friday"></span>&nbsp;•&nbsp;<span data-k="tape"></span>&nbsp;•&nbsp;'; }) + '</div></div>'; }
    return '<div class="tapes" aria-hidden="true" dir="ltr">' + tape('red') + tape('pale') + '</div>';
  };
  B.lights = function () {
    var c = ['#ff5a5a', '#f7b733', '#5fd06a', '#4f9dff'];
    return '<div class="lights">' + svg('0 0 360 60', '<path d="M0 6q45 34 90 12t90 4 90 0 90-14" fill="none" stroke="#3b4a5a" stroke-width="1.500"/>' + many(12, function (i) {
      var x = 15 + i * 30, y = [17, 22, 22, 19, 21, 25, 26, 26, 24, 24, 23, 16][i];
      return '<g class="bulb" style="animation-delay:-' + (i * 0.37) % 2 + 's"><circle cx="' + x + '" cy="' + (y + 9) + '" r="13" fill="' + c[i % 4] + '" opacity=".22"/><path d="M' + (x - 2) + ' ' + y + 'h4v3h-4z" fill="#3b4a5a"/><ellipse cx="' + x + '" cy="' + (y + 8) + '" rx="4" ry="5.500" fill="' + c[i % 4] + '"/></g>';
    })) + '</div>';
  };
  function lantern(x, cord, k, i) {
    return '<g class="swing" style="transform-origin:' + x + 'px 0;animation-delay:-' + i * 1.1 + 's"><path d="M' + x + ' 0v' + cord + '" stroke="#e9b949" stroke-width="1"/><g transform="translate(' + x + ' ' + cord + ') scale(' + k + ')"><circle cy="26" r="34" fill="#ffb347" opacity=".18"/><path d="M-3 0h6l3 6h-12zM-10 8h20l4 6h-28z" fill="url(#gld)"/><path d="M-13 15h26l-4 25h-18z" fill="#ffb347"/><path d="M-13 15h26l-4 25h-18z" fill="none" stroke="#a8741a" stroke-width="2"/><path d="M-4 15l1 25M4 15l-1 25" stroke="#a8741a" stroke-width="1.500"/><ellipse cy="28" rx="5" ry="8" fill="#fff3c4"/><path d="M-10 41h20l3 5h-26z" fill="url(#gld)"/></g></g>';
  }
  /** Lanterns and a crescent. few: two lanterns on the left; pair: one at each side and no moon. */
  B.lanterns = function (b) {
    var moon = function (x, y, r) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + r / 20 + ')" d="M6-19A20 20 0 1019 8 16 16 0 116-19z" fill="url(#gld)"/>'; };
    return '<div class="lanterns">' + svg('0 0 360 130', '<defs>' + GOLD + '</defs>' + (b.pair ? lantern(52, 44, 1, 0) + lantern(262, 16, .85, 1) : b.few ? lantern(45, 22, 1, 0) + lantern(100, 48, .8, 1) + moon(262, 50, 27) : lantern(76, 26, 1, 0) + lantern(126, 62, .8, 1) + moon(180, 66, 17) + lantern(252, 44, .8, 2) + lantern(306, 18, 1, 3))) + '</div>';
  };
  B.rays = function () { return '<div class="rays"></div>'; };
  /** An open box with the saving on a gold seal. */
  B.gift = function () {
    var r = rand(7), c = ['#e2343a', '#f7b733', '#3fb46a', '#fff', '#8fd0ff'];
    return '<div class="art gift">' + svg('0 0 240 210', '<defs>' + GOLD + '</defs>' + many(34, function () {
      var a = r() * Math.PI, d = 30 + r() * 56;
      return '<rect x="' + (120 + Math.cos(a) * d * 1.1).toFixed(0) + '" y="' + (112 - Math.sin(a) * d * .9).toFixed(0) + '" width="8" height="8" rx="' + (r() > .5 ? 4 : 1.500) + '" fill="' + c[Math.floor(r() * 5)] + '" transform="rotate(' + (r() * 90).toFixed(0) + ' 120 110)" class="bulb" style="animation-delay:-' + (r() * 2).toFixed(1) + 's"/>';
    }) + '<g transform="rotate(-22 70 60)"><path d="M14 48h112v24H14z" fill="#c4242c"/><path d="M60 48h20v24H60z" fill="#e9b949"/><path d="M70 48c-22-26-44-6-22 0zm0 0c22-26 44-6 22 0z" fill="#f7c65a"/></g><path d="M64 118h112l-6 82a6 6 0 01-6 6H76a6 6 0 01-6-6z" fill="#c4242c"/><path d="M58 112h124v16H58z" fill="#e2343a"/><path d="M110 112h20v94h-20z" fill="url(#gld)"/>') +
      '<div class="medal pop-in">' + window.Kit.seal(96, '#e9b949') + '<div><b data-k="percent_or_pro"></b><small data-if="save" data-k="t:off_word"></small></div></div></div>';
  };
  /** A price tag on a string. */
  B.tag = function () {
    return '<div class="art tagged"><div class="swing-all">' + svg('0 0 190 240', '<path d="M95 0v36" stroke="#d8d8dc" stroke-width="2"/><path d="M62 40h66l50 46v136a12 12 0 01-12 12H24a12 12 0 01-12-12V86z" fill="#e0203f"/><path d="M95 40h33l50 46v136a12 12 0 01-12 12H95z" fill="#fff" opacity=".1"/><path d="M66 50h58l44 40v128a6 6 0 01-6 6H28a6 6 0 01-6-6V90z" fill="none" stroke="#fff" opacity=".7" stroke-dasharray="5 5"/><circle cx="95" cy="66" r="12" fill="#0b0b0e" stroke="#fff" stroke-width="2"/>') + '<div class="on"><b data-k="percent_or_pro"></b><small data-if="save" data-k="t:off_word"></small></div></div></div>';
  };
  /** A ticket; its stub carries [stub]. */
  B.ticket = function (b) {
    return '<div class="art ticketed"><div class="float">' + svg('0 0 300 176', '<defs><linearGradient id="tkt" x2="1"><stop stop-color="#6a3bf5"/><stop offset="1" stop-color="#3d63f6"/></linearGradient></defs><path d="M14 10h182a14 14 0 0028 0h62v26a9 9 0 000 18v14a9 9 0 000 18v14a9 9 0 000 18v32h-62a14 14 0 00-28 0H14v-32a9 9 0 000-18V86a9 9 0 000-18V54a9 9 0 000-18z" fill="#3a1fa8" transform="translate(-4 9)" opacity=".55"/><path d="M14 10h182a14 14 0 0028 0h62v26a9 9 0 000 18v14a9 9 0 000 18v14a9 9 0 000 18v32h-62a14 14 0 00-28 0H14v-32a9 9 0 000-18V86a9 9 0 000-18V54a9 9 0 000-18z" fill="url(#tkt)"/><path d="M210 30v108" stroke="#fff" stroke-width="2" stroke-dasharray="7 6" opacity=".9"/>') + '<div class="on">' + B.percent({ look: 'white', alt: 'premium' }) + '</div><strong>' + (b.stub || '') + '</strong></div></div>';
  };
  /** An eight-point star in a ring of dots. */
  B.star = function () {
    var pts = many(16, function (i) { var a = i * Math.PI / 8 - Math.PI / 2, d = i % 2 ? 62 : 86; return (110 + Math.cos(a) * d).toFixed(1) + ',' + (110 + Math.sin(a) * d).toFixed(1) + ' '; });
    return '<div class="art starred">' + svg('0 0 220 220', '<defs>' + GOLD + '<radialGradient id="deep"><stop offset=".5" stop-color="#062019"/><stop offset="1" stop-color="#0b4a38"/></radialGradient></defs><circle cx="110" cy="110" r="105" fill="none" stroke="#e9b949" opacity=".5"/><g class="turning">' + many(24, function (i) { var a = i * Math.PI / 12; return '<circle cx="' + (110 + Math.cos(a) * 96).toFixed(1) + '" cy="' + (110 + Math.sin(a) * 96).toFixed(1) + '" r="1.600" fill="#ffedb5"/>'; }) + '</g><polygon points="' + pts + '" fill="url(#gld)"/><circle cx="110" cy="110" r="55" fill="url(#deep)"/>') + '<div class="on"><b data-k="percent_or_pro"></b><small data-if="save" data-k="t:off_word"></small></div></div>';
  };
  /** A turning light round the saving. */
  B.ring = function (b) { return '<div class="art ringed"><i></i>' + (b.moon ? svg('-22 -22 44 44', '<defs>' + GOLD + '</defs><path d="M6-19A20 20 0 1019 8 16 16 0 116-19z" fill="url(#gld)"/>', 'moon') : '') + '<div class="on pop-in"><b data-k="percent_or_pro"></b><small data-if="save" data-k="t:off_word"></small></div></div>'; };
  B.scene = function (b) { return '<canvas class="scene" data-kind="' + b.kind + '" data-count="' + (b.count || 60) + '" data-colors="' + (b.colors || '#fff') + '" aria-hidden="true"></canvas>'; };

  /** Words on a picture get smaller with it. */
  function size() {
    [].forEach.call(document.querySelectorAll('.tagged, .ticketed, .starred, .gift, .ringed'), function (a) {
      var full = a.classList.contains('tagged') ? 230 : a.classList.contains('ticketed') ? 165 : a.classList.contains('starred') ? 211 : 232, k = a.classList.contains('ringed') ? Math.min(1, a.parentNode.clientHeight / 232) : Math.min(1, a.querySelector('svg').getBoundingClientRect().height / full);
      [].forEach.call(a.querySelectorAll('.on, strong, .medal, .ringed > i, .moon'), function (e) { e.style.zoom = k || 1; });
    });
  }

  // One clock for every canvas; it only runs while the page is in front.
  function setUp(c) {
    var g = c.getContext('2d'), k = Math.min(window.devicePixelRatio || 1, 2), r = rand(41), kind = c.getAttribute('data-kind'), colors = c.getAttribute('data-colors').split(' '), list = [], w = c.clientWidth, h = c.clientHeight;
    c.width = w * k; c.height = h * k; g.scale(k, k);
    for (var i = 0; i < c.getAttribute('data-count') / (weak ? 2 : 1); i++) list.push([r(), r(), r(), r(), r(), colors[i % colors.length]]);
    return function (t) {
      g.clearRect(0, 0, w, h);
      list.forEach(function (p, i) {
        var x = p[0] * w, y;
        g.fillStyle = g.strokeStyle = p[5];
        if (kind === 'snow') {
          y = ((p[1] + t * (0.03 + p[2] * 0.05)) % 1) * (h + 10) - 5; g.globalAlpha = 0.35 + p[3] * 0.6;
          dot(x + Math.sin(t + p[4] * 6) * 9, y, 1 + p[2] * 2.2);
        } else if (kind === 'stars') {
          g.globalAlpha = 0.25 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * (0.8 + p[2]) + p[4] * 6), 2); dot(x, p[1] * h, 0.6 + p[3] * 1.1);
        } else if (kind === 'embers') {
          y = (1 - (p[1] + t * (0.04 + p[2] * 0.06)) % 1) * h; g.globalAlpha = 0.55 * y / h; dot(x + Math.sin(t * 0.8 + p[4] * 6) * 10, y, 1 + p[3] * 1.6);
        } else if (kind === 'confetti') {
          y = ((p[1] + t * (0.05 + p[2] * 0.05)) % 1) * (h + 20) - 10; g.globalAlpha = 0.9; g.save(); g.translate(x + Math.sin(t + p[4] * 6) * 12, y); g.rotate(t * (p[3] * 3 - 1.5) + p[4] * 6);
          if (i % 3) g.fillRect(-4, -2, 8, 4); else dot(0, 0, 3); g.restore();
        } else if (kind === 'fireworks') {
          var life = (t / (2.4 + p[2]) + p[4]) % 1, cx = (0.12 + p[0] * 0.76) * w, cy = (0.15 + p[1] * 0.5) * h, size = Math.min(w, h) * (0.16 + p[3] * 0.14);
          if (life < 0.25) { y = h + (cy - h) * (life / 0.25); g.globalAlpha = 0.6; g.lineWidth = 2; line(cx, y + 18, cx, y); return; }
          var b = (life - 0.25) / 0.75, reach = size * (1 - Math.pow(1 - b, 3)); g.globalAlpha = 1 - b; g.lineWidth = 1.8;
          for (var n = 0; n < 16; n++) { var a = n * Math.PI / 8, ax = Math.cos(a), ay = Math.sin(a), drop = b * b * 14; line(cx + ax * reach * 0.55, cy + ay * reach * 0.55, cx + ax * reach, cy + ay * reach + drop); dot(cx + ax * reach, cy + ay * reach + drop, 1.500); }
        }
      });
    };
    function dot(x, y, s) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
    function line(a, b, c, d) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  }
  function frame(ms) {
    next = 0;
    if (!ms || ms - last >= gap) { last = ms; scenes.forEach(function (s) { s(ms / 1000 + 20); }); } // 60 a second is enough on a 120 Hz screen
    queue();
  }
  /** `next`: never two loops, however often the user leaves and comes back. */
  function queue() { if (!next && !still && !document.hidden) next = requestAnimationFrame(frame); }
  function begin() {
    begun = true; size(); scenes = [].map.call(document.querySelectorAll('.scene'), setUp); frame(0);
  }
  window.Paywall.on('shown', begin);
  window.Paywall.on('resize', function () { if (begun) { size(); scenes = [].map.call(document.querySelectorAll('.scene'), setUp); if (still) frame(0); } });
  document.addEventListener('visibilitychange', function () { if (begun) queue(); });
})();
