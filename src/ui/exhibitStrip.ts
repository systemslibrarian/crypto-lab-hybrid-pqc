// The exhibit strip: one jump link per section of this long page, numbered 01,
// 02, ... in page order. The number is aria-hidden, so a screen reader names
// each link by its title alone. The link of the section being read carries
// aria-current="true": the last section whose top has passed a line just under
// the sticky top bar.

import { el } from './dom.ts';

export interface Exhibit {
  /** The section's own id, the link's fragment target. */
  id: string;
  /** The section's own short name (its heading without the emoji). */
  title: string;
}

export function buildExhibitStrip(exhibits: readonly Exhibit[]): HTMLElement {
  return el('nav', { class: 'exhibit-strip', 'aria-label': 'Exhibits' }, [
    el(
      'ol',
      { role: 'list' },
      exhibits.map((exhibit, index) =>
        el('li', {}, [
          el('a', { class: 'exhibit-strip-item', href: `#${exhibit.id}` }, [
            el('span', { class: 'exhibit-strip-num', 'aria-hidden': 'true' }, String(index + 1).padStart(2, '0')),
            ` ${exhibit.title}`,
          ]),
        ]),
      ),
    ),
  ]);
}

export function trackCurrentExhibit(strip: HTMLElement): void {
  const links = Array.from(strip.querySelectorAll<HTMLAnchorElement>('a.exhibit-strip-item[href^="#"]'));
  if (links.length === 0) return;

  const update = (): void => {
    // Just under the sticky top bar, where a jumped-to section's top lands.
    const line = 96;
    let current: HTMLAnchorElement | null = null;
    for (const link of links) {
      const target = document.getElementById(link.hash.slice(1));
      if (target && target.getBoundingClientRect().top <= line) current = link;
    }
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  // Browsers fire scroll at most once per frame, so update needs no throttle.
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
  update();
}
