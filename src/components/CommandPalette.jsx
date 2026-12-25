import { useEffect, useRef, useState } from "react";
import { copyToClipboard } from "../lib/clipboard.js";

const EMAIL = "kheangladet702@gmail.com";

const CommandPalette = ({
  isOpen,
  onClose,
  onOpenCv,
  onStartInquiry,
  onCopyEmail,
  emailCopied,
  onChangeAccent,
}) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);
  const [linkCopyError, setLinkCopyError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const scrollTo = (id) => {
    onClose();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyPortfolioLink = async () => {
    try {
      await copyToClipboard(window.location.href);
      setLinkCopied(true);
      setLinkCopyError("");
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      setLinkCopyError("Unable to copy the portfolio link. Check clipboard permissions and try again.");
    }
  };

  const commands = [
    {
      id: "cv",
      group: "HR & Quick Actions",
      label: "Open CV (PDF)",
      hint: "View or download resume",
      action: () => {
        onClose();
        onOpenCv();
      },
    },
    {
      id: "copy-email",
      group: "HR & Quick Actions",
      label: emailCopied ? "Email copied to clipboard" : `Copy email (${EMAIL})`,
      hint: "One-click copy",
      action: () => {
        onCopyEmail();
      },
    },
    {
      id: "hire-intern",
      group: "HR & Quick Actions",
      label: "Inquire about Frontend Internship / Junior Role",
      hint: "Prefill contact form",
      action: () => {
        onClose();
        onStartInquiry("Frontend Internship");
      },
    },
    {
      id: "hire-freelance",
      group: "HR & Quick Actions",
      label: "Inquire about Freelance Project",
      hint: "Prefill contact form",
      action: () => {
        onClose();
        onStartInquiry("Freelance Project");
      },
    },
    {
      id: "copy-link",
      group: "HR & Quick Actions",
      label: linkCopied ? "Portfolio URL copied" : "Copy portfolio link",
      hint: "Share with team",
      action: handleCopyPortfolioLink,
    },
    {
      id: "nav-home",
      group: "Navigation",
      label: "Go to Home",
      hint: "#home",
      action: () => scrollTo("home"),
    },
    {
      id: "nav-about",
      group: "Navigation",
      label: "Go to About & HR Snapshot",
      hint: "#about",
      action: () => scrollTo("about"),
    },
    {
      id: "nav-work",
      group: "Navigation",
      label: "Go to Projects & GitHub",
      hint: "#work",
      action: () => scrollTo("work"),
    },
    {
      id: "nav-pac-demo",
      group: "Navigation",
      label: "Go to PAC Photo Finder Demo",
      hint: "#pac-demo",
      action: () => scrollTo("pac-demo"),
    },
    {
      id: "nav-contact",
      group: "Navigation",
      label: "Go to Contact",
      hint: "#contact",
      action: () => scrollTo("contact"),
    },
    {
      id: "theme-cyan",
      group: "Theme",
      label: "Switch theme: Cyan Tech",
      hint: "Default accent",
      action: () => {
        onChangeAccent("cyan");
        onClose();
      },
    },
    {
      id: "theme-emerald",
      group: "Theme",
      label: "Switch theme: Emerald Pulse",
      hint: "Green accent",
      action: () => {
        onChangeAccent("emerald");
        onClose();
      },
    },
    {
      id: "theme-violet",
      group: "Theme",
      label: "Switch theme: Violet Glow",
      hint: "Purple accent",
      action: () => {
        onChangeAccent("violet");
        onClose();
      },
    },
    {
      id: "theme-amber",
      group: "Theme",
      label: "Switch theme: Amber Signal",
      hint: "Gold accent",
      action: () => {
        onChangeAccent("amber");
        onClose();
      },
    },
    {
      id: "ext-github",
      group: "Profiles",
      label: "Open GitHub Profile",
      hint: "github.com/Kheangladet",
      action: () => {
        onClose();
        window.open("https://github.com/Kheangladet", "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "ext-linkedin",
      group: "Profiles",
      label: "Open LinkedIn Profile",
      hint: "linkedin.com/in/kheang-ladet",
      action: () => {
        onClose();
        window.open("https://www.linkedin.com/in/kheang-ladet", "_blank", "noopener,noreferrer");
      },
    },
  ];

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? commands.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          item.group.toLowerCase().includes(normalized) ||
          item.hint.toLowerCase().includes(normalized),
      )
    : commands;

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((safeIndex + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((safeIndex - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[safeIndex]?.action();
    }
  };

  return (
    <div
      className="command-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="command-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick actions and navigation"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="command-search-row">
          <span className="text-cyan-400 text-sm font-semibold" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search actions: CV, copy email, internship, projects..."
            aria-label="Search quick actions"
            className="command-input"
          />
          <button
            type="button"
            onClick={onClose}
            className="command-esc cursor-pointer"
            aria-label="Close quick menu"
          >
            ESC
          </button>
        </div>

        {linkCopyError && (
          <p className="form-feedback form-feedback-error mx-3 mt-3" role="alert">
            {linkCopyError}
          </p>
        )}

        <div className="command-results" role="listbox" aria-label="Available actions">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-zinc-400">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={index === safeIndex}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={item.action}
                className={`command-item cursor-pointer ${index === safeIndex ? "command-item-active" : ""}`}
              >
                <div>
                  <span className="command-group">{item.group}</span>
                  <p className="command-label">{item.label}</p>
                </div>
                <span className="command-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
