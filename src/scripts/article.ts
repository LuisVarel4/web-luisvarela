// Article pages: marks the section being read in the contents list, adds copy buttons to code,
// and shows the button that goes back to the top.
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc] a')];
const sections = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));

if (links.length) {
  const list = links[0].closest<HTMLElement>('[data-toc]')!;
  let current = -1;
  let queued = false;
  const update = () => {
    queued = false;
    // The last heading that has gone past the top third of the screen
    let next = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.3) next = i; });
    if (next === current) return;
    links[current]?.removeAttribute('aria-current');
    links[next]?.setAttribute('aria-current', 'true');
    current = next;
    const link = links[next];
    if (link) list.scrollTo({ top: link.offsetTop - list.clientHeight / 2 });
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

const prose = document.querySelector<HTMLElement>('[data-copy]');
if (prose && navigator.clipboard) {
  const { copy = '', copied = '' } = prose.dataset;
  prose.querySelectorAll<HTMLElement>('.code').forEach((block) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = copy;
    button.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(block.querySelector('pre')!.innerText.trimEnd()); } catch { return; }
      button.textContent = copied;
      setTimeout(() => (button.textContent = copy), 1600);
    });
    block.querySelector('.code-bar')!.append(button);
  });
}

const toTop = document.querySelector<HTMLElement>('[data-to-top]');
if (toTop) {
  const footer = document.querySelector('footer');
  let queued = false;
  const update = () => {
    queued = false;
    // The footer has its own link to the top
    const atFooter = !!footer && footer.getBoundingClientRect().top < innerHeight - 40;
    toTop.classList.toggle('is-shown', scrollY > innerHeight * 1.2 && !atFooter);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
  toTop.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
}
