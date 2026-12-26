// Filters the article list by words and topic. Each article carries its own text in data-search.
const root = document.querySelector<HTMLElement>('[data-post-search]');

if (root) {
  const input = root.querySelector<HTMLInputElement>('input[type="search"]')!;
  const count = root.querySelector<HTMLElement>('[role="status"]')!;
  const none = document.querySelector<HTMLElement>('[data-no-results]')!;
  const groups = [...document.querySelectorAll<HTMLElement>('[data-posts]')];

  /** Lower case, no accents, words separated by single spaces: "Cómo" is found by "como". */
  const plain = (s: string) =>
    ` ${s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()}`;

  const posts = [...document.querySelectorAll<HTMLElement>('[data-search]')].map((el) => ({
    el, text: plain(el.dataset.search!), topics: el.dataset.topics!.split(' '),
  }));

  const update = () => {
    const words = plain(input.value).split(' ').filter(Boolean);
    const topic = root.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.value ?? '';
    let found = 0;
    for (const p of posts) {
      // Every word has to start some word of the article, so "ai" doesn't find "claim"
      const match = (!topic || p.topics.includes(topic)) && words.every((w) => p.text.includes(` ${w}`));
      p.el.hidden = !match;
      if (match) found++;
    }
    groups.forEach((g) => (g.hidden = !g.querySelector('[data-search]:not([hidden])')));
    none.hidden = found > 0;
    const filtered = words.length > 0 || topic !== '';
    count.textContent = !filtered || !found ? '' : found === 1 ? root.dataset.one! : root.dataset.many!.replace('{n}', String(found));
  };

  root.addEventListener('input', update);
  none.querySelector('button')!.addEventListener('click', () => {
    input.value = '';
    root.querySelector<HTMLInputElement>('input[type="radio"]')!.checked = true;
    update();
    input.focus();
  });
  // Coming back from an article, the browser refills the form
  addEventListener('pageshow', update);
}
