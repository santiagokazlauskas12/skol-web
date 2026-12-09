import { hours, site } from '../data/site';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------- Reveal on scroll ---------- */
function reveals() {
  const targets = $$('.reveal, [data-intro]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  targets.forEach((el) => io.observe(el));
  // Intro elements animate right away.
  requestAnimationFrame(() => $$('[data-intro]').forEach((el) => el.classList.add('is-in')));
}

/* ---------- Header, dock, menu ---------- */
function chrome() {
  const header = $('[data-header]');
  const dock = $('[data-dock]');
  const hero = $('.hero');
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const heroH = hero?.offsetHeight ?? 600;
    header?.classList.toggle('is-solid', y > 40);
    header?.classList.toggle('is-hidden', y > heroH && y > lastY + 2 && !menuOpen());
    if (y < lastY - 2) header?.classList.remove('is-hidden');
    const nearEnd = window.innerHeight + y > document.body.scrollHeight - 260;
    dock?.classList.toggle('is-on', y > heroH * 0.6 && !nearEnd);
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();

  const burger = $<HTMLButtonElement>('[data-burger]');
  const menu = $('[data-menu]');
  const menuOpen = () => burger?.getAttribute('aria-expanded') === 'true';
  const setMenu = (open: boolean) => {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.querySelector('.sr-only')!.textContent = open ? 'Cerrar menú' : 'Abrir menú';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      header?.classList.add('is-solid');
    } else {
      menu.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => { if (!menuOpen()) menu.hidden = true; }, 800);
    }
  };
  burger?.addEventListener('click', () => setMenu(!menuOpen()));
  menu?.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen()) {
      setMenu(false);
      burger?.focus();
    }
  });
}

/* ---------- Open / closed status (Buenos Aires time) ---------- */
const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

function baNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, min: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function openState(day: number, min: number) {
  const byDay = (d: number) => hours.find((h) => h.day === d)!;
  const today = byDay(day);
  const yesterday = byDay((day + 6) % 7);
  const yClose = toMin(yesterday.close);
  // After midnight, still inside yesterday's night.
  if (toMin(yesterday.close) < toMin(yesterday.open) && min < yClose) {
    return { open: true, until: yesterday.close, barDay: yesterday.day };
  }
  const o = toMin(today.open);
  if (min >= o) return { open: true, until: today.close, barDay: day };
  return { open: false, opens: today.open, barDay: day };
}

function status() {
  const { day, min } = baNow();
  const s = openState(day, min);
  const short = s.open ? `Abierto · hasta ${s.until}` : `Hoy abrimos ${s.opens}`;
  const long = s.open ? `Abierto ahora · hasta las ${s.until}` : `Cerrado ahora · hoy abrimos a las ${s.opens}`;
  $$('[data-open-status]').forEach((el) => (el.textContent = short));
  $$('[data-open-status-long]').forEach((el) => {
    el.textContent = long;
    el.classList.toggle('is-open', s.open);
  });
  $$('tr[data-day]').forEach((tr) => tr.classList.toggle('is-today', Number(tr.dataset.day) === s.barDay));
  $$<HTMLElement>('[data-days]').forEach((row) => {
    const days = (row.dataset.days ?? '').split(',').map(Number);
    row.classList.toggle('is-today', days.includes(s.barDay) && days.length < 7);
  });
}

/* ---------- Menu tabs ---------- */
function tabs() {
  const list = $('[data-tabs]');
  if (!list) return;
  const tabEls = $$<HTMLButtonElement>('[role="tab"]', list);
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabEls.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!);
      if (panel) on ? panel.setAttribute('data-active', '') : panel.removeAttribute('data-active');
    });
    tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    if (focus) tab.focus();
  };
  tabEls.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'Home' || k === 'End') {
        e.preventDefault();
        const n = k === 'Home' ? 0 : k === 'End' ? tabEls.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + tabEls.length) % tabEls.length;
        select(tabEls[n], true);
      }
    });
  });
}

/* ---------- Reservation form -> WhatsApp ---------- */
function reserva() {
  const form = $<HTMLFormElement>('[data-reserva]');
  if (!form) return;
  const date = $<HTMLInputElement>('[data-date]', form)!;
  const err = $('[data-err]', form)!;
  const people = form.elements.namedItem('personas') as HTMLInputElement;
  const n = $('[data-ticket-n]', form);
  if (n) n.textContent = String(Math.floor(1000 + Math.random() * 9000));

  const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = iso(new Date());
  date.min = today;
  date.value = today;

  $$<HTMLButtonElement>('[data-step]', form).forEach((b) =>
    b.addEventListener('click', () => {
      const v = Math.min(60, Math.max(1, (Number(people.value) || 1) + Number(b.dataset.step)));
      people.value = String(v);
    }),
  );

  form.addEventListener('input', (e) => {
    (e.target as HTMLElement).removeAttribute('aria-invalid');
    err.textContent = '';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nombre = String(data.get('nombre') ?? '').trim();
    const dia = String(data.get('dia') ?? '');
    const personas = Number(data.get('personas'));
    const nameEl = form.elements.namedItem('nombre') as HTMLInputElement;

    if (!nombre) {
      nameEl.setAttribute('aria-invalid', 'true');
      err.textContent = 'Decinos a nombre de quién va la mesa.';
      nameEl.focus();
      return;
    }
    if (!dia || dia < today) {
      date.setAttribute('aria-invalid', 'true');
      err.textContent = 'Elegí un día de hoy en adelante.';
      date.focus();
      return;
    }
    if (!personas || personas < 1) {
      people.setAttribute('aria-invalid', 'true');
      err.textContent = '¿Cuántos van a ser?';
      people.focus();
      return;
    }

    const [y, m, d] = dia.split('-').map(Number);
    const fecha = new Date(y, m - 1, d).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
    const nota = String(data.get('nota') ?? '').trim();
    const lines = [
      '¡Hola Skål! Quiero reservar una mesa en la Casona 🍻',
      '',
      `• Nombre: ${nombre}`,
      `• Día: ${fecha}`,
      `• Hora: ${data.get('hora')}`,
      `• Somos: ${personas} ${personas === 1 ? 'persona' : 'personas'}`,
      `• Motivo: ${data.get('motivo')}`,
    ];
    if (nota) lines.push(`• Nota: ${nota}`);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  });
}

/* ---------- Lazy map ---------- */
function map() {
  const frame = $('[data-map]');
  const btn = $('[data-map-load]');
  if (!frame || !btn) return;
  btn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = frame.dataset.src!;
    iframe.title = 'Mapa: SKÅL Craft Beer, Italia 460, Lomas de Zamora';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    frame.append(iframe);
    btn.remove();
  });
}

reveals();
chrome();
status();
setInterval(status, 60_000);
tabs();
reserva();
map();

