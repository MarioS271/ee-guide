// Component tiles: a click copies the SVG source of the symbol.
(() => {
  // navigator.clipboard only exists on https and localhost.
  async function copy(text) {
    if (navigator.clipboard) return navigator.clipboard.writeText(text);
    const area = document.body.appendChild(document.createElement('textarea'));
    area.value = text;
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) throw new Error('copy failed');
  }

  for (const tile of document.querySelectorAll('.component')) {
    const hint = tile.querySelector('.hint');
    const label = hint.textContent;
    let timer;
    tile.addEventListener('click', async () => {
      try {
        await copy(tile.querySelector('svg').outerHTML);
        hint.textContent = 'Copied!';
      } catch {
        hint.textContent = 'Copy failed';
      }
      tile.classList.add('copied');
      clearTimeout(timer);
      timer = setTimeout(() => {
        tile.classList.remove('copied');
        hint.textContent = label;
      }, 1500);
    });
  }
})();
