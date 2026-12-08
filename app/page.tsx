import type { ReactNode } from "react";
import { CochleaShowcase } from "./components/CochleaShowcase";
import { GisavaShowcase } from "./components/GisavaShowcase";
import { MobifiGallery } from "./components/MobifiGallery";
import { SiteHeader } from "./components/SiteHeader";
import {
  EXPERIENCE,
  LINKS,
  OPEN_SOURCE_PROJECTS,
  SKILL_CATEGORIES
} from "./data/portfolio";

function SectionHeader({
  code,
  title,
  aside
}: {
  code: string;
  title: ReactNode;
  aside?: string;
}) {
  return (
    <div className="section-header">
      <div className="section-kicker">
        <span className="section-code">[{code}]</span>
        <span className="section-hatch" aria-hidden="true" />
      </div>
      <div className="section-title-row">
        <h2>{title}</h2>
        {aside ? <p className="section-aside">{aside}</p> : null}
      </div>
    </div>
  );
}

const HERO_INDEX = [
  { code: "01", label: "Selected Work", note: "C++20, Solidity, Flutter, Web", href: "#work" },
  { code: "02", label: "ETHGlobal Brussels", note: "Travel Protocol & ZK awards", href: "#ethglobal" },
  { code: "03", label: "Experience", note: "Halvari, DeTrip, MobiFi", href: "#experience" },
  { code: "04", label: "Open Source", note: "web3dart merged PR #170", href: "#open-source" },
  { code: "05", label: "Technologies", note: "Categorized stack", href: "#stack" },
  { code: "06", label: "Exploring & Contact", note: "Systems & links", href: "#about" }
];

export default function Home() {
  return (
    <div className="page-frame" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        <section className="hero-section">
          <div className="hero-grid">
            <div className="hero-main">
              <div className="hero-eyebrow-row">
                <span className="pixel-badge badge-orange">JIMKELLY NZIOKA</span>
                <span className="mono-meta">SOFTWARE DEVELOPER // NAIROBI, KENYA</span>
              </div>

              <h1 className="hero-title">
                Building software from <span className="accent-ink">application</span>{" "}
                interfaces down to <span className="accent-orange">threads &amp; contracts.</span>
              </h1>

              <p className="hero-intro">
                I work across the stack: shipping production Flutter and Next.js applications,
                integrating payments and databases, writing Solidity smart contracts, and building
                multi-threaded C++20 systems to understand what happens underneath the abstractions.
              </p>

              <div className="hero-actions">
                <a className="btn-primary" href="#work">
                  EXPLORE SELECTED WORK <span aria-hidden="true">-&gt;</span>
                </a>
                <a
                  className="btn-secondary"
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GITHUB <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="btn-secondary"
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LINKEDIN <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <aside className="hero-cartridge" aria-label="Portfolio directory and focus">
              <div className="cartridge-top">
                <span>SYS_INDEX // 2026</span>
                <span>01° 17&apos; S / 36° 49&apos; E</span>
              </div>

              <div className="cartridge-focus">
                <span className="cartridge-label">CORE FOCUS</span>
                <div className="focus-grid">
                  <span>Modern C++20</span>
                  <span>Concurrency</span>
                  <span>Flutter / Dart</span>
                  <span>Solidity / EVM</span>
                  <span>TypeScript / Web</span>
                  <span>System Design</span>
                </div>
              </div>

              <nav className="cartridge-nav" aria-label="Section index">
                <span className="cartridge-label">JUMP TO SECTION</span>
                <ol className="index-list">
                  {HERO_INDEX.map((item) => (
                    <li key={item.code}>
                      <a href={item.href} className="index-link">
                        <span className="index-code">{item.code}</span>
                        <span className="index-title">{item.label}</span>
                        <span className="index-note">{item.note}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          </div>
        </section>

        <div className="zine-divider" aria-hidden="true">
          <div className="zine-divider-inner">
            <span>C++20 THREADS</span>
            <span>/</span>
            <span>SOLIDITY &amp; FOUNDRY</span>
            <span>/</span>
            <span>FLUTTER &amp; DART</span>
            <span>/</span>
            <span>NEXT.JS &amp; TYPESCRIPT</span>
            <span>/</span>
            <span>OPEN SOURCE</span>
          </div>
        </div>

        <section className="content-section" id="work">
          <SectionHeader
            code="01 // SELECTED WORK"
            title="Projects &amp; shipped systems."
            aside="Systems programming, smart contracts, mobile products, and web applications built in production and independent research."
          />

          <div className="work-stack">
            <CochleaShowcase />

            <GisavaShowcase />

            <div className="work-split-grid">
              <article className="editorial-card halvari-card">
                <div className="card-top-bar">
                  <span className="pixel-badge badge-ink">PROJECT 03</span>
                  <span className="mono-meta">FLUTTER / SUPABASE / M-PESA</span>
                </div>

                <h3>Kenyan Property Marketplace</h3>

                <p className="project-summary">
                  Mobile property discovery and listing platform built and shipped as Lead Developer
                  at Halvari Technologies.
                </p>

                <p className="project-detail">
                  Owned the Flutter client architecture, backend data model, payment integrations,
                  and production store releases. Built on Supabase and PostgreSQL with Row Level
                  Security policies, RPCs, paginated filtered search, Pesapal and M-Pesa payment
                  workflows, Twilio SMS authentication, media uploads, notifications, and moderation
                  tools including user blocking and fraud reporting.
                </p>

                <div className="halvari-spec-box">
                  <div className="spec-box-head">DELIVERY SCOPE</div>
                  <ul className="square-list">
                    <li>Flutter mobile client &amp; production releases</li>
                    <li>PostgreSQL RLS policies, functions &amp; filtered search RPCs</li>
                    <li>M-Pesa, Pesapal &amp; Twilio SMS auth integration</li>
                  </ul>
                </div>

                <div className="tech-line tech-line-paper">
                  <span>Flutter</span>
                  <span>Supabase</span>
                  <span>PostgreSQL</span>
                  <span>M-Pesa</span>
                </div>
              </article>

              <article className="editorial-card detrip-card">
                <div className="card-top-bar">
                  <span className="pixel-badge badge-crimson">PROJECT 04</span>
                  <span className="mono-meta">NEXT.JS / TYPESCRIPT / POLYGON</span>
                </div>

                <div className="screenshot-frame">
                  <img
                    src="/images/detrip-landing.jpg"
                    alt="DeTrip Web3 hotel booking website landing page"
                    loading="lazy"
                    className="detrip-img"
                  />
                  <div className="frame-caption">
                    <span>DETRIP WEB PLATFORM</span>
                    <span>LANDING &amp; SEARCH INTERFACE</span>
                  </div>
                </div>

                <h3>DeTrip</h3>

                <p className="project-summary">
                  Web3 travel platform connecting global hotel inventory with both fiat and
                  cryptocurrency checkout.
                </p>

                <p className="project-detail">
                  Built hotel search and booking experiences using Next.js, React, and TypeScript,
                  wiring backend booking APIs to dual payment providers and Polygon-based NFT
                  membership, rewards, and cashback tier workflows.
                </p>

                <div className="tech-line tech-line-paper">
                  <span>Next.js</span>
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Polygon</span>
                </div>
              </article>
            </div>

            <article className="mobifi-showcase">
              <div className="mobifi-header">
                <div>
                  <div className="project-kicker-row">
                    <span className="pixel-badge badge-ink">PROJECT 05</span>
                    <span className="mono-meta">FLUTTER / DART / FIREBASE / WEB3</span>
                  </div>
                  <h3 className="project-heading">MobiFi Parking Application</h3>
                </div>

                <p className="mobifi-summary">
                  European mobile parking application built in Flutter and Dart. Shipped parking
                  discovery, REST API integrations, Firebase and PostgreSQL-backed workflows,
                  and smart contract reward mechanics connected to the MoFi token ecosystem.
                </p>
              </div>

              <MobifiGallery />
            </article>
          </div>
        </section>

        <section className="brussels-poster" id="ethglobal">
          <div className="poster-shell">
            <div className="poster-top-strip">
              <span className="pixel-badge badge-orange">02 // ETHGLOBAL BRUSSELS 2024</span>
              <span className="mono-meta">JULY 12-14, 2024 // BRUSSELS, BELGIUM</span>
            </div>

            <div className="poster-grid">
              <div className="poster-copy">
                <p className="poster-kicker">TEAM MOBIFI // TRAVEL PROTOCOL</p>
                <h2>
                  Privacy-preserving travel verification with{" "}
                  <span className="poster-highlight">zero-knowledge proofs.</span>
                </h2>

                <p className="poster-description">
                  At ETHGlobal Brussels 2024, I worked alongside the MobiFi team on Travel Protocol,
                  exploring how zero-knowledge proofs can support travel and hotel booking
                  verification. Instead of exposing underlying personal data to every party in a
                  booking flow, the prototype explored how users could prove relevant attributes
                  privately.
                </p>

                <p className="poster-description">
                  I spent the hackathon digging into zero-knowledge proof workflows and wiring up
                  the application experience with the team. Travel Protocol earned two sponsor
                  awards from Worldcoin and Polygon.
                </p>

                <div className="awards-board" aria-label="ETHGlobal Brussels awards">
                  <div className="award-plaque">
                    <span className="award-rank">01</span>
                    <div>
                      <span className="award-sponsor">WORLDCOIN</span>
                      <strong>Most Creative Use Case</strong>
                    </div>
                  </div>
                  <div className="award-plaque">
                    <span className="award-rank">02</span>
                    <div>
                      <span className="award-sponsor">POLYGON</span>
                      <strong>Second Place, Best zkDApp</strong>
                    </div>
                  </div>
                </div>

                <div className="poster-links">
                  <a
                    className="btn-arcade"
                    href={LINKS.ethglobalShowcase}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    TRAVEL PROTOCOL ON ETHGLOBAL <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="cert-link"
                    href={LINKS.ethglobalCertificate}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View award certificate <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="poster-photo-column">
                <figure className="poster-photo-frame">
                  <img
                    src="/images/ethglobal-brussels.jpg"
                    alt="Jimkelly Nzioka and MobiFi teammate at ETHGlobal Brussels 2024 demo wall"
                    loading="lazy"
                  />
                  <figcaption>
                    <span>ETHGLOBAL BRUSSELS DEMO WALL</span>
                    <span>MOBIFI TEAM // 2024</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section" id="experience">
          <SectionHeader
            code="03 // EXPERIENCE"
            title="Where I have worked."
            aside="Production engineering roles across mobile applications, backend integrations, Web3 products, and team delivery."
          />

          <div className="experience-ledger">
            {EXPERIENCE.map((job) => (
              <article className="exp-row" key={job.company}>
                <div className="exp-meta">
                  <span className="exp-index">{job.index}</span>
                  <div>
                    <div className="exp-period">{job.period}</div>
                    <div className="exp-location">{job.location}</div>
                  </div>
                </div>

                <div className="exp-body">
                  <div className="exp-heading">
                    <h3>{job.company}</h3>
                    <span className="exp-role">{job.role}</span>
                  </div>
                  <p className="exp-summary">{job.summary}</p>
                  <ul className="square-list">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="tech-line tech-line-paper">
                    {job.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-tinted" id="open-source">
          <SectionHeader
            code="04 // OPEN SOURCE"
            title="Open source contributions."
            aside="Upstream patches across Mozilla Firefox internals and Dart tooling."
          />

          <div className="oss-list">
            {OPEN_SOURCE_PROJECTS.map((group) => (
              <article className="oss-card" key={group.project}>
                <div className="oss-group-header">
                  <div className="oss-repo-meta">
                    <h3 className="oss-project-name">{group.project}</h3>
                    <span className="mono-meta">{group.roleTag}</span>
                  </div>
                  {group.repoUrl && group.repoLabel ? (
                    <a
                      href={group.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="oss-repo-link"
                    >
                      {group.repoLabel} <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>

                <div className="oss-entries">
                  {group.contributions.map((item) => (
                    <div className="oss-entry" key={item.id}>
                      <div className="oss-card-top">
                        <div className="oss-repo-meta">
                          <span
                            className={`pixel-badge ${
                              item.statusTone === "accepted" ? "badge-yuzu" : "badge-orange"
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="mono-meta">{item.scope}</span>
                        </div>
                        <span className="oss-pr-num">{item.id}</span>
                      </div>

                      <h4 className="oss-pr-title">
                        <code>{item.title}</code>
                      </h4>

                      {item.summary ? <p className="project-summary">{item.summary}</p> : null}
                      {item.details ? <p className="project-detail">{item.details}</p> : null}

                      {item.highlights && item.highlights.length > 0 ? (
                        <ul className="square-list oss-highlights">
                          {item.highlights.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="oss-card-foot">
                        {item.links.map((link) => (
                          <a
                            key={link.url}
                            className="arcade-link arcade-link-dark"
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label.toUpperCase()} <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="stack">
          <SectionHeader
            code="05 // TECHNOLOGIES"
            title="Tools in the rack."
            aside="Grouped by domain rather than arbitrary proficiency scores."
          />

          <div className="skill-racks">
            {SKILL_CATEGORIES.map((category) => (
              <div className="skill-rack" key={category.code}>
                <div className="rack-header">
                  <span className="rack-code">{category.code}</span>
                  <div>
                    <h3>{category.title}</h3>
                    <p>{category.note}</p>
                  </div>
                </div>

                <div className="rack-items">
                  {category.items.map((skill) => (
                    <div className="skill-tile" key={skill.name}>
                      {skill.icon ? (
                        <img
                          src={`https://skillicons.dev/icons?i=${skill.icon}`}
                          alt={`${skill.name} icon`}
                          width={40}
                          height={40}
                          loading="lazy"
                        />
                      ) : (
                        <span className="skill-fallback" aria-hidden="true">
                          {skill.fallbackBadge ?? skill.name.slice(0, 4).toUpperCase()}
                        </span>
                      )}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section section-tinted" id="about">
          <SectionHeader
            code="06 // CURRENTLY EXPLORING"
            title="How I think about software."
          />

          <div className="about-grid">
            <div className="about-main">
              <p>
                I like knowing why something behaves the way it does, not just getting the happy
                path to compile. That curiosity has pulled me from shipping Flutter mobile apps
                and TypeScript web products into studying how memory, threads, and smart contracts
                behave under real constraints.
              </p>
              <p>
                Right now I spend a lot of my independent engineering time in Modern C++, working
                with concurrency, multithreading, and graphics via SFML, alongside Solidity and
                Foundry testing for non-custodial on-chain logic.
              </p>
            </div>

            <aside className="exploring-panel">
              <div className="exploring-head">CURRENTLY IN THE WORKSHOP</div>
              <ul className="square-list">
                <li>
                  <strong>Modern C++ &amp; Concurrency:</strong> std::jthread, stop_token,
                  shared_mutex, lock-free pre-checks, and ThreadSanitizer workflows.
                </li>
                <li>
                  <strong>Graphics &amp; Real-Time Loops:</strong> SFML 3.0 rendering decoupled from
                  worker threads via double-buffered snapshots.
                </li>
                <li>
                  <strong>Smart Contract Engineering:</strong> Solidity 0.8.x vault patterns,
                  ERC-20 edge cases, and invariant-driven Foundry testing.
                </li>
                <li>
                  <strong>Practical Product Engineering:</strong> Clean Flutter, Dart, and web
                  interfaces backed by solid database and payment integrations.
                </li>
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="footer-inner">
          <div className="footer-lead">
            <span className="pixel-badge badge-orange">CONTACT // OPEN TO CONVERSATIONS</span>
            <h2>Have an engineering role or technical project to discuss?</h2>
            <p>
              Reach out on LinkedIn or inspect my code and commit history directly on GitHub.
            </p>
            <div className="footer-actions">
              <a
                className="btn-arcade"
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                CONNECT ON LINKEDIN <span aria-hidden="true">↗</span>
              </a>
              <a
                className="btn-footer-outline"
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GITHUB / SLEEPERSUBJECT13 <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="footer-bar">
            <a className="footer-wordmark" href="#top">
              [JM] BACK TO TOP <span aria-hidden="true">^</span>
            </a>
            <span>NAIROBI, KENYA // SLEEPERSUBJECT13.GITHUB.IO</span>
            <span>2026 JIMKELLY NZIOKA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
