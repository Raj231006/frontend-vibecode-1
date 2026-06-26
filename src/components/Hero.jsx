export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="container hero__row">
        <div className="hero__copy">
          <span className="eyebrow hero-enter hero-enter--1">Live data pipelines, not dashboards</span>
          <h1 id="hero-heading" className="hero__title hero-enter hero-enter--2">
            Automate the pipeline.
            <br />
            Keep the judgment.
          </h1>
          <p className="hero__sub hero-enter hero-enter--3">
            Cadence ingests, transforms, and governs your data in one declarative system —
            so your team builds logic instead of babysitting cron jobs.
          </p>
          <div className="hero__actions hero-enter hero-enter--4">
            <a href="#pricing" className="btn btn--primary">
              Start free
            </a>
            <a href="#features" className="btn btn--ghost">
              See the system
            </a>
          </div>
          <dl className="hero__stats hero-enter hero-enter--4">
            <div>
              <dt>Pipelines run daily</dt>
              <dd>40M+</dd>
            </div>
            <div>
              <dt>Median latency</dt>
              <dd>180ms</dd>
            </div>
            <div>
              <dt>Uptime, trailing year</dt>
              <dd>99.98%</dd>
            </div>
          </dl>
        </div>

        <div className="hero__panel hero-enter hero-enter--3" aria-hidden="true">
          <PipelineVisual />
        </div>
      </div>
    </section>
  );
}

/** Signature element: a flowing pipeline diagram — the page's central metaphor. */
function PipelineVisual() {
  const nodes = [
    { x: 40, y: 60 },
    { x: 150, y: 30 },
    { x: 260, y: 90 },
    { x: 370, y: 50 },
  ];

  return (
    <svg viewBox="0 0 420 140" className="pipeline-visual" role="presentation">
      <path
        d="M40 60 C 90 60, 110 30, 150 30 S 220 90, 260 90 S 330 50, 370 50"
        className="pipeline-visual__path"
        fill="none"
      />
      {nodes.map((n, i) => (
        <g key={i} className="pipeline-visual__node" style={{ "--node-delay": `${i * 0.4}s` }}>
          <circle cx={n.x} cy={n.y} r="5" />
          <circle cx={n.x} cy={n.y} r="11" className="pipeline-visual__ring" />
        </g>
      ))}
      <circle
        r="4"
        className="pipeline-visual__packet"
        style={{ offsetPath: "path('M40 60 C 90 60, 110 30, 150 30 S 220 90, 260 90 S 330 50, 370 50')" }}
      />
    </svg>
  );
}
