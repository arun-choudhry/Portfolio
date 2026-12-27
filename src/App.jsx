import { useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight,
  ArrowDown, Award, BadgeCheck, Check, Code2, Copy, ExternalLink, Layers3, Menu,
  Phone, Send, X,
} from 'lucide-react';

const profile = {
  name: 'Arun Choudhry',
  mobile: '9926530505',
  email: 'arun.choudhry.212@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arun-choudhry-4b27a6313/',
};

const projects = [
  {
    id: 'socialpulse',
    number: '01',
    title: 'Socialpulse',
    type: 'Privacy-First Social Platform',
    year: '2026',
    url: 'https://mysocialpulse.web.app/',
    displayUrl: 'mysocialpulse.web.app',
    tagline: 'Your people, your pulse.',
    description: 'A calmer, privacy-first social platform built for close friend circles—without algorithmic noise or ad tracking. Combines private-first feeds, 24-hour stories, real-time messaging, direct WebRTC voice/video calls, and built-in community safety controls.',
    highlights: [
      'Real-circle feeds with Public, Friends, or Private visibility',
      'Private messaging, read receipts, view-once photos & WebRTC calls',
      '24-hour stories & vertical reels up to 90 seconds',
      'Block lists, reporting, DPDP data export & instant account deletion',
    ],
    tags: ['WebRTC', 'Real-Time Chat', 'PBKDF2-SHA256', 'Zero Ad Tracking'],
  },
];

const certificateSamples = [
  { number: '01', track: 'CORE JAVA', title: 'Java Programming Foundations', detail: 'Sample entry · add the issuing organization and credential link.' },
  { number: '02', track: 'FRONTEND DEVELOPMENT', title: 'React UI Development', detail: 'Sample entry · add the issuing organization and credential link.' },
  { number: '03', track: 'BACKEND & APIs', title: 'Spring Boot REST API Development', detail: 'Sample entry · add the issuing organization and credential link.' },
  { number: '04', track: 'DATABASES', title: 'SQL & PostgreSQL Fundamentals', detail: 'Sample entry · add the issuing organization and credential link.' },
];

const skillGroups = [
  { title: 'Languages', items: ['Java', 'JavaScript', 'SQL'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend & APIs', items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Tools & workflow', items: ['GitHub', 'Git', 'Postman', 'MySQL', 'PostgreSQL', 'MongoDB', 'Hibernate'] },
];

function GlassIcon({ children, className = '' }) {
  return <span className={`glass-icon ${className}`} aria-hidden="true">{children}</span>;
}

function AboutMeSection({ linkedin }) {
  return (
    <section className="about-section section-wrap" id="about">
      <div className="about-glass glass-panel" data-reveal>
        <div className="about-aside">
          <span className="section-kicker">01 / ABOUT</span>
          <figure className="about-photo-frame">
            <img src="/arun-choudhry.png" alt="Portrait of Arun Choudhry" loading="lazy" decoding="async" />
          </figure>
        </div>
        <div className="about-copy">
          <h2 id="about-title">Hello, I am<br /><span>Arun Choudhry</span></h2>
          <div className="professional-summary" aria-labelledby="professional-summary-title">
            <div className="professional-summary-head"><span id="professional-summary-title"><Code2 size={14} /> PROFESSIONAL SUMMARY</span><small>JAVA · REACT · SPRING BOOT</small></div>
            <p>Java & React Full-Stack Developer with a B.Tech in Computer Science, skilled in building responsive web applications using React, Spring Boot, REST APIs, and databases. Currently pursuing CDAC Advanced Computing, with a focus on clean code and practical software solutions.</p>
          </div>
          <div className="about-education">
            <span className="education-label">EDUCATION</span>
            <div className="education-item"><small>2024</small><b>B.Tech · Computer Science Engineering</b></div>
            <div className="education-item"><small>Aug 2026 — Feb 2027</small><b>CDAC · Advanced Computing</b></div>
          </div>
          <a className="about-linkedin-link" href={linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark" aria-hidden="true">in</span> VIEW LINKEDIN PROFILE <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </section>
  );
}

function CertificateDialog({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); };
    document.body.classList.add('dialog-open');
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.classList.remove('dialog-open');
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;
  return (
    <div className="certificate-dialog-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="certificate-dialog glass-panel" role="dialog" aria-modal="true" aria-labelledby="certificate-preview-title">
        <button type="button" className=" dialog-x glass-button" onClick={onClose} aria-label="Close certificate preview"><X size={18} /></button>
        <div className="certificate-preview">
          <span className="certificate-preview-label">SAMPLE CERTIFICATE · PREVIEW</span>
          <span className="certificate-preview-seal"><Award size={30} /></span>
          <p>Certificate of completion</p>
          <h2 id="certificate-preview-title">{certificate.title}</h2>
          <span className="certificate-preview-track">{certificate.track}</span>
          <div className="certificate-preview-recipient">Prepared as a sample for Arun Choudhry</div>
          <div className="certificate-preview-footer">Demo layout only · replace with your issued certificate</div>
        </div>
        <p className="certificate-preview-note">This is a placeholder preview, not an issued credential. Add your certificate image or PDF and verification details here.</p>
      </section>
    </div>
  );
}

function App() {
  const [bootPhase, setBootPhase] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'loading');
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const navLinksRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [contactStatus, setContactStatus] = useState('');
  const [contactStatusType, setContactStatusType] = useState('');
  const [isSendingContact, setIsSendingContact] = useState(false);
  const cursorRef = useRef(null);
  const { email, linkedin, name, mobile } = profile;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const exitTimer = window.setTimeout(() => setBootPhase('leaving'), 1150);
    const removeTimer = window.setTimeout(() => setBootPhase('done'), 1600);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { elements.forEach((element) => element.classList.add('visible')); return undefined; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'certificates', 'skills', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveNav(entry.target.id);
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navLinksRef.current;
    const activeLink = nav?.querySelector(`a[href="#${activeNav}"]`);
    if (!nav || !activeLink || nav.offsetParent === null) return undefined;

    const updateSelection = () => {
      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      nav.style.setProperty('--selection-x', `${linkRect.left - navRect.left}px`);
      nav.style.setProperty('--selection-y', `${linkRect.top - navRect.top}px`);
      nav.style.setProperty('--selection-width', `${linkRect.width}px`);
      nav.style.setProperty('--selection-height', `${linkRect.height}px`);
      nav.classList.add('has-selection');
    };

    updateSelection();
    const observer = new ResizeObserver(updateSelection);
    observer.observe(nav);
    observer.observe(activeLink);
    window.addEventListener('resize', updateSelection);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSelection);
    };
  }, [activeNav, menuOpen]);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let frame = 0;
    let latestPointerEvent = null;
    let wasVisible = false;
    let wasInteractive = false;
    const updateCursor = (event) => {
      if (event.pointerType === 'touch') return;
      latestPointerEvent = event;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const pointerEvent = latestPointerEvent;
        cursor.style.transform = `translate3d(${pointerEvent.clientX}px, ${pointerEvent.clientY}px, 0)`;
        const isInteractive = pointerEvent.target instanceof Element && Boolean(pointerEvent.target.closest('a, button, input, textarea, [role="button"]'));
        if (isInteractive !== wasInteractive) {
          wasInteractive = isInteractive;
          cursor.classList.toggle('cursor-interactive', isInteractive);
        }
        if (!wasVisible) {
          wasVisible = true;
          cursor.classList.add('cursor-visible');
        }
        frame = 0;
      });
    };
    const hideCursor = () => {
      if (wasVisible) {
        wasVisible = false;
        cursor.classList.remove('cursor-visible');
      }
      if (wasInteractive) {
        wasInteractive = false;
        cursor.classList.remove('cursor-interactive');
      }
    };
    const handlePointerOut = (event) => { if (!event.relatedTarget) hideCursor(); };

    window.addEventListener('pointermove', updateCursor, { passive: true });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });
    window.addEventListener('blur', hideCursor);
    return () => {
      window.removeEventListener('pointermove', updateCursor);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideCursor);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch { window.location.href = `mailto:${email}`; }
  };

  const sendContact = async (event) => {
    event.preventDefault();
    if (isSendingContact) return;
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(formData.entries());
    payload._subject = `Portfolio inquiry from ${payload.name}`;
    setIsSendingContact(true);
    setContactStatusType('sending');
    setContactStatus('Sending your message…');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'FormSubmit could not accept the message.');
      }
      setContactStatusType('success');
      setContactStatus('Thanks—your message was sent. I’ll be in touch soon.');
      formElement.reset();
    } catch {
      setContactStatusType('error');
      setContactStatus('Message not sent. Please try again or email me directly.');
    } finally {
      setIsSendingContact(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-app">
      {bootPhase !== 'done' && <div className={`boot-splash${bootPhase === 'leaving' ? ' boot-splash-leaving' : ''}`} role="status" aria-label="Loading portfolio">
        <div className="boot-panel">
          <div className="boot-panel-topline"><span><i /> ARUN / PORTFOLIO</span><span>INTRO · 01</span></div>
          <div className="boot-orbit-stage" aria-hidden="true">
            <i className="boot-orbit boot-orbit-outer" />
            <i className="boot-orbit boot-orbit-inner" />
            <span className="boot-orbit-tag boot-tag-java">JAVA</span>
            <span className="boot-orbit-tag boot-tag-react">REACT</span>
            <span className="boot-orbit-tag boot-tag-spring">SPRING</span>
            <div className="boot-mark"><span>&lt;/&gt;</span><i /></div>
          </div>
          <div className="boot-identity"><span className="boot-kicker">DESIGN · CODE · BUILD</span><strong>{name}</strong><span className="boot-role">FULL STACK DEVELOPER</span></div>
          <div className="boot-load-state"><i /><span>Bringing ideas to life</span></div>
          <div className="boot-progress" aria-hidden="true"><i /></div>
          <div className="boot-panel-foot"><span>GOOD IDEAS, BUILT WELL</span><span>01 — 05</span></div>
        </div>
      </div>}
      <div className="pointer-glow" ref={cursorRef} aria-hidden="true">
        <span className="pointer-glow-halo" />
      </div>
      <header className="glass-nav">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-symbol"><img src="/arun-choudhry.png" alt="" /></span><span>ARUN<span className="brand-dot"> </span>&nbsp;CHOUDHRY</span></a>
        <nav ref={navLinksRef} className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          <span className="nav-selection-glass" aria-hidden="true" />
          {[['home', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['certificates', 'Certificates'], ['skills', 'Skills'], ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} className={activeNav === id ? 'nav-current' : ''} aria-current={activeNav === id ? 'location' : undefined} onClick={closeMenu}>{label}</a>)}
        </nav>
        <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noreferrer"><ArrowUpRight size={14} /> <span>Resume</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-content" data-reveal>
            <div className="availability glass-chip"><span className="online-dot" /> OPEN TO OPPORTUNITIES <span className="chip-divider"></span></div>
            <h1>Full Stack Developer & <span className="gradient-type">JAVA Developer</span></h1>
            <div className="hero-buttons"><a href="#projects" className="button button-glass">Explore my work <ArrowDownRight size={17} /></a><a href="/resume.pdf" target="_blank" rel="noreferrer" className="button button-glass"><ArrowUpRight size={15} /> View resume</a></div>
          </div>
          <div className="hero-art" data-reveal>
            <div className="hero-orbit hero-orbit-outer" /><div className="hero-orbit hero-orbit-inner" />
            <div className="hero-glass-card hero-terminal glass-panel">
              <div className="terminal-bar"><span><i /><i /><i /></span><span>developer.java</span><Code2 size={14} /></div>
              <div className="code-sample"><span className="code-muted">// where ideas meet implementation</span><br /><span className="code-purple">public class</span> <span className="code-blue">Developer</span> {'{'}<br /><span className="code-indent" /><span className="code-purple">private final</span> <span className="code-blue">String</span> craft = <span className="code-green">"full stack"</span>;<br /><span className="code-indent" /><span className="code-purple">private final</span> <span className="code-blue">String</span> mindset = <span className="code-green">"always curious"</span>;<br /><span className="code-indent" /><span className="code-pink">&lt;Build /&gt;</span> <span className="code-muted">// repeat</span><br />{'}'}</div>
              <div className="terminal-footer"><span className="terminal-live"><span /> ALL SYSTEMS CURIOUS</span><span>JAVA&nbsp; × &nbsp;REACT</span></div>
            </div>
            <div className="orbit-glass orbit-glass-a glass-panel"><span className="orbit-icon orbit-icon-java">J</span><span>JAVA</span></div>
            <div className="orbit-glass orbit-glass-b glass-panel"><span className="orbit-icon orbit-icon-react">✳</span><span>REACT</span></div>
            <div className="orbit-glass orbit-glass-c glass-panel"><span className="orbit-icon orbit-icon-api"><Layers3 size={19} /></span><span>APIs</span></div>
            <div className="orbit-glass orbit-glass-d glass-panel"><span className="orbit-icon orbit-icon-spring">SB</span><span>SPRING BOOT</span></div>
          </div>
          <div className="hero-scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} aria-hidden="true" /></div>
        </section>

        <AboutMeSection linkedin={linkedin} />

        <section className="featured-projects-section section-wrap" id="projects">
          <div className="section-heading" data-reveal>
            <div><span className="section-kicker">02 / PROJECTS</span><h2>Featured <span>work</span><span className="heading-period"></span></h2></div>
          </div>
          <div className="featured-project-list">
            {projects.map((project) => (
              <article className="featured-project-card glass-panel" key={project.id} data-reveal>
                <a className="featured-project-preview" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live website`}>
                  <div className="sp-preview-top">
                    <span className="sp-preview-brand"><span className="sp-logo-mark" aria-hidden="true"><Activity size={13} /></span><span>social<b>pulse.</b></span></span>
                    <span className="sp-preview-dots" aria-hidden="true"><i /><i /><i /></span>
                  </div>
                  <div className="sp-preview-body">
                    <span className="sp-preview-icon" aria-hidden="true"><Activity size={24} /></span>
                    <span className="sp-preview-pill">A calmer, safer corner of the internet</span>
                    <strong>Your people,<br /><span>your pulse.</span></strong>
                    <div className="sp-preview-checks">
                      <span><Check size={11} /> PBKDF2-SHA256</span>
                      <span><Check size={11} /> Zero ad tracking</span>
                      <span><Check size={11} /> WebRTC calls</span>
                    </div>
                  </div>
                  <div className="sp-preview-foot">
                    <span>{project.displayUrl}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </a>
                <div className="featured-project-copy">
                  <div className="featured-project-meta">
                    <span>{project.number} / {project.type.toUpperCase()}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}<span>.</span></h3>
                  <p className="featured-project-tagline">{project.tagline}</p>
                  <p className="featured-project-description">{project.description}</p>
                  <ul className="featured-project-highlights">
                    {project.highlights.map((item) => <li key={item}><Check size={14} /><span>{item}</span></li>)}
                  </ul>
                  <div className="featured-project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="featured-project-actions">
                    <a className="button button-glass featured-project-cta" href={project.url} target="_blank" rel="noreferrer">
                      <ExternalLink size={15} /> Visit live site <ArrowUpRight size={15} />
                    </a>
                    <span className="featured-project-url">{project.displayUrl}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="certificates-section section-wrap" id="certificates">
          <div className="section-heading certificates-heading" data-reveal>
            <div><span className="section-kicker">03 / CERTIFICATES</span><h2>Learning in <span>practice</span><span className="heading-period"></span></h2></div>
          </div>
          <div className="certificate-grid">
            {certificateSamples.map((certificate, index) => <article className="certificate-card glass-panel" key={certificate.number} data-reveal style={{ '--delay': `${index * 80}ms` }}>
              <div className="certificate-card-top"><span>{certificate.number} / SAMPLE</span><span className="certificate-seal"><Award size={18} /></span></div>
              <span className="certificate-track">{certificate.track}</span>
              <h3>{certificate.title}</h3>
              <p>{certificate.detail}</p>
              <div className="certificate-credential"><BadgeCheck size={15} /><span>Issuer and verification link to add</span></div>
              <button type="button" className="button button-glass certificate-show-button" onClick={() => setSelectedCertificate(certificate)}><span>Show certificate</span><ArrowUpRight size={15} /></button>
            </article>)}
          </div>
        </section>

        <section className="stack-section section-wrap" id="skills">
          <div className="section-heading" data-reveal><div><span className="section-kicker">04 / SKILLS</span><h2>Fluent from <span>front</span><br />to back<span className="heading-period"></span></h2></div></div>
          <div className="skill-grid">
            {skillGroups.map((group, groupIndex) => <article className="skill-card glass-panel" key={group.title} data-reveal style={{ '--delay': `${groupIndex * 90}ms` }}><div className="skill-card-head"><GlassIcon><span>{String(groupIndex + 1).padStart(2, '0')}</span></GlassIcon><h3>{group.title}</h3></div><div className="skill-chips">{group.items.map((item, index) => <span className={`skill-chip${index === 0 ? ' skill-chip-hot' : ''}`} key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-heading" data-reveal><span className="section-kicker">05 / CONTACT</span><h2>Let’s Connect</h2><p>Have a role, project, or interesting problem? Tell me a little about it.</p></div>
          <div className="contact-layout" data-reveal>
            <form className="contact-form glass-panel" action={`https://formsubmit.co/${email}`} method="POST" onSubmit={sendContact}>
              <label>Your name<input name="name" type="text" placeholder="How should I address you?" required /></label>
              <label>Your email<input name="email" type="email" placeholder="you@company.com" required /></label>
              <label>A little about it<textarea name="message" rows="4" placeholder="What are you thinking about building?" required /></label>
              <div className="form-footer"><button type="submit" className="button button-glass" disabled={isSendingContact}>{isSendingContact ? 'Sending…' : 'Write to me'} <Send size={15} /></button><span>Send your message directly from this form.</span></div>
              {contactStatus && <p className={`form-status form-status-${contactStatusType}`} role={contactStatusType === 'error' ? 'alert' : 'status'}>{contactStatus}</p>}
            </form>
            <aside className="contact-details">
              <span className="contact-eyebrow"><span className="online-dot" /> OPEN TO OPPORTUNITIES</span>
              <h3>Make the<br />first move.</h3>
              <p>Good conversations can start with a small hello.</p>
              <button className="button button-glass email-copy" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={15} />}{copied ? 'Email copied' : email}</button>
              <a className="phone-contact" href={`tel:${mobile}`}><Phone size={15} /> {mobile}</a>
              <a className="linkedin-profile glass-panel" href={linkedin} target="_blank" rel="noreferrer"><span className="linkedin-badge"><span className="linkedin-mark" aria-hidden="true">in</span></span><span><small>CONNECT ON LINKEDIN</small><b>{name}</b></span><ArrowUpRight size={17} /></a>
              <a className="resume-link" href="/resume.pdf" target="_blank" rel="noreferrer"><ExternalLink size={15} /> Open my resume <span>PDF · 1 PAGE</span></a>
            </aside>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"></a><span>CRAFTED WITH CURIOSITY <span className="footer-spark">✳</span> © {new Date().getFullYear()} {name.toUpperCase()}</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>
      <CertificateDialog certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
    </div>
  );
}

export default App;
