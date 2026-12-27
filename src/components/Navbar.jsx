import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/portfolioData.js';

export default function Navbar({ activeNav }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const activeLink = nav?.querySelector(`a[href="#${activeNav}"]`);
    if (!nav || !activeLink || nav.offsetParent === null) return undefined;

    const updatePill = () => {
      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      nav.style.setProperty('--pill-x', `${linkRect.left - navRect.left}px`);
      nav.style.setProperty('--pill-y', `${linkRect.top - navRect.top}px`);
      nav.style.setProperty('--pill-w', `${linkRect.width}px`);
      nav.style.setProperty('--pill-h', `${linkRect.height}px`);
      nav.classList.add('has-pill');
    };

    updatePill();
    const observer = new ResizeObserver(updatePill);
    observer.observe(nav);
    window.addEventListener('resize', updatePill, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePill);
    };
  }, [activeNav, menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label={`${profile.name} — Home`}>
          <img
            className="brand-avatar"
            src={profile.avatarUrl}
            alt=""
            width="34"
            height="34"
            decoding="async"
          />
          <span className="brand-name">Arun Choudhry</span>
        </a>

        <nav
          id="primary-navigation"
          ref={navRef}
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <span className="nav-pill" aria-hidden="true" />
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            );
          })}
          <a
            className="mobile-resume-link"
            href={profile.resumeUrl}
            download={profile.resumeFilename}
            onClick={closeMenu}
          >
            Download Resume <ArrowUpRight size={15} />
          </a>
        </nav>

        <div className="nav-actions">
          <a
            className="nav-resume-btn"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open resume PDF in a new tab"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
