import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const PROJECTS = [
  {
    title: "Probabilistic Ranking of E-Commerce Sellers via Bayesian Posterior Analysis",
    period: "Jun – Aug 2025",
    tag: "Statistical Research",
    bullets: [
      "Derived a closed-form analytical solution for the probability that one Beta-distributed random variable dominates another — enabling mathematically rigorous seller comparison across unequal review volumes.",
      "Implemented a Bayesian Beta-Binomial model in R to estimate seller success-rate posteriors, computing three-way dominance probabilities: D1 41.2%, D2 44.6%, D3 14.2% across 10, 50, and 200-review cohorts.",
      "Demonstrated the inadequacy of expected-value ranking: a seller with 10 reviews and 100% rating holds a 41% probability of outperforming a 200-review, 93%-rated seller — overturning naive percentage-based intuition.",
    ],
    tools: ["R", "Bayesian Inference", "Beta-Binomial", "Probability Theory"],
  },
  {
    title: "AI Resume Analyzer & ATS Optimizer",
    period: "Jan – Mar 2026",
    tag: "Full-Stack AI Platform",
    bullets: [
      "Engineered a full-stack Generative AI platform enabling job seekers to receive ATS compatibility scores, skill-gap reports, and tailored interview prep plans via Gemini 1.5 Pro cross-analysis of resumes against JDs.",
      "Designed a secure multi-user auth system using JWT — handling session management, token expiry, and protected route middleware in a Node.js/Express REST API backend.",
      "Built an AI-powered skill-gap analysis engine with structured prompt engineering, extracting matched skills, missing competencies, and keyword recommendations with ~85% relevance accuracy across 20+ tested JDs.",
      "Automated ATS-optimized PDF generation via Puppeteer's headless Chrome pipeline; built an interview question module reducing average prep time by ~60%.",
    ],
    tools: ["React.js", "Node.js", "Gemini 1.5 Pro", "Puppeteer", "JWT", "PostgreSQL"],
  },
  {
    title: "LLM Token Optimizer",
    period: "2026 — In Progress",
    tag: "Developer Tooling",
    bullets: [
      "Building a prompt compression and efficiency-scoring tool for LLMs, designed to reduce token overhead without degrading output quality.",
      "Architecture: Node.js/FastAPI split backend, React/Vite frontend, Redis caching, Docker deployment — with Gemini API as primary integration target.",
    ],
    tools: ["FastAPI", "Node.js", "React", "Redis", "Docker", "Gemini API"],
  },
];

const SKILLS = [
  {
    category: "Quantitative & Analytical",
    items: ["Bayesian Statistics", "Probability Theory", "Hypothesis Testing", "Financial Derivatives", "Black-Scholes / Binomial Models", "Option Greeks"],
  },
  {
    category: "Engineering",
    items: ["React.js", "Node.js / Express", "Python", "R", "PostgreSQL", "REST APIs", "Docker", "JWT Auth", "Prompt Engineering"],
  },
  {
    category: "Business & Strategy",
    items: ["Business Analysis", "Data-Driven Decision Making", "Structured Problem Solving", "Product Thinking", "Technical Communication"],
  },
  {
    category: "Tools & Platforms",
    items: ["Gemini API", "Puppeteer", "Redis", "FastAPI", "Git / GitHub", "Vite", "LaTeX"],
  },
];

export default function Portfolio() {
  const [navVisible, setNavVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [underlineReady, setUnderlineReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setUnderlineReady(true), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavVisible(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;700&family=Inter:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #F7F6F2;
          --ink: #1A1A1A;
          --blue: #2B4C7E;
          --ink-light: #6B6B6B;
          --ink-xlight: #A0A0A0;
          --rule: #D8D6D0;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--bg);
          color: var(--ink);
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 1.7;
          -webkit-font-smoothing: antialiased;
        }

        /* NAV */
        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          background: rgba(247, 246, 242, 0.94);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid transparent;
          transition: border-color 0.3s, opacity 0.3s;
          opacity: 0;
          pointer-events: none;
        }
        .nav.visible {
          opacity: 1;
          pointer-events: all;
          border-bottom-color: var(--rule);
        }
        .nav-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.05rem;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--ink);
          text-decoration: none;
          cursor: pointer;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }
        .nav-links a {
          font-size: 0.82rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--ink-light);
          text-decoration: none;
          transition: color 0.2s;
          cursor: pointer;
        }
        .nav-links a:hover { color: var(--ink); }

        .hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          color: var(--ink);
        }
        .hamburger span {
          display: block;
          width: 22px;
          height: 1.5px;
          background: currentColor;
          margin: 5px 0;
          transition: all 0.2s;
        }

        /* MOBILE MENU */
        .mobile-menu {
          display: none;
          position: fixed;
          top: 56px; left: 0; right: 0; bottom: 0;
          background: var(--bg);
          z-index: 99;
          padding: 2rem;
          flex-direction: column;
          gap: 1.5rem;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          font-size: 1.4rem;
          font-weight: 400;
          color: var(--ink);
          text-decoration: none;
          border-bottom: 1px solid var(--rule);
          padding-bottom: 1rem;
          cursor: pointer;
        }

        /* SECTIONS */
        .section {
          max-width: 1100px;
          margin: 0 auto;
          padding: 6rem 2rem;
        }

        .section-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 0.75rem;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin-bottom: 3rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--rule);
        }

        /* HERO */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .hero-eyebrow {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 1.5rem;
        }

        .hero-name {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 8vw, 6.5rem);
          font-weight: 700;
          letter-spacing: -0.035em;
          line-height: 1.0;
          color: var(--ink);
          margin-bottom: 1.5rem;
        }

        .hero-tagline {
          font-size: clamp(1rem, 2vw, 1.25rem);
          font-weight: 300;
          color: var(--ink-light);
          max-width: 560px;
          margin-bottom: 3rem;
          line-height: 1.6;
        }

        .hero-tagline .underline-word {
          color: var(--ink);
          font-weight: 400;
          position: relative;
          display: inline-block;
        }
        .hero-tagline .underline-word::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          height: 2px;
          background: var(--blue);
          width: 0;
          transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hero-tagline .underline-word.ready::after {
          width: 100%;
        }

        .hero-meta {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          align-items: center;
        }
        .hero-meta-item {
          font-size: 0.82rem;
          color: var(--ink-xlight);
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .hero-meta-item strong {
          color: var(--ink-light);
          font-weight: 500;
        }

        .hero-divider {
          width: 40px;
          height: 1.5px;
          background: var(--blue);
          margin: 3.5rem 0 2rem;
        }

        .hero-cta-row {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-primary {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.7rem 1.5rem;
          background: var(--ink);
          color: var(--bg);
          border: none;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s;
        }
        .btn-primary:hover { background: var(--blue); }

        .btn-outline {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.7rem 1.5rem;
          background: transparent;
          color: var(--ink);
          border: 1px solid var(--rule);
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-outline:hover { border-color: var(--ink); }

        /* ABOUT */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        .about-text {
          font-size: 1.05rem;
          color: var(--ink-light);
          line-height: 1.85;
        }
        .about-text p + p { margin-top: 1.2rem; }
        .about-text strong { color: var(--ink); font-weight: 500; }

        .about-stats {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .stat-block {
          padding: 1.5rem;
          border: 1px solid var(--rule);
          background: #fff;
        }
        .stat-block-number {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--ink);
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        .stat-block-label {
          font-size: 0.78rem;
          color: var(--ink-xlight);
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* EXPERIENCE / TIMELINE */
        .timeline {
          position: relative;
          padding-left: 2rem;
          border-left: 1px solid var(--rule);
        }
        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          padding-left: 2rem;
        }
        .timeline-item::before {
          content: '';
          position: absolute;
          left: -2.425rem;
          top: 0.35rem;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--bg);
          border: 2px solid var(--blue);
        }
        .timeline-date {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 0.4rem;
        }
        .timeline-title {
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--ink);
          margin-bottom: 0.2rem;
        }
        .timeline-org {
          font-size: 0.88rem;
          color: var(--ink-light);
          margin-bottom: 0.8rem;
        }
        .timeline-desc {
          font-size: 0.9rem;
          color: var(--ink-light);
          line-height: 1.7;
        }

        /* PROJECTS */
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .project-card {
          border: 1px solid var(--rule);
          background: #fff;
          padding: 1.75rem;
          transition: border-color 0.2s, transform 0.2s;
          cursor: default;
        }
        .project-card:hover {
          border-color: var(--blue);
          transform: translateY(-2px);
        }
        .project-tag {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 0.75rem;
        }
        .project-title {
          font-size: 1rem;
          font-weight: 500;
          color: var(--ink);
          line-height: 1.45;
          margin-bottom: 0.4rem;
        }
        .project-period {
          font-size: 0.75rem;
          color: var(--ink-xlight);
          margin-bottom: 1rem;
        }
        .project-bullets {
          list-style: none;
          padding: 0;
          margin-bottom: 1.25rem;
        }
        .project-bullets li {
          font-size: 0.85rem;
          color: var(--ink-light);
          line-height: 1.6;
          padding: 0.4rem 0;
          border-top: 1px solid var(--rule);
          padding-left: 0.75rem;
          position: relative;
        }
        .project-bullets li::before {
          content: '—';
          position: absolute;
          left: 0;
          color: var(--rule);
          font-size: 0.8rem;
        }
        .project-tools {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .tool-tag {
          font-size: 0.68rem;
          font-weight: 500;
          padding: 0.2rem 0.6rem;
          border: 1px solid var(--rule);
          color: var(--ink-light);
          letter-spacing: 0.03em;
        }

        /* Full-width project card */
        .project-card.full-width {
          grid-column: 1 / -1;
        }

        /* SKILLS */
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .skill-category-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--rule);
        }
        .skill-items {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .skill-item {
          font-size: 0.9rem;
          color: var(--ink-light);
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .skill-item::before {
          content: '';
          width: 4px;
          height: 4px;
          background: var(--blue);
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* ACHIEVEMENTS */
        .achievements-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .achievement-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--rule);
        }
        .achievement-icon {
          width: 36px;
          height: 36px;
          background: var(--ink);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .achievement-icon span {
          color: var(--bg);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .achievement-text {
          font-size: 0.95rem;
          color: var(--ink);
          font-weight: 400;
        }
        .achievement-meta {
          font-size: 0.78rem;
          color: var(--ink-xlight);
        }

        /* CONTACT */
        .contact-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        .contact-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.4rem, 2.5vw, 1.9rem);
          font-weight: 500;
          line-height: 1.35;
          color: var(--ink);
          margin-bottom: 1rem;
        }
        .contact-subtext {
          font-size: 0.92rem;
          color: var(--ink-light);
          line-height: 1.7;
        }
        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          text-decoration: none;
          color: var(--ink);
          padding: 1rem 1.25rem;
          border: 1px solid var(--rule);
          background: #fff;
          transition: border-color 0.2s;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .contact-link:hover { border-color: var(--blue); }
        .contact-link-label {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ink-xlight);
          font-weight: 600;
          display: block;
        }

        /* FOOTER */
        .footer {
          border-top: 1px solid var(--rule);
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .footer-name {
          font-family: 'Playfair Display', serif;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--ink);
        }
        .footer-note {
          font-size: 0.75rem;
          color: var(--ink-xlight);
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .hamburger { display: block; }

          .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .about-stats { flex-direction: row; }

          .projects-grid { grid-template-columns: 1fr; }
          .project-card.full-width { grid-column: auto; }

          .skills-grid { grid-template-columns: 1fr; }

          .contact-inner { grid-template-columns: 1fr; gap: 2rem; }

          .section { padding: 4rem 1.25rem; }

          .hero { padding: 0 1.25rem; }

          .footer { flex-direction: column; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .about-stats { flex-direction: column; }
          .hero-meta { flex-direction: column; gap: 0.75rem; }
        }
      `}</style>

      {/* NAV */}
      <nav className={`nav ${navVisible ? "visible" : ""}`}>
        <div className="nav-inner">
          <span className="nav-name" onClick={() => scrollTo("#hero")}>Devansh Patel</span>
          <ul className="nav-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a onClick={() => scrollTo(l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} onClick={() => scrollTo(l.href)}>{l.label}</a>
        ))}
      </div>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-eyebrow">B.Tech Computer Engineering · NMIMS Mumbai</div>
        <h1 className="hero-name">Devansh<br />Patel</h1>
        <p className="hero-tagline">
          I{" "}
          <span className={`underline-word ${underlineReady ? "ready" : ""}`}>build</span>{" "}
          systems — and understand why they're built.
        </p>
        <div className="hero-meta">
          <span className="hero-meta-item"><strong>Expected Graduation</strong> · 2027</span>
          <span className="hero-meta-item"><strong>Focus</strong> · Business Analysis & Consulting</span>
          <span className="hero-meta-item"><strong>CGPA</strong> · 3.55</span>
        </div>
        <div className="hero-divider" />
        <div className="hero-cta-row">
          <a href="https://github.com/Devansh314" target="_blank" rel="noreferrer" className="btn-primary">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/devansh-patel-2b4567226/" target="_blank" rel="noreferrer" className="btn-outline">LinkedIn</a>
          <a href="mailto:devansh210304@gmail.com" className="btn-outline">Get in Touch</a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section">
          <div className="section-label">About</div>
          <div className="section-title">From first principles to board-level impact</div>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a final-year Computer Engineering student at NMIMS Mumbai who sits at the intersection of <strong>rigorous quantitative reasoning</strong> and <strong>systems-level thinking</strong>. My technical work spans full-stack AI platforms, Bayesian statistical research, and financial derivatives — but the thread running through it all is the same question: <em>why does this decision make sense?</em>
              </p>
              <p>
                That question is what draws me toward <strong>Business Analysis and Strategy Consulting</strong>. I've spent my degree developing fluency in the tools firms use to model uncertainty — from Black-Scholes to Bayesian posteriors — and I believe the most valuable analysts are those who can translate technical complexity into decisions that stick.
              </p>
              <p>
                My long-term aim is an MBA, with a focus on strategy and analytics-driven advisory. I'm actively targeting roles at Big 4 Advisory practices and analytics-led firms where engineering depth meets business judgment.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-block">
                <div className="stat-block-number">3</div>
                <div className="stat-block-label">End-to-end projects shipped</div>
              </div>
              <div className="stat-block">
                <div className="stat-block-number">85%</div>
                <div className="stat-block-label">Relevance accuracy, AI skill-gap engine</div>
              </div>
              <div className="stat-block">
                <div className="stat-block-number">~60%</div>
                <div className="stat-block-label">Interview prep time reduction, ATS tool</div>
              </div>
              <div className="stat-block">
                <div className="stat-block-number">41%</div>
                <div className="stat-block-label">Bayesian dominance probability — low-review seller outperforming high-review</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ background: "#fff" }}>
        <div className="section">
          <div className="section-label">Experience & Education</div>
          <div className="section-title">The timeline</div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">2023 — Present</div>
              <div className="timeline-title">B.Tech — Computer Engineering</div>
              <div className="timeline-org">Narsee Monjee Institute of Management Studies, Mumbai · Expected 2027 · CGPA 3.55</div>
              <div className="timeline-desc">
                Coursework spanning Machine Learning, Research Methodology, Financial Derivatives, and Database Systems. Applied Bayesian statistics, options theory, and full-stack development across four semesters of independent project work.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2026</div>
              <div className="timeline-title">Web Dev + DevOps Bootcamp</div>
              <div className="timeline-org">Ongoing professional development</div>
              <div className="timeline-desc">
                Full-stack through cloud/DevOps infrastructure — covering containerisation (Docker), CI/CD pipelines, and cloud deployment architecture. Applying these directly to the LLM Token Optimizer project.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">Jan – Mar 2026</div>
              <div className="timeline-title">AI Resume Analyzer — Full-Stack Build</div>
              <div className="timeline-org">Independent · React · Node.js · Gemini 1.5 Pro · PostgreSQL</div>
              <div className="timeline-desc">
                Designed, built, and deployed a production-grade AI platform from scratch — architecting the auth system, AI analysis pipeline, and PDF generation engine independently.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">Jun – Aug 2025</div>
              <div className="timeline-title">Bayesian Seller Ranking Research</div>
              <div className="timeline-org">Independent Quantitative Research · R · Bayesian Inference</div>
              <div className="timeline-desc">
                Conducted original statistical research deriving closed-form solutions for Beta distribution dominance probabilities — demonstrating that common naive ranking heuristics systematically mislead decision-makers in two-sided marketplace contexts.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section">
          <div className="section-label">Projects</div>
          <div className="section-title">Selected work</div>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div key={i} className={`project-card${i === 2 ? " full-width" : ""}`}>
                <div className="project-tag">{p.tag}</div>
                <div className="project-title">{p.title}</div>
                <div className="project-period">{p.period}</div>
                <ul className="project-bullets">
                  {p.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
                <div className="project-tools">
                  {p.tools.map((t) => (
                    <span key={t} className="tool-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" style={{ background: "#fff" }}>
        <div className="section">
          <div className="section-label">Achievements</div>
          <div className="section-title">Recognition</div>
          <div className="achievements-list">
            <div className="achievement-row">
              <div className="achievement-icon"><span>HX</span></div>
              <div>
                <div className="achievement-text">Hack-X Hackathon Participant — NMIMS Mumbai</div>
                <div className="achievement-meta">College-organised competitive hackathon</div>
              </div>
            </div>

            <div className="achievement-row">
              <div className="achievement-icon"><span>QR</span></div>
              <div>
                <div className="achievement-text">Original Bayesian Research — Closed-Form Dominance Probability Derivation</div>
                <div className="achievement-meta">Independent quantitative research project · Jun – Aug 2025</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section">
          <div className="section-label">Skills</div>
          <div className="section-title">Capabilities</div>
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <div key={s.category}>
                <div className="skill-category-label">{s.category}</div>
                <div className="skill-items">
                  {s.items.map((item) => (
                    <div key={item} className="skill-item">{item}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "#fff" }}>
        <div className="section">
          <div className="section-label">Contact</div>
          <div className="section-title">Let's connect</div>
          <div className="contact-inner">
            <div>
              <div className="contact-heading">Open to SDE roles , AI Engineering roles, and Analytics roles — internship or full-time.</div>
              <div className="contact-subtext">
                If you're building something at the intersection of data, strategy, and technology — or if you're a Big 4 recruiter looking for someone who can code and communicate — I'd like to hear from you.
              </div>
            </div>
            <div className="contact-links">
              <a href="mailto:devansh210304@gmail.com" className="contact-link">
                <div>
                  <span className="contact-link-label">Email</span>
                  devansh210304@gmail.com
                </div>
              </a>
              <a href="https://www.linkedin.com/in/devansh-patel-2b4567226/" target="_blank" rel="noreferrer" className="contact-link">
                <div>
                  <span className="contact-link-label">LinkedIn</span>
                  linkedin.com/in/devansh-patel-2b4567226
                </div>
              </a>
              <a href="https://github.com/Devansh314" target="_blank" rel="noreferrer" className="contact-link">
                <div>
                  <span className="contact-link-label">GitHub</span>
                  github.com/Devansh314
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer">
          <span className="footer-name">Devansh Patel</span>
          <span className="footer-note">B.Tech Computer Engineering · NMIMS Mumbai · 2027</span>
        </div>
      </footer>
    </>
  );
}
