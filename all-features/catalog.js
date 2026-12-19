// The feature catalog's switch names the group on the screen: the last whose top has passed a line a third of the way
// down, or the first before any has. A switch with no room for every name scrolls sideways to keep that group's name in
// view.
// catalog.css hides every picture of the entries until is-released, which is set once the browser has shown the first
// picture, which the build marks elementtiming, at the first scroll, or RELEASE_BY ms after load, and at once where no
// such paint will come, as pager.js does on the site's pages.
{
  const RELEASE_BY = 3000;
  const first = document.querySelector('.catalog img[elementtiming]');
  const release = () => document.body.classList.add('is-released');
  if (!first?.offsetParent || scrollY > 0 || !window.PerformanceObserver?.supportedEntryTypes?.includes('element')) {
    release();
  } else {
    addEventListener('scroll', release, { once: true, passive: true });
    addEventListener('load', () => setTimeout(release, RELEASE_BY));
    new PerformanceObserver((list) => { if (list.getEntries().some((entry) => entry.element === first)) release(); })
      .observe({ type: 'element', buffered: true });
  }
}
{
  const names = document.querySelector('.catalog .groups > div');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const links = [...names.querySelectorAll('a')];
  const groups = links.map(link => document.getElementById(link.hash.slice(1)));
  // The line is a third of the way down a screen at most TALL pixels high, so a capture of the whole page, whose
  // screen is as tall as the page, marks the group at its top too.
  const TALL = 1080;
  let shown = 0, asked = false;
  const mark = () => {
    asked = false;
    const line = Math.min(innerHeight, TALL) / 3;
    const at = Math.max(0, groups.findLastIndex(group => group.getBoundingClientRect().top <= line));
    if (at === shown) return;
    shown = at;
    links.forEach((link, index) => link.setAttribute('aria-current', String(index === at)));
    names.scrollTo({ left: links[at].offsetLeft - (names.clientWidth - links[at].offsetWidth) / 2, behavior: still ? 'instant' : 'smooth' });
  };
  addEventListener('scroll', () => { if (!asked) { asked = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
}
