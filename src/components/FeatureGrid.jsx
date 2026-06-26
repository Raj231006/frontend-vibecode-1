import { useEffect, useRef, useState } from "react";
import { IconChevron, IconFlow, IconGauge, IconShield, IconStack, IconClock, IconNode } from "../lib/icons";

const FEATURES = [
  {
    id: "ingest",
    code: "NODE.IN",
    icon: IconFlow,
    title: "Ingest from anywhere",
    description:
      "Pull structured and unstructured data from 80+ connectors — warehouses, webhooks, spreadsheets, and raw object storage — into one normalized stream.",
  },
  {
    id: "transform",
    code: "NODE.TX",
    icon: IconNode,
    title: "Transform with logic, not glue code",
    description:
      "Build branching transforms visually or drop into a code step when you need it. Every node is versioned and replayable from any point in the pipeline.",
  },
  {
    id: "govern",
    code: "NODE.GV",
    icon: IconShield,
    title: "Govern every record",
    description:
      "Field-level lineage, role-based access, and an immutable audit trail ship by default — not as an add-on tier you have to negotiate for.",
  },
  {
    id: "scale",
    code: "NODE.SC",
    icon: IconStack,
    title: "Scale without re-architecting",
    description:
      "The same pipeline definition that handles ten rows a day handles ten billion. Compute scales horizontally behind a single declarative config.",
  },
  {
    id: "monitor",
    code: "NODE.MN",
    icon: IconGauge,
    title: "See it before it breaks",
    description:
      "Anomaly detection watches throughput, schema drift, and latency in real time, and routes alerts to the team that owns the affected pipeline.",
  },
  {
    id: "schedule",
    code: "NODE.TM",
    icon: IconClock,
    title: "Run on your clock",
    description:
      "Cron, event triggers, or backfill on demand. Every run is idempotent by design, so a retry never double-writes a downstream table.",
  },
];

/**
 * Animates open/closed height purely with the native Web Animations API —
 * no animation library, per the zero-dependency rule for this feature.
 */
function AccordionPanel({ isOpen, id, children }) {
  const panelRef = useRef(null);
  const mounted = useRef(false);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (!mounted.current) {
      // First paint: set state instantly, no animation needed.
      el.style.overflow = "hidden";
      el.style.height = isOpen ? "auto" : "0px";
      mounted.current = true;
      return;
    }

    el.style.overflow = "hidden";
    if (isOpen) {
      const target = el.scrollHeight;
      el.style.height = "0px";
      const anim = el.animate([{ height: "0px" }, { height: `${target}px` }], {
        duration: 360,
        easing: "cubic-bezier(0.65,0,0.35,1)",
        fill: "forwards",
      });
      anim.onfinish = () => {
        el.style.height = "auto";
      };
    } else {
      const current = el.scrollHeight;
      el.style.height = `${current}px`;
      requestAnimationFrame(() => {
        const anim = el.animate([{ height: `${current}px` }, { height: "0px" }], {
          duration: 360,
          easing: "cubic-bezier(0.65,0,0.35,1)",
          fill: "forwards",
        });
        anim.onfinish = () => {
          el.style.height = "0px";
        };
      });
    }
  }, [isOpen]);

  return (
    <div className="accordion-panel" id={id} ref={panelRef}>
      <div className="accordion-panel__inner">{children}</div>
    </div>
  );
}

export default function FeatureGrid() {
  // activeIndex is the single source of truth for both the bento ring-highlight
  // and the accordion's open panel. Bento + accordion are ALWAYS both mounted;
  // CSS media queries decide which is visible. Because they share one index,
  // there is no separate "transfer" step for the common case — the same state
  // already drives both views.
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const lastActiveRef = useRef(null);

  useEffect(() => {
    lastActiveRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    function handleBreakpointCross(e) {
      // Context Lock Constraint: if the user was mid-hover on a bento node
      // and crosses past the mobile breakpoint, force that exact index open
      // in the accordion on arrival.
      if (e.matches && lastActiveRef.current != null) {
        setActiveIndex(lastActiveRef.current);
      }
    }
    mq.addEventListener("change", handleBreakpointCross);
    return () => mq.removeEventListener("change", handleBreakpointCross);
  }, []);

  return (
    <section className="features" id="features" aria-labelledby="features-heading">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">System · Capabilities</span>
          <h2 id="features-heading" className="section-head__title">
            Six modules. One pipeline.
          </h2>
          <p className="section-head__sub">
            Hover a module to preview it — that same module opens first if you carry it to a
            narrower screen.
          </p>
        </div>

        <div className="bento-grid" role="list">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <article
                key={f.id}
                role="listitem"
                tabIndex={0}
                className={`bento-card${activeIndex === i ? " is-active" : ""}${
                  hoveredIndex === i ? " is-hovered" : ""
                }`}
                onMouseEnter={() => {
                  setHoveredIndex(i);
                  setActiveIndex(i);
                }}
                onFocus={() => {
                  setHoveredIndex(i);
                  setActiveIndex(i);
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                onBlur={() => setHoveredIndex(null)}
              >
                <span className="bento-card__code">{f.code}</span>
                <Icon className="bento-card__icon" />
                <h3 className="bento-card__title">{f.title}</h3>
                <p className="bento-card__desc">{f.description}</p>
              </article>
            );
          })}
        </div>

        <div className="accordion" role="list">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            const isOpen = activeIndex === i;
            return (
              <div className="accordion-item" role="listitem" key={f.id}>
                <button
                  type="button"
                  className="accordion-item__header"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${f.id}`}
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                >
                  <Icon className="accordion-item__icon" />
                  <span className="accordion-item__title">{f.title}</span>
                  <IconChevron className={`accordion-item__chevron${isOpen ? " is-open" : ""}`} />
                </button>
                <AccordionPanel isOpen={isOpen} id={`panel-${f.id}`}>
                  <p className="accordion-item__desc">{f.description}</p>
                </AccordionPanel>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
