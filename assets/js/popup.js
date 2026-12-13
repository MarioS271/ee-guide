// Popup of the formula collection: large formula, description, units and rearrangements.
(() => {
  const popup = document.getElementById("formula-popup");
  const formulas = JSON.parse(document.getElementById("formula-data").textContent);
  const placeholder = /«(\w+)»/g;
  let currentVariables;
  // Constants behave like variables and show their value instead of a unit. They are written directly
  // in the formulas: \pi, and e as the base of a power.
  const constants = [
    { key: "const_pi", tex: "\\pi", symbol: "3,14159", pattern: /\\pi(?![a-zA-Z])/g },
    { key: "const_e", tex: "e", symbol: "2,71828", pattern: /(?<![a-zA-Z\\])e(?=\^)/g },
  ];
  // Pending "show the variable again" timers of tapped units
  const timers = new Map();
  const tapDuration = 3000;

  function create(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  // Every variable and constant gets a data-var attribute so that its unit or value can be shown on hover.
  function render(target, source, displayMode) {
    const tex = constants.reduce((result, c) => result.replace(c.pattern, `«${c.key}»`), source);
    const marked = tex.replace(placeholder, (match, key, offset) => {
      const variable = currentVariables[key].tex;
      const wrapped = `\\htmlData{var=${key}}{${variable}}`;
      // KaTeX places an exponent or index of a wrapped variable by the height of the box, so it would
      // sit higher on a tall letter than on a small one. \smash hides that height, \vphantom gives it
      // back to the line.
      const scripted = /^\s*[\^_]/.test(tex.slice(offset + match.length));
      return scripted ? `\\vphantom{${variable}}\\smash{${wrapped}}` : wrapped;
    });
    katex.render(marked, target, { displayMode, trust: true, strict: false, throwOnError: false });
  }

  // Bounding box of the visible characters. The box of the element itself does not match
  // what you see for subscripts and fractions.
  function glyphRect(el) {
    const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity, fontSize;
    while (texts.nextNode()) {
      const node = texts.currentNode;
      if (!node.data.replace(/[\s​]/g, "")) continue;
      // The first character is the base of the variable, an index after it is smaller.
      fontSize ??= getComputedStyle(node.parentElement).fontSize;
      range.selectNodeContents(node);
      const box = range.getBoundingClientRect();
      left = Math.min(left, box.left);
      top = Math.min(top, box.top);
      right = Math.max(right, box.right);
      bottom = Math.max(bottom, box.bottom);
    }
    return { left, top, width: right - left, height: bottom - top, fontSize };
  }

  function showUnit(el, unit, width) {
    // A unit much wider than the variable pushes the neighbours aside.
    const unitWidth = unit.offsetWidth;
    if (unitWidth > width * 1.7) el.style.margin = `0 ${(unitWidth - width) / 2 + 2}px`;
    el.classList.add("shows-unit");
  }

  function showVariable(el) {
    el.style.margin = "";
    el.classList.remove("shows-unit");
  }

  function clearTimers() {
    for (const [el, timer] of timers) {
      clearTimeout(timer);
      showVariable(el);
    }
    timers.clear();
  }

  // Short vibration; browsers without the Vibration API (Safari) stay silent.
  const tick = () => navigator.vibrate?.(15);

  // On narrow screens the popup scrolls sideways. The formulas start centred in the visible width, not
  // in the wider content (see custom.css).
  function setVisibleWidth() {
    const body = popup.querySelector(".body");
    const style = getComputedStyle(body);
    const visible = body.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    body.style.setProperty("--visible-width", `${visible}px`);
  }

  // Where content continues beyond a side of the scrolling area, it blurs and fades out towards that
  // side. The overlays are stronger the more content is hidden there, up to fadeDistance.
  const body = popup.querySelector(".body");
  const fadeDistance = 32;
  const edges = ["top", "right", "bottom", "left"].map((side) => {
    const edge = create("div", `edge edge-${side}`);
    edge.setAttribute("aria-hidden", "true");
    popup.append(edge);
    return { side, edge };
  });

  function updateEdges() {
    const hidden = {
      top: body.scrollTop,
      right: body.scrollWidth - body.clientWidth - body.scrollLeft,
      bottom: body.scrollHeight - body.clientHeight - body.scrollTop,
      left: body.scrollLeft,
    };
    for (const { side, edge } of edges) {
      edge.style.opacity = Math.min(1, Math.max(0, hidden[side] - 1) / fadeDistance);
      // Cover the visible area without the scrollbars.
      if (side !== "bottom") edge.style.top = `${body.offsetTop}px`;
      else edge.style.top = `${body.offsetTop + body.clientHeight - edge.offsetHeight}px`;
      if (side !== "right") edge.style.left = `${body.offsetLeft}px`;
      else edge.style.left = `${body.offsetLeft + body.clientWidth - edge.offsetWidth}px`;
      if (side === "top" || side === "bottom") edge.style.width = `${body.clientWidth}px`;
      else edge.style.height = `${body.clientHeight}px`;
    }
  }
  body.addEventListener("scroll", updateEdges, { passive: true });

  function layout() {
    setVisibleWidth();
    buildHitAreas();
    updateEdges();
  }

  // Puts a fixed hover area over every variable. It stays in place while the formula
  // makes room for a wide unit.
  function buildHitAreas() {
    clearTimers();
    for (const old of popup.querySelectorAll(".hit, .unit")) old.remove();
    for (const view of popup.querySelectorAll(".formula-view")) {
      const origin = view.getBoundingClientRect();
      const measured = [...view.querySelectorAll("[data-var]")].map((el) => ({
        el,
        glyphs: glyphRect(el),
        box: el.getBoundingClientRect(),
      }));
      for (const { el, glyphs, box } of measured) {
        const unit = create("span", "unit", currentVariables[el.dataset.var].symbol);
        unit.style.left = `${glyphs.left + glyphs.width / 2 - box.left}px`;
        unit.style.top = `${glyphs.top + glyphs.height / 2 - box.top}px`;
        // As large as the character it replaces, so that it stays small in exponents and fractions.
        unit.style.fontSize = glyphs.fontSize;
        el.append(unit);

        const hit = create("span", "hit");
        // Fingers need a larger target than a mouse pointer.
        const touch = matchMedia("(pointer: coarse)").matches;
        const width = Math.max(glyphs.width + 4, touch ? 32 : 18);
        const height = Math.max(glyphs.height, touch ? 32 : 0);
        hit.style.left = `${glyphs.left - origin.left - (width - glyphs.width) / 2}px`;
        hit.style.top = `${glyphs.top - origin.top - (height - glyphs.height) / 2}px`;
        hit.style.width = `${width}px`;
        hit.style.height = `${height}px`;
        // Mouse: the unit is shown while hovering.
        hit.addEventListener("pointerenter", (event) => {
          if (event.pointerType === "mouse") showUnit(el, unit, glyphs.width);
        });
        hit.addEventListener("pointerleave", (event) => {
          if (event.pointerType === "mouse") showVariable(el);
        });
        // Touch and pen: a tap shows the unit for a while, with a vibration at both switches.
        hit.addEventListener("click", (event) => {
          if (event.pointerType === "mouse") return;
          clearTimeout(timers.get(el));
          if (!timers.has(el)) {
            showUnit(el, unit, glyphs.width);
            tick();
          }
          timers.set(el, setTimeout(() => {
            timers.delete(el);
            showVariable(el);
            tick();
          }, tapDuration));
        });
        view.append(hit);
      }
    }
  }

  function open(id) {
    const formula = formulas[id];
    currentVariables = Object.fromEntries([...constants, ...formula.variables].map((v) => [v.key, v]));
    popup.querySelector("h2").textContent = formula.name;
    popup.querySelector(".description").textContent = formula.description;
    render(popup.querySelector(".large"), formula.formula, true);

    const expanded = popup.querySelector(".expanded");
    expanded.hidden = !formula.expanded;
    if (formula.expanded) render(expanded, formula.expanded, true);

    popup.querySelector(".units tbody").replaceChildren(
      ...formula.variables.map((v) => {
        const row = create("tr");
        const symbol = create("td");
        katex.render(v.tex, symbol, { throwOnError: false });
        row.append(symbol, create("td", "", v.name), create("td", "", v.symbol), create("td", "", v.unitName));
        return row;
      })
    );

    const rearrangements = formula.rearrangements || [];
    const list = popup.querySelector(".rearrangements");
    list.hidden = list.previousElementSibling.hidden = !rearrangements.length;
    list.replaceChildren(
      ...rearrangements.map((r) => {
        const item = create("li");
        const view = create("span", "formula-view");
        render(view, `\\displaystyle ${r.tex}`, false);
        const wrapper = create("div");
        wrapper.append(view);
        item.append(wrapper, create("span", "note", r.text));
        return item;
      })
    );

    const related = popup.querySelector(".related");
    related.hidden = !formula.related.url;
    if (formula.related.url) {
      const link = related.querySelector("a");
      link.href = formula.related.url;
      link.textContent = formula.related.title;
      link.className = formula.related.category ? `cat cat-${formula.related.category}` : "";
    }

    popup.showModal();
    popup.focus(); // otherwise the close button gets a focus ring when opening
    body.scrollTo(0, 0);
    updateEdges();
    // Measure only once the math fonts are loaded.
    document.fonts.ready.then(layout);
  }

  for (const row of document.querySelectorAll(".formulas tr[data-search]")) {
    row.addEventListener("click", (event) => {
      if (!event.target.closest("a")) open(row.id);
    });
  }
  window.addEventListener("resize", () => popup.open && layout());
  popup.querySelector(".close").addEventListener("click", () => popup.close());
  popup.addEventListener("close", clearTimers);
})();
