(() => {
  'use strict';

  // ---------- State ----------
  const KEY = 'tonight-v1';
  const RECIPES = window.RECIPES;
  const byId = Object.fromEntries(RECIPES.map((r) => [r.id, r]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const state = Object.assign({ plan: {}, checked: {}, nudgesDone: {}, dinnerTime: '19:00', awake: true, cook: null, seeded: false }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } };
  let weekOffset = 0;
  let sheet = null; // { kind: 'pick', iso } | { kind: 'time' }

  // ---------- Dates ----------
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const mondayOf = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return addDays(x, -((x.getDay() + 6) % 7)); };
  const weekOf = (monday) => Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const clock = (d) => { let h = d.getHours(); const m = d.getMinutes(); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + (m ? ':' + pad(m) : '') + ' ' + ap; };
  const dur = (mins) => { mins = Math.round(mins); if (mins < 60) return mins + (mins === 1 ? ' minute' : ' minutes'); const h = Math.floor(mins / 60), m = mins % 60; return h + ' hr' + (m ? ' ' + m + ' min' : ''); };
  const shortDur = (mins) => mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' hr' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');
  const dinnerAt = (d) => { const [h, m] = state.dinnerTime.split(':').map(Number); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m); };

  // Seed the first week the app is opened.
  if (!state.seeded) {
    weekOf(mondayOf(new Date())).forEach((d, i) => { if (!(iso(d) in state.plan)) state.plan[iso(d)] = window.STARTER_WEEK[i]; });
    state.seeded = true; save();
  }

  // ---------- Helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const view = document.getElementById('view');
  const tabs = document.getElementById('tabs');
  const toast = (msg) => {
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  };
  const icon = {
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    thaw: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M4 6l16 12M20 6L4 18"/></svg>',
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    fwd: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    arrow: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B8C4BD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:1px"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    tick: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
    phone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="11" r="2.5"/><path d="M12 6v1M12 15v1M7.5 11h1M15.5 11h1"/></svg>'
  };
  const planned = (d) => state.plan[iso(d)] ?? null;
  const mealName = (id) => id === 'leftovers' ? 'Leftovers' : id && byId[id] ? byId[id].name : 'Nothing planned';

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
    const nowIn = now >= t0 && now <= t1, xn = x(now);
    const nowMark = nowIn ? `<line x1="${xn}" y1="12" x2="${xn}" y2="104" stroke="#1D2B24" stroke-width="1.5"/><circle cx="${xn}" cy="${base}" r="5" fill="#1D2B24"/><text x="${Math.min(xn + 6, W - 30)}" y="22" font-size="12" font-weight="600" fill="#1D2B24" font-family="Inter, sans-serif">Now</text>` : '';
    const label = `Effort over the evening: start cooking at ${clock(start)}, eat at ${clock(eat)}`;
    return `<svg viewBox="0 0 ${W} 130" width="100%" role="img" aria-label="${esc(label)}" style="display:block;margin-top:4px">
      <path d="${curve} L${W},104 L0,104 Z" fill="#F6D9CF"/>
      <path d="${curve}" fill="none" stroke="#C2441F" stroke-width="2.5"/>
      <line x1="${xs}" y1="12" x2="${xs}" y2="104" stroke="#C2441F" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text x="${Math.max(0, xs - 38)}" y="22" font-size="12" font-weight="600" fill="#C2441F" font-family="Inter, sans-serif">Start</text>
      <line x1="${xe}" y1="12" x2="${xe}" y2="104" stroke="#1D2B24" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text x="${Math.min(xe + 6, W - 26)}" y="22" font-size="12" font-weight="600" fill="#1D2B24" font-family="Inter, sans-serif">Eat</text>
      ${nowMark}${labels}</svg>`;
  }

  function weekStrip(now) {
    const todayIso = iso(now);
    return weekOf(mondayOf(now)).map((d) => {
      const id = planned(d), di = iso(d);
      const cls = di === todayIso ? 'today' : !id ? 'empty' : di < todayIso ? 'past' : '';
      const dot = !id ? 'transparent' : di === todayIso ? '#fff' : di < todayIso ? '#9AA59F' : '#C2441F';
      return `<a href="#week" class="${cls}" aria-label="${DAY[d.getDay()]} ${d.getDate()}: ${esc(mealName(id))}"><span class="d">${DAY[d.getDay()]}</span><span class="n">${d.getDate()}</span><span class="dot" style="background:${dot}"></span></a>`;
    }).join('');
  }

  function renderToday() {
    const now = new Date(), todayIso = iso(now), id = planned(now), r = byId[id];
    const head = `<div class="row between" style="min-height:44px">
        <p class="small muted" style="margin:0;font-weight:500">${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][now.getDay()]} ${now.getDate()} ${MON[now.getMonth()]} · ${clock(now)}</p>
        <button class="iconbtn" data-action="time" aria-label="Dinner time settings">${icon.gear}</button></div>`;
    let body = '';
    if (r) {
      const eat = dinnerAt(now), start = new Date(eat - r.mins * 60000);
      let title, sub;
      if (now < start) { title = 'Start cooking by ' + clock(start); sub = 'You have ' + dur((start - now) / 60000) + ' until you need to start. Dinner at ' + clock(eat) + '.'; }
      else if (now < eat) { title = 'Time to cook'; sub = 'Dinner at ' + clock(eat) + '. Tap Start cooking when you’re ready.'; }
      else { title = 'Dinner time has passed'; sub = 'Change your dinner time with the settings button if it’s later tonight.'; }
      const n = r.nudge, mins = (start - now) / 60000;
      const showNudge = n && !state.nudgesDone[todayIso] && mins <= n.fromMins && mins >= n.untilMins;
      body = `<div style="display:flex;flex-direction:column;gap:6px">
          <p class="eyebrow">Tonight</p><h1>${esc(r.name)}</h1>
          <div class="chips" style="margin-top:4px"><span class="chip">${shortDur(r.mins)}</span><span class="chip">Serves ${r.serves}</span>${r.tags.map((t) => `<span class="chip green">${esc(t)}</span>`).join('')}</div></div>
        <section class="card" aria-label="Prep timeline" style="display:flex;flex-direction:column;gap:6px">
          <p class="timeline-title">${esc(title)}</p><p class="small muted" style="margin:0">${esc(sub)}</p>${timelineSvg(r, now)}</section>
        ${showNudge ? `<div class="nudge">${icon.thaw}<p><strong>${esc(n.text)}</strong><br>${esc(n.detail)}</p><button class="btn dark small" data-action="nudge-done">Done</button></div>` : ''}`;
    } else if (id === 'leftovers') {
      body = `<div style="display:flex;flex-direction:column;gap:6px"><p class="eyebrow">Tonight</p><h1>Leftovers night</h1></div>
        <section class="card"><p class="timeline-title">No cooking tonight</p><p class="small muted" style="margin:4px 0 0">Reheat what’s in the fridge. Dinner at ${clock(dinnerAt(now))}.</p></section>`;
    } else {
      body = `<div style="display:flex;flex-direction:column;gap:6px"><p class="eyebrow">Tonight</p><h1>Nothing planned yet</h1></div>
        <button class="btn" data-action="pick" data-iso="${todayIso}">Pick tonight’s dinner</button>`;
    }
    view.innerHTML = head + body + `
      <div style="display:flex;flex-direction:column;gap:8px">
        <div class="row between"><h2>This week</h2><a href="#week" class="small" style="font-weight:600;color:var(--accent)">See plan</a></div>
        <div class="strip">${weekStrip(now)}</div></div>
      ${r ? `<a class="btn" href="#cook/${r.id}">Start cooking</a>` : ''}`;
  }

  // ---------- Week ----------
  function renderWeek() {
    const now = new Date(), todayIso = iso(now), monday = addDays(mondayOf(now), weekOffset * 7), days = weekOf(monday);
    const ids = days.map(planned);
    const dinners = ids.filter((i) => i && i !== 'leftovers').length, left = ids.filter((i) => i === 'leftovers').length, open = ids.filter((i) => !i).length;
    const range = `${monday.getDate()}${monday.getMonth() !== days[6].getMonth() ? ' ' + MON[monday.getMonth()] : ''}–${days[6].getDate()} ${MON[days[6].getMonth()]}`;
    const title = weekOffset === 0 ? 'This week' : weekOffset === 1 ? 'Next week' : weekOffset === -1 ? 'Last week' : 'Week of ' + monday.getDate() + ' ' + MON[monday.getMonth()];
    view.innerHTML = `
      <div class="row between" style="padding-top:8px">
        <div><h1>${title}</h1><p class="small muted" style="margin:4px 0 0">${range} · ${dinners} dinner${dinners === 1 ? '' : 's'}, ${left} leftovers night${left === 1 ? '' : 's'}, ${open} open</p></div>
        <div class="row" style="gap:0"><button class="iconbtn" data-action="wk" data-d="-1" aria-label="Previous week">${icon.back}</button><button class="iconbtn" data-action="wk" data-d="1" aria-label="Next week">${icon.fwd}</button></div>
      </div>
      <div class="row" style="gap:8px"><button class="btn small" style="flex:1" data-action="fill" ${open ? '' : 'disabled'}>Fill open nights</button><button class="btn small ghost" data-action="shuffle">Shuffle</button></div>
      <ul class="days">${days.map((d) => {
        const di = iso(d), id = planned(d), r = byId[id];
        const cls = di === todayIso ? 'today' : !id ? 'empty' : di < todayIso ? 'past' : id === 'leftovers' ? 'leftovers' : '';
        const meta = !id ? 'Tap to choose' : id === 'leftovers' ? 'No cooking' : shortDur(r.mins) + (r.tags[0] ? ' · ' + r.tags[0].toLowerCase() : '');
        const tag = di === todayIso && id ? '<span class="tag tonight">Tonight</span>' : id === 'leftovers' && di !== todayIso ? '<span class="tag left">Leftovers</span>' : '';
        return `<li><button class="day ${cls}" data-action="pick" data-iso="${di}"><span class="date"><span>${DAY[d.getDay()]}</span><span>${d.getDate()}</span></span><span class="what"><span class="meal">${esc(mealName(id))}</span><span class="meta">${esc(meta)}</span></span>${tag}</button></li>`;
      }).join('')}</ul>
      <p class="small muted" style="text-align:center;margin:0">Tap a day to change its dinner.</p>`;
  }

  function fillOpen() {
    const now = new Date(), todayIso = iso(now), days = weekOf(addDays(mondayOf(now), weekOffset * 7));
    const used = new Set(days.map(planned).filter(Boolean));
    let pool = RECIPES.map((r) => r.id).filter((id) => !used.has(id));
    let filled = 0;
    days.forEach((d) => {
      if (iso(d) < todayIso || planned(d)) return;
      if (!pool.length) pool = RECIPES.map((r) => r.id);
      const pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      state.plan[iso(d)] = pick; filled++;
    });
    save(); render(); toast(filled ? `Filled ${filled} night${filled === 1 ? '' : 's'}` : 'No open nights left this week');
  }

  function shuffleWeek() {
    const now = new Date(), todayIso = iso(now), days = weekOf(addDays(mondayOf(now), weekOffset * 7)).filter((d) => iso(d) > todayIso || (weekOffset > 0));
    const slots = days.filter((d) => byId[planned(d)]);
    const ids = slots.map(planned);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    slots.forEach((d, i) => { state.plan[iso(d)] = ids[i]; });
    save(); render(); toast(slots.length > 1 ? 'Shuffled the coming nights' : 'Nothing to shuffle yet');
  }

  // ---------- Groceries ----------
  const AISLES = ['Produce', 'Meat & fish', 'Dairy', 'Frozen', 'Pantry', 'Fridge'];
  function shoppingList() {
    const now = new Date(), days = Array.from({ length: 7 }, (_, i) => addDays(now, i));
    const recipes = days.map(planned).filter((id) => byId[id]).map((id) => byId[id]);
    const items = {};
    recipes.forEach((r) => r.ingredients.forEach((ing) => {
      const k = ing.name.toLowerCase();
      if (!items[k]) items[k] = { key: k, name: ing.name, aisle: ing.aisle, staple: !!ing.staple, qtys: [], for: [] };
      items[k].qtys.push(ing.qty); if (!items[k].for.includes(r.name)) items[k].for.push(r.name);
    }));
    return { count: recipes.length, items: Object.values(items) };
  }

  // Add up quantities that share a unit: "2" + "1" → "3", "50 g" + "100 g" → "150 g".
  function sumQty(qtys) {
    const parsed = qtys.map((q) => q.match(/^(\d+(?:\.\d+)?)\s*(.*)$/));
    if (parsed.every(Boolean) && parsed.every((m) => m[2] === parsed[0][2])) {
      const total = parsed.reduce((a, m) => a + Number(m[1]), 0);
      let unit = parsed[0][2];
      if (total > 1) unit = ({ bunch: 'bunches', tub: 'tubs', head: 'heads', bulb: 'bulbs', cup: 'cups' })[unit] || unit;
      return String(Math.round(total * 100) / 100) + (unit ? ' ' + unit : '');
    }
    return qtys.join(' + ');
  }

  function itemRow(it) {
    const on = !!state.checked[it.key];
    return `<button class="item" aria-pressed="${on}" data-action="check" data-key="${esc(it.key)}"><span class="box">${on ? icon.tick : ''}</span><span style="flex:1;min-width:0"><span class="nm">${esc(it.name)}</span><span class="for">${esc(it.for.join(', '))}</span></span><span class="qty">${esc(sumQty(it.qtys))}</span></button>`;
  }

  function renderGroceries() {
    const { count, items } = shoppingList();
    if (!count) {
      view.innerHTML = `<h1 style="padding-top:8px">Groceries</h1><div class="card empty-state"><p style="margin:0 0 12px">Nothing planned for the next 7 days, so there’s nothing to buy yet.</p><a class="btn" href="#week">Plan the week</a></div>`;
      return;
    }
    const buy = items.filter((i) => !i.staple), staples = items.filter((i) => i.staple);
    const done = buy.filter((i) => state.checked[i.key]).length;
    const groups = AISLES.map((a) => ({ a, list: buy.filter((i) => i.aisle === a) })).filter((g) => g.list.length);
    view.innerHTML = `
      <div style="padding-top:8px"><h1>Groceries</h1><p class="small muted" style="margin:4px 0 0">For ${count} dinner${count === 1 ? '' : 's'} in the next 7 days · ${buy.length - done} left to buy</p></div>
      <div class="bar" role="progressbar" aria-label="Shopping progress" aria-valuemin="0" aria-valuemax="${buy.length}" aria-valuenow="${done}"><div style="width:${buy.length ? Math.round(done / buy.length * 100) : 0}%"></div></div>
      ${groups.map((g) => `<section class="group"><h2>${esc(g.a)}</h2>${g.list.map(itemRow).join('')}</section>`).join('')}
      ${staples.length ? `<details class="pantry"><summary>Usually in your pantry (${staples.length})</summary>${staples.map(itemRow).join('')}</details>` : ''}
      ${done ? '<button class="btn ghost small" data-action="clear" style="align-self:center">Clear ticked items</button>' : ''}`;
  }

  // ---------- Cook ----------
  let timer = null; // { step, total, remaining, endAt, running }
  let tickHandle = null;
  let wakeLock = null;

  async function setWake(on) {
    if (!('wakeLock' in navigator)) return false;
    try {
      if (on && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
      if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
      return true;
    } catch (e) { return false; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && isCooking() && state.awake) setWake(true); });
  const isCooking = () => location.hash.startsWith('#cook');

  const fmt = (s) => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? h + ':' + pad(m) + ':' + pad(x) : m + ':' + pad(x); };

  function beep() {
    try {
      const C = window.AudioContext || window.webkitAudioContext; const ctx = new C();
      [0, 0.35, 0.7].forEach((t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; g.gain.value = 0.2; o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.2); });
    } catch (e) { /* no audio */ }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
  }

  function updateTimerDom() {
    if (!timer) return;
    const rem = timer.running ? (timer.endAt - Date.now()) / 1000 : timer.remaining;
    const txt = document.getElementById('tTxt'), ring = document.getElementById('tRing'), btn = document.getElementById('tBtn');
    if (txt) txt.textContent = fmt(rem);
    if (ring) ring.setAttribute('stroke-dashoffset', (264 * (1 - Math.max(0, rem) / timer.total)).toFixed(1));
    if (btn) btn.textContent = timer.running ? 'Pause' : rem <= 0 ? 'Restart' : rem < timer.total ? 'Resume' : 'Start timer';
    if (timer.running && rem <= 0) { timer.running = false; timer.remaining = 0; stopTick(); beep(); toast('Timer done'); updateTimerDom(); }
  }
  const stopTick = () => { if (tickHandle) { clearInterval(tickHandle); tickHandle = null; } };

  function cookRecipe() {
    const m = location.hash.match(/^#cook\/(\w+)/);
    return byId[m ? m[1] : planned(new Date())] || null;
  }

  function renderCook() {
    const r = cookRecipe();
    if (!r) {
      view.innerHTML = `<a href="#today" class="row" style="min-height:44px;text-decoration:none;font-weight:600">${icon.back}Today</a><h1>Nothing to cook tonight</h1><a class="btn" href="#week">Plan a dinner</a>`;
      return;
    }
    if (!state.cook || state.cook.id !== r.id) { state.cook = { id: r.id, idx: 0 }; save(); }
    const idx = Math.min(state.cook.idx, r.steps.length - 1), s = r.steps[idx], last = idx === r.steps.length - 1;
    const key = r.id + ':' + idx;
    if (!timer || timer.step !== key) { stopTick(); timer = s.timer ? { step: key, total: s.timer, remaining: s.timer, running: false, endAt: 0 } : null; }
    const next = last ? 'That’s it. Dinner’s ready.' : r.steps[idx + 1].text;
    const wakeOk = 'wakeLock' in navigator;
    view.innerHTML = `
      <div class="row between" style="min-height:44px"><a href="#today" class="row" style="gap:6px;text-decoration:none;font-weight:600;font-size:14px;min-height:44px">${icon.back}${esc(r.name)}</a><span class="small" style="color:var(--cook-muted)">Step ${idx + 1} of ${r.steps.length}</span></div>
      <div class="segs" style="grid-template-columns:repeat(${r.steps.length},1fr)">${r.steps.map((_, i) => `<div class="${i <= idx ? 'on' : ''}"></div>`).join('')}</div>
      <h1 style="margin-top:8px" tabindex="-1" id="stepTitle">${esc(s.text)}</h1>
      <p class="tip">${esc(s.tip)}</p>
      ${s.timer ? `<div class="timer">
        <svg width="96" height="96" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#3B4F44" stroke-width="8"/><circle id="tRing" cx="50" cy="50" r="42" fill="none" stroke="#C2441F" stroke-width="8" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="0" transform="rotate(-90 50 50)"/><text id="tTxt" x="50" y="56" text-anchor="middle" font-size="${s.timer >= 3600 ? 15 : 18}" font-weight="700" fill="#F5F3EC" font-family="Inter, sans-serif">${fmt(s.timer)}</text></svg>
        <div class="ctrls"><span style="font-size:14px;color:#C9D3CD">${esc(s.timerLabel || 'Timer')}</span><div class="row"><button class="btn small" id="tBtn" data-action="timer">Start timer</button><button class="btn small ghost" style="color:#F5F3EC;border-color:#5E7368" data-action="treset" aria-label="Reset timer">Reset</button></div></div></div>` : ''}
      <div style="display:flex;flex-direction:column;gap:8px"><p class="label">You need for this step</p><ul class="needs">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
      <div class="upnext" style="margin-top:auto">${icon.arrow}<div style="display:flex;flex-direction:column;gap:2px;min-width:0"><span class="label" style="font-size:11px">${last ? 'Last step' : 'Up next'}</span><span style="font-size:15px;font-weight:600;line-height:1.35">${esc(next)}</span>${s.heads ? `<span class="doit"><strong>Do now:</strong> ${esc(s.heads)}</span>` : ''}</div></div>
      <div class="cook-nav"><button class="back" data-action="prev" ${idx === 0 ? 'disabled style="opacity:.5"' : ''}>Back</button><button class="next" data-action="next">${last ? 'Done – enjoy' : 'Next step'}</button></div>
      <button class="awake" aria-pressed="${!!state.awake && wakeOk}" data-action="awake" ${wakeOk ? '' : 'disabled'}>${icon.phone}<span style="flex:1;display:flex;flex-direction:column;gap:2px"><span style="font-size:15px;font-weight:600">Keep screen on</span><span style="font-size:12px;color:var(--cook-muted)">${!wakeOk ? 'Not supported in this browser' : state.awake ? 'Your phone won’t lock while you cook' : 'Your phone locks as usual'}</span></span><span class="switch" aria-hidden="true"></span></button>`;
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
      const d = fromIso(sheet.iso), cur = state.plan[sheet.iso] ?? null;
      bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Choose dinner"><h2>Dinner for ${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</h2>
        ${RECIPES.map((r) => `<button class="option" data-action="set" data-id="${r.id}" ${cur === r.id ? 'aria-current="true" style="outline:2px solid var(--accent)"' : ''}><b>${esc(r.name)}</b><span>${shortDur(r.mins)} · serves ${r.serves}${r.tags[0] ? ' · ' + esc(r.tags[0].toLowerCase()) : ''}</span></button>`).join('')}
        <button class="option" data-action="set" data-id="leftovers" ${cur === 'leftovers' ? 'style="outline:2px solid var(--accent)"' : ''}><b>Leftovers</b><span>No cooking</span></button>
        <button class="option" data-action="set" data-id=""><b>Nothing planned</b><span>Leave this night open</span></button>
        <button class="btn ghost" data-action="close" style="margin-top:6px">Cancel</button></div>`;
    } else {
      bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Dinner time"><h2>What time is dinner?</h2>
        <label class="option" style="flex-direction:row;align-items:center;justify-content:space-between"><b>Dinner time</b><input type="time" id="dt" value="${state.dinnerTime}" style="border:0;background:var(--ground);border-radius:8px;padding:8px;font-size:17px"></label>
        <p class="small muted" style="margin:0">Start times and reminders work back from this.</p>
        <button class="btn" data-action="savetime">Save</button><button class="btn ghost" data-action="close">Cancel</button></div>`;
    }
    document.body.appendChild(bg);
    bg.querySelector('button, input')?.focus();
  }

  // ---------- Router ----------
  function render() {
    const h = location.hash || '#today';
    const tab = h.startsWith('#week') ? 'week' : h.startsWith('#groceries') ? 'groceries' : h.startsWith('#cook') ? 'cook' : 'today';
    document.body.classList.toggle('cooking', tab === 'cook');
    view.classList.toggle('cook', tab === 'cook');
    tabs.hidden = tab === 'cook';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', tab === 'cook' ? '#1D2B24' : '#F5F3EC');
    tabs.querySelectorAll('a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (tab !== 'cook') { setWake(false); }
    ({ today: renderToday, week: renderWeek, groceries: renderGroceries, cook: renderCook })[tab]();
    renderSheet();
  }

  let lastHash = location.hash;
  window.addEventListener('hashchange', () => { if (location.hash.split('/')[0] !== lastHash.split('/')[0]) window.scrollTo(0, 0); lastHash = location.hash; sheet = null; render(); });

  // ---------- Actions ----------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    if (a === 'close' && e.target !== el && el.classList.contains('sheet-bg')) return; // clicks inside the sheet
    switch (a) {
      case 'pick': sheet = { kind: 'pick', iso: el.dataset.iso }; renderSheet(); break;
      case 'time': sheet = { kind: 'time' }; renderSheet(); break;
      case 'close': sheet = null; renderSheet(); break;
      case 'set': {
        const v = el.dataset.id || null; state.plan[sheet.iso] = v; save(); sheet = null; render();
        toast(v ? mealName(v) + ' planned' : 'Night left open'); break;
      }
      case 'savetime': { const v = document.getElementById('dt').value; if (v) state.dinnerTime = v; save(); sheet = null; render(); toast('Dinner at ' + clock(dinnerAt(new Date()))); break; }
      case 'nudge-done': state.nudgesDone[iso(new Date())] = true; save(); render(); break;
      case 'wk': weekOffset += Number(el.dataset.d); render(); break;
      case 'fill': fillOpen(); break;
      case 'shuffle': shuffleWeek(); break;
      case 'check': state.checked[el.dataset.key] = !state.checked[el.dataset.key]; save(); render(); break;
      case 'clear': state.checked = {}; save(); render(); break;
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

  // Keep "Today" fresh while open (start time countdown, nudges).
  setInterval(() => { if ((location.hash || '#today') === '#today' && !sheet) renderToday(); }, 60000);

  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
