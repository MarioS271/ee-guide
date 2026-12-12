// Filters the formula tables while typing.
(() => {
  const input = document.getElementById("formula-search");
  const groups = [...document.querySelectorAll(".formulas section tbody")];
  const sections = [...document.querySelectorAll(".formulas section")];
  const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ{}\\$]/g, "");

  function filter() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const group of groups) {
      let visible = 0;
      for (const row of group.querySelectorAll("tr[data-search]")) {
        const text = normalize(row.dataset.search);
        row.hidden = !words.every((word) => text.includes(word));
        if (!row.hidden) visible++;
      }
      group.hidden = visible === 0;
      total += visible;
    }
    for (const section of sections) section.hidden = !section.querySelector("tbody:not([hidden])");
    document.getElementById("formula-empty").hidden = total > 0;
  }

  input.addEventListener("input", filter);
  filter();
})();
