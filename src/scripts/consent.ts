// Analytics consent. Google's script is only downloaded after the visitor accepts.
const KEY = 'lv:analytics-consent';
const GA_ID = 'G-4C3PLSPMX1';
// This container already configures GA_ID, so adding a gtag config call would double-count.
const GTM_ID = 'GTM-KLQF3LWG';
type Choice = 'granted' | 'denied';

const w = window as unknown as Record<string, unknown> & { dataLayer?: unknown[] };
let memory: Choice | null = null; // used when storage is blocked
let loaded = false;

const read = (): Choice | null => {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'granted' || v === 'denied') return v;
  } catch {}
  return memory;
};
const save = (c: Choice) => {
  memory = c;
  try { localStorage.setItem(KEY, c); } catch {}
};

function gtag(..._args: unknown[]) {
  // Google's tag expects the Arguments object itself, not an array
  (w.dataLayer ??= []).push(arguments);
}

function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  if (!import.meta.env.PROD) return; // local development does not count as visits
  // Visitors are only asked about statistics, so advertising stays off
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(s);
}

function removeAnalytics() {
  w[`ga-disable-${GA_ID}`] = true;
  const parts = location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (/^_ga(_|$)/.test(name)) for (const d of domains) document.cookie = `${name}=; path=/; max-age=0${d}`;
  }
}

if (read() === 'granted') loadAnalytics();

const banner = document.querySelector<HTMLElement>('[data-consent]'); // hidden pages have none
if (banner) {
  let opener: HTMLElement | null = null;
  let timer = 0;

  const open = () => {
    clearTimeout(timer);
    banner.classList.remove('sent', 'drift');
    banner.hidden = false;
  };
  const choose = (c: Choice) => {
    if (banner.matches('.sent, .drift')) return; // already leaving
    save(c);
    if (c === 'granted') loadAnalytics();
    else removeAnalytics();
    banner.classList.add(c === 'granted' ? 'sent' : 'drift');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer = window.setTimeout(() => {
      // A script that is already running can't be unloaded: start clean without it
      if (c === 'denied' && loaded) { removeAnalytics(); location.reload(); return; }
      banner.hidden = true;
      opener?.focus({ preventScroll: true });
      opener = null;
    }, still ? 0 : 1000);
  };

  banner.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach((b) =>
    b.addEventListener('click', () => choose(b.dataset.choice as Choice)));
  document.querySelectorAll<HTMLButtonElement>('[data-consent-open]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', () => { opener = b; open(); banner.focus({ preventScroll: true }); });
  });
  if (!read()) open();
}

export {};
