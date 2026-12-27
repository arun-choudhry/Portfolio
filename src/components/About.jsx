import { ArrowUpRight } from 'lucide-react';
import { developerHighlights, profile } from '../data/portfolioData.js';
import { GitHubMark, LinkedInMark } from './BrandIcons.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  return (
    <section className="section container" id="about" aria-labelledby="about-heading">
      <div className="about-card surface-card" data-reveal="true">
        <div className="about-media">
          <div className="portrait-frame">
            <img
              src={profile.portraitUrl}
              alt="Portrait of Arun Choudhry"
              width="640"
              height="595"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about-content">
          <SectionHeading
            id="about-heading"
            kicker="01 / ABOUT"
            title="Grounded in Java,"
            accent="built for the web."
          />
          <p className="body-text">
            I completed my B.Tech in Computer Science Engineering in 2024 and am currently pursuing
            PGCP-AC (Advanced Computing) at CDAC, Bangalore. My focus is building practical full-stack
            applications—clean REST APIs, relational data models, and responsive React interfaces.
          </p>
          <p className="body-text">
            Most of my recent work centers on Java 17+, Spring Boot, Spring MVC, Hibernate ORM, and
            JDBC paired with MySQL and React. My live project <strong>SocialPulse</strong> combines a
            React 19 SPA with a containerized Spring Boot API, Turso (libSQL), signed Cloudinary
            uploads, and direct WebRTC calls.
          </p>

          <div className="highlight-grid">
            {developerHighlights.map((item) => (
              <div className="highlight-item" key={item.label}>
                <span className="highlight-label">{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="about-links">
            <a className="btn btn-secondary" href={profile.github} target="_blank" rel="noreferrer">
              <GitHubMark size={15} />
              GitHub Profile
              <ArrowUpRight size={14} />
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInMark size={15} />
              LinkedIn Profile
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
