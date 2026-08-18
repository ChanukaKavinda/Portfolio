import { site } from '@/data/site';

function ArrowDown() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M8 2v11M3.5 8.5L8 13l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="intro" className="section hero">
      <div className="hero-eyebrow reveal reveal-1">
        <span className="pulse" aria-hidden="true" />
        <span className="t-mono">
          {site.location} · {site.status}
        </span>
      </div>

      <h1 className="t-display reveal reveal-2">{site.headline}</h1>
      <p className="t-lead reveal reveal-3">{site.intro}</p>

      <div className="hero-actions reveal reveal-4">
        <a className="btn" href={`mailto:${site.email}`}>
          Get in touch
        </a>
        <a className="btn btn-ghost" href={site.resumeUrl} download>
          <ArrowDown />
          Download CV
        </a>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="section">
      <header className="section-head">
        <span className="t-mono">Work &amp; education</span>
        <h2 className="t-h2">Where I&rsquo;ve been building.</h2>
      </header>

      {site.work.map((job) => (
        <article className="row" key={job.title}>
          <div className="row-meta">{job.period}</div>
          <div>
            <div className="row-title">
              <h3 className="t-h3">{job.title}</h3>
              <span className="row-org">{job.org}</span>
            </div>
            <p className="row-body">{job.body}</p>
            <ul className="chips">
              {job.chips.map((c) => (
                <li className="chip" key={c}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <header className="section-head">
        <span className="t-mono">Selected projects</span>
        <h2 className="t-h2">Things I shipped, and what they solve.</h2>
      </header>

      {site.projects.map((p) => (
        <article className="row" key={p.name}>
          <div className="row-meta">{p.year}</div>
          <div>
            <div className="row-title">
              {p.href ? (
                <a className="proj-link t-h3" href={p.href} target="_blank" rel="noreferrer">
                  {p.name}
                  <span className="arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                <h3 className="t-h3">{p.name}</h3>
              )}
              <span className="row-org">{p.note}</span>
            </div>
            <p className="row-body">{p.body}</p>
            <ul className="chips">
              {p.chips.map((c) => (
                <li className="chip" key={c}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Toolkit() {
  return (
    <section id="toolkit" className="section">
      <header className="section-head">
        <span className="t-mono">Toolkit</span>
        <h2 className="t-h2">What I reach for.</h2>
      </header>

      {site.toolkit.map((group) => (
        <div className="kit-row" key={group.label}>
          <div className="row-meta">{group.label}</div>
          <ul className="chips">
            {group.items.map((item) => (
              <li className="chip chip-muted" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <header className="section-head">
        <span className="t-mono">Contact</span>
        <h2 className="t-h2">Hiring, or want to build something?</h2>
      </header>

      <p className="t-body" style={{ marginBottom: 28 }}>
        I read everything and reply within a day or two. Internships, junior roles and freelance
        Flutter work are all welcome.
      </p>

      <a className="mail" href={`mailto:${site.email}`}>
        {site.email}
      </a>

      <ul className="socials">
        {site.socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <span className="t-mono">
        © {new Date().getFullYear()} {site.name}
      </span>
      <span className="t-mono">Built with Next.js</span>
    </footer>
  );
}
