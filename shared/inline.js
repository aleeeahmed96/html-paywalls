/*
 * Banners, cards and floating timers for a screen of the app. A page is one call: Banner({ look: 'row', ... }) or
 * Floating({ ... }). Remote Config changes the rest, see ../DESIGNS.md. Needs strings.js and kit.js. Plain ES5.
 *
 * The whole banner is one button: it buys, unless Remote Config says "actions": { "buy": "page:main" }. One that
 * buys always says what it costs and that it renews.
 */
(function () {
  'use strict';
  var P = window.Paywall, B = window.Kit.blocks, ICON = window.Kit.icons;
  function opt(name, d) { return P.vars[name] != null ? P.vars[name] : P.data[name] != null ? P.data[name] : d; }
  function yes(v) { return v === true || v === 'true' || v === 1 || v === '1'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sells() { return !P.actions.buy || P.actions.buy.indexOf('buy') === 0; }
  function picture(src, cls) { return src ? /^</.test(src) ? '<span class="' + cls + '">' + src + '</span>' : '<img class="' + cls + '" src="' + esc(src) + '" alt="">' : ''; }

  function title(b) {
    return (b.sign || '') + '<div class="tt" data-lines="' + (b.lines || 2) + '">' + (b.sign ? '' : '<span data-k="title:title"></span>') + (yes(opt('show_discount', b.saving !== false)) ? ' <em data-if="save" data-k="off"></em>' : '') + '</div>';
  }
  function body() {
    var buys = sells();
    return (yes(opt('show_body', !buys)) ? '<div class="bd" data-k="t:body" data-lines="2"></div>' : '') +
      (buys || yes(opt('show_price')) ? '<div class="bd" data-k="price" data-lines="2"></div>' : '') +
      (buys || yes(opt('show_terms')) ? '<div class="nt" data-k="terms" data-lines="1"></div>' : '');
  }
  function button(b) {
    return '<span class="btn move-' + esc(opt('cta_animation', b.motion || 'none')) + '"><span class="' + (yes(opt('cta_all_caps')) ? 'up' : '') + '" data-k="t:cta" data-lines="1"></span>' + (b.orb ? '<span class="orb">' + ICON.chevron + '</span>' : '') + '</span>';
  }
  /** `timer` "05:00", "18:00:00" or "0" for none. */
  function clock(b, cls) {
    var time = String(opt('timer', b.time || '0')), parts = time.split(':');
    if (!+parts.join('')) return '';
    var at = parts.length > 2 ? [0, 1, 2] : [1, 2];
    return '<div class="clk ' + (cls || '') + '" dir="ltr" data-timer="' + esc(time) + '">' + at.map(function (i, n) {
      return (n ? '<i>:</i>' : '') + '<span><b data-u="' + i + '">00</b>' + (b.units === false ? '' : '<small>' + ['HH', 'MM', 'SS'][i] + '</small>') + '</span>';
    }).join('') + '</div>';
  }

  /**
   * look: row (picture, words, something at the end), wide (words and button, picture at the side),
   * clock (words, the clock over the button), centre (all in the middle, a picture at both sides).
   * end, for a row: button, chevron, orb, clock.
   */
  B.banner = function (b) {
    var art = picture(opt('icon_url', b.art), 'art' + (b.flip ? ' flip' : '')), words = '<div class="cp">' + title(b) + body(), end;
    if (b.look === 'wide') words = art + words + button(b) + '</div>';
    else if (b.look === 'centre') words = art + art.replace('class="art', 'class="art two') + words + button(b) + '</div>';
    else if (b.look === 'clock') words += '</div><div class="en">' + clock(b) + button(b) + '</div>' + (b.side ? art : '');
    else {
      end = b.end === 'chevron' ? ICON.chevron : b.end === 'orb' ? '<span class="orb">' + ICON.chevron + '</span>' : b.end === 'clock' && clock(b) ? (b.above ? '<small class="ab" data-k="t:' + b.above + '"></small>' : '') + clock(b) : button(b);
      words = art + words + '</div><div class="en">' + end + '</div>';
    }
    return '<div class="wrap" style="padding:' + (+opt('margin_y', 8)) + 'px ' + (+opt('margin_x', 16)) + 'px"><div class="bn ' + b.look + ' ' + (b.cls || '') + '" role="button" data-action="buy" style="' +
      (opt('radius') != null ? 'border-radius:' + +opt('radius') + 'px;' : '') + (opt('min_height') != null ? 'min-height:' + +opt('min_height') + 'px' : '') + '">' + (b.scene || '') + words + '</div>' +
      (yes(opt('show_close', b.close)) ? '<button class="bx" data-action="close" aria-label="Close">' + ICON.cross + '</button>' : '') + '</div>';
  };

  /** A badge with its clock on a ribbon. `ribbon_top`, `_bottom`, `_start`, `_end`: where, from 0 to 1. */
  B.floating = function (b) {
    var r = b.ribbon || [0.64, 0.85, 0.135, 0.864], show = yes(opt('show_close', b.close !== false)), time = String(opt('timer', b.time || '05:00')), long = time.split(':').length > 2, none = !+time.replace(/:/g, '');
    function at(name, i) { return +opt('ribbon_' + name, r[i]) * 100; }
    var clock = none ? '' : b.season ? '<div class="pill" dir="ltr" data-timer="' + esc(time) + '">' + (long ? '<b data-u="0">00</b>:' : '') + '<b data-u="1">00</b>:<b data-u="2">00</b></div>' :
      '<div class="rib" dir="ltr" style="top:' + at('top', 0) + '%;bottom:' + (100 - at('bottom', 1)) + '%;left:' + at('start', 2) + '%;right:' + (100 - at('end', 3)) + '%"><span data-lines="1" data-timer="' + esc(time) + '">' +
      (long ? '<b data-u="0">00</b>h:' : '') + '<b data-u="1">00</b>m' + (long ? ':' : ' : ') + '<b data-u="2">00</b>s</span></div>';
    var badge = b.season ? '<div class="disc">' + (opt('icon_url') ? picture(opt('icon_url'), 'art') : (b.scene || '') + '<div class="num" dir="ltr"><b data-if="save" data-k="percent"></b><small data-if="save" data-k="t:off_word"></small><small class="name" data-if="!save" data-k="t:' + b.season + '" data-lines="2"></small></div>') + '</div>' + clock :
      '<div class="badge">' + picture(opt('icon_url', b.art), 'art') + clock + '</div>';
    return '<div class="fw"><div class="fl ' + (b.cls || '') + '" role="button" data-action="buy"><div class="bob">' + badge + '</div></div>' + (show ? '<button class="bx" data-action="close" aria-label="Close">' + ICON.cross + '</button>' : '') + '</div>';
  };

  function page(type, d) {
    var block = { type: type }, look = { name: 1, light: 1, dark: 1, css: 1, keys: 1, texts: 1 }, design = { inline: true, timer_end: d.timer_end || 'close', keys: d.keys, top: [block] };
    for (var k in d) if (look[k]) design[k] = d[k]; else block[k] = d[k];
    window.Kit(design);
  }
  window.Banner = function (d) { page('banner', d); };
  window.Floating = function (d) { page('floating', d); };
})();
