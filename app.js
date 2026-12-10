(() => {
  'use strict';

  // ---------- Dates ----------
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const dayOnly = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d, n) => { const x = dayOnly(d); x.setDate(x.getDate() + n); return x; };
  const sundayOf = (d) => addDays(d, -d.getDay());
  const weekOf = (sunday) => Array.from({ length: 7 }, (_, i) => addDays(sunday, i));
  const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const clock = (d) => { let h = d.getHours(); const m = d.getMinutes(); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + (m ? ':' + pad(m) : '') + ' ' + ap; };
  const dur = (mins) => { mins = Math.round(mins); if (mins < 60) return mins + (mins === 1 ? ' minute' : ' minutes'); const h = Math.floor(mins / 60), m = mins % 60; return h + ' hr' + (m ? ' ' + m + ' min' : ''); };

  // ---------- The rotation ----------
  const WEEKS = window.WEEKS;
  const CYCLE_START = new Date(...window.CYCLE_START);
  const rotation = (d) => {
    const days = Math.round((dayOnly(d) - CYCLE_START) / 86400000);
    return { wi: ((Math.floor(days / 7) % WEEKS.length) + WEEKS.length) % WEEKS.length, di: d.getDay() };
  };

  // Turn each night of the rotation into a recipe the app can cook from.
  const parseMins = (t) => { const h = /(\d+)\s*hr/.exec(t), m = /(\d+)\s*min/.exec(t); const total = (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); return total || 30; };
  const RX_OVEN = /(?:heat the oven to|oven to|bake at)\s*(\d+°C)/i;
  const RX_GRILL = /(?:heat the grill|turn the oven grill to high|grill)/i;
  const RX_BOIL = /\bboil\b/i;
  function stepTimer(text) {
    if (/minutes? to \d+ hours?/i.test(text)) return null; // marinating windows aren't timers
    const m = /(\d+)(?:\s*[–-]\s*(\d+))?\s*minutes?/i.exec(text);
    if (!m) return null;
    const lo = +m[1], hi = m[2] ? +m[2] : 0;
    return { secs: lo * 60, label: hi ? `Check at ${lo} min (recipe says ${lo}–${hi})` : `${lo} minutes` };
  }
  function doNow(steps, idx) {
    const next = steps[idx + 1]; if (!next) return '';
    const before = steps.slice(0, idx + 1).join(' ');
    const oven = RX_OVEN.exec(next);
    if (oven && !/oven/i.test(before)) return `Turn the oven to ${oven[1]} now so it’s hot for the next step.`;
    if (RX_GRILL.test(next) && /grill/i.test(next) && !/grill/i.test(before)) return 'Turn the grill on now so it’s hot for the next step.';
    if (RX_BOIL.test(next) && !RX_BOIL.test(before)) return 'Put a pot of water on to boil now.';
    return '';
  }
  const RECIPES = [], byId = {};
  WEEKS.forEach((w, wi) => w.days.forEach((d, di) => {
    if (d.eatout) return;
    const r = {
      id: `w${wi + 1}-${d.day.toLowerCase()}`, wi, di, name: d.meal, time: d.time, mins: parseMins(d.time),
      serves: d.serves, source: d.source || '', tip: d.tip || '', ingredients: d.ingredients || [],
      steps: (d.method || []).map((text, i, all) => ({ text, timer: stepTimer(text), heads: doNow(all, i) }))
    };
    RECIPES.push(r); byId[r.id] = r;
  }));
  const defaultFor = (d) => { const { wi, di } = rotation(d), day = WEEKS[wi].days[di]; return day.eatout ? 'eatout' : `w${wi + 1}-${day.day.toLowerCase()}`; };

  // Timed reminders written into each week's prep list, like "Friday morning: move the bolognese…".
  const RX_REMIND = /^(?:Optional,\s*)?(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday) (night|morning)(?:\s*\(optional\))?:\s*(.+)$/i;
  function remindersFor(d) {
    const { wi } = rotation(d);
    return WEEKS[wi].prep.map((line, i) => ({ m: RX_REMIND.exec(line), i })).filter((x) => x.m && x.m[1] === DAY_LONG[d.getDay()])
      .map((x) => ({ key: `w${wi + 1}-p${x.i}`, when: x.m[2].toLowerCase() === 'morning' ? 'This morning' : 'Tonight', text: x.m[3].charAt(0).toUpperCase() + x.m[3].slice(1) }));
  }

  // ---------- State ----------
  const KEY = 'tonight-v2';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const state = Object.assign({ plan: {}, ticks: {}, nudgesDone: {}, dinnerTime: '19:00', awake: true, cook: null }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } };
  let weekOffset = 0;
  let listWeek = null; // week shown on Prep and Shop (null = the one you're shopping/prepping for)
  let sheet = null;
  const dinnerAt = (d) => { const [h, m] = state.dinnerTime.split(':').map(Number); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m); };
  const planned = (d) => (iso(d) in state.plan ? state.plan[iso(d)] : defaultFor(d));
  const isChanged = (d) => iso(d) in state.plan && state.plan[iso(d)] !== defaultFor(d);
  const mealName = (id) => id === 'leftovers' ? 'Leftovers' : id === 'eatout' ? 'Eat out' : id && byId[id] ? byId[id].name : 'Nothing planned';
  // Prep and shopping are for the week starting on the coming Sunday (today, if it's Sunday).
  const upcomingWeek = () => { const now = new Date(); return rotation(now.getDay() === 0 ? now : addDays(sundayOf(now), 7)).wi; };

  // ---------- Helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const view = document.getElementById('view');
  const tabs = document.getElementById('tabs');
  const toast = (msg) => { const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };
  const icon = {
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    bell: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 004 0"/></svg>',
    knife: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M3 21l9-9M14 3l7 7-6 2-3-3z"/></svg>',
    snow: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="flex:none"><path d="M12 2v20M4 6l16 12M20 6L4 18"/></svg>',
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    fwd: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    arrow: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B8C4BD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:1px"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    tick: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
    phone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="11" r="2.5"/><path d="M12 6v1M12 15v1M7.5 11h1M15.5 11h1"/></svg>'
  };
  function ingredientsHtml(list) {
    return list.map((x) => typeof x === 'object' ? `<li class="ing-h">${esc(x.h)}</li>` : `<li>${esc(x)}</li>`).join('');
  }
  const sourceLink = (r) => r.source ? `<a class="chip link" href="${esc(r.source)}" target="_blank" rel="noopener">Original recipe ↗</a>` : '';

  // ---------- Today ----------
  function timelineSvg(r, now) {
    const eat = dinnerAt(now), start = new Date(eat - r.mins * 60000);
    const lead = Math.max(30, Math.min(r.mins * 0.8, 120));
    const t0 = start - lead * 60000, t1 = +eat + 20 * 60000, W = 342, base = 100;
    const x = (t) => Math.max(0, Math.min(W, ((t - t0) / (t1 - t0)) * W));
    const xs = x(start), xe = x(eat), span = xe - xs;
    const at = (f) => (xs + span * f).toFixed(1);
    const curve = `M0,${base} L${xs.toFixed(1)},${base} C${at(0.15)},${base} ${at(0.22)},30 ${at(0.35)},30 C${at(0.5)},30 ${at(0.52)},62 ${at(0.65)},62 C${at(0.75)},62 ${at(0.78)},46 ${at(0.85)},46 C${at(0.93)},46 ${at(0.95)},${base} ${xe.toFixed(1)},${base} L${W},${base}`;
    let labels = '';
    const firstHour = new Date(t0); firstHour.setMinutes(0, 0, 0); if (firstHour < t0) firstHour.setHours(firstHour.getHours() + 1);
    const hours = []; for (let h = new Date(firstHour); h <= t1; h.setHours(h.getHours() + 1)) hours.push(new Date(h));
    const step = Math.ceil(hours.length / 4);
    hours.forEach((h, i) => { if (i % step === 0) labels += `<text x="${Math.min(x(h), W - 30).toFixed(1)}" y="124" font-size="11" fill="#56615B" font-family="Inter, sans-serif">${clock(h).replace(':00', '')}</text>`; });
    const xn = x(now), nowIn = now >= t0 && now <= t1;
    const nowMark = nowIn ? `<line x1="${xn}" y1="12" x2="${xn}" y2="104" stroke="#1D2B24" stroke-width="1.5"/><circle cx="${xn}" cy="${base}" r="5" fill="#1D2B24"/><text x="${Math.min(xn + 6, W - 30)}" y="22" font-size="12" font-weight="600" fill="#1D2B24" font-family="Inter, sans-serif">Now</text>` : '';
    return `<svg viewBox="0 0 ${W} 130" width="100%" role="img" aria-label="${esc(`Start cooking at ${clock(start)}, eat at ${clock(eat)}`)}" style="display:block;margin-top:4px">
      <path d="${curve} L${W},104 L0,104 Z" fill="#F6D9CF"/><path d="${curve}" fill="none" stroke="#C2441F" stroke-width="2.5"/>
      <line x1="${xs}" y1="12" x2="${xs}" y2="104" stroke="#C2441F" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text x="${Math.max(0, xs - 38)}" y="22" font-size="12" font-weight="600" fill="#C2441F" font-family="Inter, sans-serif">Start</text>
      <line x1="${xe}" y1="12" x2="${xe}" y2="104" stroke="#1D2B24" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text x="${Math.min(xe + 6, W - 26)}" y="22" font-size="12" font-weight="600" fill="#1D2B24" font-family="Inter, sans-serif">Eat</text>${nowMark}${labels}</svg>`;
  }

  function weekStrip(now) {
    const todayIso = iso(now);
    return weekOf(sundayOf(now)).map((d) => {
      const id = planned(d), di = iso(d);
      const cls = di === todayIso ? 'today' : !id ? 'empty' : di < todayIso ? 'past' : '';
      const dot = !id || id === 'eatout' ? 'transparent' : di === todayIso ? '#fff' : di < todayIso ? '#9AA59F' : '#C2441F';
      return `<a href="#week" class="${cls}" aria-label="${DAY[d.getDay()]} ${d.getDate()}: ${esc(mealName(id))}"><span class="d">${DAY[d.getDay()]}</span><span class="n">${d.getDate()}</span><span class="dot" style="background:${dot}"></span></a>`;
    }).join('');
  }

  function renderToday() {
    const now = new Date(), todayIso = iso(now), id = planned(now), r = byId[id], { wi } = rotation(now);
    const nudges = remindersFor(now).filter((n) => !state.nudgesDone[todayIso + ':' + n.key]);
    const isSunday = now.getDay() === 0;
    let body = '';
    if (r) {
      const eat = dinnerAt(now), start = new Date(eat - r.mins * 60000);
      let title, sub;
      if (now < start) { title = 'Start cooking by ' + clock(start); sub = 'You have ' + dur((start - now) / 60000) + ' until you need to start. Dinner at ' + clock(eat) + '.'; }
      else if (now < eat) { title = 'Time to cook'; sub = 'Dinner at ' + clock(eat) + '. Tap Start cooking when you’re ready.'; }
      else { title = 'Dinner time has passed'; sub = 'Change your dinner time with the settings button if it’s later tonight.'; }
      body = `<div style="display:flex;flex-direction:column;gap:6px">
          <p class="eyebrow">Tonight · Week ${wi + 1} · ${esc(WEEKS[wi].theme)}</p><h1>${esc(r.name)}</h1>
          <div class="chips" style="margin-top:4px"><span class="chip">${esc(r.time)}</span><span class="chip">Serves ${esc(r.serves)}</span>${sourceLink(r)}</div>
          ${r.tip ? `<p class="small muted" style="margin:4px 0 0">${esc(r.tip)}</p>` : ''}</div>
        <section class="card" aria-label="Prep timeline" style="display:flex;flex-direction:column;gap:6px">
          <p class="timeline-title">${esc(title)}</p><p class="small muted" style="margin:0">${esc(sub)}</p>${timelineSvg(r, now)}</section>`;
    } else if (id === 'eatout') {
      body = `<div style="display:flex;flex-direction:column;gap:6px"><p class="eyebrow">Tonight · Week ${wi + 1}</p><h1>Eat out</h1></div>
        <section class="card"><p class="timeline-title">Night off</p><p class="small muted" style="margin:4px 0 0">No cooking tonight. Enjoy it.</p></section>`;
    } else if (id === 'leftovers') {
      body = `<div style="display:flex;flex-direction:column;gap:6px"><p class="eyebrow">Tonight</p><h1>Leftovers night</h1></div>
        <section class="card"><p class="timeline-title">No cooking tonight</p><p class="small muted" style="margin:4px 0 0">Reheat what’s in the fridge. Dinner at ${clock(dinnerAt(now))}.</p></section>`;
    } else {
      body = `<div style="display:flex;flex-direction:column;gap:6px"><p class="eyebrow">Tonight</p><h1>Nothing planned yet</h1></div>
        <button class="btn" data-action="pick" data-iso="${todayIso}">Pick tonight’s dinner</button>`;
    }
    const nudgeHtml = nudges.map((n) => `<div class="nudge">${icon.bell}<p><strong>${n.when}:</strong> ${esc(n.text)}</p><button class="btn dark small" data-action="nudge-done" data-key="${n.key}">Done</button></div>`).join('')
      + (isSunday ? `<a class="nudge" href="#prep" style="text-decoration:none">${icon.knife}<p><strong>Sunday prep for Week ${wi + 1}.</strong> ${esc(WEEKS[wi].prepIntro.split('.')[0])}.</p></a>` : '');
    view.innerHTML = `<div class="row between" style="min-height:44px">
        <p class="small muted" style="margin:0;font-weight:500">${DAY_LONG[now.getDay()]} ${now.getDate()} ${MON[now.getMonth()]} · ${clock(now)}</p>
        <button class="iconbtn" data-action="time" aria-label="Dinner time settings">${icon.gear}</button></div>
      ${body}${nudgeHtml}
      ${r ? `<details class="card ingredients"><summary>Ingredients</summary><ul>${ingredientsHtml(r.ingredients)}</ul></details>` : ''}
      <div style="display:flex;flex-direction:column;gap:8px">
        <div class="row between"><h2>This week</h2><a href="#week" class="small" style="font-weight:600;color:var(--accent)">See plan</a></div>
        <div class="strip">${weekStrip(now)}</div></div>
      ${r ? `<a class="btn" href="#cook/${r.id}">Start cooking</a>` : ''}`;
  }

  // ---------- Week ----------
  function renderWeek() {
    const now = new Date(), todayIso = iso(now), sunday = addDays(sundayOf(now), weekOffset * 7), days = weekOf(sunday), { wi } = rotation(sunday);
    const range = `${sunday.getDate()}${sunday.getMonth() !== days[6].getMonth() ? ' ' + MON[sunday.getMonth()] : ''}–${days[6].getDate()} ${MON[days[6].getMonth()]}`;
    const when = weekOffset === 0 ? 'This week' : weekOffset === 1 ? 'Next week' : weekOffset === -1 ? 'Last week' : '';
    const changed = days.some(isChanged);
    view.innerHTML = `
      <div class="row between" style="padding-top:8px;align-items:flex-start">
        <div><p class="eyebrow">${when ? when + ' · ' : ''}${range}</p><h1>Week ${wi + 1}</h1><p class="small muted" style="margin:4px 0 0">${esc(WEEKS[wi].theme)}</p></div>
        <div class="row" style="gap:0"><button class="iconbtn" data-action="wk" data-d="-1" aria-label="Previous week">${icon.back}</button><button class="iconbtn" data-action="wk" data-d="1" aria-label="Next week">${icon.fwd}</button></div>
      </div>
      <ul class="days">${days.map((d) => {
        const di = iso(d), id = planned(d), r = byId[id];
        const cls = di === todayIso ? 'today' : !id ? 'empty' : di < todayIso ? 'past' : id === 'leftovers' || id === 'eatout' ? 'leftovers' : '';
        const meta = !id ? 'Tap to choose' : id === 'eatout' ? 'Night off' : id === 'leftovers' ? 'No cooking' : r.time + ' · serves ' + r.serves;
        const tag = di === todayIso && id ? '<span class="tag tonight">Tonight</span>' : isChanged(d) ? '<span class="tag new">Changed</span>' : '';
        return `<li><button class="day ${cls}" data-action="pick" data-iso="${di}"><span class="date"><span>${DAY[d.getDay()]}</span><span>${d.getDate()}</span></span><span class="what"><span class="meal">${esc(mealName(id))}</span><span class="meta">${esc(meta)}</span></span>${tag}</button></li>`;
      }).join('')}</ul>
      ${changed ? '<button class="btn ghost small" data-action="reset-week" style="align-self:center">Put this week back to the rotation</button>' : ''}
      <p class="small muted" style="text-align:center;margin:0">Tap a night to swap its dinner. The 3-week rotation repeats from 29 Nov.</p>`;
  }

  // ---------- Prep ----------
  function weekChips(selected) {
    return `<div class="chips" role="group" aria-label="Choose a week">${WEEKS.map((w, i) => `<button class="pill" aria-pressed="${i === selected}" data-action="listweek" data-w="${i}">${esc(w.label)}</button>`).join('')}</div>`;
  }
  const checkItem = (key, text, extra = '') => {
    const on = !!state.ticks[key];
    return `<button class="item" aria-pressed="${on}" data-action="tick" data-key="${esc(key)}"><span class="box">${on ? icon.tick : ''}</span><span style="flex:1;min-width:0"><span class="nm">${esc(text)}</span>${extra}</span></button>`;
  };
  function renderPrep() {
    const w = listWeek ?? upcomingWeek(), W = WEEKS[w];
    const keys = W.prep.map((_, i) => `prep-w${w + 1}-${i}`), done = keys.filter((k) => state.ticks[k]).length;
    view.innerHTML = `
      <div style="padding-top:8px"><p class="eyebrow">${w === upcomingWeek() ? 'Coming up' : 'Prep'}</p><h1>${esc(W.prepTitle)}</h1><p class="small muted" style="margin:6px 0 0">${esc(W.prepIntro)}</p></div>
      ${weekChips(w)}
      <div class="row between"><h2>${done} of ${keys.length} done</h2>${done ? `<button class="linkbtn" data-action="clear-ticks" data-prefix="prep-w${w + 1}-">Clear</button>` : ''}</div>
      <div class="card" style="padding:4px 16px">${W.prep.map((step, i) => checkItem(keys[i], step)).join('')}</div>
      <h2 style="margin-top:6px">Freezer</h2>
      ${window.FREEZER.map((f) => `<div class="nudge" style="align-items:flex-start">${icon.snow}<p><strong>${esc(f.what)}</strong><br>Made in ${esc(f.made)}, for ${esc(f.use)}. ${esc(f.thaw)}</p></div>`).join('')}`;
  }

  // ---------- Shop ----------
  function renderShop() {
    const w = listWeek ?? upcomingWeek(), W = WEEKS[w];
    const all = []; W.shop.forEach((g, gi) => g.items.forEach((item, ii) => all.push({ key: `shop-w${w + 1}-${gi}-${ii}`, item })));
    const done = all.filter((x) => state.ticks[x.key]).length;
    const row = (key, item) => {
      const parts = item.split(' — ');
      const name = parts[0], qty = parts.slice(1).join(' — ');
      return checkItem(key, name, qty ? `<span class="for">${esc(qty)}</span>` : '');
    };
    view.innerHTML = `
      <div style="padding-top:8px"><p class="eyebrow">${w === upcomingWeek() ? 'Next shop' : 'Shopping list'}</p><h1>${esc(W.label)} · ${esc(W.theme)}</h1><p class="small muted" style="margin:4px 0 0">${all.length - done} of ${all.length} left to buy</p></div>
      ${weekChips(w)}
      <div class="bar" role="progressbar" aria-label="Shopping progress" aria-valuemin="0" aria-valuemax="${all.length}" aria-valuenow="${done}"><div style="width:${Math.round(done / all.length * 100)}%"></div></div>
      ${W.shop.map((g, gi) => `<section class="group"><h2>${esc(g.group)}</h2>${g.items.map((item, ii) => row(`shop-w${w + 1}-${gi}-${ii}`, item)).join('')}</section>`).join('')}
      <div class="row" style="gap:8px;margin-top:6px"><button class="btn small" style="flex:1;background:#d9232e" data-action="send" data-store="Coles">Copy for Coles</button><button class="btn small" style="flex:1;background:#125430" data-action="send" data-store="Woolworths">Copy for Woolworths</button></div>
      <p class="small muted" style="margin:0;text-align:center">Copies everything you haven’t ticked.</p>
      ${done ? `<button class="btn ghost small" data-action="clear-ticks" data-prefix="shop-w${w + 1}-" style="align-self:center">Clear ticked items</button>` : ''}`;
  }

  function sendToStore(store) {
    const w = listWeek ?? upcomingWeek(), items = [];
    WEEKS[w].shop.forEach((g, gi) => g.items.forEach((item, ii) => { if (!state.ticks[`shop-w${w + 1}-${gi}-${ii}`]) items.push(item); }));
    if (!items.length) { toast('Everything is ticked off'); return; }
    const text = `Add these to my ${store} list:\n` + items.map((i) => '- ' + i).join('\n');
    const done = () => toast(`Copied ${items.length} items for ${store}`);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text) ? done() : toast('Couldn’t copy the list'));
    else (fallbackCopy(text) ? done() : toast('Couldn’t copy the list'));
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); return ok;
  }

  // ---------- Cook ----------
  let timer = null, tickHandle = null, wakeLock = null;
  async function setWake(on) {
    if (!('wakeLock' in navigator)) return false;
    try {
      if (on && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
      if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
      return true;
    } catch (e) { return false; }
  }
  const isCooking = () => location.hash.startsWith('#cook');
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && isCooking() && state.awake) setWake(true); });
  const fmt = (s) => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? h + ':' + pad(m) + ':' + pad(x) : m + ':' + pad(x); };
  function beep() {
    try {
      const C = window.AudioContext || window.webkitAudioContext; const ctx = new C();
      [0, 0.35, 0.7].forEach((t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; g.gain.value = 0.2; o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.2); });
    } catch (e) { /* no audio */ }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
  }
  const stopTick = () => { if (tickHandle) { clearInterval(tickHandle); tickHandle = null; } };
  function updateTimerDom() {
    if (!timer) return;
    const rem = timer.running ? (timer.endAt - Date.now()) / 1000 : timer.remaining;
    const txt = document.getElementById('tTxt'), ring = document.getElementById('tRing'), btn = document.getElementById('tBtn');
    if (txt) txt.textContent = fmt(rem);
    if (ring) ring.setAttribute('stroke-dashoffset', (264 * (1 - Math.max(0, rem) / timer.total)).toFixed(1));
    if (btn) btn.textContent = timer.running ? 'Pause' : rem <= 0 ? 'Restart' : rem < timer.total ? 'Resume' : 'Start timer';
    if (timer.running && rem <= 0) { timer.running = false; timer.remaining = 0; stopTick(); beep(); toast('Timer done'); updateTimerDom(); }
  }
  function cookRecipe() { const m = location.hash.match(/^#cook\/([\w-]+)/); return byId[m ? m[1] : planned(new Date())] || null; }

  function renderCook() {
    const r = cookRecipe();
    if (!r || !r.steps.length) {
      view.innerHTML = `<a href="#today" class="row" style="min-height:44px;text-decoration:none;font-weight:600">${icon.back}Today</a><h1>Nothing to cook tonight</h1><a class="btn" href="#week">See the week</a>`;
      return;
    }
    if (!state.cook || state.cook.id !== r.id) { state.cook = { id: r.id, idx: 0 }; save(); }
    const idx = Math.min(state.cook.idx, r.steps.length - 1), s = r.steps[idx], last = idx === r.steps.length - 1;
    const key = r.id + ':' + idx;
    if (!timer || timer.step !== key) { stopTick(); timer = s.timer ? { step: key, total: s.timer.secs, remaining: s.timer.secs, running: false, endAt: 0 } : null; }
    const nextText = last ? 'That’s it. Dinner’s ready.' : r.steps[idx + 1].text;
    const wakeOk = 'wakeLock' in navigator;
    view.innerHTML = `
      <div class="row between" style="min-height:44px"><a href="#today" class="row" style="gap:6px;text-decoration:none;font-weight:600;font-size:14px;min-height:44px;min-width:0">${icon.back}<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.name)}</span></a><span class="small" style="color:var(--cook-muted);flex:none">Step ${idx + 1} of ${r.steps.length}</span></div>
      <div class="segs" style="grid-template-columns:repeat(${r.steps.length},1fr)">${r.steps.map((_, i) => `<div class="${i <= idx ? 'on' : ''}"></div>`).join('')}</div>
      <h1 class="step-text" tabindex="-1" id="stepTitle" style="font-size:${s.text.length > 140 ? 21 : s.text.length > 70 ? 24 : 28}px">${esc(s.text)}</h1>
      ${s.timer ? `<div class="timer">
        <svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true" style="flex:none"><circle cx="50" cy="50" r="42" fill="none" stroke="#3B4F44" stroke-width="8"/><circle id="tRing" cx="50" cy="50" r="42" fill="none" stroke="#C2441F" stroke-width="8" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="0" transform="rotate(-90 50 50)"/><text id="tTxt" x="50" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="#F5F3EC" font-family="Inter, sans-serif">${fmt(s.timer.secs)}</text></svg>
        <div class="ctrls"><span style="font-size:14px;color:#C9D3CD">${esc(s.timer.label)}</span><div class="row"><button class="btn small" id="tBtn" data-action="timer">Start timer</button><button class="btn small ghost" style="color:#F5F3EC;border-color:#5E7368" data-action="treset">Reset</button></div></div></div>` : ''}
      <details class="cook-ings"><summary>Ingredients</summary><ul>${ingredientsHtml(r.ingredients)}</ul></details>
      <div class="upnext" style="margin-top:auto">${icon.arrow}<div style="display:flex;flex-direction:column;gap:2px;min-width:0"><span class="label" style="font-size:11px">${last ? 'Last step' : 'Up next'}</span><span class="clamp" style="font-size:15px;font-weight:600;line-height:1.35">${esc(nextText)}</span>${s.heads ? `<span class="doit"><strong>Do now:</strong> ${esc(s.heads)}</span>` : ''}</div></div>
      <div class="cook-nav"><button class="back" data-action="prev" ${idx === 0 ? 'disabled style="opacity:.5"' : ''}>Back</button><button class="next" data-action="next">${last ? 'Done – enjoy' : 'Next step'}</button></div>
      <button class="awake" aria-pressed="${!!state.awake && wakeOk}" data-action="awake" ${wakeOk ? '' : 'disabled'}>${icon.phone}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span style="font-size:15px;font-weight:600">Keep screen on</span><span style="font-size:12px;color:var(--cook-muted)">${!wakeOk ? 'Not supported here. Use Settings › Display & Brightness › Auto-Lock instead.' : state.awake ? 'Your phone won’t lock while you cook' : 'Your phone locks as usual'}</span></span><span class="switch" aria-hidden="true"></span></button>`;
    updateTimerDom();
    if (timer && timer.running && !tickHandle) tickHandle = setInterval(updateTimerDom, 250);
    if (state.awake) setWake(true);
  }

  // ---------- Sheets ----------
  function renderSheet() {
    document.querySelector('.sheet-bg')?.remove();
    if (!sheet) return;
    const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.dataset.action = 'close';
    if (sheet.kind === 'pick') {
      const d = fromIso(sheet.iso), cur = planned(d), def = defaultFor(d);
      const opt = (id, title, sub) => `<button class="option" data-action="set" data-id="${id}" ${cur === id ? 'aria-current="true" style="outline:2px solid var(--accent)"' : ''}><b>${esc(title)}</b><span>${esc(sub)}</span></button>`;
      bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Choose dinner"><h2>Dinner for ${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</h2>
        ${cur !== def ? `<button class="option" data-action="set" data-id="__default"><b>Back to the rotation</b><span>${esc(mealName(def))}</span></button>` : ''}
        ${WEEKS.map((w, wi) => `<p class="sheet-h">${esc(w.label)} · ${esc(w.theme)}</p>` + RECIPES.filter((r) => r.wi === wi).map((r) => opt(r.id, r.name, `${r.time} · serves ${r.serves}`)).join('')).join('')}
        <p class="sheet-h">Other</p>${opt('leftovers', 'Leftovers', 'No cooking')}${opt('eatout', 'Eat out', 'Night off')}
        <button class="option" data-action="set" data-id=""><b>Nothing planned</b><span>Leave this night open</span></button>
        <button class="btn ghost" data-action="close" style="margin-top:6px">Cancel</button></div>`;
    } else {
      bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Dinner time"><h2>What time is dinner?</h2>
        <label class="option" style="flex-direction:row;align-items:center;justify-content:space-between"><b>Dinner time</b><input type="time" id="dt" value="${state.dinnerTime}" style="border:0;background:var(--ground);border-radius:8px;padding:8px;font-size:17px"></label>
        <p class="small muted" style="margin:0">Start times work back from this.</p>
        <button class="btn" data-action="savetime">Save</button><button class="btn ghost" data-action="close">Cancel</button></div>`;
    }
    document.body.appendChild(bg);
    bg.querySelector('button, input')?.focus();
  }

  // ---------- Router ----------
  const TABS = ['today', 'week', 'prep', 'shop', 'cook'];
  function render() {
    const h = (location.hash || '#today').slice(1).split('/')[0];
    const tab = TABS.includes(h) ? h : 'today';
    document.body.classList.toggle('cooking', tab === 'cook');
    view.classList.toggle('cook', tab === 'cook');
    tabs.hidden = tab === 'cook';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', tab === 'cook' ? '#1D2B24' : '#F5F3EC');
    tabs.querySelectorAll('a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (tab !== 'cook') setWake(false);
    ({ today: renderToday, week: renderWeek, prep: renderPrep, shop: renderShop, cook: renderCook })[tab]();
    renderSheet();
  }
  let lastTab = (location.hash || '#today').split('/')[0];
  window.addEventListener('hashchange', () => { const t = (location.hash || '#today').split('/')[0]; if (t !== lastTab) window.scrollTo(0, 0); lastTab = t; sheet = null; render(); });

  // ---------- Actions ----------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    if (a === 'close' && e.target !== el && el.classList.contains('sheet-bg')) return;
    switch (a) {
      case 'pick': sheet = { kind: 'pick', iso: el.dataset.iso }; renderSheet(); break;
      case 'time': sheet = { kind: 'time' }; renderSheet(); break;
      case 'close': sheet = null; renderSheet(); break;
      case 'set': {
        const v = el.dataset.id, d = fromIso(sheet.iso);
        if (v === '__default' || v === defaultFor(d)) delete state.plan[sheet.iso]; else state.plan[sheet.iso] = v || null;
        save(); sheet = null; render(); toast(planned(d) ? mealName(planned(d)) + ' planned' : 'Night left open'); break;
      }
      case 'reset-week': {
        weekOf(addDays(sundayOf(new Date()), weekOffset * 7)).forEach((d) => { delete state.plan[iso(d)]; });
        save(); render(); toast('Back to the rotation'); break;
      }
      case 'savetime': { const v = document.getElementById('dt').value; if (v) state.dinnerTime = v; save(); sheet = null; render(); toast('Dinner at ' + clock(dinnerAt(new Date()))); break; }
      case 'nudge-done': state.nudgesDone[iso(new Date()) + ':' + el.dataset.key] = true; save(); render(); break;
      case 'wk': weekOffset += Number(el.dataset.d); render(); break;
      case 'listweek': listWeek = Number(el.dataset.w); render(); break;
      case 'tick': state.ticks[el.dataset.key] = !state.ticks[el.dataset.key]; if (!state.ticks[el.dataset.key]) delete state.ticks[el.dataset.key]; save(); render(); break;
      case 'clear-ticks': Object.keys(state.ticks).forEach((k) => { if (k.startsWith(el.dataset.prefix)) delete state.ticks[k]; }); save(); render(); toast('Cleared'); break;
      case 'send': sendToStore(el.dataset.store); break;
      case 'timer':
        if (!timer) break;
        if (timer.running) { timer.remaining = (timer.endAt - Date.now()) / 1000; timer.running = false; stopTick(); }
        else { if (timer.remaining <= 0) timer.remaining = timer.total; timer.endAt = Date.now() + timer.remaining * 1000; timer.running = true; stopTick(); tickHandle = setInterval(updateTimerDom, 250); }
        updateTimerDom(); break;
      case 'treset': if (timer) { timer.running = false; timer.remaining = timer.total; stopTick(); updateTimerDom(); } break;
      case 'prev': if (state.cook.idx > 0) { state.cook.idx--; save(); render(); document.getElementById('stepTitle')?.focus(); } break;
      case 'next': {
        const r = cookRecipe();
        if (state.cook.idx < r.steps.length - 1) { state.cook.idx++; save(); render(); document.getElementById('stepTitle')?.focus(); }
        else { state.cook = null; timer = null; stopTick(); save(); location.hash = '#today'; toast('Enjoy your dinner'); }
        break;
      }
      case 'awake': state.awake = !state.awake; save(); setWake(state.awake); render(); break;
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet) { sheet = null; renderSheet(); } });

  // Keep Today fresh while it's open, and roll over at midnight.
  setInterval(() => { if (['', '#today'].includes(location.hash) && !sheet) renderToday(); }, 60000);

  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
