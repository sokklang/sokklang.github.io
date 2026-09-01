import { useEffect, useState } from "react";
import { languages } from "../data.js";

export default function Header({ activeLanguage, navItems, onLanguageChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id], footer[id]")];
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
      <a className="brand" href="#home" aria-label="SOK Klang home" onClick={() => setIsOpen(false)}>
        <span className="brand-mark">SK</span>
        <span>SOK Klang</span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`header-actions ${isOpen ? "open" : ""}`}>
        <nav className="site-nav" aria-label="Primary navigation">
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

        <div className="language-switcher" aria-label="Language selector">
          {languages.map((language) => (
            <button
              key={language.code}
              className={activeLanguage === language.code ? "active" : ""}
              type="button"
              aria-label={`Switch to ${language.name}`}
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
      </div>
    </header>
  );
}
