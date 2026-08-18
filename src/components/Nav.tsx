'use client';

import { useEffect, useState } from 'react';
import { site } from '@/data/site';

export default function Nav() {
  const [active, setActive] = useState(site.stops[0].id);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // show the top bar once the hero is behind you
    const onScroll = () => setScrolled(window.scrollY > 260);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // one observer drives both the rail and the top bar
    const sections = site.stops
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <header className={`topbar${scrolled ? ' is-visible' : ''}`}>
        <div className="topbar-inner">
          <button className="topbar-name" onClick={() => goTo('intro')}>
            {site.name}
          </button>

          <nav className="topbar-nav" aria-label="Sections">
            {site.stops
              .filter((s) => s.id !== 'intro')
              .map((s) => (
                <button
                  key={s.id}
                  className={`nav-link${active === s.id ? ' is-active' : ''}`}
                  onClick={() => goTo(s.id)}
                  aria-current={active === s.id ? 'true' : undefined}
                >
                  {s.label}
                </button>
              ))}
          </nav>

          <a className="topbar-cta" href={`mailto:${site.email}`}>
            Get in touch ↗
          </a>
        </div>
      </header>

      <nav className="rail" aria-label="Sections">
        <div className="rail-inner">
          <span className="rail-line" aria-hidden="true" />
          <span className="rail-runner" aria-hidden="true" />
          <ul className="rail-stops">
            {site.stops.map((stop) => (
              <li key={stop.id} className={`rail-stop${active === stop.id ? ' is-active' : ''}`}>
                <button
                  onClick={() => goTo(stop.id)}
                  aria-current={active === stop.id ? 'true' : undefined}
                >
                  {stop.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
