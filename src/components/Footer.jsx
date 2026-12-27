import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData.js';
import { GitHubMark, LinkedInMark } from './BrandIcons.jsx';

export default function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-inner">
        <a className="footer-brand" href="#home">
          <img
            src={profile.avatarUrl}
            alt=""
            width="28"
            height="28"
            loading="lazy"
            decoding="async"
          />
          <span>{profile.name}</span>
        </a>

        <p className="footer-copy">
          © {new Date().getFullYear()} {profile.name} · Java + React Full Stack Developer
        </p>

        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <GitHubMark size={16} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <LinkedInMark size={16} />
          </a>
          <a href="#home" className="footer-top">
            <span>Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
