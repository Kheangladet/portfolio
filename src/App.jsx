import { useCallback, useEffect, useRef, useState } from "react";
import Hero from "./pages/Hero";
import Work from "./pages/Work";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PacPhotoFinder from "./pages/PacPhotoFinder";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import BackToTop from "./components/BackToTop";
import { copyToClipboard } from "./lib/clipboard.js";

const CONTACT_EMAIL = "kheangladet702@gmail.com";

function App() {
  const progressRef = useRef(null);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState("Frontend Internship");
  const [contactSubject, setContactSubject] = useState("Frontend Internship");
  const [contactMessage, setContactMessage] = useState("");
  const [accent, setAccent] = useState("cyan");

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await copyToClipboard(CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }, []);

  const handleStartInquiry = useCallback((type, note = "") => {
    setInquiryType(type);
    setContactSubject(type);
    if (note) {
      setContactMessage(note);
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <NavBar
        onOpenPalette={() => setIsPaletteOpen(true)}
        accent={accent}
        onChangeAccent={setAccent}
      />
      <main id="main-content">
        <Hero
          isCvOpen={isCvOpen}
          setIsCvOpen={setIsCvOpen}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
        <Work onStartInquiry={handleStartInquiry} />
        <PacPhotoFinder />
        <About
          onOpenCv={() => setIsCvOpen(true)}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onStartInquiry={handleStartInquiry}
        />
        <Contact
          inquiryType={inquiryType}
          setInquiryType={setInquiryType}
          subject={contactSubject}
          setSubject={setContactSubject}
          message={contactMessage}
          setMessage={setContactMessage}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
      </main>
      <Footer onOpenPalette={() => setIsPaletteOpen(true)} />
      {isPaletteOpen && (
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onOpenCv={() => setIsCvOpen(true)}
          onStartInquiry={handleStartInquiry}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onChangeAccent={setAccent}
        />
      )}
      <BackToTop />
    </div>
  );
}

export default App;
