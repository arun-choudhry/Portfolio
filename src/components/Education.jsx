import { Download, GraduationCap } from 'lucide-react';
import { education, profile } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Education() {
  return (
    <section className="section container" id="education" aria-labelledby="education-heading">
      <SectionHeading
        id="education-heading"
        kicker="04 / EDUCATION & RESUME"
        title="Academic background"
        accent="& foundation."
        subtitle="Verified qualifications and relevant coursework—no unverified credentials or placeholders."
      />

      <div className="education-grid">
        {education.map((item, index) => (
          <article
            key={item.id}
            className="education-card surface-card"
            data-reveal="true"
            style={{ '--delay': `${index * 80}ms` }}
          >
            <div className="education-card-top">
              <span className="education-icon" aria-hidden="true">
                <GraduationCap size={18} />
              </span>
              <span className="education-period">{item.period}</span>
              <span className="education-status">{item.status}</span>
            </div>
            <h3>{item.degree}</h3>
            <p className="education-institution">{item.institution}</p>
            <p className="body-text">{item.details}</p>
            <div className="tag-row">
              {item.coursework.map((course) => (
                <span key={course} className="tag-pill">
                  {course}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="resume-banner surface-card" data-reveal="true">
        <div>
          <span className="section-kicker">RESUME</span>
          <h3>Prefer a quick PDF overview?</h3>
          <p>Download a copy or open it directly in your browser.</p>
        </div>
        <div className="resume-banner-actions">
          <a
            className="btn btn-primary"
            href={profile.resumeUrl}
            download={profile.resumeFilename}
          >
            <Download size={15} />
            Download Resume
          </a>
          <a
            className="btn btn-secondary"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            View PDF
          </a>
        </div>
      </div>
    </section>
  );
}
