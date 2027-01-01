/*
 * The page's side of the HTML Paywall SDK. In the app the SDK puts its own copy into every page; the
 * copy next to the pages only makes them work in a desktop browser, with sample prices.
 *
 * Old WebViews must be able to read this: plain ES5, no arrow functions, no "let".
 */
(function () {
  'use strict';
  if (window.Paywall) return;

  var native = window.PaywallNative;
  var boot = window.__PAYWALL__ || preview();
  var root = document.documentElement;
  var state = boot.state;
  var strings = {};
  var selected = null;
  var listeners = {};
  var closable = false;
  var drawn = false;
  var viewport;
  /** A banner or a card inside a screen of the app: as wide as its place, as tall as its content. */
  var inline = !!boot.inline;
  var scale = 1, tall = 0;

  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i], i); }
  function all(selector, from) { return (from || document).querySelectorAll(selector); }
  function send(message) { if (native) native.post(JSON.stringify(message)); else console.log('[paywall]', JSON.stringify(message)); }
  function emit(name, value) {
    each((listeners[name] || []).slice(), function (fn) {
      try { fn(value); } catch (e) { report(e); }
    });
  }
  send({ type: 'boot' });
  function report(e) { send({ type: 'error', error: String((e && e.stack) || e) }); }
  window.addEventListener('error', function (e) { if (e.message) report(e.message + ' (line ' + e.lineno + ')'); });
  window.addEventListener('unhandledrejection', function (e) { report(e.reason); });

  // ---- size: one canvas, scaled as a whole

  function fit() {
    var s = state.screen, d = boot.design;
    var k = Math.max(d.min, Math.min(d.max, inline ? s.w / d.w : Math.min(s.w / d.w, s.h / d.h)));
    if (native) scale = k;
    if (native) {
      if (!viewport) {
        viewport = document.createElement('meta');
        viewport.name = 'viewport';
        document.head.insertBefore(viewport, document.head.firstChild);
      }
      viewport.content = 'width=' + Math.round(s.w / k) + ',initial-scale=' + k + ',minimum-scale=' + k + ',maximum-scale=' + k + ',user-scalable=no';
    }
    each(['top', 'bottom', 'left', 'right'], function (side) {
      root.style.setProperty('--safe-' + side, (inline ? 0 : s[side] / k).toFixed(2) + 'px');
    });
    toggle('pw-wide', s.w > s.h);
  }

  /** The app gives an inline page exactly the height it needs. */
  function measure() {
    if (!inline || !drawn) return;
    var h = Math.ceil(root.getBoundingClientRect().height * scale);
    if (h !== tall) send({ type: 'size', height: tall = h });
  }

  // ---- words

  var RTL = /^(ar|fa|he|iw|ur|ps|sd|ug|yi|dv|ckb)\b/i;

  function readStrings() {
    var block = document.getElementById('paywall-strings');
    var page = {};
    if (block) try { page = JSON.parse(block.textContent); } catch (e) { report('paywall-strings: ' + e.message); }
    // English fills what a language leaves out; Remote Config's texts win over the page's.
    each([page.en, page[boot.lang], (boot.texts || {}).en && boot.lang === 'en' ? boot.texts.en : null, (boot.texts || {})[boot.lang]], function (set) {
      for (var key in set || {}) strings[key] = set[key];
    });
  }

  /** By its id, or by its place in Remote Config's list: `#1`, `#2`. A page that uses places fits any plans. */
  function plan(id) {
    for (var i = 0; i < state.plans.length; i++) if (state.plans[i].id === id) return state.plans[i];
    return /^#\d+$/.test(id) ? state.plans[id.slice(1) - 1] || null : null;
  }
  function isSelected(id) { var p = plan(id); return !!p && p.id === selected; }

  function path(from, name) {
    var parts = name.split('.');
    for (var i = 0; from != null && i < parts.length; i++) from = from[parts[i]];
    return from;
  }

  /** Looks [name] up in: the row, the row's plan (else the selected one), vars, data, the app. */
  function value(name, scope) {
    if (name.indexOf('t:') === 0) { var s = strings[name.slice(2)]; return s == null ? '' : s; }
    if (name.indexOf('plans.') === 0) { var dot = name.indexOf('.', 6); return path(plan(name.slice(6, dot)), name.slice(dot + 1)); }
    if (name === 'app') return boot.app;
    if (name === 'index') return scope.index;
    var places = [scope.item != null && typeof scope.item === 'object' ? scope.item : { item: scope.item }, { item: scope.item }, scope.plan, boot.vars, boot.data];
    for (var i = 0; i < places.length; i++) { var v = path(places[i], name); if (v != null) return v; }
    return null;
  }

  /** `{name}` anywhere, also inside another: `{t:per_{unit}}`. */
  function format(text, scope) {
    scope = scope || { plan: plan(selected) };
    for (var i = 0; i < 4 && /\{[^{}]+\}/.test(text); i++) {
      text = text.replace(/\{([^{}]+)\}/g, function (m, name) { var v = value(name, scope); return v == null ? '' : String(v); });
    }
    return text;
  }

  /** `trial`, `!trial`, `plan=weekly`, `has=weekly`, a state, or any name [value] knows; joined with `&`. */
  function test(rule, scope) {
    return rule.split('&').every(function (part) {
      part = part.trim();
      var not = part.charAt(0) === '!';
      if (not) part = part.slice(1);
      var p = scope.plan, yes;
      if (part.indexOf('plan=') === 0) yes = isSelected(part.slice(5));
      else if (part.indexOf('has=') === 0) yes = !!(plan(part.slice(4)) || {}).available;
      else if (part === 'trial') yes = !!(p && p.trialDays);
      else if (part === 'intro') yes = !!(p && p.introPrice);
      else if (part in flags()) yes = flags()[part];
      else yes = !!value(part, scope);
      return not ? !yes : yes;
    });
  }

  function flags() {
    var p = plan(selected), priced = !!(p && p.available);
    return {
      ready: priced,
      loading: !priced && state.prices === 'loading',
      failed: !priced && state.prices !== 'loading',
      offline: !!state.offline && !priced,
      buying: !!state.buying,
      dark: !!boot.dark,
      rtl: RTL.test(boot.lang),
      wide: state.screen.w > state.screen.h
    };
  }

  // ---- drawing

  function toggle(name, on) { if (on) root.classList.add(name); else root.classList.remove(name); }

  function scopeOf(el) {
    var row = el, scope = { plan: plan(selected) };
    for (; row && row !== document; row = row.parentNode) if (row._pw) { scope.item = row._pw.item; scope.index = row._pw.index; break; }
    var own = el.closest ? el.closest('[data-plan]') : null;
    if (own) scope.plan = plan(format(own.getAttribute('data-plan'), scope)) || scope.plan;
    return scope;
  }

  /** `<template data-each="plans">` or any list in Remote Config's `data`: one copy per entry. */
  function repeat() {
    each(all('template[data-each]'), function (t) {
      var name = t.getAttribute('data-each');
      var list = name === 'plans' ? state.plans.filter(function (p) { return p.available || state.prices === 'loading'; }) : path(boot.data, name) || path(boot.vars, name);
      if (!list) list = t.hasAttribute('data-default') ? JSON.parse(t.getAttribute('data-default')) : [];
      var key = JSON.stringify(list);
      if (t._key === key) return;
      t._key = key;
      each(t._copies || [], function (c) { c.parentNode.removeChild(c); });
      t._copies = [];
      each(list, function (item, index) {
        var copy = document.importNode(t.content, true);
        while (copy.firstChild) {
          var node = copy.removeChild(copy.firstChild);
          node._pw = { item: item, index: index };
          t.parentNode.insertBefore(node, t);
          t._copies.push(node);
        }
      });
    });
  }

  function set(el, attribute, v) { if (el.getAttribute(attribute) !== v) el.setAttribute(attribute, v); }

  function draw() {
    if (!plan(selected) || (!plan(selected).available && state.prices !== 'loading')) {
      var best = null;
      each(state.plans, function (p) { if (p.available && (!best || (p.isDefault && !best.isDefault))) best = p; });
      if (!best) each(state.plans, function (p) { if (!best || (p.isDefault && !best.isDefault)) best = p; });
      selected = best ? best.id : null;
    }
    var f = flags();
    for (var name in f) toggle('pw-' + name, f[name]);
    toggle('pw-trial', !!(plan(selected) || {}).trialDays);
    set(root, 'data-selected', selected || '');
    repeat();
    each(all('[data-t],[data-text]'), function (el) {
      var key = el.getAttribute('data-t');
      if (key !== null) key = format(key, scopeOf(el)); // keys can hold names too: data-t="per_{unit}"
      var text = key !== null ? strings[key] || '' : el.getAttribute('data-text');
      text = format(text, scopeOf(el));
      if (el.textContent !== text) el.textContent = text;
    });
    each(all('[data-src]'), function (el) {
      var src = format(el.getAttribute('data-src'), scopeOf(el));
      if (src) set(el, 'src', src);
    });
    each(all('[data-show]'), function (el) { el.hidden = !test(el.getAttribute('data-show'), scopeOf(el)); });
    each(all('[data-plan]'), function (el) {
      var on = isSelected(format(el.getAttribute('data-plan'), scopeOf(el)));
      if (on) el.classList.add('is-on'); else el.classList.remove('is-on');
      set(el, 'aria-checked', String(on));
      if (!el.hasAttribute('role')) set(el, 'role', 'radio');
    });
    each(all('[data-action]'), function (el) {
      var act = resolve(el);
      if (act.indexOf('switch:') === 0) {
        var on = isSelected(act.slice(7).split('|')[0]);
        if (on) el.classList.add('is-on'); else el.classList.remove('is-on');
        set(el, 'role', 'switch');
        set(el, 'aria-checked', String(on));
      }
      if (act === 'buy' && el.tagName === 'BUTTON') el.disabled = !f.ready || f.buying;
      if (el.tagName !== 'BUTTON' && el.tagName !== 'A' && el !== document.body && !el.hasAttribute('tabindex')) set(el, 'tabindex', '0');
    });
    shrink();
    if (drawn) emit('change', api);
    measure();
  }

  /** `data-fit="2"`: the text gets smaller, to 60% at most, until it fits two lines. */
  function shrink() {
    each(all('[data-fit]'), function (el) {
      var lines = +el.getAttribute('data-fit') || 1;
      el.style.fontSize = '';
      el.style.whiteSpace = lines === 1 ? 'nowrap' : '';
      if (!el.offsetWidth) return;
      var style = getComputedStyle(el);
      if (style.display === 'inline') el.style.display = 'inline-block'; // an inline box has no width to fit in
      var size = parseFloat(style.fontSize), ratio = (parseFloat(style.lineHeight) || size * 1.25) / size;
      var padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      for (var now = size; now > size * 0.6; now -= size * 0.04) {
        el.style.fontSize = now + 'px';
        el.style.lineHeight = ratio;
        if (el.scrollWidth <= el.clientWidth + 1 && el.clientHeight - padding <= now * ratio * lines + 2) break;
      }
    });
  }

  // ---- buttons

  function resolve(el) {
    var name = format(el.getAttribute('data-action'), scopeOf(el));
    return boot.actions[name] || name;
  }

  function select(id, how) {
    var p = plan(id);
    if (!p || p.id === selected || state.buying) return;
    selected = p.id;
    draw();
    send({ type: 'plan', plan: p.id, how: how || 'select' });
  }

  /** What `data-action` does; scripts can call it too. */
  function act(action) {
    var verb = action.split(':')[0], rest = action.slice(verb.length + 1);
    if (verb === 'select') return select(rest);
    if (verb === 'switch') { var two = rest.split('|'); return select(isSelected(two[0]) ? two[1] : two[0], 'switch'); }
    if (verb === 'event') return emit(rest, api);
    if (verb === 'close' && !closable && !window.Paywall._force) return;
    if (verb === 'buy' && (state.buying || !flags().ready) && !rest) { if (!flags().ready) send({ type: 'action', action: 'retry' }); return; }
    if (verb === 'buy' && plan(rest)) action = 'buy:' + plan(rest).id;
    send({ type: 'action', action: action, plan: selected });
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el || el.disabled) return;
    e.preventDefault();
    act(resolve(el));
  });
  document.addEventListener('keydown', function (e) {
    var el = document.activeElement;
    if ((e.key === 'Enter' || e.key === ' ') && el && el.tagName !== 'BUTTON' && el.tagName !== 'A' && el.hasAttribute('data-action')) { e.preventDefault(); el.click(); }
  });
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  // ---- a way out, always

  function closeVisible() {
    var found = false;
    each(all('[data-action]'), function (el) {
      if (found) return;
      var a = resolve(el);
      if (a !== 'close' && a.indexOf('page:') !== 0) return;
      var r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      for (var up = el; up && up !== document; up = up.parentNode) if (+getComputedStyle(up).opacity < 0.15) return;
      var top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      found = !!top && (top === el || el.contains(top));
    });
    return found;
  }
  /** "No" only after a few looks: a slow phone may still be fading the button in. */
  function checkClose(looks) {
    if (!closable || inline) return;
    var visible = closeVisible();
    if (visible || !(looks > 0)) send({ type: 'close_visible', visible: visible });
    else setTimeout(function () { checkClose(looks - 1); }, 700);
  }

  function onShown() {
    toggle('pw-shown', true);
    emit('shown', api);
    setTimeout(function () {
      closable = true;
      toggle('pw-can-close', true);
      emit('closable', api);
      setTimeout(function () { checkClose(2); }, 700); // after a fade-in
    }, state.closeDelay || 0);
  }

  // ---- what the SDK calls

  function onState(next) {
    var before = state;
    state = next;
    if (JSON.stringify(before.screen) !== JSON.stringify(next.screen)) {
      fit();
      setTimeout(function () { shrink(); checkClose(2); emit('resize', api); measure(); }, inline ? 60 : 250);
    }
    if (!drawn) return;
    draw();
    if (next.shown && !before.shown) onShown();
    if (next.result) emit('result', next.result);
  }

  var api = window.Paywall = {
    /** `shown`, `change`, `closable`, `resize`, `result` (purchased, pending, cancelled, failed, ...). */
    on: function (name, fn) { (listeners[name] = listeners[name] || []).push(fn); if (name === 'shown' && state.shown && drawn) fn(api); },
    act: act,
    select: select,
    t: function (key) { return format(strings[key] || ''); },
    format: function (text) { return format(text); },
    track: function (name, params) { send({ type: 'track', name: name, params: params || {} }); },
    actions: boot.actions || {}, placement: boot.placement, lang: boot.lang, vars: boot.vars, data: boot.data, dark: boot.dark,
    _state: onState
  };
  Object.defineProperty(api, 'plan', { get: function () { return plan(selected); } });
  Object.defineProperty(api, 'plans', { get: function () { return state.plans; } });
  Object.defineProperty(api, 'state', { get: function () { return flags(); } });

  // ---- start

  root.lang = boot.lang;
  root.dir = RTL.test(boot.lang) ? 'rtl' : 'ltr';
  for (var name in boot.vars) if (/^#|^\d|^rgb|^hsl/.test(String(boot.vars[name]))) root.style.setProperty('--' + name, boot.vars[name]);
  toggle('pw-dark', boot.dark);
  toggle('pw-inline', inline);
  fit();

  var css = document.createElement('style');
  css.textContent =
    'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    '*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}' +
    'body{margin:0;-webkit-user-select:none;user-select:none;overscroll-behavior:none}' +
    '[hidden]{display:none!important}' +
    'html.pw-inline,html.pw-inline body{height:auto;min-height:0;overflow:hidden;background:transparent!important}' +
    'html.pw-inline body{display:flow-root}' + // margins count in the height
    '[data-fit]{min-width:0;max-width:100%}' + // or a flex row grows instead of the text shrinking
    'button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}' +
    // Nothing moves before anyone can see it.
    'html:not(.pw-shown) *,html:not(.pw-shown) *::before,html:not(.pw-shown) *::after{animation-play-state:paused!important}' +
    'html:not(.pw-can-close) [data-action="close"]{visibility:hidden;pointer-events:none}';
  document.head.insertBefore(css, document.head.firstChild);

  function luminance(color) {
    var c = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/.exec(color);
    return !c || c[4] === '0' ? null : (0.299 * c[1] + 0.587 * c[2] + 0.114 * c[3]) / 255;
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      readStrings();
      draw();
      drawn = true;
      emit('change', api);
    } catch (e) { report(e); return; } // no "ready": the SDK shows something that works
    send({ type: 'hello' });
    var said = false;
    function ready() {
      if (said) return;
      said = true;
      shrink(); // with the real fonts
      measure();
      if (inline && window.ResizeObserver) new ResizeObserver(measure).observe(root);
      var light = luminance(getComputedStyle(document.body).backgroundColor);
      if (light === null) light = luminance(getComputedStyle(root).backgroundColor);
      send({ type: 'ready', dark: light === null ? !!boot.dark : light < 0.5 });
      if (!native) onState(Object.assign({}, state, { shown: true }));
    }
    /** The pictures the user sees first, ready to be drawn; those further down come when they come. */
    function pictures() {
      return Promise.all([].filter.call(document.images, function (i) {
        return i.getClientRects().length && i.getBoundingClientRect().top < innerHeight;
      }).map(function (i) {
        return i.decode ? i.decode().catch(function () {}) : i.complete || new Promise(function (done) { i.onload = i.onerror = done; });
      }));
    }
    Promise.all([document.fonts && document.fonts.ready, pictures()]).then(ready);
    setTimeout(ready, 600);
  });

  // ---- a desktop browser: ?lang=ar&theme=dark&trial=0&intro=1&once=1&plans=1&state=loading|failed|offline&close=3000&vars={...}&data={...}&texts={...}

  function preview() {
    var q = {};
    each(location.search.slice(1).split('&'), function (p) { var kv = p.split('='); q[kv[0]] = decodeURIComponent(kv[1] || ''); });
    var config = {};
    var block = document.querySelector('script[src$="paywall.js"]');
    try { config = JSON.parse((block && block.getAttribute('data-preview')) || '{}'); } catch (e) { console.error(e); }
    for (var k in config.query) if (q[k] == null) q[k] = config.query[k];
    // The guide passes Remote Config's JSON in the address: vars, data, texts and actions.
    ['vars', 'data', 'texts', 'actions'].forEach(function (k) { if (q[k]) try { config[k] = Object.assign({}, config[k], JSON.parse(q[k])); } catch (e) { console.error(e); } });
    var meta = {};
    each(((document.querySelector('meta[name=paywall]') || {}).content || '').split(','), function (p) { var kv = p.split('='); meta[kv[0].trim()] = (kv[1] || '').trim(); });
    if (q.theme) meta.theme = q.theme;
    var ids = (config.plans || ['weekly', 'annual']).concat('monthly');
    function sample(id, unit, price, perDay, perWeek, trial, save) {
      var p = { id: id, available: true, subscription: true, isDefault: id === ids[0], price: 'Rs ' + price, zero: 'Rs 0.00', unit: unit, count: 1, periodText: '1 ' + unit, perDay: 'Rs ' + perDay, perWeek: 'Rs ' + perWeek, save: save };
      if (+q.intro) { p.introPrice = 'Rs 50.00'; p.introUnit = unit; p.introText = '1 ' + unit; p.introCycles = 2; p.introTotal = '2 ' + unit + 's'; p.introSave = 50; }
      if (+q.once && p.isDefault) { p.subscription = false; ['unit', 'count', 'periodText', 'perDay', 'perWeek'].forEach(function (k) { delete p[k]; }); trial = false; }
      if (trial) { p.trialDays = 3; p.trialText = '3 days'; p.trialEnds = new Date(Date.now() + 3 * 864e5).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' }); }
      return p;
    }
    return {
      api: 1, placement: 'preview', lang: q.lang || 'en', dark: meta.theme === 'dark', inline: /^(inline|floating)$/.test(meta.style), app: 'PDF Reader',
      design: { w: +meta.width || 360, h: +meta.height || 640, min: 0.85, max: 1.6 }, actions: config.actions || {}, texts: config.texts || {}, vars: config.vars || {}, data: config.data || {},
      state: {
        plans: /loading|failed|offline/.test(q.state) ? ids.slice(0, +q.plans || 2).map(function (id, i) { return { id: id, isDefault: !i }; }) : [sample(ids[0], 'week', '1,200.00', '171.43', '1,200.00', q.trial !== '0', 0), sample(ids[1], 'year', '9,900.00', '27.12', '189.86', false, 84), sample(ids[2], 'month', '2,900.00', '96.67', '676.67', false, 43)].slice(0, +q.plans || 2),
        prices: q.state === 'failed' || q.state === 'offline' ? 'failed' : q.state === 'loading' ? 'loading' : 'ready', offline: q.state === 'offline', buying: false, shown: false, closeDelay: +q.close || 0,
        screen: { w: innerWidth, h: innerHeight, top: 24, bottom: 16, left: 0, right: 0 }
      }
    };
  }
})();
