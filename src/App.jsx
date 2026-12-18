import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import { contact, translations } from "./data.js";

// three.js is most of the JavaScript; load it only on wide screens, after first render.
const NetworkScene = lazy(() => import("./components/NetworkScene.jsx"));
const SCENE_QUERY = "(min-width: 960px)";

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

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

function Icon({ name }) {
  const paths = {
    mail: "M4.75 5h14.5A2.75 2.75 0 0 1 22 7.75v8.5A2.75 2.75 0 0 1 19.25 19H4.75A2.75 2.75 0 0 1 2 16.25v-8.5A2.75 2.75 0 0 1 4.75 5Zm.07 2a.75.75 0 0 0-.45 1.35l7.18 5.39a.75.75 0 0 0 .9 0l7.18-5.39A.75.75 0 0 0 19.18 7H4.82Zm15.18 3.1-6.35 4.76a2.75 2.75 0 0 1-3.3 0L4 10.1v6.15c0 .41.34.75.75.75h14.5c.41 0 .75-.34.75-.75V10.1Z",
    github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.14-1.1-1.45-1.1-1.45-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.57 9.57 0 0 1 12 6.03c.85 0 1.7.11 2.5.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
    telegram: "M21.82 3.27a1.1 1.1 0 0 0-1.13-.18L2.87 10.04c-.78.31-.77 1.43.02 1.71l4.52 1.59 1.74 5.54c.24.77 1.23.98 1.76.37l2.54-2.92 4.62 3.43c.66.49 1.61.1 1.75-.71l3-14.65a1.1 1.1 0 0 0-1-1.13ZM9 12.78l8.84-5.45-6.88 7.24-.27 2.39-1.69-4.18Z",
    download: "M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1ZM5 19a1 1 0 1 0 0 2h14a1 1 0 1 0 0-2H5Z"
  };

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const content = useMemo(() => translations[language] ?? translations[defaultLanguage], [language]);
  const { hero, experience, skills, projects, education, ui } = content;
  const showScene = useMediaQuery(SCENE_QUERY);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("preferredLanguage", language);

    // Keep the language in the URL so each version can be linked and indexed.
    const url = new URL(window.location.href);
    if (language === defaultLanguage) url.searchParams.delete("lang");
    else url.searchParams.set("lang", language);
    window.history.replaceState(null, "", url);
  }, [language]);

  const resumeLink = (
    <a
      className="button secondary"
      href={`/resume-${language}.pdf`}
      download={`SOK-Klang-Resume-${language.toUpperCase()}.pdf`}
      type="application/pdf"
    >
      <Icon name="download" />
      {ui.downloadResume}
    </a>
  );

  return (
    <>
      <a className="skip-link" href="#main">{ui.skipToContent}</a>

      <Header
        activeLanguage={language}
        navItems={content.navItems}
        ui={ui}
        resumeHref={`/resume-${language}.pdf`}
        resumeName={`SOK-Klang-Resume-${language.toUpperCase()}.pdf`}
        onLanguageChange={setLanguage}
      />

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero">
          {showScene && (
            <Suspense fallback={null}>
              <NetworkScene />
            </Suspense>
          )}

          <div className="container hero-inner">
            <p className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {hero.status}
            </p>
            <h1>{hero.name}</h1>
            <p className="hero-role">{hero.role}</p>
            {/* Shown only on the printed resume, where the contact section is hidden. */}
            <p className="print-only print-contact">
              {contact.email} · {contact.githubLabel} · {contact.telegramLabel} · {contact.site}
            </p>
            <p className="hero-summary">{hero.summary}</p>

            <div className="hero-actions" role="group" aria-label={ui.primaryActions}>
              <a className="button primary" href={`mailto:${contact.email}`}>
                <Icon name="mail" />
                {hero.primaryAction}
              </a>
              {resumeLink}
            </div>

            <dl className="facts" aria-label={ui.quickFacts}>
              {hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <h2 className="section-title">{experience.title}</h2>
            <ol className="timeline">
              {experience.items.map((item) => (
                <li className="timeline-item" key={`${item.period}-${item.role}`}>
                  <p className="timeline-period">{item.period}</p>
                  <div className="timeline-body">
                    <h3>{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                    <ul className="highlights">
                      {item.highlights.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <div className="container">
            <h2 className="section-title">{skills.title}</h2>
            <div className="skill-groups">
              {skills.groups.map((group) => (
                <div className="card skill-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <ul className="tags">
                    {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <h2 className="section-title">{projects.title}</h2>
            <div className="project-grid">
              {projects.items.map((item) => (
                <article className="card project" key={item.title}>
                  <p className="project-meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p className="project-details">{item.details}</p>
                  <ul className="tags" aria-label={`${item.title} – ${ui.technologies}`}>
                    {item.stack.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section section-alt">
          <div className="container">
            <h2 className="section-title">{education.title}</h2>
            <ol className="timeline">
              {education.items.map((item) => (
                <li className="timeline-item" key={item.title}>
                  <p className="timeline-period">{item.period}</p>
                  <div className="timeline-body">
                    <h3>{item.title}</h3>
                    <p className="timeline-company">{item.school}</p>
                    <p className="timeline-note">{item.details}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="container contact-inner">
            <div>
              <h2>{content.contact.title}</h2>
              <p>{content.contact.copy}</p>
            </div>
            <div className="contact-actions" role="group" aria-label={ui.contactLinks}>
              <a className="button primary" href={`mailto:${contact.email}`}>
                <Icon name="mail" />
                {contact.email}
              </a>
              {resumeLink}
              <a
                className="button icon-button"
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub ${contact.githubLabel}`}
                title={contact.githubLabel}
              >
                <Icon name="github" />
              </a>
              <a
                className="button icon-button"
                href={contact.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label={`Telegram ${contact.telegramLabel}`}
                title={contact.telegramLabel}
              >
                <Icon name="telegram" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} SOK Klang</p>
        </div>
      </footer>
    </>
  );
}
