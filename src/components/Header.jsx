import { useEffect, useState } from "react";
import { languages } from "../data.js";

export default function Header({ activeLanguage, navItems, ui, resumeHref, resumeName, onLanguageChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="SOK Klang home" onClick={() => setIsOpen(false)}>
          <span className="brand-mark">SK</span>
          <span>SOK Klang</span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? ui.closeMenu : ui.openMenu}
          aria-expanded={isOpen}
          aria-controls="header-menu"
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="header-menu" className={`header-actions ${isOpen ? "open" : ""}`}>
          <nav className="site-nav" aria-label={ui.primaryNav}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeId && item.href === `#${activeId}` ? "active" : ""}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="language-switcher" role="group" aria-label={ui.languageSelector}>
            {languages.map((language) => (
              <button
                key={language.code}
                className={activeLanguage === language.code ? "active" : ""}
                type="button"
                lang={language.code}
                aria-label={language.nativeName}
                aria-pressed={activeLanguage === language.code}
                onClick={() => {
                  onLanguageChange(language.code);
                  setIsOpen(false);
                }}
              >
                {language.label}
              </button>
            ))}
          </div>

          <a className="header-resume" href={resumeHref} download={resumeName} type="application/pdf">
            {ui.resume}
          </a>
        </div>
      </div>
    </header>
  );
}
