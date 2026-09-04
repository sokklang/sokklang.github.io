import { useEffect, useMemo, useState } from "react";
import BinaryRain from "./components/BinaryRain.jsx";
import Header from "./components/Header.jsx";
import NetworkScene from "./components/NetworkScene.jsx";
import { translations } from "./data.js";

const defaultLanguage = "en";

function getInitialLanguage() {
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

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("preferredLanguage", language);
  }, [language]);

  return (
    <>
      <Header
        activeLanguage={language}
        navItems={content.navItems}
        onLanguageChange={setLanguage}
      />

      <main>
        <section id="home" className="hero">
          <BinaryRain />
          <NetworkScene />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-overlay" />
          <div className="hero-shell">
            <div className="hero-content">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-copy">{content.hero.copy}</p>
              <div className="hero-signals" aria-label={content.hero.signalsLabel}>
                {content.hero.signals.map((signal) => <span key={signal}>{signal}</span>)}
              </div>
              <div className="hero-actions" aria-label="Primary actions">
                <a className="button primary" href="mailto:sokklang999@gmail.com">
                  {content.hero.primaryAction}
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

        <section id="experience" className="section split-section">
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
                <p>{item.details}</p>
              </article>
            ))}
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
                  <div className="project-stack" aria-label={`${item.title} technologies`}>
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
        <div className="footer-actions">
          <a href="mailto:sokklang999@gmail.com">sokklang999@gmail.com</a>
          <a href="https://github.com/sokklang" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </footer>
    </>
  );
}
