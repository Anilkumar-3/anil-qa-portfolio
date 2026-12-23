"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Bug, CheckCircle2, Code2, Github,
  Linkedin, Mail, Menu, MonitorSmartphone, ShieldCheck, Sparkles,
  Terminal, X, Database, Workflow
} from "lucide-react";

const skills = [
  { title: "Manual & Functional Testing", detail: "End-to-end, exploratory, regression, smoke and cross-browser testing", icon: ShieldCheck },
  { title: "Mobile Application Testing", detail: "Android and iOS testing across devices, builds and user journeys", icon: MonitorSmartphone },
  { title: "API Testing", detail: "Postman, request/response validation and integration checks", icon: Workflow },
  { title: "Database Testing", detail: "Advanced SQL queries, backend validation and data integrity checks", icon: Database },
  { title: "Automation Exposure", detail: "Selenium, Appium, Java and TestNG — practical foundational experience", icon: Code2 },
  { title: "Bug Investigation", detail: "Reproduction, evidence gathering, log analysis and production issue investigation", icon: Bug },
];

const projects = [
  {
    number: "01",
    type: "MOBILE · ANDROID & IOS",
    title: "Mobile App Quality Assurance",
    description: "Testing mobile application releases across core user journeys, device combinations and platform-specific behaviours.",
    tags: ["Functional", "Regression", "Cross-device", "Release QA"],
    outcome: "Supported QA for multiple mobile app launches. Add verified app names and measurable outcomes before publishing."
  },
  {
    number: "02",
    type: "WEB · ADMIN WORKFLOWS",
    title: "Web & Admin Panel Testing",
    description: "Validating business workflows, role-based access, forms, data handling and end-to-end journeys in web applications.",
    tags: ["End-to-end", "Exploratory", "UI validation", "Regression"],
    outcome: "Focused on finding workflow gaps and preventing user-facing issues."
  },
  {
    number: "03",
    type: "API · PAYMENTS · DATABASE",
    title: "API & Data Validation",
    description: "Checking API behaviour, payment-related flows, backend records and consistency between application and database layers.",
    tags: ["Postman", "SQL", "API validation", "Payments"],
    outcome: "Validated service responses and backend data as part of product quality checks."
  },
];

const principles = [
  ["Understand the user", "Start with the real customer journey, not just the requirement."],
  ["Explore beyond the happy path", "Probe edge cases, interruptions, permissions and unexpected input."],
  ["Make bugs actionable", "Share clear steps, evidence, impact and expected behaviour."],
  ["Protect the release", "Prioritize risk and verify fixes without overlooking regressions."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="nav shell">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A<span>.</span></span><span>ANILKUMAR <small>QA PORTFOLIO</small></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["About", "Expertise", "Work", "Approach", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15} /></a>
        </div>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> OPEN TO QA OPPORTUNITIES <span className="eyebrow-line" /></div>
          <h1>Quality is not<br />a checkbox. It’s a <em>mindset.</em></h1>
          <p className="hero-lead">I’m <strong>Anilkumar Patva</strong> — a QA professional focused on building reliable digital experiences through thoughtful testing, sharp investigation and a user-first approach.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} /></a>
          </div>
          <div className="hero-meta"><span><b>05</b> YEARS IN QA</span><i /> <span>MUMBAI, INDIA</span><i /> <span>MANUAL-FIRST QA</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative quality assurance dashboard illustration">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="hero-grid" />
          <div className="float-card card-top"><span className="mini-label">QUALITY STATUS</span><strong><CheckCircle2 size={18} /> VERIFIED</strong><small>Details matter. Every release.</small></div>
          <div className="core-card">
            <div className="core-icon"><ShieldCheck size={54} strokeWidth={1.25} /></div>
            <span className="core-caption">THINK · TEST · IMPROVE</span>
            <div className="core-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="float-card card-bottom"><span className="mini-label">TESTER'S INSTINCT</span><strong><Bug size={17} /> FIND THE EDGE CASE</strong><small>Curiosity catches what scripts miss.</small></div>
          <div className="art-index">QA / 001</div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span /></a>
      </section>

      <section className="intro-strip"><div className="shell strip-inner"><span>MY FOCUS</span><p>Reliable products. Clear communication. Better user experiences.</p><Sparkles size={18} /></div></section>

      <section className="section shell" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="about-grid">
          <div><h2>Curious by nature.<br /><em>Quality</em> by practice.</h2></div>
          <div className="about-text"><p className="large-copy">I bring <strong>5 years of QA experience</strong> across mobile and web applications, with a strong focus on manual testing, API validation and database checks.</p><p>I enjoy understanding how a product is used in the real world, questioning assumptions and working closely with teams to catch issues before they reach customers. I also have basic automation exposure with Selenium and Appium using Java and TestNG.</p><div className="fact-row"><div><b>5 years</b><span>QA experience</span></div><div><b>Mobile + Web</b><span>Product coverage</span></div><div><b>Manual-first</b><span>Testing strength</span></div></div></div>
        </div>
      </section>

      <section className="section section-dark" id="expertise">
        <div className="shell">
          <div className="section-kicker">02 / EXPERTISE</div>
          <div className="section-heading"><h2>What I bring<br /><em>to the table.</em></h2><p>A practical mix of testing discipline, technical investigation and product thinking.</p></div>
          <div className="skill-grid">{skills.map(({title, detail, icon: Icon}, i) => <article className="skill-card" key={title}><div className="skill-top"><span>0{i+1}</span><Icon size={22} /></div><h3>{title}</h3><p>{detail}</p><div className="skill-rule" /></article>)}</div>
        </div>
      </section>

      <section className="section shell" id="work">
        <div className="section-kicker">03 / SELECTED WORK</div>
        <div className="section-heading work-heading"><h2>Quality in<br /><em>the real world.</em></h2><p>Representative case studies based on the types of products and workflows I have tested. Project details can be expanded with approved, verifiable examples.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-main"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-outcome"><CheckCircle2 size={16} /><span>{project.outcome}</span></div></div><div className="project-arrow"><ArrowUpRight size={23} /></div></article>)}</div>
        <p className="disclaimer">Note: These are portfolio case-study summaries, not claims of independently published products or quantified results. Specific client names and metrics should only be added where disclosure is permitted.</p>
      </section>

      <section className="section process-section" id="approach">
        <div className="shell">
          <div className="section-kicker">04 / HOW I THINK</div>
          <div className="section-heading"><h2>More than finding<br /><em>bugs.</em></h2><p>Good QA helps the whole team make better product decisions.</p></div>
          <div className="principle-list">{principles.map(([title, detail], i) => <div className="principle" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{detail}</p><ArrowUpRight size={18} /></div>)}</div>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="shell contact-inner"><div className="section-kicker">05 / CONTACT</div><h2>Let’s make the<br /><em>next release better.</em></h2><p>Open to Senior QA Engineer and manual-focused QA opportunities in Mumbai, Navi Mumbai and remote roles.</p><div className="contact-actions"><a className="button button-primary" href="mailto:YOUR_EMAIL@example.com"><Mail size={17} /> Email me <ArrowUpRight size={16} /></a><a className="social-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a><a className="social-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a></div><div className="contact-foot"><span>ANILKUMAR PATVA</span><span>BUILT WITH CURIOSITY & CARE © {new Date().getFullYear()}</span><a href="#home">BACK TO TOP ↑</a></div></div></section>
    </main>
  );
}
