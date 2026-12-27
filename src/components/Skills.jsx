import { skillCategories } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  return (
    <section className="section container" id="skills" aria-labelledby="skills-heading">
      <SectionHeading
        id="skills-heading"
        kicker="02 / TECHNICAL SKILLS"
        title="Tools & technologies"
        accent="I build with."
        subtitle="Grouped by layer—focused on technologies used across my coursework and public repositories. No arbitrary percentages."
      />

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <article
            key={category.id}
            className={`skill-card surface-card${index >= 3 ? ' skill-card-wide' : ''}`}
            data-reveal="true"
            style={{ '--delay': `${index * 65}ms` }}
          >
            <div className="skill-card-head">
              <span className="skill-index">{category.number}</span>
              <div>
                <h3>{category.title}</h3>
                <p>{category.summary}</p>
              </div>
            </div>
            <ul className="skill-badge-list" aria-label={`${category.title} skills`}>
              {category.items.map((item) => (
                <li key={item} className="skill-badge">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
