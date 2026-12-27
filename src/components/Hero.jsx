import { ArrowDownRight, Code2, Download, Layers3, Mail } from 'lucide-react';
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
          <div className="hero-orbit-stage">
            <div className="hero-orbit hero-orbit-outer" />
            <div className="hero-orbit hero-orbit-inner" />

            <div className="hero-terminal-tilt">
              <div className="code-card hero-terminal">
                <div className="code-card-bar">
                  <span className="window-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="code-filename">developer.java</span>
                  <Code2 size={14} />
                </div>
                <pre className="code-body">
                  <code>
                    <span className="tok-muted">{'// where ideas meet implementation\n'}</span>
                    <span className="tok-kw">public class</span>{' '}
                    <span className="tok-type">Developer</span> {'{\n'}
                    {'  '}<span className="tok-kw">private final</span>{' '}
                    <span className="tok-type">String</span> craft ={' '}
                    <span className="tok-str">&quot;full stack&quot;</span>;
                    {'\n  '}<span className="tok-kw">private final</span>{' '}
                    <span className="tok-type">String</span> mindset ={' '}
                    <span className="tok-str">&quot;always curious&quot;</span>;
                    {'\n  '}<span className="tok-pink">&lt;Build /&gt;</span>{' '}
                    <span className="tok-muted">{'// repeat\n'}</span>
                    {'}'}
                  </code>
                </pre>
                <div className="code-card-foot">
                  <span className="code-live">
                    <i />
                    ALL SYSTEMS CURIOUS
                  </span>
                  <span>JAVA × REACT</span>
                </div>
              </div>
            </div>

            <div className="orbit-badge orbit-badge-java">
              <span className="orbit-badge-icon is-java">J</span>
              <span>JAVA</span>
            </div>
            <div className="orbit-badge orbit-badge-react">
              <span className="orbit-badge-icon is-react">✳</span>
              <span>REACT</span>
            </div>
            <div className="orbit-badge orbit-badge-spring">
              <span className="orbit-badge-icon is-spring">SB</span>
              <span>SPRING<br />BOOT</span>
            </div>
            <div className="orbit-badge orbit-badge-apis">
              <span className="orbit-badge-icon is-apis">
                <Layers3 size={16} />
              </span>
              <span>APIs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
