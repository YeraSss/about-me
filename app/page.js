"use client";

import { useEffect, useState } from "react";
import { content, links } from "./content";

function Section({ title, children }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  const [lang, setLang] = useState("ru");

  // Remember the visitor's choice; fall back to Russian if storage is unavailable.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("lang");
      if (saved === "en" || saved === "ru") setLang(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  const t = content[lang];

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-top">
          <div>
            <h1>Yerassyl Saparbekov</h1>
            <p className="role">{t.role}</p>
            <p className="location">{t.location}</p>
          </div>
          <button
            className="lang-toggle"
            onClick={() => setLang(lang === "ru" ? "en" : "ru")}
            aria-label={`Switch language to ${t.langLabel}`}
          >
            {t.langLabel}
          </button>
        </div>
        <p className="intro">{t.intro}</p>
        <nav className="links">
          <a href={`mailto:${links.email}`}>{links.email}</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </header>

      <Section title={t.sections.interests}>
        <ul className="bullets">
          {t.interests.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section title={t.sections.projects}>
        <div className="cards">
          {t.projects.map((p) => (
            <article className="card" key={p.title}>
              <h3>{p.title}</h3>
              <p className="meta">{p.meta}</p>
              <p>{p.text}</p>
              {p.link && (
                <a href={links[p.link.key]} target="_blank" rel="noreferrer">{p.link.label} →</a>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section title={t.sections.experience}>
        {t.experience.map((e) => (
          <div className="item" key={e.title}>
            <h3>{e.title}</h3>
            <p className="meta">{e.meta}</p>
            <p>{e.text}</p>
          </div>
        ))}
      </Section>

      <Section title={t.sections.education}>
        {t.education.map((e) => (
          <div className="item" key={e.title}>
            <h3>{e.title}</h3>
            <p className="meta">{e.meta}</p>
          </div>
        ))}
      </Section>

      <Section title={t.sections.learn}>
        <ul className="bullets">
          {t.learn.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section title={t.sections.built}>
        <p>{t.builtText}</p>
      </Section>

      <footer className="footer">
        <a href={`mailto:${links.email}`}>{t.contact} →</a>
      </footer>
    </main>
  );
}
