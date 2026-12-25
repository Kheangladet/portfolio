import React, { useState } from "react";
import { ACCENT_THEMES } from "../constants/themes";

const NavBar = ({ onOpenPalette, accent, onChangeAccent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const githubUrl = "https://github.com/Kheangladet";
  const linkedinUrl = "https://www.linkedin.com/in/kheang-ladet";
  const facebookUrl = "https://www.facebook.com/soladet.kheang/";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-35% 0px -55% 0px" },
    );
    ["home", "work", "pac-demo", "about", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  React.useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Projects", id: "work" },
    { label: "PAC Demo", id: "pac-demo" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 z-50 w-full backdrop-blur-md border-b border-cyan-500/10 animate-fade-in-slow nav-shell ${scrolled ? "nav-shell-scrolled" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="text-2xl font-bold text-cyan-400 transition duration-300 hover:-translate-y-1 hover:text-cyan-200 cursor-pointer"
          aria-label="Go to home section"
        >
          <span className="text-white">La</span>
          <span>det</span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollToSection(link.id)}
                aria-current={activeSection === link.id ? "true" : undefined}
                className={`nav-link text-sm font-medium text-gray-300 hover:text-cyan-400 transition duration-300 cursor-pointer bg-transparent border-none ${activeSection === link.id ? "nav-link-active" : ""}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Social & Quick Menu */}
        <div className="hidden md:flex items-center space-x-3">
          <div className="flex items-center gap-1.5 mr-1" role="radiogroup" aria-label="Theme color">
            {ACCENT_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                role="radio"
                aria-checked={accent === theme.id}
                aria-label={`Use ${theme.label} theme`}
                onClick={() => onChangeAccent(theme.id)}
                className={`theme-dot cursor-pointer ${accent === theme.id ? "theme-dot-active" : ""}`}
                style={{ backgroundColor: theme.swatch }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={onOpenPalette}
            className="quick-menu-trigger cursor-pointer"
            aria-label="Open quick actions menu"
          >
            <span>Quick Menu</span>
            <kbd>Ctrl K</kbd>
          </button>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-300 hover:text-cyan-400 transition duration-300"
            aria-label="GitHub"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-300 hover:text-cyan-400 transition duration-300"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.047-8.842 0-9.769h3.554v1.383c.43-.664 1.199-1.608 2.925-1.608 2.136 0 3.736 1.393 3.736 4.389v5.595zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.704 0-.951.77-1.704 1.959-1.704 1.188 0 1.914.753 1.939 1.704 0 .946-.751 1.704-1.983 1.704zm1.581 11.597H3.715V9.683h3.203v10.769zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none transition duration-300"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
        >
          <div
            className={`w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <div
            className={`w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <div
            className={`w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-black/95 border-t border-cyan-500/10 backdrop-blur-md animate-slide-in-up"
        >
          <ul className="flex flex-col space-y-0">
            {navLinks.map((link) => (
              <li key={link.id} className="border-b border-cyan-500/5">
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  aria-current={activeSection === link.id ? "true" : undefined}
                  className="w-full text-left px-6 py-4 text-sm font-medium text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/5 transition-colors duration-200 cursor-pointer bg-transparent border-none"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="border-b border-cyan-500/5 px-6 py-3 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Theme</span>
              <div className="flex items-center gap-2" role="radiogroup" aria-label="Mobile theme color">
                {ACCENT_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    role="radio"
                    aria-checked={accent === theme.id}
                    aria-label={`Use ${theme.label} theme`}
                    onClick={() => onChangeAccent(theme.id)}
                    className={`theme-dot cursor-pointer ${accent === theme.id ? "theme-dot-active" : ""}`}
                    style={{ backgroundColor: theme.swatch }}
                  />
                ))}
              </div>
            </li>
            <li className="border-b border-cyan-500/5 px-6 py-3">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenPalette();
                }}
                className="quick-menu-trigger w-full justify-between cursor-pointer"
              >
                <span>Quick Actions (CV, Copy Email, Hire)</span>
                <kbd>Ctrl K</kbd>
              </button>
            </li>
            <li className="border-b border-cyan-500/5 flex items-center justify-center gap-4 p-4">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-300 hover:text-cyan-400 transition duration-300"
                aria-label="GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-300 hover:text-cyan-400 transition duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.047-8.842 0-9.769h3.554v1.383c.43-.664 1.199-1.608 2.925-1.608 2.136 0 3.736 1.393 3.736 4.389v5.595zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.704 0-.951.77-1.704 1.959-1.704 1.188 0 1.914.753 1.939 1.704 0 .946-.751 1.704-1.983 1.704zm1.581 11.597H3.715V9.683h3.203v10.769zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-300 hover:text-cyan-400 transition duration-300"
                aria-label="Facebook"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.675 0h-21.35C.595 0 0 .597 0 1.333v21.334C0 23.403.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.714-1.795 1.763v2.311h3.587l-.467 3.622h-3.12V24h6.116C23.405 24 24 23.403 24 22.667V1.333C24 .597 23.405 0 22.675 0z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
