import type { ReactNode } from "react";

const skills = [
  { name: "C++", icon: "cpp", group: "Systems" },
  { name: "CMake", icon: "cmake", group: "Systems" },
  { name: "Flutter", icon: "flutter", group: "Mobile" },
  { name: "Dart", icon: "dart", group: "Mobile" },
  { name: "TypeScript", icon: "ts", group: "Web" },
  { name: "JavaScript", icon: "js", group: "Web" },
  { name: "React", icon: "react", group: "Web" },
  { name: "Next.js", icon: "nextjs", group: "Web" },
  { name: "Supabase", icon: "supabase", group: "Backend" },
  { name: "Firebase", icon: "firebase", group: "Backend" },
  { name: "AWS", icon: "aws", group: "Cloud" },
  { name: "Git", icon: "git", group: "Tools" }
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-rule" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <div className="site-shell">
        <nav className="nav">
          <a className="wordmark" href="#top" aria-label="Jimkelly home">JM<span>·</span></a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#stack">Stack</a>
            <a href="#contact" className="nav-contact">Say hello <Arrow diagonal /></a>
          </div>
        </nav>

        <section className="hero" id="top">
          <div className="hero-topline">
            <span><i className="status-dot" /> AVAILABLE FOR THE RIGHT OPPORTUNITY</span>
            <span className="hero-index">PORTFOLIO / 2026</span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">SOFTWARE ENGINEER <span>BASED IN NAIROBI, KENYA</span></p>
              <h1>Making<br />software <em>make</em><br />sense<span className="lime-period">.</span></h1>
              <p className="hero-intro">
                I build thoughtful digital products, from the interfaces people use
                to the systems that make them work.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
                <a className="text-link" href="https://linkedin.com/in/jimkelly-nzioka-3890b33b2" target="_blank" rel="noreferrer">Let&apos;s connect <Arrow diagonal /></a>
              </div>
            </div>

            <div className="hero-art" aria-label="Abstract technical illustration">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-cross cross-a">+</div>
              <div className="art-cross cross-b">+</div>
              <div className="art-coordinate">01° 17&apos; S<br />36° 49&apos; E</div>
              <div className="art-core">
                <span className="core-small">IDEAS IN</span>
                <span className="core-symbol">{"{ }"}</span>
                <span className="core-small">SYSTEMS OUT</span>
              </div>
              <div className="art-vertical">CURIOSITY / CRAFT / CODE</div>
              <div className="art-stamp">BUILT<br />WITH<br /><b>INTENT.</b></div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span className="hero-note">MOBILE &nbsp; / &nbsp; WEB &nbsp; / &nbsp; SYSTEMS</span>
          </div>
        </section>

        <section className="intro-strip" id="about">
          <div className="intro-mark">A bit of<br /><span>context.</span></div>
          <p>
            I&apos;m Jimkelly, a software engineer who enjoys moving between product
            engineering and the details beneath the surface. My work has taken me
            through mobile apps, web platforms, payments and Web3. Lately, I&apos;ve
            been spending more time with Modern C++ and concurrent systems.
          </p>
          <div className="intro-aside">CURIOUS BY DEFAULT.<br />PRACTICAL BY DESIGN.</div>
        </section>

        <section className="work-section section-pad" id="work">
          <SectionLabel number="01">SELECTED WORK</SectionLabel>
          <div className="section-heading-row">
            <h2>Things I&apos;ve<br /><em>put into motion.</em></h2>
            <p className="section-aside">A few projects that reflect how I think, build and solve problems.</p>
          </div>

          <article className="project project-featured">
            <div className="project-visual cxx-visual">
              <div className="visual-top"><span>PROJECT / 001</span><span>C++ / SYSTEMS</span></div>
              <div className="code-window">
                <div className="window-bar"><i /><i /><i /><span>ride_hailing.hpp</span></div>
                <div className="code-lines">
                  <p><b>01</b> <span className="code-purple">class</span> DispatchEngine {"{"}</p>
                  <p><b>02</b> &nbsp; <span className="code-blue">std::shared_mutex</span> m_mutex;</p>
                  <p><b>03</b> &nbsp; <span className="code-purple">Driver*</span> dispatch_nearest_driver() {"{"}</p>
                  <p><b>04</b> &nbsp;&nbsp;&nbsp; <span className="code-green">std::lock</span>(...);</p>
                  <p><b>05</b> &nbsp; {"}"}</p>
                  <p><b>06</b> {"}"};</p>
                </div>
              </div>
              <div className="visual-foot"><span>THREAD-SAFE THINKING</span><span>01 — 04</span></div>
            </div>
            <div className="project-info">
              <div className="project-meta"><span>01 / SYSTEMS PROGRAMMING</span><span>PERSONAL PROJECT</span></div>
              <h3>Concurrent<br /><em>Ride-Hailing Engine</em></h3>
              <p>A multithreaded ride-hailing simulation exploring the parts of software you don&apos;t see: shared state, synchronization, mutex hierarchies and deadlock avoidance.</p>
              <div className="tag-row"><span>Modern C++</span><span>Concurrency</span><span>CMake</span></div>
              <a className="project-link" href="https://github.com/sleepersubject13/cxx-ride-hailing-engine" target="_blank" rel="noreferrer">Explore repository <Arrow diagonal /></a>
            </div>
          </article>

          <div className="project-grid">
            <article className="project-card">
              <div className="card-art property-art">
                <div className="property-ui">
                  <div className="property-ui-top"><span>HOME / FOUND</span><span>⌕</span></div>
                  <div className="property-photo"><span>FIND YOUR<br />NEXT PLACE.</span></div>
                  <div className="property-lines"><i /><i /><i /></div>
                  <div className="property-bottom"><b>LISTING 024</b><span>↗</span></div>
                </div>
                <span className="card-art-label">PRODUCT ENGINEERING / 02</span>
              </div>
              <div className="project-card-body">
                <div className="project-meta"><span>02 / MOBILE + BACKEND</span><span>INDEPENDENT BUILD</span></div>
                <h3>Property marketplace</h3>
                <p>Designed, built and released a Kenyan property marketplace as a solo developer, including the app, backend, payments and production releases.</p>
                <div className="tag-row"><span>Flutter</span><span>Supabase</span><span>M-Pesa</span></div>
              </div>
            </article>

            <article className="project-card">
              <div className="card-art detrip-art">
                <img
                  className="detrip-screenshot"
                  src="/images/detrip-landing.jpg"
                  alt="DeTrip travel website landing page"
                  loading="lazy"
                />
                <span className="screenshot-label">DETRIP / WEB PLATFORM</span>
              </div>
              <div className="project-card-body">
                <div className="project-meta"><span>03 / WEB + WEB3</span><span>DETRIP</span></div>
                <h3>Travel, with a different key</h3>
                <p>Contributed to a Web3 travel platform connecting hotel bookings, crypto payments and on-chain membership rewards.</p>
                <div className="tag-row"><span>Next.js</span><span>TypeScript</span><span>Polygon</span></div>
              </div>
            </article>
          </div>

          <article className="project project-wide">
            <div className="wide-number">04</div>
            <div>
              <div className="project-meta"><span>MOBILE ENGINEERING</span><span>MOBIFI</span></div>
              <h3>Making parking<br /><em>a little smarter.</em></h3>
            </div>
            <div className="wide-copy">
              <p>Worked on a Flutter parking application for European users, integrating REST APIs, Firebase and reward functionality tied to the MoFi token ecosystem.</p>
              <div className="tag-row"><span>Flutter</span><span>Dart</span><span>Firebase</span><span>Web3</span></div>
            </div>
          </article>

          <div className="mobifi-gallery" aria-label="MobiFi mobile application screenshots">
            <div className="gallery-heading">
              <span>INSIDE THE APP</span>
              <span>THREE SCREENS / MOBIFI</span>
            </div>
            <div className="mobifi-screens">
              <figure className="mobifi-screen">
                <img src="/images/mobifi-01.jpg" alt="MobiFi mobile app screenshot 1" loading="lazy" />
                <figcaption><span>01</span> MOBIFI APP</figcaption>
              </figure>
              <figure className="mobifi-screen">
                <img src="/images/mobifi-02.jpg" alt="MobiFi mobile app screenshot 2" loading="lazy" />
                <figcaption><span>02</span> MOBIFI APP</figcaption>
              </figure>
              <figure className="mobifi-screen">
                <img src="/images/mobifi-03.jpg" alt="MobiFi mobile app screenshot 3" loading="lazy" />
                <figcaption><span>03</span> MOBIFI APP</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="brussels-section">
          <div className="brussels-top">
            <SectionLabel number="02">A MOMENT IN THE JOURNEY</SectionLabel>
            <span className="brussels-coordinate">BRUSSELS, BELGIUM / 2024</span>
          </div>
          <div className="brussels-grid">
            <div className="brussels-copy">
              <p className="eyebrow">ETHGLOBAL BRUSSELS</p>
              <h2>Built together.<br /><em>Recognised together.</em></h2>
              <p className="brussels-description">
                At ETHGlobal Brussels 2024, I worked with the MobiFi team on Travel Protocol,
                a project exploring privacy-preserving travel experiences. The work received
                recognition from both Polygon and Worldcoin.
              </p>
              <div className="award-list">
                <div><span className="award-star">✳</span><p><b>Most Creative Use Case</b><small>Worldcoin</small></p></div>
                <div><span className="award-star">✳</span><p><b>2nd Place, Best zkDApp</b><small>Polygon</small></p></div>
              </div>
              <a className="light-link" href="https://ethglobal.com/showcase/travel-protocol-1skiq" target="_blank" rel="noreferrer">See the project on ETHGlobal <Arrow diagonal /></a>
             <div>
               <a
                className="certificate-link"
                href="/documents/ethglobal-brussels-2024-certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View award certificate <span aria-hidden="true">↗</span>
              </a>
             </div>
            </div>
            <div className="brussels-photo-wrap">
              <img
                className="brussels-photo"
                src="/images/ethglobal-brussels.jpg"
                alt="MobiFi team at ETHGlobal Brussels 2024"
                loading="lazy"
              />
              <div className="photo-caption"><span>AFTER THE DEMO</span><span>ETHGLOBAL / 2024</span></div>
            </div>
          </div>
          <div className="brussels-bottom"><span>GOOD WORK IS A TEAM SPORT.</span><span>BRUSSELS, 2024 — A GOOD ONE TO REMEMBER.</span></div>
        </section>

        <section className="stack-section section-pad" id="stack">
          <SectionLabel number="03">TOOLS OF THE TRADE</SectionLabel>
          <div className="section-heading-row">
            <h2>Fluent in a few<br /><em>different worlds.</em></h2>
            <p className="section-aside">The tools I use to turn ideas into working software. A few things are still in the workshop.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill.name}>
                <img src={`https://skillicons.dev/icons?i=${skill.icon}`} alt="" loading="lazy" />
                <span>{skill.name}</span>
                <small>{skill.group}</small>
              </div>
            ))}
          </div>
          <div className="exploring"><span className="exploring-dot" /> CURRENTLY EXPLORING <b>SFML</b><span className="exploring-note">Graphics / Multimedia / C++</span></div>
        </section>

        <section className="about-section section-pad">
          <SectionLabel number="04">A LITTLE ABOUT HOW I WORK</SectionLabel>
          <div className="about-grid">
            <h2>Curiosity is<br />part of the <em>toolkit.</em></h2>
            <div className="about-copy">
              <p>I like understanding why something works, not just how to make it work. That curiosity has taken me from shipping Flutter applications to building web products, integrating payment systems and exploring the mechanics of concurrent C++ programs.</p>
              <p>I value clear thinking, thoughtful implementation and software that earns its place in someone&apos;s day.</p>
              <div className="about-facts">
                <div><b>01</b><span>Product-minded<br />engineering</span></div>
                <div><b>02</b><span>Comfortable across<br />the stack</span></div>
                <div><b>03</b><span>Always learning<br />what&apos;s underneath</span></div>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer" id="contact">
          <div className="footer-top">
            <span className="footer-kicker">HAVE SOMETHING INTERESTING IN MIND?</span>
            <h2>Let&apos;s make<br /><em>it work.</em></h2>
            <a className="footer-email" href="https://linkedin.com/in/jimkelly-nzioka-3890b33b2">Start a conversation <Arrow diagonal /></a>
          </div>
          <div className="footer-bottom">
            <a className="wordmark footer-mark" href="#top">JM<span>·</span></a>
            <span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span>
            <div><a href="https://github.com/sleepersubject13" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><a href="https://linkedin.com/in/jimkelly-nzioka-3890b33b2" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a></div>
            <span>© 2026 JIMKELLY MUTUA</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
