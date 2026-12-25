import { useEffect, useState } from "react";
import travelAgencyImage from "../assets/images/travel-agency.webp";
import portfolioOsImage from "../assets/images/portfolio-os.webp";
import { useReveal } from "../hooks/useReveal";

const projects = [
  {
    title: "Travel Agency Website",
    type: "Live",
    role: "Frontend UI & Booking Flow",
    tags: ["React", "UI/UX"],
    description: "A booking-focused experience for Cambodia tours with curated journeys and a multi-page flow.",
    challenge: "Visitors browsing tours need fast destination discovery without getting lost in cluttered travel tables.",
    approach: "Built a clean search-first hero, curated destination cards, and a consistent multi-page booking navigation flow.",
    highlights: [
      "Tour discovery hero with search bar, destination tags, and clear booking calls to action.",
      "Multi-page navigation separating home highlights, tour listings, and booking views.",
      "Responsive layout tailored for both desktop and mobile travelers.",
    ],
    image: travelAgencyImage,
    url: "https://final-project-frontend-six-rho.vercel.app/",
  },
  {
    title: "Portfolio OS",
    type: "Concept",
    role: "Concept & Motion Study",
    tags: ["React", "Motion"],
    description: "This portfolio, rebuilt as a tiny operating system with responsive layouts and purposeful motion.",
    challenge: "Standard static resumes often feel flat and fail to demonstrate real frontend interaction craft.",
    approach: "Structured sections as modular dark-cyan panels with a Ctrl+K command menu, 3D hover cards, and live theming.",
    highlights: [
      "Modular dark-cyan panel layout inspired by lightweight desktop workspaces.",
      "Scroll-linked GPU progress indicator and viewport-triggered reveal animations.",
      "Keyboard-friendly command palette (Ctrl+K) and Escape-dismissible dialogs.",
    ],
    image: portfolioOsImage,
  },
];

async function fetchGithubSnapshot() {
  const [userRes, reposRes] = await Promise.all([
    fetch("https://api.github.com/users/Kheangladet"),
    fetch("https://api.github.com/users/Kheangladet/repos?sort=updated&per_page=6"),
  ]);
  if (!reposRes.ok) throw new Error("GitHub request failed");
  const repos = await reposRes.json();
  const profile = userRes.ok ? await userRes.json() : null;
  return { profile, repos };
}

const Work = ({ onStartInquiry }) => {
  const [sectionRef, isVisible] = useReveal();
  const [filter, setFilter] = useState("All");
  const [repoLangFilter, setRepoLangFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [profile, setProfile] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [githubState, setGithubState] = useState("loading");
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.type === filter);

  const handleCardMouseMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -6;
    const ry = ((x / rect.width) - 0.5) * 6;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  };

  const handleCardMouseLeave = (event) => {
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  useEffect(() => {
    let active = true;
    fetchGithubSnapshot()
      .then((data) => {
        if (!active) return;
        setProfile(data.profile);
        setRepositories(Array.isArray(data.repos) ? data.repos : []);
        setGithubState("ready");
      })
      .catch(() => {
        if (active) setGithubState("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const handleRetryGithub = () => {
    setGithubState("loading");
    fetchGithubSnapshot()
      .then((data) => {
        setProfile(data.profile);
        setRepositories(Array.isArray(data.repos) ? data.repos : []);
        setGithubState("ready");
      })
      .catch(() => setGithubState("error"));
  };

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const repoLanguages = [
    "All",
    ...Array.from(new Set(repositories.map((repo) => repo.language).filter(Boolean))),
  ];
  const visibleRepos =
    repoLangFilter === "All"
      ? repositories
      : repositories.filter((repo) => repo.language === repoLangFilter);
  const totalStars = repositories.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );
  const languageTotals = repositories.reduce((acc, repo) => {
    if (!repo.language) return acc;
    acc[repo.language] = (acc[repo.language] || 0) + 1;
    return acc;
  }, {});
  const totalLabeledRepos = Object.values(languageTotals).reduce((sum, n) => sum + n, 0);
  const languageBreakdown = Object.entries(languageTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([lang, count]) => ({
      lang,
      count,
      percent: Math.round((count / totalLabeledRepos) * 100),
    }));
  const barColors = ["#22d3ee", "#38bdf8", "#34d399", "#a78bfa", "#f472b6"];

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`relative min-h-screen flex items-center justify-center bg-black text-white scroll-mt-24 md:scroll-mt-28 ${isVisible ? "animate-fade-in reveal-visible" : ""}`}
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 w-full">
        <div className={`max-w-3xl space-y-4 text-center mb-12 mx-auto ${isVisible ? "" : "reveal-pending"}`}>
          <p className={`text-sm uppercase tracking-[0.4em] text-cyan-400/80 ${isVisible ? "animate-bounce-subtle" : ""}`}>Featured Projects</p>
          <h2 className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white ${isVisible ? "animate-slide-in-left" : ""}`}>My Creative Work</h2>
          <p className={`mx-auto text-base sm:text-lg text-cyan-200/90 max-w-2xl leading-8 ${isVisible ? "animate-slide-in-right" : ""}`}>A collection of modern frontend projects focused on responsive design, clean user experiences, and interactive web interfaces.</p>
        </div>

        <div className="mb-8 text-center">
          <a
            href="#pac-demo"
            className="inline-flex rounded-xl border border-cyan-400/35 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/10"
          >
            Try the PAC Photo Finder demo →
          </a>
          <p className="mt-2 text-xs text-zinc-500">Fictional sample records and placeholder images only</p>
        </div>

        <div className={`mb-8 flex flex-wrap justify-center gap-2 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`} role="tablist" aria-label="Filter projects">
          {["All", "Live", "Concept"].map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              onClick={() => setFilter(option)}
              className={`filter-pill cursor-pointer ${filter === option ? "filter-pill-active" : ""}`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className={`mx-auto grid max-w-6xl gap-6 md:grid-cols-2 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
          {visibleProjects.map((project, index) => (
            <article
              key={`${filter}-${project.title}`}
              className={`project-card group ${isVisible ? "project-card-enter" : ""}`}
              style={{ animationDelay: `${index * 90}ms` }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <button type="button" onClick={() => setSelectedProject(project)} className="block w-full text-left cursor-pointer relative z-10">
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="project-image"
                  />
                  <span className="project-scan" aria-hidden="true" />
                  <span className="project-type">
                    {project.type === "Live" && <span className="project-live-dot" aria-hidden="true" />}
                    {project.type}
                  </span>
                  <span className="project-view">{project.url ? "View case study ↗" : "View breakdown ↗"}</span>
                </div>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                    <span className="text-xs text-cyan-300/70">{project.role}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-200">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-cyan-100/65">{project.description}</p>
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className={`github-panel mx-auto mt-16 max-w-6xl ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
          <div className="github-panel-heading">
            <div>
              <p className="section-kicker text-left">Open source / GitHub</p>
              <h3>What I&apos;m building lately</h3>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {githubState === "ready" && (
                <div className="github-stats-strip">
                  {profile && <span><strong>{profile.public_repos}</strong> repos</span>}
                  {profile && <span><strong>{profile.followers}</strong> followers</span>}
                  <span><strong>{totalStars}</strong> stars</span>
                </div>
              )}
              <a href="https://github.com/Kheangladet" target="_blank" rel="noopener noreferrer" className="github-link">View profile ↗</a>
            </div>
          </div>

          {githubState === "ready" && repoLanguages.length > 2 && (
            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter GitHub repositories by language">
              {repoLanguages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  role="tab"
                  aria-selected={repoLangFilter === lang}
                  onClick={() => setRepoLangFilter(lang)}
                  className={`repo-lang-pill cursor-pointer ${repoLangFilter === lang ? "repo-lang-pill-active" : ""}`}
                >
                  {lang}
                </button>
              ))}
            </div>
          )}

          {githubState === "ready" && languageBreakdown.length > 0 && (
            <div className="mt-4">
              <div className="lang-bar-track" aria-label="Repository language distribution">
                {languageBreakdown.map((item, idx) => (
                  <span
                    key={item.lang}
                    className="lang-bar-segment"
                    style={{
                      width: `${(item.count / totalLabeledRepos) * 100}%`,
                      backgroundColor: barColors[idx % barColors.length],
                    }}
                    title={`${item.lang}: ${item.percent}%`}
                  />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-400">
                {languageBreakdown.map((item, idx) => (
                  <span key={item.lang} className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ backgroundColor: barColors[idx % barColors.length] }}
                      aria-hidden="true"
                    />
                    {item.lang} <strong className="text-zinc-200">{item.percent}%</strong>
                  </span>
                ))}
              </div>
            </div>
          )}

          {githubState === "loading" && <div className="github-loading"><span /> Loading repositories...</div>}
          {githubState === "error" && (
            <div className="github-empty justify-between flex-wrap">
              <span>
                Couldn&apos;t load repositories right now.{" "}
                <a href="https://github.com/Kheangladet" target="_blank" rel="noopener noreferrer">Browse them on GitHub ↗</a>
              </span>
              <button
                type="button"
                onClick={handleRetryGithub}
                className="px-3 py-1 rounded-md border border-cyan-400/35 text-xs text-cyan-300 hover:bg-cyan-400/10 cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}
          {githubState === "ready" && visibleRepos.length === 0 && <div className="github-empty">No matching public repositories. <a href="https://github.com/Kheangladet" target="_blank" rel="noopener noreferrer">Visit GitHub ↗</a></div>}
          {githubState === "ready" && visibleRepos.length > 0 && (
            <div className="repo-grid">
              {visibleRepos.map((repo, index) => (
                <a
                  className="repo-card repo-card-enter"
                  key={`${repoLangFilter}-${repo.id}`}
                  style={{ animationDelay: `${index * 65}ms` }}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="repo-card-top">
                    <span className="repo-icon">{`{ }`}</span>
                    <span>↗</span>
                  </div>
                  <h4>{repo.name}</h4>
                  <p>{repo.description || "A project in my development workspace."}</p>
                  <div className="repo-meta">
                    <span>{repo.language || "Code"}</span>
                    <span>★ {repo.stargazers_count}</span>
                    <span>Updated {new Date(repo.updated_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        {selectedProject && (
          <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
            <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="modal-close cursor-pointer" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button>
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} screenshot`}
                className="modal-preview-img"
              />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="project-type">{selectedProject.type}</span>
                <span className="text-xs uppercase tracking-widest text-cyan-300/75">{selectedProject.role}</span>
              </div>
              <h3 id="project-title" className="mt-3 text-3xl font-bold text-white">{selectedProject.title}</h3>
              <p className="mt-2 leading-7 text-zinc-300">{selectedProject.description}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-800 bg-black/40 p-3.5">
                  <p className="text-[11px] uppercase tracking-widest text-cyan-400/80 font-bold">Challenge</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{selectedProject.challenge}</p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-black/40 p-3.5">
                  <p className="text-[11px] uppercase tracking-widest text-cyan-400/80 font-bold">Approach</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{selectedProject.approach}</p>
                </div>
              </div>
              <div className="mt-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-400/80 mb-2">Key Highlights</p>
                <ul className="space-y-2 text-sm text-zinc-300 list-disc pl-5">
                  {selectedProject.highlights.map((point, index) => (
                    <li
                      key={point}
                      className="modal-stagger"
                      style={{ animationDelay: `${index * 60 + 80}ms` }}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              {selectedProject.url ? (
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className="modal-cta modal-cta-inline btn-shine" href={selectedProject.url} target="_blank" rel="noopener noreferrer">Open live project ↗</a>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onStartInquiry("Freelance Project", `Hi Ladet, I checked out "${title}" and would like to discuss a frontend project.`);
                    }}
                    className="px-4 py-3 rounded-xl border border-cyan-400/35 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/10 transition duration-200 cursor-pointer"
                  >
                    Ask about this build →
                  </button>
                </div>
              ) : (
                <div className="mt-7 space-y-4">
                  <div className="rounded-xl border border-cyan-400/20 bg-cyan-950/30 px-4 py-3 text-sm text-cyan-200/80">
                    <strong className="text-cyan-300">No live deployment</strong> — this is a {selectedProject.type.toLowerCase()} project without a public URL yet.
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const title = selectedProject.title;
                        setSelectedProject(null);
                        onStartInquiry("Collaboration", `Hi Ladet, I'd love to hear more about "${title}".`);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-cyan-400/35 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/10 transition duration-200 cursor-pointer"
                    >
                      Ask about this project →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
