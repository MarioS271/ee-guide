// Animated background: colour blobs wander slowly, now and then a component symbol floats past.
// The whole picture follows from a seed and the time since its start. Both are kept per tab,
// so every page of a visit shows the same, continuing background.
(() => {
  const symbols = document.currentScript.dataset.symbols.split(' ');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SEED = 'background-seed'; // per tab
  const OFF = 'background-off'; // remembered by the browser
  const root = document.documentElement;

  // The colour blobs belong to the main page: they fade out on other pages and back in on the way home.
  // When a page is left, their opacity and the direction they are moving in are kept per tab. The next
  // page lets them coast on softly in that direction, waits, and then fades to what it wants.
  const home = location.pathname === '/';
  const BLOB_STATE = 'background-blob-state';
  const FADE = 3000; // for the whole way from invisible to full
  const WAIT = 100;
  const COAST = 500, COAST_WAY = 0.1;
  const target = home ? 1 : 0;
  const storedState = () => JSON.parse(sessionStorage.getItem(BLOB_STATE)) ?? { opacity: 0, direction: 0 };
  let from = storedState(); // only for the first picture of this page, see show()
  let blobLayer = null;
  let direction = () => 0; // where the running fade is heading right now: -1, 0 or 1
  root.classList.toggle('home', home);

  function fadeBlobs(layer, start) {
    for (const animation of layer.getAnimations()) animation.cancel();
    direction = () => 0;
    if (start.opacity === target && !start.direction) {
      if (!target) layer.remove();
      return;
    }
    const coast = start.direction ? COAST : 0;
    const peak = Math.min(1, Math.max(0, start.opacity + start.direction * COAST_WAY));
    const duration = coast + WAIT + FADE * Math.abs(target - peak);
    const fade = layer.animate(
      [
        { opacity: start.opacity, offset: 0, easing: 'cubic-bezier(.33, 1, .68, 1)' }, // slows to a stop
        { opacity: peak, offset: coast / duration },
        { opacity: peak, offset: (coast + WAIT) / duration, easing: 'ease-in-out' },
        { opacity: target, offset: 1 },
      ],
      { duration, fill: 'both' },
    );
    direction = () => {
      const time = fade.currentTime;
      if (time < coast) return start.direction;
      return time > coast + WAIT && time < duration ? Math.sign(target - peak) : 0;
    };
    if (!target) fade.onfinish = () => layer.remove();
  }

  addEventListener('pagehide', () => {
    const shown = blobLayer?.isConnected;
    const opacity = shown ? Number(getComputedStyle(blobLayer).opacity) : 0;
    sessionStorage.setItem(BLOB_STATE, JSON.stringify({ opacity, direction: shown ? direction() : 0 }));
  });
  // A page brought back by the browser's history does not run this script again
  addEventListener('pageshow', (event) => {
    if (event.persisted && blobLayer?.isConnected) fadeBlobs(blobLayer, storedState());
  });

  let seed, start;

  // Seeded random numbers (mulberry32): same key, same sequence
  function generator(...key) {
    let state = key.reduce((hash, part) => Math.imul(hash ^ part, 2654435761) >>> 0, seed);
    return (min = 0, max = 1) => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), state | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return min + (((t ^ (t >>> 14)) >>> 0) / 2 ** 32) * (max - min);
    };
  }

  const colours = [
    '20 75 190', '185 25 40', '190 140 0', '0 135 60', // blue, red, yellow, green
    '110 30 190', '195 85 0', '0 135 165', '185 20 125', // purple, orange, cyan, pink
    '55 40 185', '105 145 0', '0 130 110', '185 20 80', // indigo, lime, teal, raspberry
  ];

  // Item number n of a kind appears at about n * every seconds (negative n: before the start).
  const kinds = [
    {
      name: 'blobs', scales: true, every: 6.7, seconds: [50, 83], opacity: 1,
      look(el, random, n) {
        // Relative to the mean of width and height, so a small screen gets small blobs.
        const size = `(50vw + 50vh) * ${random(0.19, 0.85)}`;
        el.style.width = el.style.height = `calc(${size})`;
        // left/top place the centre of the blob
        el.style.left = `calc(${random(0, 100)}vw - ${size} / 2)`;
        el.style.top = `calc(${random(0, 100)}vh - ${size} / 2)`;
        const colour = colours[((n % colours.length) + colours.length) % colours.length];
        // The middle stop keeps the colour rich instead of fading from the centre on.
        el.style.background = `radial-gradient(closest-side, rgb(${colour} / var(--blob-alpha)), rgb(${colour} / calc(var(--blob-alpha) * .65)) 45%, transparent)`;
        const x = random(-20, 20), y = random(-20, 20), grow = random(-0.2, 0.3);
        return (t) => `translate(${x * t}vw, ${y * t}vh) scale(${1 + grow * t})`;
      },
    },
    {
      name: 'floaters', every: 2.4, seconds: [18, 33], opacity: 1, fade: 0.35, // how faint they are is set per theme in custom.css
      look(el, random) {
        // The smaller half of the sizes comes up twice as often as the larger one
        const size = random() < 2 / 3 ? random(2.5, 8.25) : random(8.25, 14);
        el.style.width = el.style.height = `${size}rem`;
        el.style.filter = `opacity(${random(0.8, 1)})`; // each one a little differently faint
        el.style.left = `${random(0, 92)}vw`;
        el.style.top = `${random(10, 90)}vh`;
        el.style.maskImage = `url("${symbols[Math.floor(random(0, symbols.length))]}")`;
        const x = random(-12, 12), y = random(-30, -10), angle = random(-20, 20), turn = random(-25, 25);
        return (t) => `translate(${x * t}vw, ${y * t}vh) rotate(${angle + turn * t}deg)`;
      },
    },
  ];

  // Items of fixed size follow the size of the viewport: "every" holds for 1920×1080, a smaller screen
  // gets fewer of them, a larger one up to twice as many.
  const DENSEST = 2;
  const density = () => Math.min(DENSEST, Math.max(0.3, (innerWidth * innerHeight) / (1920 * 1080)));

  // Builds both layers from the stored seed, or from a new one. Returns a function that fades them out.
  function show({ fresh = false } = {}) {
    let saved = fresh ? null : JSON.parse(sessionStorage.getItem(SEED));
    saved ??= { seed: Math.floor(Math.random() * 2 ** 32), start: Date.now() };
    sessionStorage.setItem(SEED, JSON.stringify(saved));
    ({ seed, start } = saved);

    const parts = kinds.map((kind, index) => {
      const blobs = kind.name === 'blobs';
      if (blobs && !target && !from.opacity && !from.direction) return null;
      const layer = document.body.appendChild(document.createElement('div'));
      layer.className = kind.name;
      layer.setAttribute('aria-hidden', 'true');
      if (fresh) layer.animate([{ opacity: 0 }, { opacity: 1 }], 800);
      const shown = new Set();
      // Adds every item that is in flight right now and not on screen yet.
      function update() {
        // Items are drawn for the densest case, the viewport decides how many of them appear.
        const every = kind.every / DENSEST;
        // Items that scale with the viewport look equally dense with the same number on every screen.
        const share = (kind.scales ? 1 : density()) / DENSEST;
        const now = (Date.now() - start) / 1000;
        const [shortest, longest] = kind.seconds;
        for (let n = Math.floor((now - longest) / every) - 1; n <= now / every; n++) {
          const random = generator(index, n);
          const born = (n + random()) * every;
          const seconds = random(shortest, longest);
          const age = now - born;
          if (shown.has(n) || age < 0 || age >= seconds) continue;
          // Also remember the left out ones: a resize must not make them appear halfway through.
          shown.add(n);
          if (random() >= share) continue;

          const el = document.createElement('i');
          const at = kind.look(el, random, n);
          layer.append(el);
          const fade = kind.fade ?? 0.2;
          const flight = el.animate(
            [
              { transform: at(0), opacity: 0 },
              // Part of the flight spent fading in, and the same again fading out
              { transform: at(fade), opacity: kind.opacity, offset: fade },
              { transform: at(1 - fade), opacity: kind.opacity, offset: 1 - fade },
              { transform: at(1), opacity: 0 },
            ],
            { duration: seconds * 1000 },
          );
          flight.currentTime = age * 1000;
          flight.onfinish = () => el.remove();
        }
      }

      update();
      const timer = setInterval(update, 1000);
      if (blobs) {
        blobLayer = layer;
        if (!fresh) fadeBlobs(layer, from);
        from = { opacity: target, direction: 0 }; // switching the background off and on again starts settled
      }
      return { layer, timer };
    }).filter(Boolean);

    return () => {
      for (const { layer, timer } of parts) {
        clearInterval(timer);
        layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: 'forwards' }).onfinish = () => layer.remove();
      }
    };
  }

  // Switch in the navigation bar
  const icon =
    '<svg height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M10 4l1.9 5.1L17 11l-5.1 1.9L10 18l-1.9-5.1L3 11l5.1-1.9z"/><path d="M19 3v5M16.500 5.500h5M18 16v4M16 18h4"/><path class="slash" d="M3 21L21 3"/></svg>';
  let off = localStorage.getItem(OFF) === '1';
  let hide = null;

  const buttons = [...document.querySelectorAll('nav .hextra-theme-toggle')].map((themeToggle) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'background-toggle';
    button.innerHTML = icon;
    button.addEventListener('click', () => {
      off = !off;
      localStorage.setItem(OFF, off ? '1' : '0');
      apply(true);
    });
    themeToggle.parentElement.before(button);
    return button;
  });

  function apply(switched = false) {
    root.classList.toggle('background-off', off);
    for (const button of buttons) {
      button.title = off ? 'Hintergrund einschalten' : 'Hintergrund ausschalten';
      button.setAttribute('aria-label', 'Hintergrund');
      button.setAttribute('aria-pressed', String(!off));
    }
    // With reduced motion the still picture from the stylesheet is shown instead.
    if (still) return;
    if (off) {
      hide?.();
      hide = null;
    } else {
      hide = show({ fresh: switched });
    }
  }

  apply();
})();
