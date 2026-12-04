import React from 'react';
import { email, profiles, projects, publications } from './content.js';

export function pageFor(pathname) {
  const path = pathname.replace(/\/+$/, '');
  if (!path) return 'home';
  if (path === '/past-work') return 'work';
  return 'missing';
}

function Arrow({ external = false }) {
  if (external) return <span className="outbound-arrow" aria-hidden="true" />;
  return <span aria-hidden="true">→</span>;
}

function Header({ page }) {
  return (
    <header className="site-header shell">
      <a className="brand" href="/" aria-label="Oz Gitelson home">
        <span className="brand-mark" aria-hidden="true">OG</span>
        <span>Oz Gitelson</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/" aria-current={page === 'home' ? 'page' : undefined}>About</a>
        <a href="/past-work/" aria-current={page === 'work' ? 'page' : undefined}>Past Work</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer shell">
      <p>I like solving hard problems. If you have an interesting one, <a href={email}>reach out.</a></p>
      <nav aria-label="Elsewhere">
        {profiles.map(([label, url]) => (
          <a href={url} key={url}>{label} <Arrow external /></a>
        ))}
      </nav>
    </footer>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <h1>Hi, I’m <em>Oz.</em></h1>
          <p className="lead">I work on healthcare problems at <strong>Palantir.</strong></p>
          <p>Before that, I studied computer science at Yale and worked in the Social Robotics Lab, where I built systems for human–robot collaboration and multimodal stress detection.</p>
          <div className="hero-actions">
            <a className="button" href="/past-work/">Explore past work <Arrow /></a>
            <a className="text-link" href={email}>Get in touch <Arrow external /></a>
          </div>
        </div>
        <div className="portrait">
          <img src="/assets/images/headshot.jpeg" alt="Oz Gitelson" width="3031" height="2487" fetchPriority="high" />
        </div>
      </section>
      <nav className="work-links" aria-label="Explore past work">
        <a href="/past-work/#publications">Publications <Arrow /></a>
        <a href="/past-work/#projects">Projects <Arrow /></a>
      </nav>
    </>
  );
}

function AuthorList({ authors }) {
  const [before, after] = authors.split('Oz Gitelson');
  return <p className="authors">{before}<strong>Oz Gitelson</strong>{after}</p>;
}

function Work() {
  return (
    <>
      <div className="work-heading">
        <h1>Past <em>work.</em></h1>
        <nav aria-label="On this page">
          <a href="#publications">Publications <span aria-hidden="true">↓</span></a>
          <a href="#projects">Projects <span aria-hidden="true">↓</span></a>
        </nav>
      </div>
      <section className="work-section" id="publications" aria-labelledby="publications-heading">
        <div className="section-heading">
          <h2 id="publications-heading">Publications</h2>
          <p>* Equal contribution</p>
        </div>
        <ul className="publications">
          {publications.map(({ title, authors, venue, year, links }) => (
            <li className="publication" key={title}>
              <span className="year">{year}</span>
              <div>
                <h3>{title}</h3>
                <AuthorList authors={authors} />
                <p className="venue">{venue}</p>
                <div className="paper-links">
                  {links.map(([label, href]) => (
                    <a key={href} href={href} aria-label={`${label}: ${title}`}>{label} <Arrow external /></a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="work-section" id="projects" aria-labelledby="projects-heading">
        <div className="section-heading"><h2 id="projects-heading">Projects</h2></div>
        <ul className="project-grid">
          {projects.map(({ title, image, alt, description }) => (
            <li className="project" key={title}>
              <img src={`/assets/images/${image}`} alt={alt} loading="lazy" decoding="async" />
              <div className="project-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default function App({ page }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header page={page} />
      <main id="main" className="shell">
        {page === 'home' && <Home />}
        {page === 'work' && <Work />}
        {page === 'missing' && (
          <div className="work-heading">
            <h1>Page not found.</h1>
            <a className="text-link" href="/">Back home <Arrow /></a>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
