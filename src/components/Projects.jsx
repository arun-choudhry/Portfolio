import { Activity, ArrowUpRight, BookOpen, Check, ExternalLink } from 'lucide-react';
import { featuredProject, projects } from '../data/portfolioData.js';
import { GitHubMark } from './BrandIcons.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects({ onSelectProject }) {
  return (
    <section className="section container" id="projects" aria-labelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        kicker="03 / FEATURED PROJECTS"
        title="Selected"
        accent="engineering work."
        subtitle="Only real, publicly verifiable projects from my GitHub and live deployments—click any project to inspect its architecture and implementation notes."
      />

      {/* Featured Case Study: SocialPulse */}
      <article className="featured-card surface-card" data-reveal="true">
        <a
          className="socialpulse-preview"
          href={featuredProject.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${featuredProject.title} live website`}
        >
          <div className="sp-bar">
            <span className="sp-brand">
              <span className="sp-icon-sm" aria-hidden="true">
                <Activity size={13} />
              </span>
              <span>
                social<b>pulse.</b>
              </span>
            </span>
            <span className="sp-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="sp-center">
            <span className="sp-logo-lg" aria-hidden="true">
              <Activity size={24} />
            </span>
            <span className="sp-badge">A calmer, safer corner of the internet</span>
            <strong>
              Your people,
              <br />
              <span>your pulse.</span>
            </strong>
            <div className="sp-trust">
              <span>
                <Check size={11} aria-hidden="true" />
                PBKDF2-SHA256
              </span>
              <span>
                <Check size={11} aria-hidden="true" />
                Zero ad tracking
              </span>
              <span>
                <Check size={11} aria-hidden="true" />
                WebRTC calls
              </span>
            </div>
          </div>

          <div className="sp-foot">
            <span>{featuredProject.displayUrl}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </div>
        </a>

        <div className="featured-body">
          <div className="project-meta">
            <span>
              {featuredProject.number} / {featuredProject.category.toUpperCase()}
            </span>
            <span>{featuredProject.year}</span>
          </div>

          <h3>
            {featuredProject.title}
            <span className="accent-dot">.</span>
          </h3>
          <p className="project-tagline">{featuredProject.tagline}</p>
          <p className="body-text">{featuredProject.summary}</p>

          <ul className="project-highlights">
            {featuredProject.highlights.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="tag-row">
            {featuredProject.stack.slice(0, 7).map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>

          <div className="project-actions">
            <a
              className="btn btn-primary"
              href={featuredProject.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={15} />
              Live Demo
              <ArrowUpRight size={14} />
            </a>
            <a
              className="btn btn-secondary"
              href={featuredProject.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubMark size={15} />
              GitHub
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onSelectProject(featuredProject)}
            >
              <BookOpen size={15} />
              Case Study
            </button>
          </div>
        </div>
      </article>

      {/* Verified Java Repositories Grid */}
      <div className="subprojects-header" data-reveal="true">
        <h3>Additional Java Web Applications</h3>
        <p>Public repositories built with Spring MVC, Servlets/JSP, Hibernate ORM, JDBC, and MySQL.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`project-card surface-card${index >= 3 ? ' project-card-wide' : ''}`}
            data-reveal="true"
            style={{ '--delay': `${index * 65}ms` }}
          >
            <div className="project-meta">
              <span>{project.number} / {project.category.toUpperCase()}</span>
              <span>{project.year}</span>
            </div>
            <h4>{project.title}</h4>
            <p className="project-card-summary">{project.summary}</p>
            <div className="tag-row">
              {project.stack.slice(0, 4).map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-card-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onSelectProject(project)}
              >
                <BookOpen size={14} />
                Details
              </button>
              <a
                className="btn btn-ghost btn-sm"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubMark size={14} />
                Source
                <ArrowUpRight size={13} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
