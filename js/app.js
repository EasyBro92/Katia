// App de reservas. Los datos (precios, textos, banderas) están en data.js.
(() => {
  const root = document.getElementById('app');
  const KEY = 'salon-idioma'; // dónde se recuerda el idioma elegido

  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* sin almacenamiento */ } }
  };
  const saved = store.get();
  const known = LANGS.includes(saved);

  const state = {
    lang: known ? saved : 'ru',
    screen: known ? 'home' : 'lang',
    menu: false, sheet: null, sel: [], focus: null, filter: 'all',
    day: null, time: null, name: '', phone: '', booked: null
  };

  const ALL = SV.flatMap(g => g[1]);
  const find = id => ALL.find(x => x[0] === id);
  const t = () => T[state.lang];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (min, max, from) => (from ? t().from + ' ' : '') + (min !== max ? min + '–' + max : min) + ' €';
  const price = id => { const s = find(id); return money(s[1], s[2], s[3]); };
  const total = ids => {
    const list = ids.map(find);
    return money(list.reduce((n, s) => n + s[1], 0), list.reduce((n, s) => n + s[2], 0), list.some(s => s[3]));
  };

  // Próximos 6 días a partir de mañana, sin domingos
  const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const nextDays = () => {
    const out = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    while (out.length < 6) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d));
    }
    return out;
  };
  const part = (d, options) => new Intl.DateTimeFormat(state.lang, options).format(d);
  const when = (day, time) => {
    if (!day || !time) return '';
    const d = new Date(day + 'T12:00:00');
    return part(d, { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + time;
  };

  const flag = (lang, w, h) =>
    `<svg class="flag" aria-hidden="true" viewBox="0 0 30 20" width="${w}" height="${h}">` +
    FLAGS[lang].slice(1).map(([d, color, width]) => `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`).join('') +
    '</svg>';

  const icon = path => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${path}"/></svg>`;

  const pressed = v => `aria-pressed="${v ? 'true' : 'false'}"`;
  const btn = (action, value, extra = '', key = `${action}:${value}`) => `type="button" data-action="${action}" data-value="${value}" data-key="${key}" ${extra}`;

  // Fotos ya cargadas en esta visita (evita parpadeos al repintar)
  const loaded = new Set();

  // Instalación: Android permite abrir el aviso del sistema; en iPhone solo se pueden explicar los pasos
  let installEvent = null;
  let installed = Boolean((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone);

  const photoOf = id => {
    const entry = PHOTOS[id];
    return typeof entry === 'string' ? { src: entry } : entry;
  };
  // Foto encima de un dibujo: si no carga, queda el dibujo
  function picture(id, drawing, extra = '') {
    const photo = photoOf(id);
    const img = photo ? `<img src="${photo.src}" alt="" style="object-position:${photo.pos || '50% 50%'}">` : '';
    const note = photo && photo.stock ? `<small>${t().stockNote}</small>` : '';
    return `<span class="pic${extra}${photo && loaded.has(photo.src) ? ' ok' : ''}">${drawing}${img}${note}</span>`;
  }

  const hero = content => `<div class="hero">
    ${picture('portada', `<svg aria-hidden="true" viewBox="0 0 160 180">
      <path d="${WAVE}" fill="#E7A1B8"/>
      <path d="M62 42C48 80 62 110 46 160M80 30C70 80 92 120 78 168M100 44C116 80 98 120 116 160" fill="none" stroke="#F8D6E1" stroke-width="4" stroke-linecap="round"/>
    </svg>`)}
    <div class="hero-body">${content}</div>
  </div>`;

  const installCard = () => installed ? '' : `<div class="install">
    <strong>${t().install}</strong><div class="small">${t().installSub}</div>
    <div class="install-btns">
      <button ${btn('install', 'android')}>Android</button>
      <button ${btn('install', 'ios')}>iPhone / iPad</button>
    </div>
  </div>`;

  const installSheet = () => !state.sheet ? '' : `<div class="veil" data-action="closeSheet"></div>
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
      <h2 id="sheet-title">${t().install} · ${state.sheet === 'ios' ? 'iPhone / iPad' : 'Android'}</h2>
      <ol>${(state.sheet === 'ios' ? t().iosSteps : t().androidSteps).map(step => `<li>${step}</li>`).join('')}</ol>
      <button class="primary wide" ${btn('closeSheet', '')}>${t().close}</button>
    </div>`;

  function lookCard(look, i) {
    const [, , back, tip, c1, c2, lines, bg] = look;
    const label = LS[i] ? price(LS[i]) : t().from + ' ' + LF[i] + ' €';
    const drawing = `<svg aria-hidden="true" viewBox="0 0 160 180" style="background:${bg}">
        <path d="M20 180C25 140 55 128 80 128C105 128 135 140 140 180Z" fill="#3A1645"/><rect x="70" y="92" width="20" height="44" fill="#E8B89A"/>
        <path d="${back}" fill="${c1}"/><path d="${tip}" fill="${c2}"/>
        <path d="${lines}" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    return `<button class="look" ${btn('look', i)}>
      ${picture(LOOK_IDS[i], drawing)}
      <span class="name">${t().k[i]}</span><span class="price">${label}</span>
    </button>`;
  }

  const screens = {
    home: () => `
      ${hero(`<h1>${t().hero}</h1><p>${t().sub}</p><button ${btn('go', 'services')}>${t().book}</button>`)}
      ${installCard()}
      <div class="row-head"><h2>${t().popular}</h2><button class="link" ${btn('go', 'catalog')}>${t().all}</button></div>
      <div class="scroll-row">${LK.slice(0, 4).map(lookCard).join('')}</div>
      <div class="info"><strong>${t().where}</strong><div>${t().addr}</div><div>${t().hrs}</div></div>`,

    catalog: () => `
      <h1 class="title">${t().catalogTitle}</h1>
      <div class="chips">${FK.map((f, i) => `<button class="chip" ${btn('filter', f, pressed(state.filter === f))}>${t().f[i]}</button>`).join('')}</div>
      <div class="grid-2">${LK.map((look, i) => (state.filter === 'all' || look[0] === state.filter) ? lookCard(look, i) : '').join('')}</div>`,

    services: () => {
      // El grupo del peinado elegido en el catálogo sale primero
      const ordered = [...SV].sort((a, b) => (b[0] === state.focus) - (a[0] === state.focus));
      return `<h1 class="title">${t().servicesTitle}</h1>` + ordered.map(([group, items]) => `
        <section class="group"><h2>${t().g[group]}</h2><div class="note">${t().gn[group] || ''}</div>
        ${items.map(([id]) => {
          const on = state.sel.includes(id);
          return `<button class="svc" ${btn('service', id, pressed(on))}><span>${t().s[id]}</span>
            <span class="right">${price(id)}<span class="dot">${on ? '✓' : '+'}</span></span></button>`;
        }).join('')}</section>`).join('');
    },

    date: () => `
      <h1 class="title">${t().dateTitle}</h1>
      <div class="grid-3">${nextDays().map(d => `<button class="day" ${btn('day', iso(d), pressed(state.day === iso(d)))}>
        <span>${part(d, { weekday: 'short' })}</span><strong>${d.getDate()}</strong><span>${part(d, { month: 'short' })}</span></button>`).join('')}</div>
      <h2 class="sub-title">${t().hour}</h2>
      <div class="grid-3">${SLOTS.map(h => `<button class="slot" ${btn('time', h, pressed(state.time === h))}>${h}</button>`).join('')}</div>
      <p class="small">${t().example}</p>`,

    confirm: () => `
      <h1 class="title">${t().confirmTitle}</h1>
      <div class="card">
        ${state.sel.map(id => `<div class="line"><span>${t().s[id]}</span><strong>${price(id)}</strong></div>`).join('')}
        <div class="line total"><span>${t().total}</span><span>${total(state.sel)}</span></div>
        <div class="when">${when(state.day, state.time)}</div>
      </div>
      <form id="booking">
        <label for="name">${t().name}</label>
        <input id="name" name="name" data-key="name" autocomplete="name" required value="${esc(state.name)}">
        <label for="phone">${t().phone}</label>
        <input id="phone" name="phone" data-key="phone" type="tel" autocomplete="tel" required value="${esc(state.phone)}">
        <button class="primary wide" type="submit">${t().confirmBtn}</button>
      </form>`,

    done: () => `
      <div class="done">
        <svg aria-hidden="true" viewBox="0 0 80 80" width="96" height="96"><circle cx="40" cy="40" r="38" fill="#A3195B"/><path d="M24 42L35 53L57 29" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h1>${t().done}</h1>
        <p class="when">${when(state.booked.day, state.booked.time)}</p>
        <p>${total(state.booked.sel)}</p>
        <p class="small">${t().demo}</p>
      </div>`,

    mine: () => {
      const b = state.booked;
      return `<h1 class="title">${t().mine}</h1><div class="card">${b
        ? `<strong>${when(b.day, b.time)}</strong><div>${b.sel.map(id => t().s[id] + ' (' + price(id) + ')').join(', ')}</div><div class="small">${t().demo}</div>`
        : `<strong>${t().none}</strong>`}</div>`;
    }
  };

  const NAV = [
    ['home', 'navHome', 'M3 11L12 3l9 8M5 10v11h14V10', ['home']],
    ['catalog', 'navCatalog', 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', ['catalog']],
    ['services', 'navServices', 'M3 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M3 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0M8.5 8L20 19M8.5 16L20 5', ['services', 'date', 'confirm']],
    ['mine', 'mine', 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', ['mine']]
  ];

  function langScreen() {
    return `<div class="lang-screen">
      <header class="hdr"><div class="brand">${SALON}</div></header>
      <main>
        ${hero('<h1>Выберите язык</h1><p>Elige idioma · Choose language · Tria l’idioma</p>')}
        <div class="lang-list">${LANGS.map(l => `<button class="lang-big" ${btn('enter', l, `lang="${l}"`)}>${flag(l, 36, 24)}<span>${FLAGS[l][0]}</span>
          <svg class="chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 2l4 4-4 4"/></svg></button>`).join('')}</div>
      </main>
    </div>`;
  }

  function appScreen() {
    const showBar = (state.screen === 'services' && state.sel.length) || (state.screen === 'date' && state.day && state.time);
    return `
      <header class="hdr">
        <div class="brand">${SALON}</div>
        <button class="lang-btn" ${btn('menu', '', `aria-expanded="${state.menu}"`)}>${flag(state.lang, 27, 18)}<span>${FLAGS[state.lang][0]}</span>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4l4 4 4-4"/></svg></button>
      </header>
      ${state.menu ? `<div class="menu">${LANGS.map(l => `<button ${btn('lang', l, pressed(l === state.lang) + ` lang="${l}"`)}>${flag(l, 30, 20)}<span>${FLAGS[l][0]}</span></button>`).join('')}</div>` : ''}
      <main>${screens[state.screen]()}</main>
      ${showBar ? `<div class="bar"><div><span class="small">${state.screen === 'date' ? when(state.day, state.time) : t().chosen + ': ' + state.sel.length}</span><strong>${total(state.sel)}</strong></div>
        <button class="primary" ${btn('next', '')}>${t().next}</button></div>` : ''}
      <nav>${NAV.map(([screen, label, path, active]) => `<button ${btn('go', screen, active.includes(state.screen) ? 'aria-current="page"' : '', 'nav:' + screen)}>${icon(path)}<span>${t()[label]}</span></button>`).join('')}</nav>
      ${installSheet()}`;
  }

  let shown = null;
  function render() {
    const oldMain = root.querySelector('main');
    const scroll = oldMain && shown === state.screen ? oldMain.scrollTop : 0;
    const focusKey = document.activeElement && document.activeElement.dataset.key;

    document.documentElement.lang = state.lang;
    root.innerHTML = state.screen === 'lang' ? langScreen() : appScreen();
    shown = state.screen;

    const main = root.querySelector('main');
    if (main) main.scrollTop = scroll;
    if (focusKey) {
      const el = root.querySelector(`[data-key="${focusKey}"]`);
      if (el) el.focus({ preventScroll: true });
    }
  }

  const setLang = lang => { state.lang = lang; state.menu = false; store.set(lang); };

  const actions = {
    enter: v => { setLang(v); state.screen = 'home'; },
    lang: v => setLang(v),
    menu: () => { state.menu = !state.menu; },
    go: v => { state.screen = v; state.focus = null; },
    filter: v => { state.filter = v; },
    look: v => {
      const i = Number(v);
      state.sel = LS[i] ? [LS[i]] : [];
      state.focus = LG[i];
      state.screen = 'services';
    },
    service: v => { state.sel = state.sel.includes(v) ? state.sel.filter(x => x !== v) : [...state.sel, v]; },
    day: v => { state.day = v; },
    time: v => { state.time = v; },
    next: () => { state.screen = state.screen === 'services' ? 'date' : 'confirm'; },
    install: platform => {
      if (platform === 'android' && installEvent) {
        installEvent.prompt(); // aviso de instalación del propio teléfono (solo se puede usar una vez)
        installEvent = null;
        return;
      }
      state.sheet = platform;
    },
    closeSheet: () => { state.sheet = null; }
  };

  // Si la foto carga, tapa el dibujo; si falla, se queda el dibujo
  root.addEventListener('load', event => {
    if (!event.target.matches('.pic img')) return;
    loaded.add(event.target.getAttribute('src'));
    event.target.parentElement.classList.add('ok');
  }, true);
  root.addEventListener('error', event => {
    if (event.target.matches('.pic img')) event.target.remove();
  }, true);

  root.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (!el) {
      if (state.menu) { state.menu = false; render(); }
      return;
    }
    if (el.dataset.action !== 'menu') state.menu = false;
    const before = state.sheet;
    actions[el.dataset.action](el.dataset.value);
    render();
    // El foco entra en el panel al abrirlo y vuelve a su botón al cerrarlo
    if (state.sheet) root.querySelector('.sheet button').focus();
    else if (before) { const back = root.querySelector(`[data-key="install:${before}"]`); if (back) back.focus({ preventScroll: true }); }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state.sheet) { state.sheet = null; render(); }
  });

  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installEvent = event; });
  window.addEventListener('appinstalled', () => { installed = true; installEvent = null; state.sheet = null; render(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

  root.addEventListener('input', event => {
    if (event.target.name === 'name' || event.target.name === 'phone') state[event.target.name] = event.target.value;
  });

  // Todavía no se envía a ningún sitio: la reserva solo vive en esta pantalla
  root.addEventListener('submit', event => {
    event.preventDefault();
    state.booked = { sel: [...state.sel], day: state.day, time: state.time };
    state.screen = 'done';
    render();
  });

  render();
})();
