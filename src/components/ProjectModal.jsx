import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, ExternalLink, Layers, ShieldCheck, Wrench, X } from 'lucide-react';
import { GitHubMark } from './BrandIcons.jsx';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const previousFocus = document.activeElement;
    document.body.classList.add('modal-open');
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-scrim"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <div className="modal-header">
          <div>
            <span className="section-kicker">
              {project.number} / {project.category.toUpperCase()} · {project.year}
            </span>
            <h2 id="case-study-title">{project.title}</h2>
            {project.tagline ? <p className="modal-tagline">{project.tagline}</p> : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label="Close case study"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3>Overview & Problem</h3>
            <p>{project.summary}</p>
            {project.problem ? <p>{project.problem}</p> : null}
          </div>

          {project.architecture ? (
            <div className="modal-section">
              <h3>
                <Layers size={15} aria-hidden="true" />
                Architecture
              </h3>
              <p>{project.architecture}</p>
            </div>
          ) : null}

          <div className="modal-section">
            <h3>Key Features</h3>
            <ul className="modal-list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.challenges?.length ? (
            <div className="modal-section">
              <h3>
                <ShieldCheck size={15} aria-hidden="true" />
                Technical Challenges
              </h3>
              <ul className="modal-list">
                {project.challenges.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.contribution ? (
            <div className="modal-section">
              <h3>
                <Wrench size={15} aria-hidden="true" />
                My Contribution
              </h3>
              <p>{project.contribution}</p>
            </div>
          ) : null}

          <div className="modal-section">
            <h3>Tech Stack</h3>
            <div className="tag-row">
              {project.stack.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {project.liveUrl ? (
            <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={15} />
              Visit Live Site
              <ArrowUpRight size={14} />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a className="btn btn-secondary" href={project.repoUrl} target="_blank" rel="noreferrer">
              <GitHubMark size={15} />
              View Repository
              <ArrowUpRight size={14} />
            </a>
          ) : null}
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
