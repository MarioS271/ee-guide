// Animated background: colour blobs wander slowly, now and then a component symbol floats past.
// The whole picture follows from a seed and the time since its start. Both are kept per tab,
// so every page of a visit shows the same, continuing background.
(() => {
  const symbols = document.currentScript.dataset.symbols.split(' ');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SEED = 'background-seed'; // per tab
  const OFF = 'background-off'; // remembered by the browser
  const root = document.documentElement;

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

  const colours = ['59 130 246', '139 92 246', '16 185 129'];

  // Item number n of a kind appears at about n * every seconds (negative n: before the start).
  const kinds = [
    {
      name: 'blobs', every: 17, seconds: [60, 100], opacity: 1,
      look(el, random, n) {
        const size = random(35, 65);
        el.style.width = el.style.height = `${size}rem`;
        // left/top place the centre of the blob
        el.style.left = `calc(${random(0, 100)}vw - ${size / 2}rem)`;
        el.style.top = `calc(${random(0, 100)}vh - ${size / 2}rem)`;
        el.style.background = `radial-gradient(closest-side, rgb(${colours[((n % 3) + 3) % 3]} / .16), transparent)`;
        const x = random(-20, 20), y = random(-20, 20), grow = random(-0.2, 0.3);
        return (t) => `translate(${x * t}vw, ${y * t}vh) scale(${1 + grow * t})`;
      },
    },
    {
      name: 'floaters', every: 5, seconds: [22, 40], opacity: 0.16,
      look(el, random) {
        el.style.width = el.style.height = `${random(3, 7)}rem`;
        el.style.left = `${random(0, 92)}vw`;
        el.style.top = `${random(10, 90)}vh`;
        el.style.maskImage = `url("${symbols[Math.floor(random(0, symbols.length))]}")`;
        const x = random(-12, 12), y = random(-30, -10), angle = random(-20, 20), turn = random(-25, 25);
        return (t) => `translate(${x * t}vw, ${y * t}vh) rotate(${angle + turn * t}deg)`;
      },
    },
  ];

  // Builds both layers from the stored seed, or from a new one. Returns a function that fades them out.
  function show({ fresh = false } = {}) {
    let saved = fresh ? null : JSON.parse(sessionStorage.getItem(SEED));
    saved ??= { seed: Math.floor(Math.random() * 2 ** 32), start: Date.now() };
    sessionStorage.setItem(SEED, JSON.stringify(saved));
    ({ seed, start } = saved);

    const parts = kinds.map((kind, index) => {
      const layer = document.body.appendChild(document.createElement('div'));
      layer.className = kind.name;
      layer.setAttribute('aria-hidden', 'true');
      if (fresh) layer.animate([{ opacity: 0 }, { opacity: 1 }], 800);
      const shown = new Set();
      // Adds every item that is in flight right now and not on screen yet.
      function update() {
        const now = (Date.now() - start) / 1000;
        const [shortest, longest] = kind.seconds;
        for (let n = Math.floor((now - longest) / kind.every) - 1; n <= now / kind.every; n++) {
          const random = generator(index, n);
          const born = (n + random()) * kind.every;
          const seconds = random(shortest, longest);
          const age = now - born;
          if (shown.has(n) || age < 0 || age >= seconds) continue;

          const el = document.createElement('i');
          const at = kind.look(el, random, n);
          layer.append(el);
          const flight = el.animate(
            [
              { transform: at(0), opacity: 0 },
              { transform: at(0.2), opacity: kind.opacity, offset: 0.2 },
              { transform: at(0.8), opacity: kind.opacity, offset: 0.8 },
              { transform: at(1), opacity: 0 },
            ],
            { duration: seconds * 1000 },
          );
          flight.currentTime = age * 1000;
          flight.onfinish = () => el.remove();
          shown.add(n);
        }
      }

      update();
      return { layer, timer: setInterval(update, 1000) };
    });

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
    '<circle cx="9" cy="9" r="6"/><circle cx="16" cy="16" r="5"/><path class="slash" d="M3 21L21 3"/></svg>';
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
