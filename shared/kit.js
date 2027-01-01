/*
 * Paywalls out of building blocks. A page is one call: Kit({ dark: {...}, light: {...}, top: [...], bottom: [...] }).
 * Remote Config changes everything: `vars` holds colours and single settings, `data` holds lists, pictures and,
 * for a whole new screen, `top` / `bottom` themselves. All settings: ../DESIGNS.md
 *
 * Old WebViews must be able to read this: plain ES5.
 */
(function () {
  'use strict';
  var P = window.Paywall, design, blocks = {}, texts = {}, rules = {}, seen = {};

  function each(list, fn) { for (var i = 0; i < (list || []).length; i++) fn(list[i], i); }
  function map(list, fn) { var out = ''; each(list, function (x, i) { out += fn(x, i); }); return out; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function px(v) { return typeof v === 'number' ? v + 'px' : v; }
  /** {a: 1, b: null} -> style="a:1px" */
  function css(o) { var s = ''; for (var k in o) if (o[k] != null && o[k] !== '') s += k + ':' + (/weight|line-height|opacity|grow/.test(k) ? o[k] : px(o[k])) + ';'; return s ? ' style="' + esc(s) + '"' : ''; }

  /** A setting: Remote Config's, else the block's, else the design's, else [d]. */
  function opt(name, d, block) {
    var from = [P.vars, P.data, block, design];
    for (var i = 0; i < from.length; i++) if (from[i] && from[i][name] != null) return from[i][name];
    return d;
  }
  function yes(v) { return v === true || v === 'true' || v === 1 || v === '1'; }

  // ---- colours

  function rgb(c) {
    var m = /^#([0-9a-f]{3,8})$/i.exec(String(c || '').trim());
    if (!m) return null;
    var h = m[1];
    if (h.length < 6) h = h.replace(/./g, '$&$&');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function light(c) { var v = rgb(c); return v ? (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255 : 0; }
  function mix(a, b, t) {
    var x = rgb(a), y = rgb(b);
    if (!x || !y) return a;
    return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(x[i] * t + y[i] * (1 - t)); }).join(',') + ')';
  }
  // A colour a design sets by itself follows these when Remote Config changes them.
  var FOLLOW = {
    card: ['surface'], toggle: ['surface'], row: ['surface'], sheet: ['background'], track: ['surface'], table: ['surface'], chip: ['surface'],
    card_line: ['border'], toggle_line: ['border'], row_line: ['border'], table_line: ['border'], sheet_line: ['border'], divider: ['border'],
    switch_on: ['selected', 'accent'], check: ['selected', 'accent'], row_on_line: ['selected', 'accent'], pro: ['selected', 'accent'], trial_badge: ['badge', 'accent'],
    title_accent: ['accent'], accent_end: ['accent'], title_start: ['text'], title_end: ['text'], save: ['badge'], save_text: ['badge_text'],
    segment: ['accent'], segment_text: ['on_accent'], sub: ['muted'], soft: ['muted'], steps: ['accent']
  };
  function colours() {
    var v = P.vars, out = {}, k, night = rgb(v.background) ? light(v.background) < 0.5 : P.dark;
    // A new background colour brings the text colours that can be read on it.
    var dark = night ? design.dark || design.light : design.light || design.dark, legible = dark === (night ? design.dark : design.light);
    var base = { background: '#fff', text: '#111', muted: '#6e6e6e', surface: '#f2f3f5', border: '#e3e5e8', accent: '#5dbb63', on_accent: '#fff', badge: '#5dbb63', badge_text: '#fff', glow: 'transparent' };
    for (k in base) out[k] = base[k];
    for (k in dark) out[k] = dark[k];
    for (k in FOLLOW) {
      var own = null;
      each(FOLLOW[k], function (from) { if (own == null && v[from] != null) own = v[from]; });
      if (own != null) out[k] = own;
      else if (out[k] == null) each(FOLLOW[k], function (from) { if (out[k] == null) out[k] = out[from]; });
    }
    if (v.accent && !v.on_accent) out.on_accent = light(v.accent) > 0.72 ? '#111' : '#fff';
    if (v.badge && !v.badge_text) out.badge_text = out.save_text = light(v.badge) > 0.72 ? '#111' : '#fff';
    if (rgb(v.background) && !legible) {
      out.surface = out.card = out.toggle = out.row = out.track = out.table = out.chip = night ? '#26262c' : '#f2f3f5';
      out.border = out.card_line = out.toggle_line = out.row_line = out.table_line = out.divider = night ? '#3a3a42' : '#e3e5e8';
      if (out.selected && !v.selected) out.selected = out.row_on_line = out.switch_on = out.check = out.accent;
      out.text = out.title_start = out.title_end = night ? '#fff' : '#111'; out.muted = out.sub = out.soft = night ? '#b5b5bd' : '#6e6e6e'; }
    if (design.inline && rgb(v.background) && !legible) { // a button and a saving that can be seen on it
      out.highlight = out.text;
      out.tile = 'rgba(127,127,127,.28)'; out.tile_text = out.tile_sep = out.text; out.tile_line = 'transparent';
      if (!v.accent && !out.fill && Math.abs(light(out.accent) - light(v.background)) < 0.25) { out.accent = out.text; out.on_accent = v.background; }
    }
    if (design.inline && rgb(v.accent)) delete out.fill;
    for (k in v) if (rgb(v[k])) out[k] = v[k];
    if (!out.row_on || v.selected || v.accent || v.surface) out.row_on = mix(out.row_on_line, out.row, light(out.background) < 0.5 ? 0.16 : 0.08);
    if (!out.pro_fill || v.selected || v.accent) out.pro_fill = mix(out.pro, out.table, light(out.background) < 0.5 ? 0.18 : 0.07);
    out.off = out.off || (light(out.background) < 0.5 ? '#48484a' : '#c9c9c9');
    var s = ':root{';
    for (k in out) s += '--' + k + ':' + out[k] + ';';
    s += '}';
    // It also takes the place of a painted background.
    if (rgb(v.background)) {
      seen.night = night;
      s += design.inline ? '.bn,.fl:not(.santa) .disc{background:' + v.background + '!important}' : design.popup ? 'body .pop{background:' + v.background + '!important}' : 'body{background:' + v.background + '!important}.back{display:none}';
    }
    return s;
  }

  // ---- plans and their texts

  function t(key) {
    var s = P.t(key), a = arguments;
    for (var i = 1; i < a.length; i++) s = s.replace('%' + i + '$s', a[i]).replace('%' + i + '$d', a[i]);
    return s;
  }
  function plans() { return P.plans.filter(function (p) { return p.available; }); }
  function days(p) { return ({ day: 1, week: 7, month: 30, year: 365 }[p.unit] || 1e5) * (p.count || 1); }
  /** The plan a switch turns on (the first with a trial) and the one it turns off to. */
  function pair() {
    var list = plans(), a = list.filter(function (p) { return p.trialDays; })[0] || list[0];
    return [a, list.filter(function (p) { return p !== a; })[0]];
  }
  function slash(p) { return p.count > 1 ? '/' + p.periodText : p.unit ? t('slash_' + p.unit) : ''; }
  function priced(p) { return p.price + slash(p); }
  function name(p) { return p.count > 1 ? p.periodText : t('name_' + (p.unit || '')); }
  function introLong(p) { return t('intro_for', p.introPrice, p.introTotal || p.introText); }
  function wait() { return P.state.offline ? t('offline') : P.state.failed ? t('unavailable') : t('loading'); }
  function terms(p) { return t(p.subscription ? 'terms' : 'terms_once'); }
  /** What the plan costs, in full: the trial or first price AND what follows. */
  function cost(p, trialKey) {
    var after = p.introPrice ? introLong(p) + t('then_clause', priced(p)) : priced(p);
    return p.trialDays ? t(trialKey || 'trial_then', p.trialText, after) : after;
  }
  /** The saving in percent: Google's first price, else against the dearest other plan, else Remote Config's `discount_percent`. */
  function off(p) { return (p.introPrice ? p.introSave : p.save) || +opt('discount_percent', 0) || 0; }

  texts = {
    price: function (p, a) { return cost(p, a); },
    price_terms: function (p, a) { return cost(p, a).replace(/\.$/, '') + ' · ' + terms(p); },
    terms: terms,
    /** The year a New Year page is about: from July on, the next one. */
    year: function () { var d = new Date(); return String(d.getFullYear() + (d.getMonth() > 5 ? 1 : 0)); },
    cta: function (p) { return caps(t(p.trialDays ? 'cta_free' : 'cta')); },
    switch_label: function (p) { return t(p.trialDays ? 'trial_on' : 'trial_off'); },
    trial_or_cancel: function (p) { return t(p.trialDays ? 'trial_on' : 'cancel'); },
    name: name,
    access: function (p) { return p.count > 1 ? p.periodText : t('access_' + (p.unit || '')); },
    plain: function (p) { return p.price; },
    priced: priced,
    pay_now: function (p) { return p.trialDays ? p.zero : p.introPrice || p.price; },
    slash: slash,
    billed: function (p) { return p.unit && !(p.count > 1) ? t('billed_' + p.unit) : p.subscription ? '' : t('terms_once'); },
    billed_or_trial: function (p) { return p.trialDays ? t('trial_enabled') : p.unit && !(p.count > 1) ? t('billed_title_' + p.unit) : name(p); },
    per_of: function (p) { return p.unit && !(p.count > 1) ? t('per_' + p.unit + '_of', p.price) : priced(p); },
    save: function (p) { return t('save', off(p)); },
    minus: function (p) { return '-' + off(p) + '%'; },
    off: function (p) { return t('off', off(p)); },
    percent: function (p) { return off(p) + '%'; },
    percent_or_pro: function (p) { return off(p) ? off(p) + '%' : t('pro'); },
    number: function (p) { return String(off(p)); },
    per_week: function (p) { return p.unit && p.unit !== 'week' && p.perWeek ? '(' + p.perWeek + t('slash_week') + ')' : ''; },
    trial_label: function (p) { return t('n_trial', p.trialText); },
    free: function (p) { return t('free_badge', p.trialText); },
    recurring: function (p) { return t(p.subscription ? 'recurring' : 'terms_once'); },
    old: function (p) { return was(p); },
    now: function (p) { return p.introPrice || p.price; },
    per: function (p) { return p.introPrice ? (/^1\D/.test(p.introText) && P.t('slash_' + p.introUnit) || '/' + p.introText).replace('/', '/ ') : slash(p) ? slash(p).replace('/', '/ ') : t('ra_lifetime'); },
    /** Under the button that says FREE: how long, and what follows. "Cancel anytime" only when no other line of the page says it. */
    offer_terms: function (p) {
      if (p.introPrice && !p.trialDays) return t('intro_terms', p.introPrice, p.introTotal || p.introText, priced(p));
      return cost(p) + (document.querySelector('[data-k="terms"],[data-k="recurring"]') ? '' : ' · ' + terms(p));
    },
    unlock_off: function (p) { return P.t('cta_offer') || (off(p) ? t('seasonal_unlock_cta', off(p)) : t(p.trialDays ? 'cta_free' : 'cta')); },
    tape: function (p) { return off(p) ? t('off', off(p)) : t('premium'); },
    ra_per: function (p) { return p.subscription ? name(p) : t('ra_lifetime'); },
    ra_title: function (p) { return p.subscription ? t('remove_ads') : t('lifetime_removal'); },
    ra_desc: function (p) { return p.subscription ? cost(p) + ' · ' + terms(p) : t('once_forever'); },
    // The two lines "Due today / Due 3 January", in the wording of each design.
    due_1: function (p, a) {
      if (p.trialDays || p.introPrice || !p.subscription) return t(a === 'today' ? 'today' : 'due_today');
      return a === 'today' || p.count > 1 ? t('today') : a === 'year' ? t('row_per_' + p.unit) : p.perWeek ? t('row_per_week') : t('today');
    },
    due_1_badge: function (p, a) {
      if (p.trialDays) return t('free_badge', p.trialText);
      if (p.introPrice) return t('off', p.introSave);
      return a === 'today' ? t('billed_today') : p.save ? t('save', p.save) : '';
    },
    due_1_value: function (p, a) {
      if (p.trialDays) return p.zero;
      return p.introPrice || (a !== 'today' && a !== 'year' && p.subscription && p.perWeek && !(p.count > 1) ? p.perWeek : p.price);
    },
    due_2: function (p, a) {
      if (p.trialDays) return t('due_on', p.trialEnds);
      if (p.introPrice) return t('then_price', priced(p));
      if (!p.subscription) return t('terms_once');
      if (p.count > 1) return t('terms');
      return t((a === 'today' ? 'renews_' : 'pay_') + p.unit);
    },
    due_2_value: function (p, a) { return p.trialDays || (a !== 'today' && p.subscription && !p.introPrice) ? p.price : ''; }
  };
  rules = {
    trial: function (p) { return !!p.trialDays; },
    save: function (p) { return off(p) > 0; },
    billed: function (p) { return !!texts.billed(p); },
    old: function (p) { return !!was(p); },
    subscription: function (p) { return !!p.subscription; },
    toggles: function () { var two = pair(); return !!(two[0] && two[0].trialDays && two[1]); },
    lone: function () { var two = pair(); return !!two[0] && !(two[0].trialDays && two[1]); },
    cancels: function (p) { return !!p.subscription; },
    two: function () { return plans().length > 1; },
    badge: function (p, a) { return !!texts.due_1_badge(p, a); },
    free_now: function (p) { return !!p.trialDays; }
  };
  /** The price to strike through: the regular one of a first price, else what the dearest other plan costs over the same time. */
  function was(p) { return p.introPrice ? p.price : ''; }

  function caps(s) { return yes(opt('cta_all_caps')) ? s.toUpperCase() : s; }

  /** `*word*` in the accent colour, `[word]` as a pill. */
  function markup(s) {
    return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]/g, '<span class="pill">$1</span>').replace(/\n/g, '<br>');
  }
  /** A title: Remote Config's text, else [key] in the user's language. "%1$s" is the app's name. */
  function title(key, trialKey) {
    var p = P.plan || {};
    return (p.trialDays && trialKey && P.t(trialKey)) || t(key, P.format('{app}'));
  }

  function set(el, name, v) { if (el.getAttribute(name) !== v) el.setAttribute(name, v); }
  function planOf(el) {
    var at = el.closest('[data-of]');
    return at ? plans()[+at.getAttribute('data-of')] || null : P.plan && P.plan.available ? P.plan : null;
  }

  /** data-k="price:trial_then" text, data-if="trial&!save" shown, data-of="1" the plan inside. Runs after every change. */
  function draw() {
    var two = pair();
    if (seen.night != null) document.documentElement.classList[seen.night ? 'add' : 'remove']('pw-dark');
    each(document.querySelectorAll('[data-list]'), listPlans);
    each(document.querySelectorAll('[data-pair]'), function (el) {
      if (!two[1]) return;
      set(el, 'data-action', 'switch:' + two[0].id + '|' + two[1].id);
      set(el, 'role', 'switch');
      var on = P.plan === two[0] || (P.plan || {}).id === two[0].id;
      el.classList[on ? 'add' : 'remove']('is-on');
      set(el, 'aria-checked', String(on));
    });
    each(document.querySelectorAll('[data-if]'), function (el) {
      var p = planOf(el);
      el.hidden = !el.getAttribute('data-if').split('&').every(function (r) {
        var not = r.charAt(0) === '!', a = r.slice(not ? 1 : 0).split(':');
        if (a[0] in P.state) return P.state[a[0]] !== not;
        return !!p && !!rules[a[0]](p, a[1]) !== not;
      });
    });
    each(document.querySelectorAll('[data-k]'), function (el) {
      var a = el.getAttribute('data-k').split(':'), p = planOf(el), s;
      if (a[0] === 'title') { s = title(a[1], a[2]); if (el.classList.contains('with-pill') && !/[[*]/.test(s)) s = s.replace(/\bPRO\b/, '[PRO]'); }
      else if (a[0] === 't') s = t(a[1], P.format('{app}'));
      else s = p ? texts[a[0]](p, a[1]) : /^(cta|unlock_off)$/.test(a[0]) ? caps(t('cta')) : a[0] === 'percent_or_pro' ? t('pro') : a[2] === 'quiet' ? '' : /^(price|now$)/.test(a[0]) ? wait() : '';
      if (a[0] === 'now') el.classList[p ? 'remove' : 'add']('waiting');
      if (a[0] !== 'title') { if (el.textContent !== s) el.textContent = s; } else if (el._s !== s) { el._s = s; el.innerHTML = markup(s); }
    });
    each(document.querySelectorAll('.cta'), function (el) { el.disabled = !P.state.ready || P.state.buying; });
    shrink();
  }
  function shrink() {
    each(document.querySelectorAll('[data-lines]'), function (el) {
      var lines = +el.getAttribute('data-lines');
      if (el._size == null) el._size = el.style.fontSize;
      el.style.fontSize = el._size;
      if (!el.offsetWidth) return;
      var s = getComputedStyle(el), size = parseFloat(s.fontSize), ratio = (parseFloat(s.lineHeight) || size * 1.25) / size;
      var pad = parseFloat(s.paddingTop) + parseFloat(s.paddingBottom);
      for (var now = size; now > size * 0.58; now -= size * 0.04) {
        el.style.fontSize = now + 'px';
        el.style.lineHeight = ratio;
        if (el.scrollWidth <= el.clientWidth + 1 && el.clientHeight - pad <= now * ratio * lines + 2) break;
      }
    });
    fit();
  }
  /** A card that is too tall for the screen (a phone on its side) gets smaller as a whole, and scrolls only when that is not enough. */
  function fit() {
    var pop = document.querySelector('.pop:not(.fill)');
    if (!pop) return;
    pop.style.zoom = ''; pop.style.maxHeight = 'none'; pop.style.overflowY = '';
    var room = window.innerHeight - 24, k = room / (pop.offsetHeight + (parseFloat(getComputedStyle(pop).marginTop) || 0));
    if (k >= 1) return;
    pop.style.zoom = Math.max(k, 0.6);
    if (k < 0.6) { pop.style.maxHeight = room / 0.6 + 'px'; pop.style.overflowY = 'auto'; }
  }

  // ---- parts

  var ICON = {
    tick: '<svg class="tick" viewBox="0 0 17.5 17.5"><circle cx="8.75" cy="8.75" r="8.75"/><path d="M5.444 8.944L7.68 11.083l4.375-4.472"/></svg>',
    mark: '<svg class="mark" viewBox="0 0 13.5 9.7"><path d="M1.5 5.2L5 8.5L12 1.2"/></svg>',
    cross: '<svg class="cross" viewBox="0 0 12 12"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg>',
    dash: '<svg class="dash" viewBox="0 0 14 14"><path d="M2.5 7h9"/></svg>',
    slow: '<svg class="slow" viewBox="0 0 20 20"><path d="M10 9.976s3.387 1.855 3.387 3.726c0 3.048 0 3.048-3.387 3.048s-3.387 0-3.387-3.048C6.613 11.831 10 9.976 10 9.976zm0 0s3.387-1.855 3.387-3.726c0-3.048 0-3.048-3.387-3.048s-3.387 0-3.387 3.048C6.613 8.121 10 9.976 10 9.976zM14.517 16.75H5.484M14.517 2.75H5.484"/></svg>',
    infinity: '<svg class="infinity" viewBox="0 0 20 20"><path d="M10 10s-2.054 3.75-4.125 3.75S2.5 12.071 2.5 10s1.304-3.75 3.375-3.75S10 10 10 10zm0 0s2.054 3.75 4.125 3.75S17.5 12.071 17.5 10s-1.304-3.75-3.375-3.75S10 10 10 10z"/></svg>',
    arrow: '<svg class="arrow" viewBox="0 0 24 24"><path d="M14 17l5-5-5-5m5 5H5"/></svg>',
    chevron: '<svg class="arrow" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    star: '<svg class="star" viewBox="0 0 11.5 11"><path d="M5.75 0l1.521 3.498 3.948.302-3.008 2.465.919 3.685L5.75 7.975 2.37 9.95l.919-3.685L.281 3.8l3.948-.302z"/></svg>',
    lock: '<svg class="ic" viewBox="0 0 22 22"><path d="M5.5 10.083h11a1.375 1.375 0 011.375 1.375v6.417a1.375 1.375 0 01-1.375 1.375h-11a1.375 1.375 0 01-1.375-1.375v-6.417A1.375 1.375 0 015.5 10.083z"/><path class="line" d="M7.333 10.083V6.875a3.667 3.667 0 016.967-1.558"/><path class="hole" d="M11 15.4a1.375 1.375 0 100-2.75 1.375 1.375 0 000 2.75zm.64-.6h-1.28v1.2a.64.64 0 001.28 0z"/></svg>',
    bell: '<svg class="ic" viewBox="0 0 22 22"><path d="M11 2.75a5.5 5.5 0 00-5.5 5.5v4.125l-1.375 2.292v.916h13.75v-.916L16.5 12.375V8.25a5.5 5.5 0 00-5.5-5.5zM8.983 17.417a2.017 2.017 0 004.034 0z"/></svg>',
    sparkle: '<svg class="ic" viewBox="0 0 22 22"><path d="M12.833 5.042c1.513 5.362 1.513 5.362 6.875 6.875-5.362 1.512-5.362 1.512-6.875 6.875-1.512-5.363-1.512-5.363-6.875-6.875 5.363-1.513 5.363-1.513 6.875-6.875zM5.958 2.75c.605 2.145.605 2.145 2.75 2.75-2.145.605-2.145.605-2.75 2.75-.605-2.145-.605-2.145-2.75-2.75 2.145-.605 2.145-.605 2.75-2.75zM5.958 15.125c.505 1.788.505 1.788 2.292 2.292-1.787.504-1.787.504-2.292 2.291-.504-1.787-.504-1.787-2.291-2.291 1.787-.504 1.787-.504 2.291-2.292z"/></svg>',
    card: '<svg class="ic" viewBox="0 0 22 22"><path d="M4.8 5h12.4A1.8 1.8 0 0119 6.8v8.4a1.8 1.8 0 01-1.8 1.8H4.8A1.8 1.8 0 013 15.2V6.8A1.8 1.8 0 014.8 5z"/><path class="hole" d="M3 8.2h16v2H3zM5.5 12.9h4v1.6h-4z"/></svg>',
    fast: '<svg class="ic" viewBox="0 0 22 22"><path d="M12.4 2L4.6 12.3h5l-1 7.7 7.8-10.6h-5.1z"/></svg>',
    all: '<svg class="ic" viewBox="0 0 22 22"><path d="M4.6 3h4.1a1.6 1.6 0 011.6 1.6v4.1a1.6 1.6 0 01-1.6 1.6H4.6A1.6 1.6 0 013 8.700V4.600A1.6 1.6 0 014.6 3zM13.300 3h4.100A1.600 1.600 0 0119 4.600v4.100a1.600 1.600 0 01-1.600 1.600h-4.100a1.600 1.600 0 01-1.600-1.600V4.600A1.600 1.600 0 0113.300 3zM4.600 11.700h4.100a1.600 1.600 0 011.600 1.600v4.100A1.600 1.600 0 018.700 19H4.600A1.600 1.600 0 013 17.400v-4.100a1.600 1.600 0 011.600-1.600zM15.350 11.200l4.150 4.150-4.150 4.150-4.150-4.150z"/></svg>',
    ads: '<svg class="ic" viewBox="0 0 22 22"><path class="line" d="M11 3a8 8 0 100 16 8 8 0 000-16zM5.400 5.400l11.200 11.200"/></svg>',
    support: '<svg class="ic" viewBox="0 0 22 22"><path class="line" d="M4 13v-2a7 7 0 0114 0v2M18 15.500c0 2-1.800 3.300-4.500 3.300"/><path d="M4.500 11.500h2A1.200 1.200 0 017.700 12.700v3a1.200 1.200 0 01-1.200 1.200h-.700A2.300 2.300 0 013.500 14.600v-2.100a1 1 0 011-1zM15.500 11.500h2a1 1 0 011 1v2.100a2.300 2.300 0 01-2.300 2.300h-.700a1.200 1.200 0 01-1.200-1.200v-3a1.200 1.200 0 011.200-1.200z"/></svg>',
    crown: '<svg class="crown" viewBox="0 0 16 12.4"><path d="M1 3.338L4.800 6.200 8 .954 11.200 6.200 15 3.338l-1.400 7.154H2.400zM2.400 11h11.200v.9a.5.5 0 01-.5.5H2.900a.5.500 0 01-.5-.5z"/></svg>',
    shield: '<svg class="shield" viewBox="0 0 22 22"><path d="M11 2l7 2.700v5.300c0 4.600-2.900 8.300-7 10-4.100-1.700-7-5.400-7-10V4.700z"/><path class="hole-line" d="M7.800 11l2.300 2.300 4.200-4.500"/></svg>'
  };
  function icon(name) { return /[.\/]/.test(name || '') ? '<img src="' + esc(name) + '" alt="">' : ICON[name] || ICON.mark; }
  function seal(size, colour) {
    var d = '', i, a, r;
    for (i = 0; i <= 240; i++) { a = 2 * Math.PI * i / 240; r = 45 + 5 * Math.cos(12 * a); d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1); }
    return '<svg class="seal" viewBox="0 0 100 100"' + css({ width: size, height: size }) + '><path d="' + d + 'z" fill="' + colour + '"/>' +
      '<path d="M37 51l10 9 17-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  var LAUREL = '<svg viewBox="0 0 26 50">' + map([[18, 45, 62], [12, 40, 40], [8, 33.500, 18], [5.500, 26, 2], [5.500, 18, -14], [8, 10.500, -30], [12.500, 4.500, -48]], function (l) {
    return '<g transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')"><path d="M0 4.500C-3.600 2-3.600-2.500 0-5 3.600-2.500 3.600 2 0 4.500z"/><path transform="translate(6.500 1) rotate(38)" d="M0 3.600C-2.800 1.600-2.800-2 0-4c2.800 2 2.800 5.600 0 7.600z"/></g>';
  }) + '</svg>';
  function stars(n) { return '<span class="stars">' + map([1, 2, 3, 4, 5], function (i) { return ICON.star.replace('"star"', i <= n ? '"star"' : '"star no"'); }) + '</span>'; }
  function text(k, cls, lines, style) { return '<div class="' + cls + '" data-k="' + k + '"' + (lines ? ' data-lines="' + lines + '"' : '') + (style || '') + '></div>'; }
  /** A word of a list: {title: "..."} as written, {key: "f_ads"} or "f_ads" from the texts. */
  function word(x) { var s = typeof x === 'string' ? x : x.title || x.text || x.key; return P.t(s) || s; }

  // Features, for every list and table that Remote Config doesn't fill.
  var FEATURES = [{ key: 'f_all', icon: 'all' }, { key: 'f_ads', icon: 'ads' }, { key: 'f_fast', icon: 'fast' }, { key: 'f_support', icon: 'support', free_value: 'yes' }];
  function features(b) { return opt('benefits') || opt('features', FEATURES, b); }
  function rows(b) { return opt('free_vs_paid') || opt('compare') || P.data.features || opt('free_vs_paid', null, b) || opt('compare', FEATURES, b); }
  /** A picture fills the room that is left, unless Remote Config says how high it is. */
  function grows(b, bleed) { return b.weight && !bleed && opt('hero_height') == null; }
  function picture(src, fit) {
    if (/\.json(\?|$)/.test(src)) return '<div class="lottie" data-lottie="' + esc(src) + '"></div>';
    if (/\.(webm|mp4)(\?|$)/.test(src)) return '<video src="' + esc(src) + '" muted loop playsinline autoplay' + css({ 'object-fit': fit }) + '></video>';
    return '<img src="' + esc(src) + '" alt=""' + css({ 'object-fit': fit }) + '>';
  }
  function hero(b) { var both = opt('hero_light', null, b); return !P.dark && both ? both : opt('hero', '../shared/art/hero.json', b); }

  // ---- blocks

  blocks.space = function (b) { return '<div class="space"' + css(b.weight ? { 'flex-grow': String(b.weight), 'min-height': b.dp || 0 } : { height: b.dp }) + '></div>'; };
  blocks.html = function (b) { return b.html; };
  blocks.title = function (b) {
    var grad = (b.gradient ? ' grad' : '') + (b.pill ? ' with-pill' : '');
    return text('title:' + (b.key || 'title') + ':' + (b.trial_key || 'title_trial'), 'title' + grad, b.lines || 2, css({
      'font-size': +opt('title_size', b.size || 24), 'line-height': (b.line || 1.25) + '', 'font-weight': b.weight || 700, 'text-transform': b.upper ? 'uppercase' : null,
      margin: b.margin, 'letter-spacing': b.spacing, 'text-align': b.align
    }));
  };
  blocks.text = function (b) { return text((b.k || 't:' + b.key), 'text', b.lines || 2, css({ 'font-size': b.size || 12, 'font-weight': b.weight, color: b.color, margin: b.margin, 'text-align': b.align, opacity: b.opacity == null ? null : b.opacity + '', 'line-height': b.line ? b.line + '' : null })); };
  /** What it costs, and that it renews. `kind`: trial_then, trial_comma, free_then, first_free, renew_trial. */
  blocks.price = function (b) { b.k = (b.terms === false ? 'price:' : 'price_terms:') + (b.kind || 'trial_then'); if (!b.color) b.color = 'var(--sub)'; return blocks.text(b); };
  blocks.note = function (b) { return '<div class="note"' + css({ 'margin-top': +opt('cta_margin_bottom', b.gap == null ? 8 : b.gap) }) + ' data-k="' + (b.k || 'terms') + '"></div>'; };
  blocks.hero = function (b) {
    var bleed = yes(opt('hero_bleed', false, b)), h = +opt('hero_height', bleed ? b.bleed_height || 300 : b.height || 220, b);
    return '<div class="hero' + (bleed ? ' bleed' : '') + '"' + css({ 'flex-basis': h, 'max-height': grows(b, bleed) ? b.max || null : null, 'flex-grow': grows(b, bleed) ? '1' : null, margin: bleed ? null : b.margin }) + '>' +
      picture(hero(b), bleed ? 'cover' : 'contain') + '</div>';
  };
  /** Slides that move on by themselves. `dots`: dots, pill, bars (a story), none. `titles`: under the pictures. */
  blocks.slider = function (b) {
    var list = opt('slides', b.slides || [{ image: '../shared/art/convert.webp', key: 'f_all' }, { image: '../shared/art/daynight.webp', key: 'f_ads' }, { image: '../shared/art/read.webp', key: 'f_fast' }]);
    var bleed = yes(opt('hero_bleed', false, b)), h = +opt('hero_height', bleed ? b.bleed_height || 340 : b.height || 250, b), dots = b.dots || 'dots';
    var marks = list.length > 1 && dots !== 'none' ? '<div class="marks ' + dots + '">' + map(list, function () { return '<i><b></b></i>'; }) + '</div>' : '';
    var pics = '<div class="pics' + (bleed ? ' bleed' : '') + '"' + css({ 'flex-basis': h, 'flex-grow': grows(b, bleed) ? '1' : null }) + '>' + map(list, function (s, i) {
      return '<div class="pic' + (i ? '' : ' is-now') + '">' + picture((!P.dark && s.image_light) || s.image, bleed ? 'cover' : 'contain') + '</div>';
    }) + '</div>';
    var names = b.titles ? '<div class="names">' + map(list, function (s, i) {
      return '<div class="name' + (i ? '' : ' is-now') + '"><div class="title" data-lines="' + (b.title_lines || 1) + '"' + css({ 'font-size': +opt('title_size', b.title_size || 24), 'font-weight': b.title_weight || 800 }) + '>' + markup(word(s)) + '</div>' + (s.subtitle ? '<div class="text"' + css({ 'font-size': 14, color: 'var(--sub)' }) + '>' + esc(P.t(s.subtitle) || s.subtitle) + '</div>' : '') + '</div>';
    }) + '</div>' : '';
    return '<div class="slider" data-ms="' + (+opt('slide_ms', 3000, b)) + '">' + (dots === 'bars' ? marks + pics + names : b.dots_last ? pics + names + marks : pics + marks + names) + '</div>';
  };
  /** `icons`: tick (round), mark (plain), soft (pale circle), own (each feature's icon), chip (icon in a square, with its second line). */
  blocks.benefits = function (b) {
    var kind = opt('benefits_icon', b.icons || 'tick');
    return '<div class="benefits with-' + kind + (b.card ? ' card' : '') + (b.center ? ' center' : '') + (b.end ? ' end' : '') + '"' + css({ margin: b.margin, '--gap': b.gap, '--size': b.size, '--weight': b.weight ? b.weight + '' : null }) + '><div class="in">' + map(features(b).slice(0, b.max || 8), function (f) {
      var own = f.icon_url || f.icon, i = '<span class="i">' + (kind === 'own' || kind === 'chip' ? icon(own || 'mark') : kind === 'mark' ? ICON.mark : ICON.tick) + '</span>';
      var sub = kind === 'chip' && (f.sub || f.description || P.t(f.key + '_sub'));
      return '<div class="b">' + (b.end ? '' : i) + '<span class="w">' + esc(word(f)) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' + (b.end ? i : '') + '</div>';
    }) + '</div></div>';
  };
  /** Free against Pro. `free_value`: yes, no, limited, slow; or `free_text` / `pro_text`. */
  blocks.table = function (b) {
    function cell(row, pro) {
      var s = pro ? row.pro_text : row.free_text, v = pro ? 'yes' : row.free_value || 'no';
      if (s) return '<span class="v">' + esc(P.t(s) || s) + '</span>';
      if (v === 'limited') return '<span class="v">' + esc(t('limited')) + '</span>';
      if (v === 'slow') return ICON.slow;
      if (pro && row.free_value === 'slow') return ICON.infinity;
      return v === 'yes' || v === true ? (b.checks === 'mark' ? ICON.mark : ICON.tick) : b.off === 'cross' ? ICON.cross : ICON.dash;
    }
    var heads = [b.head || 'features', b.pro_first ? b.pro || 'pro' : 'free', b.pro_first ? b.free || 'basic' : b.pro || 'premium'];
    if (!b.pro_first && b.free) heads[1] = b.free;
    function line(a, x, y, cls) {
      var f = '<div class="c f">' + (b.pro_first ? y : x) + '</div>', g = '<div class="c p">' + (b.crown && cls ? ICON.crown : '') + (b.pro_first ? x : y) + '</div>';
      return '<div class="r ' + (cls || '') + '"><div class="c a">' + a + '</div>' + (b.pro_first ? g + f : f + g) + '</div>';
    }
    return '<div class="table ' + (b.look || '') + (b.pro_first ? ' pro-first' : '') + '"' + css({ margin: b.margin, '--row': b.row, '--pro-w': b.pro_width, '--free-w': b.free_width, '--round': b.radius, flex: b.weight ? '0 1 auto' : null }) + '><div class="band"></div>' +
      line(esc(t(heads[0])), esc(t(heads[1])), esc(t(heads[2])), 'head') +
      map(rows(b).slice(0, 8), function (row) {
        var free = cell(row), pro = cell(row, true), i = b.icons ? '<span class="i">' + icon(row.icon_url || row.icon) + '</span>' : '';
        var sub = b.subs && (row.sub || P.t(row.key + '_sub'));
        return line(i + '<span>' + esc(word(row)) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>', b.pro_first ? pro : free, b.pro_first ? free : pro);
      }) + '</div>';
  };
  /** "Trusted by 10M+": only with real numbers from Remote Config; without them the block stays away. */
  blocks.proof = function (b) {
    var n = opt('downloads'), rate = opt('rating'), many = opt('reviews_count');
    if (!n && !rate) return '';
    var a = n ? '<div class="n"><small>' + esc(b.label === false ? '' : t('trusted_by')) + '</small><strong>' + esc(n) + '</strong><small>' + esc(t('users')) + '</small></div>' : '';
    var c = rate ? '<div class="n">' + stars(5) + '<strong>' + esc(t('rating', rate)) + '</strong>' + (many ? '<small>' + esc(t('reviews', many)) + '</small>' : '') + '</div>' : '';
    return '<div class="proof"' + css({ margin: b.margin }) + '><span class="l">' + LAUREL + '</span>' + a + (a && c ? '<i></i>' : '') + c + '<span class="l flip">' + LAUREL + '</span></div>';
  };
  /** One big number between laurels (layout 6, option 4), or five stars alone when there is no number. */
  blocks.big_proof = function () {
    var n = opt('downloads');
    return '<div class="big-proof"><span class="l">' + LAUREL + '</span><div>' + (n ? '<strong data-lines="1">' + esc(n) + '</strong><span>' + esc(opt('downloads_label') || t('downloads')) + '</span>' : '') + stars(5) + '</div><span class="l flip">' + LAUREL + '</span></div>';
  };
  /** Reviews come from Remote Config only: real ones, never made up. */
  blocks.review = function (b) {
    var list = (opt('reviews') || []).filter(function (r) { return r.name && r.text; });
    if (!list.length) return '';
    return '<div class="reviews' + (b.look ? ' ' + b.look : '') + '"' + css({ margin: b.margin }) + ' data-ms="' + (b.turn ? 3500 : 0) + '">' + map(list.slice(0, b.turn ? 6 : 1), function (r, i) {
      return '<div class="review' + (i ? '' : ' is-now') + '"><div class="top">' + stars(+r.rating || 5) + '<span>' + esc(r.name) + '</span></div>' + (r.title ? '<strong>' + esc(r.title) + '</strong>' : '') + '<p>' + esc(r.text) + '</p></div>';
    }) + '</div>';
  };
  blocks.seal = function (b) { return '<div class="mid"' + css({ margin: b.margin }) + '>' + seal(b.size || 70, b.gold ? 'url(#gold)' : 'var(--check)') + (b.gold ? '<svg width="0" height="0"><linearGradient id="gold" x2="0" y2="1"><stop stop-color="#ffc24a"/><stop offset="1" stop-color="#f28a16"/></linearGradient></svg>' : '') + '</div>'; };
  blocks.heading = function (b) { return '<div class="heading' + (b.rules ? ' ruled' : '') + '"' + css({ margin: b.margin, 'font-size': b.size, 'font-weight': b.weight }) + '><span data-k="' + (b.k || 't:' + (b.key || 'choose_plan')) + '"></span></div>'; };
  blocks.card = function (b) {
    return '<div class="card plan-card"' + css({ margin: b.margin, padding: b.padding, 'border-radius': b.radius }) + '><strong>' + markup(opt('plan_name') || (P.t('card_name') || P.format('{app}') + (b.pill === false ? '' : ' [PRO]'))) + '</strong>' +
      '<p>' + esc(opt('plan_description') || P.t('card_description') || features(b).slice(0, 3).map(word).join(', ')) + '</p>' + (b.price === false ? '' : text('price_terms:free_then', 'cost', 2)) + '</div>';
  };
  blocks.access = function (b) {
    return '<div class="card access"' + css({ margin: b.margin }) + '><div data-if="!ready" data-k="price"></div><div class="line" data-if="ready"><span data-k="access"></span><span data-k="billed_or_trial"></span></div><div class="line small" data-if="ready"><span data-k="per_of"></span>' +
      '<span data-if="trial" data-k="billed"></span><span class="ok" data-if="!trial&subscription">' + ICON.tick + '<span data-k="t:cancel"></span></span></div></div>';
  };

  /** The free-trial switch, or "Cancel anytime" when there is nothing to switch. */
  blocks.toggle = function (b) {
    if (yes(opt('hide_toggle'))) return '';
    var style = css({ margin: b.margin, height: b.height, 'border-radius': b.radius });
    return '<div class="toggle" data-pair data-if="ready&toggles"' + style + '><span data-k="' + (b.label ? 't:' + b.label : 'switch_label') + '" data-lines="1"></span><span class="switch"><i></i></span></div>' +
      (b.lone === false ? '' : '<div class="toggle" data-if="ready&lone&cancels"' + style + '><span data-k="trial_or_cancel" data-lines="1"></span>' + ICON.tick + '</div>');
  };
  function listPlans(el) {
    var list = plans(), order = el.getAttribute('data-order'), max = +el.getAttribute('data-max') || 2, make = PLAN[el.getAttribute('data-list')];
    var shown = list.map(function (p, i) { return i; }).slice(0, max);
    if (order === 'long') shown.sort(function (a, b) { return days(list[b]) - days(list[a]); });
    var key = shown.map(function (i) { return list[i].id; }).join() + P.state.ready;
    if (el._key === key) return;
    el._key = key;
    el.innerHTML = list.length ? map(shown, function (i, at) {
      var action = 'select:' + esc(list[i].id);
      return '<div class="plan" data-of="' + i + '" data-plan="' + esc(list[i].id) + '" data-action="' + action + '" role="radio" tabindex="0">' + make(list[i], at) + '</div>';
    }) : '<div class="plan wait" data-action="retry"><span data-k="price"></span></div>';
    marks();
  }
  function marks() {
    each(document.querySelectorAll('[data-list] .plan[data-plan]'), function (el) {
      var on = P.plan && P.plan.id === el.getAttribute('data-plan');
      el.classList[on ? 'add' : 'remove']('is-on');
      set(el, 'aria-checked', String(!!on));
    });
  }
  var RADIO = '<span class="radio">' + ICON.tick + '</span>';
  function tag(k, rule, cls) { return '<span class="tag ' + (cls || '') + '" data-if="' + (rule || 'save') + '" data-k="' + (k || 'save') + '"></span>'; }
  function ownTag(p) { var own = (opt('tags') || {})[p.id]; return own ? '<span class="tag">' + esc(own) + '</span>' : null; }
  /** How one plan looks, per picker. Badges can be replaced with `data.tags`: {"plan id": "Best"}. */
  var PLAN = {
    // name + price with a radio
    list: function (p) { return RADIO + '<span class="w"><strong data-k="name"></strong><small data-k="price:trial_then"></small></span><span class="amount" data-k="plain"></span>' + (ownTag(p) || tag()); },
    segments: function (p) { return '<span data-k="name"></span>' + (ownTag(p) || tag()); },
    // big card: name, price, billing
    cards: function (p) { return '<strong data-k="name"></strong><div class="big"><b data-k="now"></b> <span data-k="per"></span> <span data-k="per_week"></span></div><small data-k="recurring"></small>' + RADIO + (ownTag(p) || tag()); },
    pills: function (p) { return '<span class="w"><strong data-k="' + (p.trialDays ? 'trial_label' : 'name') + '"></strong></span><span class="amount" data-k="' + (p.trialDays ? 'pay_now' : 'priced') + '"></span>' + (p.trialDays ? tag('t:no_payment', 'trial', 'sunset') : ownTag(p) || tag()); },
    social: function (p) { return '<span class="w"><strong data-k="' + (p.trialDays ? 'trial_label' : 'name') + '"></strong><small data-k="' + (p.trialDays ? 'priced' : 'billed') + '"></small></span><span class="amount" data-k="' + (p.trialDays ? 'pay_now' : 'priced') + '"></span>' + (ownTag(p) || '<span class="flame" data-if="save"><svg viewBox="0 0 40 50"><path d="M20 1c2 8 12 12 15 22a17 17 0 11-31 3c1-4 4-6 5-10 2 2 3 4 3 6 5-5 8-12 8-21z" fill="#ff5a1f"/><path d="M20 18c2 6 9 9 9 17a9.500 9.500 0 01-19 0c0-4 3-6 4-9 1 1 2 2 2 4 2-3 4-7 4-12z" fill="#ffb02e"/></svg><b data-k="minus"></b></span>'); },
    calm: function (p) { return '<span class="w"><strong data-k="name"></strong> <em' + (p.trialDays ? '' : ' class="plain"') + ' data-k="' + (p.trialDays ? 't:no_payment' : 'billed') + '"></em></span><span class="amount" data-k="' + (p.trialDays ? 'pay_now' : 'plain') + '"></span>' + (ownTag(p) || ''); },
    purple: function (p) { return '<span class="w"><strong data-k="' + (p.trialDays ? 'trial_label' : 'name') + '"></strong><small data-k="' + (p.trialDays ? 'price:trial_then' : 'billed') + '"></small></span><span class="amount" data-k="priced"></span>' + (ownTag(p) || tag()); },
    compact: function (p) { return RADIO + '<span class="w"><strong data-k="' + (p.trialDays ? 't:trial_on' : p.introPrice ? 'price' : 'priced') + '"></strong></span>' + (ownTag(p) || (p.trialDays ? tag('t:limited_time', 'trial', 'corner') : tag('save', 'save', 'corner'))); }
  };
  /** Every way to choose a plan. `plan_selector` in Remote Config swaps it: toggle, switch, list, cards, pills, social, calm, purple, compact. */
  blocks.plans = function (b) {
    var kind = opt('plan_selector', b.kind || 'toggle'), out = '';
    if (kind === 'toggle') return blocks.toggle(b) + (b.due === false ? '' : blocks.due(b));
    if (kind === 'switch') return '<div class="picker segments"' + css({ margin: b.margin }) + ' data-if="ready&two" data-list="segments"></div>' + (b.due === false ? '' : blocks.due(b));
    out = '<div class="picker ' + kind + '" role="radiogroup"' + css({ margin: b.margin, '--gap': b.gap, '--h': b.row }) + ' data-list="' + kind + '" data-order="' + (b.order || (kind === 'list' ? 'long' : '')) + '" data-max="' + (+opt('max_plans', b.max || 2)) + '"></div>';
    return b.with_toggle ? out + blocks.toggle(b.with_toggle) : out;
  };
  /** Due today / Due on ... `kind`: week, year, today. */
  blocks.due = function (b) {
    var a = b.due_kind || 'week';
    return '<div class="due' + (b.due_look ? ' ' + b.due_look : '') + '"' + css({ margin: b.due_margin }) + '><div class="d" data-if="!ready"><span class="w" data-k="price"></span></div>' +
      '<div class="d" data-if="ready"><span class="w" data-k="due_1:' + a + '" data-lines="1"></span><span class="tag" data-if="badge:' + a + '" data-k="due_1_badge:' + a + '"></span><span class="v" data-k="due_1_value:' + a + '"></span></div>' +
      '<div class="d second" data-if="ready"><span class="w" data-k="due_2:' + a + '" data-lines="1"></span><span class="v" data-k="due_2_value:' + a + '"></span></div></div>';
  };
  /** The three steps of a trial; without one, what is unlocked, billed and how to stop. */
  blocks.steps = function (b) {
    function step(i, icon, head, sub, rule) { return '<div class="s' + (i ? '' : ' first') + '" data-if="' + rule + '"><span class="i">' + ICON[icon] + '</span><span class="w"><strong data-k="' + head + '"></strong>' + (sub ? '<small data-k="' + sub + '"></small>' : '') + '</span></div>'; }
    texts.step_start = function (p) { return t('step_start_desc', p.trialEnds); };
    texts.step_billed = function (p) { return p.subscription ? t('step_billed_desc', p.introPrice ? cost(p) : priced(p)) : p.price; };
    var own = opt('benefits_no_trial');
    return '<div class="steps"' + css({ margin: b.margin }) + '>' + step(0, 'lock', 't:step_unlock', '', 'ready&trial') + step(1, 'bell', 't:step_remind', 't:step_remind_desc', 'ready&trial') + step(2, 'sparkle', 't:step_start', 'step_start', 'ready&trial') +
      (own ? map(own.slice(0, 3), function (f) { return '<div class="s plain" data-if="ready&!trial"><span class="i">' + icon(f.icon_url || f.icon || 'sparkle') + '</span><span class="w"><strong>' + esc(word(f)) + '</strong></span></div>'; })
        : step(0, 'lock', 't:step_now', '', 'ready&!trial') + step(1, 'card', 't:step_billed', 'step_billed', 'ready&!trial') + step(2, 'sparkle', 't:cancel', 't:step_cancel_desc', 'ready&!trial&subscription')) + '</div>';
  };
  blocks.today = function (b) { return '<div class="toggle"' + css({ margin: b.margin, height: b.height }) + ' data-if="ready"><span data-k="trial_or_cancel" data-lines="1"></span>' + ICON.tick + '</div>'; };
  blocks.premium_card = function (b) { return '<div class="card premium"' + css({ margin: b.margin }) + '><strong data-k="t:card_title"></strong><p data-k="t:card_body"></p></div>'; };

  /** `cta_height`, `cta_radius`, `cta_text_size`, `cta_animation`, `cta_all_caps`, `cta_arrow` (arrow, chevron, none), `cta_margin_top`. */
  blocks.cta = function (b) {
    var arrow = opt('cta_arrow', b.arrow || 'arrow'), move = opt('cta_animation', b.motion || 'board'), r = +opt('cta_radius', b.radius == null ? 36 : b.radius);
    return '<div class="fx fx-' + esc(move) + ' cta-box"' + css({ margin: b.margin, 'margin-top': +opt('cta_margin_top', b.gap == null ? 16 : b.gap), '--r': r }) + '><button class="cta' + (b.gradient ? ' grad' : '') + (b.lit || b.glow ? ' lit' : '') + '" data-action="buy"' +
      css({ height: +opt('cta_height', b.height || 72), 'border-radius': r, 'font-size': +opt('cta_text_size', b.size || 22), 'font-weight': b.weight || 700 }) + '><span data-k="' + (b.k || 'cta') + '" data-lines="1"></span>' + (arrow === 'none' ? '' : ICON[arrow] || ICON.arrow) + '</button></div>';
  };
  blocks.legal = function (b) {
    var u = opt('terms_url'), v = opt('privacy_url'), restore = yes(opt('show_restore', false, b));
    if (!u && !v && !restore) return '';
    return '<div class="legal' + (b.spread ? ' spread' : '') + '">' + (u ? '<a data-action="open:' + esc(u) + '" data-k="t:terms_link"></a>' : '') + (restore ? '<a data-action="restore" data-k="t:restore"></a>' : '') + (v ? '<a data-action="open:' + esc(v) + '" data-k="t:privacy"></a>' : '') + '</div>';
  };
  /** A clock that counts down and then starts again, stays or closes: `timer` "05:00" or "24:00:00", `timer_end` stay, restart, close, hide. */
  blocks.timer = function (b) {
    if (String(opt('timer', b.time || '05:00')) === '0') return '';
    var three = String(opt('timer', b.time || '05:00')).split(':').length > 2 || b.hours, unit = ['hours', 'minutes', 'seconds'];
    return '<div class="timer ' + (b.look || 'flip') + '"' + css({ margin: b.margin }) + ' dir="ltr" data-timer="' + esc(opt('timer', b.time || '05:00')) + '">' + map(three ? [0, 1, 2] : [1, 2], function (i) {
      return (i === (three ? 0 : 1) ? '' : '<i class="colon">:</i>') + '' + (b.digits ? '<span class="box"><span class="dd" data-u="' + i + '" data-d="0">0</span></span><span class="box"><span class="dd" data-u="' + i + '" data-d="1">0</span></span>' : '<span class="box"><span class="dd" data-u="' + i + '">00</span>' + (b.labels ? '<small data-k="t:' + unit[i] + '"></small>' : '') + '</span>');
    }) + '</div>';
  };
  /** Old price struck through, then the new one. */
  blocks.offer = function (b) { return '<div class="offer"' + css({ margin: b.margin }) + ' dir="ltr"><s data-if="ready&old" data-k="old"></s><b data-k="now" data-lines="1"></b><span data-if="ready" data-k="per"></span><span data-if="!ready" data-k="price"></span></div>'; };
  blocks.exit = function (b) { return b.opt && !yes(opt(b.opt)) ? '' : '<button class="tap-exit" data-action="' + esc(opt('exit_action', 'close')) + '" data-k="t:' + (b.key || 'tap_exit') + '"></button>'; };
  /** A plain button: [opt] is the setting that changes what it does. */
  blocks.button = function (b) { return '<button class="btn ' + (b.cls || '') + '" data-action="' + esc(b.opt ? opt(b.opt, b.action) : b.action) + '"><span data-k="t:' + b.key + '" data-lines="1"></span></button>'; };
  blocks.group = function (b) { return '<div class="' + (b.cls || 'group') + '"' + css(b.style) + '>' + build(b.blocks) + '</div>'; };

  function build(list) {
    return map(list, function (b) {
      if (!blocks[b.type]) return '';
      var html = blocks[b.type](Object.assign({}, b));
      return b.when && html ? '<div class="when" data-if="' + { trial: 'trial', no_trial: '!trial', plans: 'two', single_plan: '!two' }[b.when] + '">' + html + '</div>' : html;
    });
  }

  // ---- moving things

  function turn(box, kids, marks) {
    var now = 0, ms = +box.getAttribute('data-ms'), n = kids[0].length, still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, clock, x;
    if (n < 2) { box.classList.add('one'); return; }
    function go(i) {
      now = (i + n) % n;
      each(kids, function (set) { each(set, function (k, j) { k.classList[j === now ? 'add' : 'remove']('is-now'); }); });
      each(marks || [], function (m, j) { m.className = j < now ? 'was' : j === now ? 'is-now' : ''; });
      clearTimeout(clock);
      if (ms && !still) clock = setTimeout(function () { go(now + 1); }, ms);
    }
    box.style.setProperty('--ms', ms + 'ms');
    box.addEventListener('touchstart', function (e) { x = e.touches[0].clientX; clearTimeout(clock); box.classList.add('held'); }, { passive: true });
    box.addEventListener('touchend', function (e) {
      var d = e.changedTouches[0].clientX - x, back = document.documentElement.dir === 'rtl' ? d < -30 : d > 30;
      box.classList.remove('held');
      go(now + (back ? -1 : Math.abs(d) > 30 || e.target.closest('.pics') ? 1 : 0));
    });
    go(0);
  }
  function countdown(el) {
    var parts = el.getAttribute('data-timer').split(':').map(Number), full = parts.reduce(function (a, b) { return a * 60 + (b || 0); }, 0);
    var key = 'pw-timer-' + P.placement + '-' + full, end = 0, clock;
    // The same clock goes on when the page opens again; storage can be off.
    try { end = +localStorage.getItem(key) || 0; } catch (e) { /* keeps no clock */ }
    var now = Date.now();
    if (end < now || end > now + full * 1000) { end = now + full * 1000; try { localStorage.setItem(key, end); } catch (e) { /* same */ } }
    function tick() {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000)), three = !!el.querySelector('[data-u="0"]');
      var v = [Math.floor(left / 3600), three ? Math.floor(left / 60) % 60 : Math.floor(left / 60), left % 60];
      each(el.querySelectorAll('[data-u]'), function (d) {
        var s = ('0' + v[+d.getAttribute('data-u')]).slice(-2), one = d.getAttribute('data-d');
        if (one) s = s.charAt(+one);
        if (d.textContent !== s) { d.textContent = s; d.classList.remove('turn'); void d.offsetWidth; d.classList.add('turn'); }
      });
      if (left) return;
      clearInterval(clock);
      var then = opt('timer_end', 'stay');
      if (then === 'close') P.act('close');
      if (then === 'hide') el.hidden = true;
      if (then === 'restart') { end = Date.now() + full * 1000; clock = setInterval(tick, 1000); }
    }
    tick();
    clock = setInterval(tick, 1000);
  }
  function play(el) {
    if (!window.lottie) return;
    var a = window.lottie.loadAnimation({ container: el, path: el.getAttribute('data-lottie'), autoplay: false, loop: false });
    var ready = false;
    a.setSubframe(false);
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    a.addEventListener('DOMLoaded', function () { ready = true; if (still) a.goToAndStop(90, true); else if (seen.shown) run(); });
    P.on('shown', function () { if (!still && ready) run(); });
    /** Once, and again as far as frame 90, where every badge is in view; then it rests. */
    function run() { a.playSegments([[0, a.totalFrames], [0, Math.min(91, a.totalFrames)]], true); }
  }

  // ---- start

  window.Kit = function (d) {
    design = d;
    var words = window.KIT_STRINGS || {}, box = document.createElement('script'), style = document.createElement('style'), lang = P.lang, short = lang.split('-')[0], own = {}, k;
    // "pt-BR" reads "pt" when there is nothing closer.
    words[lang] = words[lang] || words[short] || {};
    if (d.texts) d.texts[lang] = d.texts[lang] || d.texts[short];
    own.en = Object.assign({}, words.en, (d.texts || {}).en);
    if (lang !== 'en') own[lang] = Object.assign({}, words[lang], (d.texts || {})[lang]);
    // The page's title is one key, whatever text a design starts with: Remote Config then changes `title` on every page.
    if (d.title_key) for (k in own) own[k].title = (words[k] || {})[d.title_key] || words.en[d.title_key];
    // Which built-in text a banner starts with; Remote Config picks another one with `title_key`, `body_key`, `cta_key`.
    for (var part in d.keys || {}) for (k in own) { var key = (P.vars || {})[part + '_key'] || d.keys[part]; own[k][part] = (words[k] || {})[key] || words.en[key] || ''; }
    box.type = 'application/json'; box.id = 'paywall-strings'; box.textContent = JSON.stringify(own);
    document.body.appendChild(box);
    style.textContent = colours() + (d.css || '');
    document.head.appendChild(style);
    // The page is built when paywall.js has read the texts and the plans.
    P.on('change', function () { if (!seen.built) { seen.built = true; start(d); } draw(); marks(); });
  };
  function start(d) {
    var end = opt('close_position', 'start') === 'end', bg = opt('background_image');
    var x = '<button class="x' + (end ? ' at-end' : opt('close_position') === 'start' ? ' at-start' : '') + (yes(opt('close_circle')) ? ' round' : '') + '" data-action="close" aria-label="Close"' + css({ '--x': opt('close_color'), '--x-circle': opt('close_circle_color'), '--x-size': opt('close_size'), '--x-top': opt('close_top'), '--x-side': opt('close_side') }) + '><svg viewBox="0 0 12 12"><path d="M1 1l10 10M11 1L1 11"/></svg></button>';
    var page = document.createElement('div');
    page.className = 'kit ' + (d.name || '') + (d.popup ? ' popup' : '');
    if (d.inline) page.innerHTML = build(opt('top', d.top));
    else if (d.popup) {
      page.innerHTML = '<div class="shade"></div><div class="pop ' + (d.popup === true ? '' : d.popup) + '">' + (d.x === false ? '' : x) + build(opt('top', d.top)) + build(opt('bottom', d.bottom || [])) + '</div>';
    } else {
      page.innerHTML = (bg ? '<div class="back">' + picture(bg, 'cover') + '<i' + css({ opacity: opt('background_scrim', 0.55) + '' }) + '></i></div>' : '') + '<div class="glow"></div>' + (d.x === false ? '' : x) +
        '<div class="main"><div class="scroll"><div class="body">' + build(opt('top', d.top)) + '</div></div><div class="foot' + (d.sheet ? ' sheet' : '') + '">' + build(opt('bottom', d.bottom || [])) + '</div></div>';
    }
    document.body.appendChild(page);
    if (yes(opt('full_screen_click'))) page.addEventListener('click', function (e) { if (!e.target.closest('[data-action],[data-pair]')) P.act('buy'); });

    each(page.querySelectorAll('.slider'), function (s) { turn(s, [s.querySelectorAll('.pic'), s.querySelectorAll('.name')], s.querySelectorAll('.marks i')); });
    each(page.querySelectorAll('.reviews'), function (s) { turn(s, [s.querySelectorAll('.review')]); });
    each(page.querySelectorAll('[data-lottie]'), play);
    P.on('shown', function () { seen.shown = true; each(page.querySelectorAll('[data-timer]'), countdown); shrink(); });
    P.on('resize', shrink);
    if (d.start) d.start(page, { opt: opt, t: t, off: off, each: each });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(shrink);
  }
  /** Other scripts add blocks here: season.js does. */
  window.Kit.blocks = blocks;
  window.Kit.icons = ICON;
  window.Kit.seal = seal;
})();
