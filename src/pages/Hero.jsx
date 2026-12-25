import React from "react";
import logo from "../assets/images/logo.png";

function getPhnomPenhTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Phnom_Penh",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

const Hero = ({ isCvOpen, setIsCvOpen, onCopyEmail, emailCopied }) => {
  const fullName = "KHEANG LADET";
  const [cvState, setCvState] = React.useState("checking");
  const [localTime, setLocalTime] = React.useState(getPhnomPenhTime);
  const [typedCount, setTypedCount] = React.useState(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return fullName.length;
    }
    return 1;
  });

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(getPhnomPenhTime());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (typedCount >= fullName.length) return undefined;
    const timer = window.setTimeout(() => {
      setTypedCount((count) => count + 1);
    }, 110);
    return () => window.clearTimeout(timer);
  }, [typedCount, fullName.length]);

  React.useEffect(() => {
    if (!isCvOpen) return undefined;

    let active = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsCvOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    fetch("/Kheang_Ladet_CV.pdf", { method: "HEAD" })
      .then((response) => {
        if (!active) return;
        const contentType = response.headers.get("content-type") || "";
        setCvState(response.ok && contentType.includes("pdf") ? "ready" : "missing");
      })
      .catch(() => {
        if (active) setCvState("missing");
      });

    return () => {
      active = false;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCvOpen, setIsCvOpen]);

  return (
    <section
      id="home"
      className="relative overflow-hidden flex items-center justify-center min-h-screen pt-20 pb-10 md:pt-0 bg-transparent animate-fade-in-slow scroll-mt-24 md:scroll-mt-28"
    >
      <div className="hero-aura" aria-hidden="true" />
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center mx-auto max-w-6xl px-6 w-full gap-8 md:gap-12">
        <div className="max-w-2xl animate-slide-in-left w-full md:w-auto">
          <h1
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-cyan-400"
            aria-label={fullName}
          >
            <span aria-hidden="true">{fullName.slice(0, typedCount)}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </h1>
          <p
            className="text-base sm:text-lg md:text-xl text-cyan-300 mt-3 md:mt-4 animate-slide-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Frontend Developer (React &amp; Tailwind)
          </p>
          <p
            className="text-sm md:text-base text-gray-300 mt-3 md:mt-4 max-w-xl animate-slide-in-up leading-relaxed"
            style={{ animationDelay: "0.3s" }}
          >
            I build clean, responsive, and user-friendly web interfaces with a
            focus on performance and modern design.
          </p>
          <p
            className="text-xs sm:text-sm text-gray-400 mt-3 md:mt-4 animate-slide-in-up font-semibold"
            style={{ animationDelay: "0.4s" }}
          >
            React • Tailwind CSS • JavaScript • Git
          </p>
          <p
            className="text-xs sm:text-sm text-gray-400 mt-3 md:mt-4 italic animate-slide-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            Currently training as a police officer while pursuing frontend
            development.
          </p>

          <div className="hero-status mt-10 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="status-dot" /> Open to Frontend Internships &amp; Freelance
            <span className="hidden sm:inline text-cyan-400/40">/</span>
            <span>Phnom Penh · {localTime} (UTC+7)</span>
          </div>

          <div
            className="flex flex-wrap gap-3 mt-6 md:mt-8 animate-slide-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <a
              href="#work"
              className="btn-shine px-6 md:px-7 py-2.5 md:py-3 text-sm md:text-base font-semibold text-black bg-cyan-400 rounded-md hover:bg-cyan-300 transition duration-300 hover:-translate-y-1 w-full sm:w-auto text-center"
            >
              View Projects
            </a>
            <button
              type="button"
              onClick={() => {
                setCvState("checking");
                setIsCvOpen(true);
              }}
              className="px-6 md:px-7 py-2.5 md:py-3 text-sm md:text-base font-semibold text-cyan-400 border border-cyan-400/50 rounded-md hover:bg-cyan-400/10 transition duration-300 hover:-translate-y-1 w-full sm:w-auto text-center cursor-pointer"
            >
              CV (PDF)
            </button>
            <button
              type="button"
              onClick={onCopyEmail}
              className="px-5 py-2.5 md:py-3 text-sm md:text-base font-medium text-zinc-200 border border-zinc-700 rounded-md hover:border-cyan-400/50 hover:text-cyan-300 transition duration-300 hover:-translate-y-1 w-full sm:w-auto text-center cursor-pointer"
            >
              {emailCopied ? "Email Copied ✓" : "Copy Email"}
            </button>
          </div>
        </div>

        <div
          className="max-w-xs md:max-w-sm lg:max-w-md animate-slide-in-right w-full md:w-auto"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="hero-orbit relative aspect-square md:aspect-auto animate-floating">
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <img
              src={logo}
              alt="Kheang Ladet"
              className="hero-portrait w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>

      {isCvOpen && (
        <div
          className="cv-modal-backdrop"
          role="presentation"
          onClick={() => setIsCvOpen(false)}
        >
          <div
            className="cv-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Kheang Ladet CV PDF"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="cv-modal-close cursor-pointer"
              onClick={() => setIsCvOpen(false)}
              aria-label="Close CV modal"
            >
              ×
            </button>
            {cvState === "ready" && (
              <>
                <div className="cv-modal-actions">
                  <a
                    className="cv-download-button"
                    href="/Kheang_Ladet_CV.pdf"
                    download="Kheang_Ladet_CV.pdf"
                  >
                    Download CV (PDF)
                  </a>
                </div>
                <iframe
                  src="/Kheang_Ladet_CV.pdf"
                  title="Kheang Ladet CV PDF"
                  className="w-full flex-1 rounded-lg bg-white border-0"
                />
              </>
            )}
            {cvState === "checking" && (
              <div className="flex flex-1 items-center justify-center text-sm text-cyan-200/80">
                Checking for CV PDF...
              </div>
            )}
            {cvState === "missing" && (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="text-base font-semibold text-white">
                  CV PDF not uploaded yet
                </p>
                <p className="mt-2 max-w-md text-sm text-zinc-400">
                  Add your file at <code className="text-cyan-300">public/Kheang_Ladet_CV.pdf</code> to preview and download it here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
