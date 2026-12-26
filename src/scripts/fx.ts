// Project pages: marks what is on screen with .is-on, so the diagrams' animations start when
// they are seen and stop when they are not. data-fx="once" stays on after the first time.
const fxItems = document.querySelectorAll<HTMLElement>('[data-fx]');

if (!('IntersectionObserver' in window)) {
  fxItems.forEach((el) => el.classList.add('is-on'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle('is-on', isIntersecting);
        if (isIntersecting && (target as HTMLElement).dataset.fx === 'once') io.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  fxItems.forEach((el) => io.observe(el));
}
