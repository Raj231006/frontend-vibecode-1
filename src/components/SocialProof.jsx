const LOGOS = ["Northwind Analytics", "Fathom Logistics", "Verge Retail", "Halyard Health", "Tessellate"];

const TESTIMONIAL = {
  quote:
    "We replaced eleven cron jobs and a Slack channel of dread with one Cadence pipeline. Our on-call rotation got its weekends back.",
  name: "Priya Raman",
  role: "Head of Data Platform, Fathom Logistics",
};

export default function SocialProof() {
  return (
    <section className="proof" id="proof" aria-labelledby="proof-heading">
      <div className="container">
        <h2 id="proof-heading" className="visually-hidden">
          Trusted by data teams
        </h2>
        <p className="proof__label">Running production pipelines for</p>
        <ul className="proof__logos">
          {LOGOS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <figure className="proof__quote">
          <blockquote>
            <p>&ldquo;{TESTIMONIAL.quote}&rdquo;</p>
          </blockquote>
          <figcaption>
            <span className="proof__quote-name">{TESTIMONIAL.name}</span>
            <span className="proof__quote-role">{TESTIMONIAL.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
