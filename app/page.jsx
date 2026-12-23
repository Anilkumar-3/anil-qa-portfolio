
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  CheckCircle2,
  ShieldCheck,
  Bug,
  Code2,
  Database,
  Workflow,
  MonitorSmartphone,
  Mail,
  Linkedin,
  Github,
  Menu,
  X,
  Sparkles
} from "lucide-react";

const skills = [
  [
    "Manual & Functional Testing",
    "Functional, regression, exploratory, end-to-end and UI testing",
    ShieldCheck
  ],
  [
    "Mobile Application Testing",
    "Android, iOS, compatibility, cross-device and release testing",
    MonitorSmartphone
  ],
  [
    "API & Integration Testing",
    "Postman, API validation, integration and payment gateway testing",
    Workflow
  ],
  [
    "Database Testing",
    "Advanced SQL, backend validation, database testing and data integrity checks",
    Database
  ],
  [
    "Test Automation",
    "Maestro automation on selected apps; basic Selenium and Appium exposure with Java and TestNG",
    Code2
  ],
  [
    "QA Ownership & Investigation",
    "Production issue investigation, defect retesting, regression verification, developer coordination and release handling",
    Bug
  ]
];

const apps = [
  [
    "Pixora",
    "https://play.google.com/store/apps/details?id=com.pixoraapp.android"
  ],
  [
    "Sundar AI",
    "https://play.google.com/store/apps/details?id=com.sundar.photo.ai"
  ],
  [
    "Looks AI",
    "https://play.google.com/store/apps/details?id=com.photo.looks.ai"
  ],
  [
    "DealShop",
    "https://play.google.com/store/apps/details?id=ai.shopping.onlinestore"
  ],
  [
    "Magic Poster AI",
    "https://play.google.com/store/apps/details?id=com.magicposter.ai"
  ],
  [
    "Hisab",
    "https://play.google.com/store/apps/details?id=com.khata.hisab"
  ],
  [
    "Milo AI",
    "https://play.google.com/store/apps/details?id=com.milo.social.photo.ai"
  ]
];

const impactGuruApps = [
  [
    "Campaigner App",
    "https://play.google.com/store/apps/details?id=com.impactguru.campaigner_app"
  ],
  [
    "Donation App",
    "https://play.google.com/store/apps/details?id=com.impactguru.donate"
  ],
  [
    "Uddan App",
    "https://play.google.com/store/apps/details?id=com.agent_enrollment_app"
  ],
  [
    "CarePal",
    "https://play.google.com/store/apps/details?id=com.carepal.secure"
  ]
];

const promptSoftechApps = [
  [
    "Milk Sangrah",
    "https://play.google.com/store/apps/details?id=com.rmrd.amcs"
  ],
  [
    "Prompt Connect",
    "https://play.google.com/store/apps/details?id=com.delta.promptconnect"
  ]
];

function Tags({ items }) {
  return (
    <div className="tag-list">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function AppLinks({ items }) {
  return (
    <div className="tag-list app-links">
      {items.map(([name, url]) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name} ↗
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#home">
          <b className="brand-mark">
            A<span>.</span>
          </b>
          <span>
            ANILKUMAR
            <small>QA PORTFOLIO</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {["About", "Expertise", "Work", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}

          <a
            href="/Resume_Anilkumar.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Resume ↗
          </a>
        </div>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow">● OPEN TO QA OPPORTUNITIES</div>

          <h1>
            Quality is not
            <br />
            a checkbox. It&apos;s a <em>mindset.</em>
          </h1>

          <p className="hero-lead">
            I&apos;m <strong>Anilkumar Patva</strong> — a QA professional
            focused on reliable digital experiences through thoughtful
            testing, sharp investigation and a user-first approach.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a className="button button-quiet" href="#contact">
              Get in touch <ArrowDown size={16} />
            </a>

            <a
              className="button button-quiet"
              href="/Resume_Anilkumar.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-meta">
            <b>5 YEARS IN QA</b>
            <i />
            MUMBAI, INDIA
            <i />
            MANUAL + AUTOMATION QA
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />

          <div className="core-card">
            <ShieldCheck size={64} />
            <b>THINK · TEST · IMPROVE</b>
            <div className="core-bars">▂ ▄ ▆ ▃ ▇ ▅</div>
          </div>

          <div className="float-card card-top">
            <b>✓ VERIFIED</b>
            <small>Details matter. Every release.</small>
          </div>

          <div className="float-card card-bottom">
            <b>FIND THE EDGE CASE</b>
            <small>Curiosity catches what scripts miss.</small>
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="shell strip-inner">
          <span>MY FOCUS</span>
          <p>Reliable products. Clear communication. Better user experiences.</p>
          <Sparkles size={18} />
        </div>
      </section>

      <section className="section shell" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>

        <div className="about-grid">
          <h2>
            Curious by nature.
            <br />
            <em>Quality</em> by practice.
          </h2>

          <div className="about-text">
            <p className="large-copy">
              I bring <strong>5 years of QA experience</strong> across mobile
              and web applications, with a strong focus on manual testing,
              API validation and database checks.
            </p>

            <p>
              My experience includes working as a largely solo QA across
              multiple products, testing applications from early development,
              coordinating developers and QA teammates, managing releases
              and working with support teams on product issues.
            </p>

            <div className="fact-row">
              <div>
                <b>5 years</b>
                <span>QA experience</span>
              </div>

              <div>
                <b>8 apps</b>
                <span>Primetrace projects</span>
              </div>

              <div>
                <b>Manual + Automation</b>
                <span>Testing strength</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="expertise">
        <div className="shell">
          <div className="section-kicker">02 / EXPERTISE</div>

          <div className="section-heading">
            <h2>
              What I bring
              <br />
              <em>to the table.</em>
            </h2>

            <p>
              A practical mix of testing discipline, technical investigation
              and product thinking.
            </p>
          </div>

          <div className="skill-grid">
            {skills.map(([title, description, Icon], index) => (
              <article className="skill-card" key={title}>
                <div className="skill-top">
                  <span>0{index + 1}</span>
                  <Icon size={22} />
                </div>

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="work">
        <div className="section-kicker">03 / SELECTED WORK</div>

        <div className="section-heading">
          <h2>
            Quality in
            <br />
            <em>the real world.</em>
          </h2>

          <p>
            Selected products and responsibilities from my QA experience.
            Public app links are included where available.
          </p>
        </div>

        <div className="project-list">

          {/* 01 - Primetrace Technologies */}
          <article className="project-card">
            <div className="project-number">01</div>

            <div className="project-main">
              <span className="project-type">
                <strong className="org-highlight">
                  PRIMETRACE TECHNOLOGIES
                </strong>
                {" · MOBILE + CMS"}
              </span>

              <h3>End-to-end QA ownership across 8 applications</h3>

              <p>
                Worked on all eight applications from scratch and was mostly
                the solo QA. Covered functional, regression, UI, API, database,
                end-to-end, compatibility and production issue testing. Also
                tested the CMS, including the Khata Hisab workstream.
              </p>

              <AppLinks items={apps} />

              <p className="automation-note">
                <strong>Maestro automation:</strong> Pixora, Sundar AI,
                Looks AI, Magic Poster, Hisab and Milo AI.
              </p>

              <div className="project-outcome">
                <CheckCircle2 size={16} />
                <span>
                  Coordinated the development and QA teams, handled release
                  activities and managed coordination with the support team.
                </span>
              </div>
            </div>
          </article>

          {/* 02 - Hike */}
          <article className="project-card">
            <div className="project-number">02</div>

            <div className="project-main">
              <span className="project-type">
                <strong className="org-highlight">HIKE</strong>
              </span>

              <h3>Ludo and Bingo</h3>

              <Tags
                items={[
                  "Ludo · India market",
                  "Bingo · USA market"
                ]}
              />

              <div className="project-outcome">
                <CheckCircle2 size={16} />
                <span>
                  Functional, regression, UI, API, database, payment gateway,
                  KYC/document verification, end-to-end, compatibility and
                  production issue testing. Android and iOS coverage where
                  applicable.
                </span>
              </div>
            </div>
          </article>

          {/* 03 - ImpactGuru */}
          <article className="project-card">
            <div className="project-number">03</div>

            <div className="project-main">
              <span className="project-type">
                <strong className="org-highlight">IMPACTGURU</strong>
                {" · ANDROID + IOS"}
              </span>

              <h3>Healthcare and crowdfunding application testing</h3>

              <p>
                Worked across four applications, including Campaigner and
                Udaan tested from scratch. Validated end-to-end user journeys,
                mobile experience and backend integrations.
              </p>

              <AppLinks items={impactGuruApps} />

              <div className="project-outcome">
                <CheckCircle2 size={16} />
                <span>
                  Functional, regression, UI, API, database, payment gateway,
                  KYC/document verification, end-to-end, compatibility and
                  production issue testing. Android and iOS coverage where
                  applicable.
                </span>
              </div>
            </div>
          </article>

          {/* 04 - Prompt Softech */}
          <article className="project-card">
            <div className="project-number">04</div>

            <div className="project-main">
              <span className="project-type">
                <strong className="org-highlight">PROMPT SOFTECH</strong>
                {" · MOBILE APPLICATIONS"}
              </span>

              <h3>Device-integrated application testing</h3>

              <p>
                Tested Milk Sangrah and Prompt Connect, covering application
                workflows and device integration scenarios.
              </p>

              <div className="tag-list app-links">
                {promptSoftechApps.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {name} ↗
                  </a>
                ))}
                <span>Bluetooth / Device Integration</span>
              </div>

              <div className="project-outcome">
                <CheckCircle2 size={16} />
                <span>
                  Functional, regression, API, database, UI, end-to-end,
                  compatibility and production issue testing, including
                  Bluetooth/device integration for both apps.
                </span>
              </div>
            </div>
          </article>

        </div>

        <p className="disclaimer">
          Project descriptions reflect the work and testing activities shared
          by me.
        </p>
      </section>

      <section className="section process-section">
        <div className="shell">
          <div className="section-kicker">04 / HOW I THINK</div>

          <div className="section-heading">
            <h2>
              More than finding
              <br />
              <em>bugs.</em>
            </h2>

            <p>
              Good QA helps the whole team make better product decisions.
            </p>
          </div>

          <div className="principle-list">
            {[
              [
                "Understand the user",
                "Start with the real customer journey, not just the requirement."
              ],
              [
                "Explore beyond the happy path",
                "Probe edge cases, interruptions, permissions and unexpected input."
              ],
              [
                "Make bugs actionable",
                "Share clear steps, evidence, impact and expected behaviour."
              ],
              [
                "Protect the release",
                "Prioritize risk and verify fixes without overlooking regressions."
              ]
            ].map(([title, description], index) => (
              <div className="principle" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <div className="section-kicker">05 / CONTACT</div>

          <h2>
            Let&apos;s make the
            <br />
            <em>next release better.</em>
          </h2>

          <p>
            Open to Senior QA Engineer and manual-focused QA opportunities
            in Mumbai, Navi Mumbai and remote roles.
          </p>

          <div className="contact-actions">
            <a
              className="button button-primary"
              href="mailto:anilpatwa3@gmail.com"
            >
              <Mail size={17} />
              anilpatwa3@gmail.com
              <ArrowUpRight size={16} />
            </a>

            <a
              className="social-link"
              href="https://www.linkedin.com/in/anilkumar-patva-7b6240120/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>

            <a
              className="social-link"
              href="https://github.com/Anilkumar-3/anil-qa-portfolio"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={18} />
              GitHub
            </a>
          </div>

          <div className="contact-foot">
            <span>ANILKUMAR PATVA</span>
            <span>BUILT WITH CURIOSITY &amp; CARE</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </section>
    </main>
  );
}
