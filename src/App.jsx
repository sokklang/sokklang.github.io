import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import BinaryRain from "./components/BinaryRain.jsx";
import Header from "./components/Header.jsx";
import { translations } from "./data.js";

// three.js is most of the JavaScript; load it after the page has rendered.
const NetworkScene = lazy(() => import("./components/NetworkScene.jsx"));

const defaultLanguage = "en";

function getInitialLanguage() {
  const urlLanguage = new URLSearchParams(window.location.search).get("lang");
  if (urlLanguage && translations[urlLanguage]) return urlLanguage;

  const savedLanguage = localStorage.getItem("preferredLanguage");
  if (savedLanguage && translations[savedLanguage]) return savedLanguage;

  const browserLanguage = navigator.language.toLowerCase();
  if (browserLanguage.startsWith("km")) return "km";
  if (browserLanguage.startsWith("zh")) return "zh";

  return defaultLanguage;
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const content = useMemo(() => translations[language] ?? translations[defaultLanguage], [language]);
  const projects = content.projects ?? translations[defaultLanguage].projects;
  const ui = content.ui ?? translations[defaultLanguage].ui;

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("preferredLanguage", language);

    // Keep the language in the URL so each version can be linked and indexed.
    const url = new URL(window.location.href);
    if (language === defaultLanguage) url.searchParams.delete("lang");
    else url.searchParams.set("lang", language);
    window.history.replaceState(null, "", url);
  }, [language]);

  return (
    <>
      <a className="skip-link" href="#main">{ui.skipToContent}</a>

      <Header
        activeLanguage={language}
        navItems={content.navItems}
        ui={ui}
        onLanguageChange={setLanguage}
      />

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero">
          <BinaryRain />
          <Suspense fallback={null}>
            <NetworkScene />
          </Suspense>
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-overlay" />
          <div className="hero-shell">
            <div className="hero-content">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              {/* Shown only on the printed resume, where the footer is hidden. */}
              <p className="print-only print-contact">
                sokklang999@gmail.com · github.com/sokklang · t.me/J3adl30y · sokklang.github.io
              </p>
              <p className="hero-copy">{content.hero.copy}</p>
              <div className="hero-signals" aria-label={content.hero.signalsLabel}>
                {content.hero.signals.map((signal) => <span key={signal}>{signal}</span>)}
              </div>
              <div className="hero-actions" role="group" aria-label={ui.primaryActions}>
                <a className="button primary" href="mailto:sokklang999@gmail.com">
                  {content.hero.primaryAction}
                </a>
                <a
                  className="button secondary download-button"
                  href={`/resume-${language}.pdf`}
                  download={`SOK-Klang-Resume-${language.toUpperCase()}.pdf`}
                  type="application/pdf"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1ZM5 19a1 1 0 1 0 0 2h14a1 1 0 1 0 0-2H5Z" />
                  </svg>
                  {ui.downloadResume}
                </a>
                <a className="button secondary" href="#projects">
                  {content.hero.secondaryAction}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-band">
          <div className="section-grid">
            <div>
              <p className="section-kicker">{content.about.kicker}</p>
              <h2>{content.about.title}</h2>
            </div>
            <div className="section-copy">
              {content.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>

          <div className="stats-row" aria-label={content.about.statsLabel}>
            {content.about.stats.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="split-section">
            <div>
              <p className="section-kicker">{content.experience.kicker}</p>
              <h2>{content.experience.title}</h2>
            </div>
            <div className="experience-list">
              {(content.experience.items ?? [content.experience]).map((item) => (
                <article className="feature-panel" key={`${item.period}-${item.role}`}>
                  <div className="timeline-dot" />
                  <p className="meta">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  {item.highlights ? (
                    <ul className="highlights">
                      {item.highlights.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  ) : (
                    <p>{item.details}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <div className="section-heading">
            <p className="section-kicker">{content.skills.kicker}</p>
            <h2>{content.skills.title}</h2>
          </div>

          <div className="skill-layout">
            <div className="skill-cloud" aria-label={content.skills.skillsLabel}>
              {content.skills.items.map((skill) => <span key={skill}>{skill}</span>)}
            </div>

            <div className="workflow-list">
              {content.skills.workflow.map((step, index) => (
                <div key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="interests" className="section interests-section">
          <div className="section-heading">
            <p className="section-kicker">{content.interests.kicker}</p>
            <h2>{content.interests.title}</h2>
          </div>

          <div className="project-grid interests-grid">
            {content.interests.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-grid">
            <div>
              <p className="section-kicker">{projects.kicker}</p>
              <h2>{projects.title}</h2>
            </div>
            <div className="project-grid">
              {projects.items.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.details}</p>
                  <div className="project-stack" aria-label={`${item.title} – ${ui.technologies}`}>
                    {item.stack.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section education-band">
          <div className="section-heading">
            <p className="section-kicker">{content.education.kicker}</p>
            <h2>{content.education.title}</h2>
          </div>

          <div className="education-list">
            {content.education.items.map((item) => (
              <article key={item.title}>
                <time>{item.period}</time>
                <h3>{item.title}</h3>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section awards-section">
          <div className="section-heading">
            <p className="section-kicker">{content.awards.kicker}</p>
            <h2>{content.awards.title}</h2>
          </div>
          <div className="award-list">
            {content.awards.items.map((award) => <p key={award}>{award}</p>)}
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div>
          <p className="section-kicker">{content.footer.kicker}</p>
          <h2>{content.footer.title}</h2>
        </div>
        <div className="footer-actions" role="group" aria-label={ui.contactLinks}>
          <a
            className="icon-link"
            href="mailto:sokklang999@gmail.com"
            aria-label={`${ui.email} sokklang999@gmail.com`}
            title={`${ui.email} sokklang999@gmail.com`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.75 5h14.5A2.75 2.75 0 0 1 22 7.75v8.5A2.75 2.75 0 0 1 19.25 19H4.75A2.75 2.75 0 0 1 2 16.25v-8.5A2.75 2.75 0 0 1 4.75 5Zm.07 2a.75.75 0 0 0-.45 1.35l7.18 5.39a.75.75 0 0 0 .9 0l7.18-5.39A.75.75 0 0 0 19.18 7H4.82Zm15.18 3.1-6.35 4.76a2.75 2.75 0 0 1-3.3 0L4 10.1v6.15c0 .41.34.75.75.75h14.5c.41 0 .75-.34.75-.75V10.1Z" />
            </svg>
          </a>
          <a
            className="icon-link"
            href="https://github.com/sokklang"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub sokklang"
            title="GitHub sokklang"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.14-1.1-1.45-1.1-1.45-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.57 9.57 0 0 1 12 6.03c.85 0 1.7.11 2.5.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
          <a
            className="icon-link"
            href="https://t.me/J3adl30y"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram @J3adl30y"
            title="Telegram @J3adl30y"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M21.82 3.27a1.1 1.1 0 0 0-1.13-.18L2.87 10.04c-.78.31-.77 1.43.02 1.71l4.52 1.59 1.74 5.54c.24.77 1.23.98 1.76.37l2.54-2.92 4.62 3.43c.66.49 1.61.1 1.75-.71l3-14.65a1.1 1.1 0 0 0-1-1.13ZM9 12.78l8.84-5.45-6.88 7.24-.27 2.39-1.69-4.18Z" />
            </svg>
          </a>
          <button className="button secondary print-button" type="button" onClick={() => window.print()}>
            {ui.printResume}
          </button>
        </div>
      </footer>
    </>
  );
}
