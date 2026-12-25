import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { copyToClipboard } from "../lib/clipboard.js";

const strengths = [
  { number: "01", title: "Frontend development", text: "I build responsive React interfaces with reusable components, clean structure, and maintainable code." },
  { number: "02", title: "UI implementation", text: "I turn designs into accurate, accessible pages that feel consistent across desktop and mobile." },
  { number: "03", title: "Product thinking", text: "I care about the user journey, loading states, feedback, and the small details that make products easier to use." },
];

const toolkitDetails = [
  {
    name: "React",
    focus: "Component Architecture",
    usage: "Reusable UI components, hooks (useEffect, useRef, useState), modal state management, and interactive filtering.",
    proof: "Powers the entire SPA, command palette, and project case-study dialogs.",
  },
  {
    name: "JavaScript",
    focus: "ES6+ & Browser APIs",
    usage: "Async data fetching, IntersectionObserver reveal hooks, clipboard actions, keyboard shortcuts, and form validation.",
    proof: "Handles GitHub API sync, Ctrl+K quick actions, and live local time formatting.",
  },
  {
    name: "Tailwind CSS",
    focus: "Design Systems",
    usage: "Mobile-first responsive layouts, dynamic CSS variable theming, and clean utility styling paired with custom CSS.",
    proof: "Structures Hero, Work cards, Contact grid, and live accent themes cleanly.",
  },
  {
    name: "HTML & CSS",
    focus: "Semantics & Motion",
    usage: "Semantic landmarks (main, nav, section, footer), responsive CSS grids, and GPU-friendly transform animations.",
    proof: "Drives the scroll progress indicator, 3D tilt cards, and prefers-reduced-motion support.",
  },
  {
    name: "Git",
    focus: "Version Control",
    usage: "Organized workspace structure, .gitignore hygiene, and incremental commits across feature updates.",
    proof: "Tracks source code and keeps public GitHub repositories up to date.",
  },
  {
    name: "REST APIs",
    focus: "Async Integration",
    usage: "Client-side API calls with explicit loading, empty, and error fallback states so visitors never hit dead ends.",
    proof: "Integrates live GitHub profile/repo stats and FormSubmit message delivery.",
  },
  {
    name: "Responsive Design",
    focus: "Multi-Viewport Polish",
    usage: "Fluid typography (clamp), adaptive grids for 320px phones through wide desktops, and accessible mobile drawers.",
    proof: "Prevents hero text clipping on small screens and adapts modals across viewports.",
  },
  {
    name: "Accessibility",
    focus: "Inclusive UX",
    usage: "Proper heading hierarchy, skip links, linked form labels, Escape dismissal, and ARIA tab/dialog roles.",
    proof: "Applied across navigation, filter tabs, CV/project modals, FAQ accordion, and contact inputs.",
  },
];

const hrHighlights = [
  {
    label: "Target Roles",
    value: "Frontend Intern · Junior React Developer",
    detail: "Open to mentored internship roles, junior frontend positions, and select freelance UI projects.",
  },
  {
    label: "Availability & Timezone",
    value: "Phnom Penh, Cambodia (UTC+7)",
    detail: "Available for remote collaboration or local opportunities with reliable communication.",
  },
  {
    label: "Core Stack",
    value: "React 19 · Tailwind CSS · JavaScript",
    detail: "Comfortable building responsive pages, integrating REST APIs, and shipping clean Vite builds.",
  },
  {
    label: "Work Ethic & Background",
    value: "Discipline + Clear Communication",
    detail: "Currently training as a police officer with prior content writing and digital communication experience.",
  },
];

const journeySteps = [
  {
    phase: "Phase 01",
    title: "Content Writing & Digital Communication",
    text: "Built strong habits around organizing ideas clearly, understanding audience needs, and reviewing details carefully.",
  },
  {
    phase: "Phase 02",
    title: "Police Officer Training",
    text: "Strengthened teamwork, accountability, calm execution under pressure, and consistent daily discipline.",
  },
  {
    phase: "Phase 03",
    title: "Web Core (HTML, CSS & JavaScript)",
    text: "Focused on semantic page structure, responsive layouts, DOM state, and clean CSS animation fundamentals.",
  },
  {
    phase: "Phase 04",
    title: "React & Modern UI Engineering",
    text: "Building multi-page React applications, REST API integrations, interactive components, and accessible interfaces.",
  },
];

const recruiterFaqs = [
  {
    question: "What type of roles are you looking for right now?",
    answer: "I am open to Frontend Developer Internships, Junior React Developer positions, and select freelance frontend builds where I can contribute cleanly and keep growing through real code reviews.",
  },
  {
    question: "How do you balance police training with frontend work?",
    answer: "I block dedicated daily hours for coding and project work around my training schedule, and I always communicate availability clearly up front so teams have dependable delivery windows.",
  },
  {
    question: "What transferable skills do you bring beyond writing React code?",
    answer: "My background in content writing and digital communication helps me write clear documentation, thoughtful UI copy, and concise status updates, while officer training reinforces reliability and attention to detail.",
  },
  {
    question: "Are you comfortable with Git workflows, APIs, and remote teams?",
    answer: "Yes. I use Git for version control, build modular React components, handle async REST API loading/error states explicitly, and work well asynchronously across timezones from Phnom Penh (UTC+7).",
  },
];

const About = ({ onOpenCv, onCopyEmail, emailCopied, onStartInquiry }) => {
  const [sectionRef, isVisible] = useReveal();
  const [viewMode, setViewMode] = useState("overview");
  const [selectedSkill, setSelectedSkill] = useState(toolkitDetails[0].name);
  const [summaryCopied, setSummaryCopied] = useState(false);
  const [summaryCopyError, setSummaryCopyError] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const activeSkill =
    toolkitDetails.find((item) => item.name === selectedSkill) || toolkitDetails[0];

  const handleCopySummary = async () => {
    const summaryText = [
      "Kheang Ladet — Frontend Developer",
      "Target Roles: Frontend Developer Intern / Junior React Developer",
      "Core Stack: React, JavaScript (ES6+), Tailwind CSS, HTML/CSS, REST APIs, Git",
      "Location: Phnom Penh, Cambodia (UTC+7)",
      "Email: kheangladet702@gmail.com | GitHub: github.com/Kheangladet | LinkedIn: linkedin.com/in/kheang-ladet",
    ].join("\n");

    try {
      await copyToClipboard(summaryText);
      setSummaryCopied(true);
      setSummaryCopyError("");
      window.setTimeout(() => setSummaryCopied(false), 2000);
    } catch {
      setSummaryCopyError("Unable to copy the summary. Check clipboard permissions and try again.");
    }
  };

  return (
    <section ref={sectionRef} id="about" className="about-simple scroll-mt-24 md:scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className={`about-simple-intro ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
          <div>
            <p className="section-kicker text-left">About me</p>
            <h2>Frontend developer<br /><span>focused on useful work.</span></h2>
          </div>
          <div>
            <p className="about-simple-lead">I create clean, responsive web experiences with React and modern frontend tools. My goal is simple: make interfaces that are easy to understand, pleasant to use, and built to last.</p>
            <div className="about-mode-tabs mt-6" role="tablist" aria-label="About view mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "overview"}
                onClick={() => setViewMode("overview")}
                className={`filter-pill cursor-pointer ${viewMode === "overview" ? "filter-pill-active" : ""}`}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "hr"}
                onClick={() => setViewMode("hr")}
                className={`filter-pill cursor-pointer ${viewMode === "hr" ? "filter-pill-active" : ""}`}
              >
                HR &amp; Hiring Snapshot
              </button>
            </div>
          </div>
        </div>

        {viewMode === "hr" ? (
          <div className="hr-snapshot-panel mt-12 animate-fade-in">
            <div className="hr-snapshot-head">
              <div>
                <p className="section-kicker text-left">For Recruiters &amp; Hiring Managers</p>
                <h3>15-Second Candidate Snapshot</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="px-4 py-2 rounded-lg bg-cyan-400 text-black text-xs font-bold hover:bg-cyan-300 transition duration-200 cursor-pointer"
                >
                  Open CV (PDF)
                </button>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-4 py-2 rounded-lg border border-cyan-400/35 text-cyan-200 text-xs font-semibold hover:bg-cyan-400/10 transition duration-200 cursor-pointer"
                >
                  {summaryCopied ? "Summary Copied ✓" : "Copy HR Summary"}
                </button>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="px-4 py-2 rounded-lg border border-cyan-400/35 text-cyan-200 text-xs font-semibold hover:bg-cyan-400/10 transition duration-200 cursor-pointer"
                >
                  {emailCopied ? "Email Copied ✓" : "Copy Email"}
                </button>
                <button
                  type="button"
                  onClick={() => onStartInquiry("Frontend Internship")}
                  className="px-4 py-2 rounded-lg border border-zinc-700 text-zinc-200 text-xs font-semibold hover:border-cyan-400/50 hover:text-cyan-300 transition duration-200 cursor-pointer"
                >
                  Send Role Inquiry →
                </button>
              </div>
              {summaryCopyError && (
                <p className="form-feedback form-feedback-error" role="alert">
                  {summaryCopyError}
                </p>
              )}
            </div>

            <div className="hr-grid mt-8">
              {hrHighlights.map((item, index) => (
                <article
                  key={item.label}
                  className="hr-card animate-panel-in"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className="hr-card-label">{item.label}</span>
                  <h4>{item.value}</h4>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className={`about-stats ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
              <div><strong>React</strong><span>Primary framework</span></div>
              <div><strong>UI / UX</strong><span>Design-minded development</span></div>
              <div><strong>Phnom Penh</strong><span>Based in Cambodia</span></div>
              <div><strong>Available</strong><span>Internships &amp; freelance</span></div>
            </div>

            <div className={`about-simple-grid mt-16 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
              <div className="strengths-column">
                <p className="section-kicker text-left">What I bring</p>
                <div className="strength-list">{strengths.map((strength) => <article className="strength-item" key={strength.number}><span>{strength.number}</span><div><h3>{strength.title}</h3><p>{strength.text}</p></div></article>)}</div>
              </div>
              <div className="stack-panel">
                <p className="section-kicker text-left">Interactive Toolkit — click a skill</p>
                <h3>My current toolkit</h3>
                <div className="stack-list">
                  {toolkitDetails.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={activeSkill.name === item.name}
                      onClick={() => setSelectedSkill(item.name)}
                      className={`stack-chip cursor-pointer ${activeSkill.name === item.name ? "stack-chip-active" : ""}`}
                    >
                      {item.name}
                      <b>↗</b>
                    </button>
                  ))}
                </div>
                <div key={activeSkill.name} className="stack-detail-box animate-panel-in" aria-live="polite">
                  <div className="stack-detail-top">
                    <strong>{activeSkill.name}</strong>
                    <span>{activeSkill.focus}</span>
                  </div>
                  <p>{activeSkill.usage}</p>
                  <small>{activeSkill.proof}</small>
                </div>
                <div className="stack-note"><span className="status-dot" /> Always learning, always improving</div>
              </div>
            </div>

            <div className={`about-process mt-16 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
              <div><p className="section-kicker text-left">How I work</p><h3>From idea to interface.</h3></div>
              <div className="process-steps"><div><span>01</span><strong>Understand</strong><p>Clarify the goal, audience, and most important user action.</p></div><div><span>02</span><strong>Build</strong><p>Turn the idea into a responsive, reusable frontend foundation.</p></div><div><span>03</span><strong>Refine</strong><p>Test the details, improve the experience, and ship with care.</p></div></div>
            </div>
          </>
        )}

        {/* Journey & Recruiter FAQ */}
        <div className={`journey-faq-grid mt-16 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
          <div className="journey-panel">
            <p className="section-kicker text-left">Background &amp; Growth</p>
            <h3>My learning journey</h3>
            <div className="journey-list">
              {journeySteps.map((step) => (
                <article key={step.phase} className="journey-item">
                  <span className="journey-dot" aria-hidden="true" />
                  <div>
                    <span className="journey-phase">{step.phase}</span>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="faq-panel">
            <p className="section-kicker text-left">Questions HR Often Asks</p>
            <h3>Quick Q&amp;A</h3>
            <div className="faq-list">
              {recruiterFaqs.map((faq, index) => {
                const isFaqOpen = openFaqIndex === index;
                return (
                  <div key={faq.question} className={`faq-item ${isFaqOpen ? "faq-item-open" : ""}`}>
                    <button
                      type="button"
                      aria-expanded={isFaqOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenFaqIndex(isFaqOpen ? -1 : index)}
                      className="faq-question cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className="faq-plus" aria-hidden="true">{isFaqOpen ? "−" : "+"}</span>
                    </button>
                    {isFaqOpen && (
                      <p id={`faq-answer-${index}`} className="faq-answer animate-panel-in">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
