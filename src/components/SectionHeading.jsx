export default function SectionHeading({ kicker, title, accent, subtitle, id }) {
  return (
    <div className="section-heading" data-reveal>
      <span className="section-kicker">{kicker}</span>
      <h2 id={id}>
        {title}
        {accent ? (
          <>
            {' '}
            <span className="accent-text">{accent}</span>
          </>
        ) : null}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}
