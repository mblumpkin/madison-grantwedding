/* ==========================================================================
   Bella Notte · Madison & Grant

   ✦ EDIT HERE ✦  These settings control the whole site.
   ========================================================================== */

const WEDDING = {
  // Ceremony date and time in Orlando (Eastern) time, for example:
  //   '2027-10-16T17:30:00-04:00'   (use -04:00 Mar–Nov, -05:00 Nov–Mar)
  // Leave empty to show "Date to be announced" and hide the countdown.
  date: '2028-01-07T15:00:00-05:00', // Friday, January 7, 2028 at 3:00 PM (ceremony)

  // Shown in the RSVP form and the Important section, e.g. 'September 1, 2027'.
  rsvpDeadline: '',

  // Flip these to true once formal invitations are sent.
  rsvpOpen: false,
  registryOpen: false,

  // Your Google Apps Script web-app URL (see README.md, "Turning on RSVPs").
  rsvpEndpoint: '',
};

// "Other Hotels in the Area" (Travel → Where to Stay). One line per hotel:
//   price      average nightly rate in US dollars for a room with 2 beds / 1 bath
//   church     driving distance to Holy Family Catholic Church (miles, minutes)
//   portofino  driving distance to Loews Portofino Bay Hotel (miles, minutes)
//   url        the hotel's website (optional)
//   note       a short perk, e.g. 'Free breakfast' (optional)
// Use null for anything you don't know yet.
//
// Checked December 2026. Rates: Google Hotels, Thu Jan 7 to Sat Jan 9, 2027
// (the same weekend a year early), 4 guests, before taxes, rounded to $5.
// Distances: Google Maps driving routes, fastest suggested route.
const HOTELS = [
  { name: 'Embassy Suites by Hilton Orlando International Drive Convention Center', price: 205, church: { miles: 5.4, minutes: 20 }, portofino: { miles: 3.8, minutes: 15 }, url: 'https://www.hilton.com/en/hotels/mcoores-embassy-suites-orlando-international-drive-convention-center/', note: 'All suites, with free breakfast' },
  { name: 'Universal Terra Luna Resort', price: 215, church: { miles: 6.6, minutes: 21 }, portofino: { miles: 4.1, minutes: 14 }, url: 'https://www.universalorlando.com/web/en/us/places-to-stay/universal-terra-luna-resort', note: 'Universal hotel beside Epic Universe, with Early Park Admission' },
  { name: 'Holiday Inn Orlando – I-Drive North by IHG', price: 160, church: { miles: 5.5, minutes: 16 }, portofino: { miles: 2.1, minutes: 8 }, url: 'https://www.ihg.com/holidayinn/hotels/us/en/orlando/orlaw/hoteldetail', note: 'Outdoor pool and 24-hour fitness center' },
  { name: 'Cambria Hotel Orlando Universal Blvd', price: 125, church: { miles: 5.5, minutes: 17 }, portofino: { miles: 2.0, minutes: 9 }, url: 'https://www.choicehotels.com/florida/orlando/cambria-hotels/flh30', note: '' },
  { name: 'Universal’s Cabana Bay Beach Resort', price: 225, church: { miles: 3.6, minutes: 9 }, portofino: { miles: 2.6, minutes: 9 }, url: 'https://www.universalorlando.com/web/en/us/places-to-stay/universals-cabana-bay-beach-resort', note: 'Universal hotel with Early Park Admission' },
  { name: 'Best Western Orlando Gateway Hotel', price: 105, church: { miles: 5.3, minutes: 16 }, portofino: { miles: 2.0, minutes: 9 }, url: 'https://www.bestwestern.com/en-us/book/hotel/orlando/best-western-orlando-gateway-hotel/10380', note: '' },
];

// "Things to Do in Orlando" (Travel → Cose da Fare). One line per spot:
//   category  'food', 'activities' or 'relax' (the tabs)
//   name      the place;  where: the area it's in
//   price     0 = free, 1 = $ (under $25 per person), 2 = $$ ($25–50),
//             3 = $$$ ($50–100), 4 = $$$$ (over $100)
//   cost      a short price detail, e.g. '$6 per car' (optional)
//   from      distance from Portofino Bay: miles and minutes, by car unless
//             walk: true. Use miles: 0 for spots at the hotel.
//   note      a sentence about it (optional); ours: true adds a little heart
//   map       what to search for on Google Maps, if name + where isn't enough
// Checked December 2026 (Google Maps for distances).
const THINGS_TO_DO = [
  // Food
  { category: 'food', name: 'The Toothsome Chocolate Emporium & Savory Feast Kitchen', where: 'Universal CityWalk', price: 2, from: { miles: 1.0, minutes: 21, walk: true }, note: 'Home of Madi’s favorite dessert: the chocolate crème brûlée.', ours: true },
  { category: 'food', name: 'Whispering Canyon Cafe', where: 'Disney’s Wilderness Lodge', price: 2, cost: 'Skillets about $45 per person', from: { miles: 16.6, minutes: 26 }, note: 'Known for its playful servers. This is where the staff brought Grant a jug of water for his birthday!', ours: true },
  { category: 'food', name: 'ʻOhana', where: 'Disney’s Polynesian Village Resort', price: 3, cost: 'Dinner about $67 per adult', from: { miles: 16.6, minutes: 26 }, note: 'An all-you-care-to-eat, family-style island feast.' },
  { category: 'food', name: 'Mama Della’s Ristorante', where: 'Loews Portofino Bay Hotel', price: 3, cost: 'Entrées about $30–40', from: { miles: 0 }, note: 'Family-style Italian without leaving the harbor.' },
  { category: 'food', name: 'Uno Pizzeria & Grill', where: 'International Drive', price: 1, from: { miles: 3.1, minutes: 14 }, note: 'Chicago-style deep-dish pizza.', map: 'Uno Pizzeria & Grill, 8250 International Dr, Orlando, FL' },
  { category: 'food', name: 'Gideon’s Bakehouse', where: 'Disney Springs', price: 1, from: { miles: 11.7, minutes: 20 }, note: 'Famously giant cookies. Expect a line, so go early.' },
  { category: 'food', name: 'Dole Whip at Pineapple Lanai', where: 'Disney’s Polynesian Village Resort', price: 1, from: { miles: 16.6, minutes: 26 }, note: 'A classic Dole Whip, no park ticket needed. Pair it with a monorail ride.', map: 'Pineapple Lanai, Disney’s Polynesian Village Resort' },

  // Activities
  { category: 'activities', name: 'Universal CityWalk', where: 'Universal Orlando Resort', price: 0, cost: 'Free to walk', from: { miles: 0.8, minutes: 19, walk: true }, note: 'Restaurants, shops, and live music between the parks.' },
  { category: 'activities', name: 'Universal Studios & Islands of Adventure', where: 'Universal Orlando Resort', price: 4, cost: 'Ticket prices vary by date', from: { miles: 0.8, minutes: 18, walk: true }, note: 'Where we took our first vacation together!', ours: true, map: 'Universal Studios Florida' },
  { category: 'activities', name: 'Epic Universe', where: 'Universal Orlando Resort', price: 4, cost: 'Ticket prices vary by date', from: { miles: 5.3, minutes: 14 }, note: 'Universal’s newest theme park, opened in 2025.', map: 'Universal Epic Universe' },
  { category: 'activities', name: 'Disney Springs', where: 'Walt Disney World', price: 0, cost: 'Free to walk and park', from: { miles: 11.7, minutes: 20 }, note: 'A waterfront stroll lined with shops, restaurants, and entertainment.' },
  { category: 'activities', name: 'Disney’s BoardWalk', where: 'Walt Disney World', price: 0, cost: 'Free to walk', from: { miles: 13.4, minutes: 25 }, note: 'A seaside-style boardwalk on Crescent Lake, especially charming at night, and one of our favorite spots to go pin trading!', ours: true },
  { category: 'activities', name: 'Disney Resort Monorail', where: 'Walt Disney World', price: 0, cost: 'Free to ride', from: { miles: 16.5, minutes: 24 }, note: 'Loop past the Contemporary, Polynesian, and Grand Floridian resorts, no park ticket needed.', map: 'Transportation and Ticket Center, Walt Disney World' },
  { category: 'activities', name: 'Kennedy Space Center Visitor Complex', where: 'Florida’s Space Coast', price: 3, cost: 'Adults about $77', from: { miles: 58.6, minutes: 61 }, note: 'See real rockets and the Space Shuttle Atlantis. Plan on a full day.' },

  // Relax
  { category: 'relax', name: 'Lake Eola Park', where: 'Downtown Orlando', price: 0, cost: 'Free', from: { miles: 11.4, minutes: 20 }, note: 'Stroll the loop around the lake, or rent a swan paddle boat.' },
  { category: 'relax', name: 'Harry P. Leu Gardens', where: 'Orlando', price: 1, cost: '$15 per adult', from: { miles: 14.0, minutes: 26 }, note: 'Fifty acres of gardens, with camellias in bloom all winter.' },
  { category: 'relax', name: 'Winter Park Scenic Boat Tour', where: 'Winter Park', price: 1, cost: '$20 per adult', from: { miles: 16.1, minutes: 30 }, note: 'An hour gliding through Winter Park’s chain of lakes. Pair it with a stroll down Park Avenue.', map: 'Scenic Boat Tour, 312 E Morse Blvd, Winter Park, FL' },
  { category: 'relax', name: 'Wekiwa Springs State Park', where: 'Apopka', price: 1, cost: '$6 per car', from: { miles: 25.9, minutes: 35 }, note: 'A crystal-clear spring that stays about 72° year-round. Day-use reservations are required.' },
  { category: 'relax', name: 'Blue Spring State Park', where: 'Orange City', price: 1, cost: '$6 per car', from: { miles: 42.4, minutes: 53 }, note: 'In January, hundreds of manatees gather in the warm spring. No swimming during manatee season.' },
];

/* ========================================================================== */

const VENUE_TZ = 'America/New_York';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const weddingDate = WEDDING.date ? new Date(WEDDING.date) : null;
const hasDate = weddingDate && !Number.isNaN(weddingDate.getTime());

document.addEventListener('DOMContentLoaded', () => {
  fillDates();
  initCountdown();
  initSky();
  initNav();
  initHotels(); // before initReveal so the new cards fade in too
  initThingsToDo();
  initReveal();
  initConstellation();
  initLocks();
  initRsvp();
});

/* Dates
   ========================================================================== */

function formatDate(date, style) {
  const options = {
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
    short: { month: 'long', day: 'numeric', year: 'numeric' },
    month: { month: 'long', year: 'numeric' },
  }[style];
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: VENUE_TZ }).format(date);
}

function fillDates() {
  if (hasDate) {
    document.querySelectorAll('[data-wedding-date]').forEach((el) => {
      el.textContent = formatDate(weddingDate, el.dataset.format || 'long');
    });
  }
  if (WEDDING.rsvpDeadline) {
    document.querySelectorAll('[data-rsvp-deadline]').forEach((el) => {
      el.textContent = WEDDING.rsvpDeadline;
    });
  }
}

function initCountdown() {
  const box = document.querySelector('[data-countdown]');
  if (!box || !hasDate) return;

  const units = {};
  box.querySelectorAll('[data-unit]').forEach((el) => {
    units[el.dataset.unit] = el;
  });

  let timer;
  const tick = () => {
    const ms = weddingDate.getTime() - Date.now();
    if (ms <= 0) {
      clearInterval(timer);
      box.innerHTML = '<p class="countdown__done" lang="it">Sposati!</p>';
      return;
    }
    const s = Math.floor(ms / 1000);
    units.days.textContent = Math.floor(s / 86400);
    units.hours.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, '0');
    units.minutes.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    units.seconds.textContent = String(s % 60).padStart(2, '0');
  };

  box.hidden = false;
  tick();
  timer = setInterval(tick, 1000);
}

/* Starry sky with the occasional falling star
   ========================================================================== */

function initSky() {
  const canvas = document.getElementById('sky');
  const ctx = canvas && canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;

  const COLORS = ['249,242,225', '202,226,239', '255,255,255'];
  const GOLD = '246,174,109';
  let width = 0;
  let height = 0;
  let stars = [];
  let meteors = [];
  let nextMeteor = 0;
  let frame = null;

  function makeStars() {
    const count = Math.min(360, Math.round((width * height) / 4300));
    stars = Array.from({ length: count }, () => {
      const big = Math.random() < 0.07;
      return {
        x: Math.random(), // stored as fractions so resizes don't reshuffle the sky
        y: Math.random(),
        r: big ? 1.1 + Math.random() * 0.8 : 0.3 + Math.random() * 0.75,
        alpha: 0.3 + Math.random() * 0.7,
        speed: 0.4 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() < 0.07 ? GOLD : COLORS[Math.floor(Math.random() * COLORS.length)],
        big,
      };
    });
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const widthChanged = window.innerWidth !== width;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Mobile browsers change the height as the address bar slides; only rebuild on width changes.
    if (widthChanged || !stars.length) makeStars();
    if (reduceMotion.matches) draw(0);
  }

  function spawnMeteor(now, delay = 0) {
    const angle = (Math.PI / 180) * (150 + Math.random() * 25); // falling down and to the left
    const speed = 0.55 + Math.random() * 0.4; // px per ms
    meteors.push({
      x: width * (0.25 + Math.random() * 0.75),
      y: height * Math.random() * 0.45,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 110 + Math.random() * 120,
      born: now + delay,
      life: 900 + Math.random() * 500,
    });
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      const twinkle = reduceMotion.matches ? 1 : 0.55 + 0.45 * Math.sin(now * 0.001 * s.speed + s.phase);
      const x = s.x * width;
      const y = s.y * height;
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.fillStyle = `rgb(${s.color})`;
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.big) {
        ctx.globalAlpha = s.alpha * twinkle * 0.14;
        ctx.beginPath();
        ctx.arc(x, y, s.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    meteors = meteors.filter((m) => now < m.born + m.life);
    for (const m of meteors) {
      const t = now - m.born;
      if (t < 0) continue;
      const p = t / m.life;
      const speed = Math.hypot(m.vx, m.vy);
      const trail = Math.min(m.length, speed * t); // the tail grows in as the star starts to fall
      const headX = m.x + m.vx * t;
      const headY = m.y + m.vy * t;
      const tailX = headX - (m.vx / speed) * trail;
      const tailY = headY - (m.vy / speed) * trail;
      const fade = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
      const grad = ctx.createLinearGradient(headX, headY, tailX, tailY);
      grad.addColorStop(0, `rgba(249,242,225,${0.95 * fade})`);
      grad.addColorStop(0.25, `rgba(246,174,109,${0.45 * fade})`);
      grad.addColorStop(1, 'rgba(246,174,109,0)');
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(headX, headY);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (now > nextMeteor) {
      // Now and then a little starfall: a few at once
      const burst = Math.random() < 0.2 ? 3 : 1;
      for (let i = 0; i < burst; i++) spawnMeteor(now, i * (180 + Math.random() * 260));
      nextMeteor = now + 3500 + Math.random() * 6000;
    }
    draw(now);
    frame = requestAnimationFrame(loop);
  }

  function start() {
    cancelAnimationFrame(frame);
    meteors = [];
    if (reduceMotion.matches) {
      draw(0);
    } else {
      nextMeteor = performance.now() + 2500;
      frame = requestAnimationFrame(loop);
    }
  }

  resize();
  window.addEventListener('resize', debounce(resize, 150));
  reduceMotion.addEventListener?.('change', start);
  start();
}

/* Navigation
   ========================================================================== */

function initNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');
  if (!header || !toggle || !menu) return;

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.body.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  const links = [...menu.querySelectorAll('a[href^="#"]')];
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));

  // Highlight the section currently on screen
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          const active = a.getAttribute('href') === `#${entry.target.id}`;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  links.forEach((a) => {
    const section = document.querySelector(a.getAttribute('href'));
    if (section) observer.observe(section);
  });
}

/* Reveal on scroll
   ========================================================================== */

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el) => observer.observe(el));
}

/* Our Story: join the timeline's stars into a constellation
   ========================================================================== */

function initConstellation() {
  const list = document.querySelector('.constellation');
  if (!list) return;

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  const line = document.createElementNS(NS, 'polyline');
  svg.setAttribute('class', 'constellation__lines');
  svg.setAttribute('aria-hidden', 'true');
  line.setAttribute('pathLength', '1');
  svg.appendChild(line);
  list.prepend(svg);
  list.classList.add('has-lines');

  const draw = () => {
    const box = list.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    const points = [...list.querySelectorAll('.constellation__star')].map((star) => {
      const r = star.getBoundingClientRect();
      return `${(r.left + r.width / 2 - box.left).toFixed(1)},${(r.top + r.height / 2 - box.top).toFixed(1)}`;
    });
    line.setAttribute('points', points.join(' '));
  };

  draw();
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(list);
  else window.addEventListener('resize', debounce(draw, 150));
  if (document.fonts) document.fonts.ready.then(draw);

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    list.classList.add('is-drawn');
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        list.classList.add('is-drawn');
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  observer.observe(list);
}

/* Travel: other hotels in the area
   ========================================================================== */

function initHotels() {
  const grid = document.querySelector('[data-hotels]');
  if (!grid || !HOTELS.length) return;

  const distance = (d) => {
    if (!d || d.miles == null) return '&mdash;';
    const time = d.minutes != null ? ` <span>&middot; ${d.minutes} min</span>` : '';
    return `${Number(d.miles).toFixed(1)} mi${time}`;
  };

  const cards = HOTELS.map((hotel, index) => {
    const card = document.createElement('article');
    card.className = 'hotel reveal';
    card.style.setProperty('--delay', `${(index % 3) * 0.08}s`);
    card.innerHTML = `
      <h5 class="hotel__name">${escapeHtml(hotel.name)}</h5>
      <p class="hotel__price">
        <span class="hotel__amount">${hotel.price != null ? `$${hotel.price}` : '&mdash;'}</span>
        <span class="hotel__per">avg. per night</span>
      </p>
      <dl class="hotel__distances">
        <div class="hotel__distance">
          <dt><svg aria-hidden="true"><use href="#i-church" /></svg>Holy Family</dt>
          <dd>${distance(hotel.church)}</dd>
        </div>
        <div class="hotel__distance">
          <dt><svg aria-hidden="true"><use href="#i-boat" /></svg>Portofino Bay</dt>
          <dd>${distance(hotel.portofino)}</dd>
        </div>
      </dl>
      ${hotel.note ? `<p class="hotel__note">${escapeHtml(hotel.note)}</p>` : ''}
      ${hotel.url ? `<a class="hotel__link" href="${escapeHtml(hotel.url)}" target="_blank" rel="noopener">View hotel</a>` : ''}
    `;
    return { hotel, index, card };
  });

  const sortKeys = {
    price: (h) => h.price,
    church: (h) => h.church && h.church.miles,
    portofino: (h) => h.portofino && h.portofino.miles,
  };

  // Re-order the existing cards (rather than rebuilding them) so they stay visible
  const sortBy = (key) => {
    const value = sortKeys[key];
    const sorted = [...cards].sort((a, b) => {
      const va = value(a.hotel);
      const vb = value(b.hotel);
      if (va == null && vb == null) return a.index - b.index;
      if (va == null) return 1; // unknowns last
      if (vb == null) return -1;
      return va - vb || a.index - b.index;
    });
    sorted.forEach(({ card }) => grid.appendChild(card));
  };

  sortBy('price');

  // Label on the closed panel, e.g. "6 nearby hotels, from about $105 a night"
  const hint = document.querySelector('[data-hotel-hint]');
  const prices = HOTELS.map((h) => h.price).filter((p) => p != null);
  if (hint) {
    const count = `${HOTELS.length} nearby ${HOTELS.length === 1 ? 'hotel' : 'hotels'}`;
    hint.textContent = prices.length ? `${count}, from about $${Math.min(...prices)} a night` : count;
  }

  const controls = document.querySelector('[data-hotel-sort]');
  if (!controls || cards.length < 2) return;
  controls.hidden = false;
  controls.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-sort]');
    if (!button) return;
    controls.querySelectorAll('button[data-sort]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === button));
    });
    sortBy(button.dataset.sort);
  });
}

/* Travel: things to do (Food / Activities / Relax tabs)
   ========================================================================== */

const PRICE_GUIDE = ['Free', 'Under $25 per person', '$25–50 per person', '$50–100 per person', 'Over $100 per person'];

function initThingsToDo() {
  const grid = document.querySelector('[data-todo]');
  if (!grid || !THINGS_TO_DO.length) return;

  const price = (level) => {
    if (level == null) return '&mdash;';
    if (level === 0) return 'Free';
    return `${'$'.repeat(level)}<span class="spot__off">${'$'.repeat(4 - level)}</span>`;
  };

  // "Free to walk" reads as "Free · to walk" next to the big "Free"
  const priceDetail = (spot) => {
    if (spot.price === 0) return (spot.cost || '').replace(/^free\b\s*/i, '');
    return spot.cost || PRICE_GUIDE[spot.price] || '';
  };

  const distance = (d) => {
    if (!d || d.miles == null) return '&mdash;';
    if (d.miles === 0) return 'At the hotel';
    const time = d.minutes != null ? ` <span>&middot; ${d.minutes} min${d.walk ? ' walk' : ''}</span>` : '';
    return `${Number(d.miles).toFixed(1)} mi${time}`;
  };

  const cards = THINGS_TO_DO.map((spot, index) => {
    const card = document.createElement('article');
    card.className = 'hotel spot reveal';
    const detail = priceDetail(spot);
    const query = spot.map || [spot.name, spot.where || 'Orlando, FL'].join(', ');
    const srPrice = spot.price === 0 ? 'Free' : `Price level ${spot.price} of 4`;
    card.innerHTML = `
      ${spot.where ? `<p class="spot__where">${escapeHtml(spot.where)}</p>` : ''}
      <h5 class="hotel__name">${escapeHtml(spot.name)}</h5>
      <p class="hotel__price">
        <span class="hotel__amount" aria-hidden="true">${price(spot.price)}</span>
        <span class="visually-hidden">${srPrice}.</span>
        ${detail ? `<span class="hotel__per">${escapeHtml(detail)}</span>` : ''}
      </p>
      <dl class="hotel__distances">
        <div class="hotel__distance">
          <dt><svg aria-hidden="true"><use href="#i-boat" /></svg>From Portofino</dt>
          <dd>${distance(spot.from)}</dd>
        </div>
      </dl>
      ${spot.note ? `<p class="hotel__note${spot.ours ? ' spot__ours' : ''}">${spot.ours ? '<svg aria-hidden="true"><use href="#i-heart" /></svg>' : ''}${escapeHtml(spot.note)}</p>` : ''}
      <a class="hotel__link" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(query)}" target="_blank" rel="noopener">View on map</a>
    `;
    return { spot, index, card };
  });

  let category = 'food';
  let sortKey = 'price';
  const values = {
    price: (s) => s.price,
    distance: (s) => (s.from ? s.from.miles : null),
  };
  const compare = (key, a, b) => {
    const va = values[key](a.spot);
    const vb = values[key](b.spot);
    if (va == null && vb == null) return 0;
    if (va == null) return 1; // unknowns last
    if (vb == null) return -1;
    return va - vb;
  };

  // Show one category, sorted; ties break on the other key, then list order
  const render = () => {
    const other = sortKey === 'price' ? 'distance' : 'price';
    const sorted = [...cards].sort((a, b) => compare(sortKey, a, b) || compare(other, a, b) || a.index - b.index);
    let shown = 0;
    sorted.forEach(({ spot, card }) => {
      const match = spot.category === category;
      card.hidden = !match;
      if (match) card.style.setProperty('--delay', `${(shown++ % 3) * 0.08}s`);
      grid.appendChild(card);
    });
  };

  render();

  // Label on the closed panel, e.g. "19 spots to eat, explore, and unwind (5 are free!)"
  const hint = document.querySelector('[data-todo-hint]');
  if (hint) {
    const free = THINGS_TO_DO.filter((s) => s.price === 0).length;
    hint.textContent = `${THINGS_TO_DO.length} spots to eat, explore, and unwind${free ? ` (${free} are free!)` : ''}`;
  }

  const controls = document.querySelector('[data-todo-controls]');
  if (!controls) return;
  controls.hidden = false;
  controls.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-category], button[data-sort]');
    if (!button) return;
    const group = button.dataset.category ? '[data-category]' : '[data-sort]';
    controls.querySelectorAll(`button${group}`).forEach((b) => {
      b.setAttribute('aria-pressed', String(b === button));
    });
    if (button.dataset.category) category = button.dataset.category;
    else sortKey = button.dataset.sort;
    render();
  });
}

/* RSVP & registry: locked until invitations go out
   Add ?preview to the address to see them early (e.g. index.html?preview).
   ========================================================================== */

function initLocks() {
  const preview = new URLSearchParams(window.location.search).has('preview');
  setLocked('rsvp', !(WEDDING.rsvpOpen || preview));
  setLocked('registry', !(WEDDING.registryOpen || preview));
}

function setLocked(name, locked) {
  document.querySelectorAll(`[data-locked="${name}"]`).forEach((el) => {
    el.hidden = !locked;
  });
  document.querySelectorAll(`[data-unlocked="${name}"]`).forEach((el) => {
    el.hidden = locked;
  });
}

/* RSVP form
   ========================================================================== */

const RSVP_STORAGE_KEY = 'bellaNotteRsvp';

function initRsvp() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const status = form.querySelector('.rsvp-form__status');
  const submit = form.querySelector('[type="submit"]');
  const welcome = form.querySelector('[data-rsvp-welcome]');
  const thanks = document.querySelector('[data-rsvp-thanks]');
  const thanksMessage = document.querySelector('[data-rsvp-thanks-message]');
  const again = document.querySelector('[data-rsvp-again]');

  const setStatus = (state, message) => {
    status.dataset.state = state;
    status.textContent = message;
  };

  // Only ask party details of guests who are coming
  const syncAttending = () => {
    const declining = form.elements.attending.value === 'no';
    form.querySelectorAll('[data-if-attending]').forEach((field) => {
      field.hidden = declining;
      field.querySelectorAll('input, select, textarea').forEach((input) => {
        input.disabled = declining;
      });
    });
  };
  form.addEventListener('change', (e) => {
    if (e.target.name === 'attending') syncAttending();
  });
  syncAttending();

  // Welcome back guests who already replied on this device
  const previous = readStoredRsvp();
  if (previous) {
    welcome.textContent = `Welcome back, ${firstName(previous.name)}! We received your RSVP on ${previous.date}. Need to change something? Just send it again.`;
    welcome.hidden = false;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.website.value) return; // spam trap

    if (!WEDDING.rsvpEndpoint) {
      setStatus('error', "RSVPs aren't connected yet. Add the Apps Script URL in js/main.js.");
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const attending = data.get('attending');

    submit.disabled = true;
    setStatus('pending', 'Sending your RSVP…');

    try {
      const response = await fetch(WEDDING.rsvpEndpoint, {
        method: 'POST',
        body: new URLSearchParams(data),
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.error || 'RSVP was not saved');

      const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      try {
        localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify({ name, attending, date }));
      } catch (storageError) {
        /* private browsing: nothing to remember */
      }

      const first = firstName(name);
      const verb = result.updated ? 'updated' : 'received';
      thanksMessage.textContent =
        attending === 'yes'
          ? `Your RSVP has been ${verb}, ${first}. We can't wait to celebrate under the stars with you!`
          : `Your RSVP has been ${verb}, ${first}. We'll miss you, and thank you for letting us know.`;

      form.reset();
      syncAttending();
      setStatus('', '');
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    } catch (err) {
      setStatus('error', "We couldn't send your RSVP just now. Please try again in a moment, or reach out to Madison or Grant directly.");
    } finally {
      submit.disabled = false;
    }
  });

  again.addEventListener('click', () => {
    thanks.hidden = true;
    form.hidden = false;
    const stored = readStoredRsvp();
    if (stored) {
      welcome.textContent = `Updating your RSVP, ${firstName(stored.name)}? Enter your name exactly as before so we replace your earlier reply.`;
      welcome.hidden = false;
    }
    form.elements.name.focus();
  });
}

function readStoredRsvp() {
  try {
    const stored = JSON.parse(localStorage.getItem(RSVP_STORAGE_KEY));
    return stored && stored.name ? stored : null;
  } catch (err) {
    return null;
  }
}

function firstName(name) {
  return String(name).trim().split(/\s+/)[0] || 'friend';
}

/* Helpers
   ========================================================================== */

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function debounce(fn, wait) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
}
