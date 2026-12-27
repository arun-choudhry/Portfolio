import { ArrowDownRight, Code2, Download, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData.js';
import { GitHubMark, LinkedInMark } from './BrandIcons.jsx';

export default function Hero() {
  return (
    <section className="hero container" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy" data-reveal="true">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <p className="hero-kicker">{profile.name}</p>
          <h1 id="hero-title">
            Java + React <span className="accent-text">Full Stack Developer</span>
          </h1>
          <p className="hero-lead">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-cta-row">
            <a className="btn btn-primary" href="#projects">
              View Projects
              <ArrowDownRight size={16} />
            </a>
            <a
              className="btn btn-secondary"
              href={profile.resumeUrl}
              download={profile.resumeFilename}
            >
              <Download size={15} />
              Download Resume
            </a>
            <a className="btn btn-ghost" href="#contact">
              <Mail size={15} />
              Contact Me
            </a>
          </div>

          <div className="hero-social-row" aria-label="Developer profiles">
            <a href={profile.github} target="_blank" rel="noreferrer" className="social-pill">
              <GitHubMark size={15} />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-pill">
              <LinkedInMark size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" data-reveal="true" aria-hidden="true">
          <div className="code-card">
            <div className="code-card-bar">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="code-filename">Profile.java</span>
              <Code2 size={14} />
            </div>
            <pre className="code-body">
              <code>
                <span className="tok-muted">{'// Core stack across my repositories\n'}</span>
                <span className="tok-kw">public record</span>{' '}
                <span className="tok-type">Developer</span>(
                {'\n  '}String name,
                {'\n  '}String focus,
                {'\n  '}String[] stack
                {'\n'}) {'{\n'}
                {'  '}<span className="tok-kw">static</span> Developer profile() {'{\n'}
                {'    '}<span className="tok-kw">return new</span> Developer(
                {'\n      '}<span className="tok-str">&quot;Arun Choudhry&quot;</span>,
                {'\n      '}<span className="tok-str">&quot;Java + React Full Stack&quot;</span>,
                {'\n      '}<span className="tok-kw">new</span> String[] {'{'}
                {'\n        '}<span className="tok-str">&quot;Spring Boot&quot;</span>,{' '}
                <span className="tok-str">&quot;React&quot;</span>,
                {'\n        '}<span className="tok-str">&quot;Hibernate&quot;</span>,{' '}
                <span className="tok-str">&quot;MySQL&quot;</span>
                {'\n      '}{'}'}
                {'\n    '});
                {'\n  }'}
                {'\n}'}
              </code>
            </pre>
            <div className="code-card-foot">
              <span className="code-live">
                <i />
                B.Tech CSE · CDAC
              </span>
              <span>JAVA × REACT</span>
            </div>
          </div>

          <div className="stack-strip">
            <span>Spring Boot</span>
            <span>React 19</span>
            <span>REST APIs</span>
            <span>MySQL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
