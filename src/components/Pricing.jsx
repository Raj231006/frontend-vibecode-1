import { useEffect, useRef } from "react";
import {
  CURRENCIES,
  PRICING_MATRIX,
  formatPrice,
  annualSavingsLabel,
  getPricingState,
  setCurrency,
  setCycle,
  subscribePricing,
} from "../lib/pricingStore";
import { IconCheck } from "../lib/icons";

const TIER_KEYS = Object.keys(PRICING_MATRIX);

/** A price string that patches its own text node directly — never re-renders via React. */
function PriceValue({ tierKey }) {
  const ref = useRef(null);

  useEffect(() => {
    const paint = (state) => {
      if (ref.current) ref.current.textContent = formatPrice(tierKey, state.currency, state.cycle);
    };
    paint(getPricingState());
    return subscribePricing(paint);
  }, [tierKey]);

  return (
    <span className="price-value" ref={ref} data-testid={`price-${tierKey}`}>
      {formatPrice(tierKey, getPricingState().currency, getPricingState().cycle)}
    </span>
  );
}

function SavingsBadge({ tierKey }) {
  const ref = useRef(null);

  useEffect(() => {
    const paint = (state) => {
      if (!ref.current) return;
      const label = state.cycle === "annual" ? annualSavingsLabel(tierKey, state.currency) : null;
      ref.current.textContent = label || "";
      ref.current.style.visibility = label ? "visible" : "hidden";
    };
    paint(getPricingState());
    return subscribePricing(paint);
  }, [tierKey]);

  return <span className="savings-badge" ref={ref} />;
}

/** Segmented currency selector. Active pill is toggled via direct DOM class ops, not React state. */
function CurrencySwitch() {
  const containerRef = useRef(null);

  function handleClick(e, code) {
    setCurrency(code);
    const buttons = containerRef.current.querySelectorAll("[data-currency]");
    buttons.forEach((btn) => {
      const isActive = btn.dataset.currency === code;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  return (
    <div className="currency-switch" ref={containerRef} role="group" aria-label="Select currency">
      {CURRENCIES.map((code) => (
        <button
          key={code}
          type="button"
          data-currency={code}
          aria-pressed={code === getPricingState().currency}
          className={`currency-pill${code === getPricingState().currency ? " is-active" : ""}`}
          onClick={(e) => handleClick(e, code)}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

/** Monthly / Annual rocker switch. Thumb position driven by a data-attribute, set imperatively. */
function CycleSwitch() {
  const trackRef = useRef(null);

  function handleSet(cycle) {
    setCycle(cycle);
    if (trackRef.current) trackRef.current.dataset.cycle = cycle;
    const labels = trackRef.current.querySelectorAll("[data-cycle-label]");
    labels.forEach((el) => {
      el.classList.toggle("is-active", el.dataset.cycleLabel === cycle);
    });
  }

  return (
    <div className="cycle-switch">
      <button
        type="button"
        data-cycle-label="monthly"
        className="cycle-label is-active"
        onClick={() => handleSet("monthly")}
      >
        Monthly
      </button>
      <button
        type="button"
        className="cycle-track"
        ref={trackRef}
        data-cycle="monthly"
        role="switch"
        aria-checked={getPricingState().cycle === "annual"}
        aria-label="Toggle annual billing"
        onClick={() => handleSet(getPricingState().cycle === "annual" ? "monthly" : "annual")}
      >
        <span className="cycle-thumb" />
      </button>
      <button
        type="button"
        data-cycle-label="annual"
        className="cycle-label"
        onClick={() => handleSet("annual")}
      >
        Annual
        <span className="cycle-discount-tag">−20%</span>
      </button>
    </div>
  );
}

function PricingCard({ tierKey }) {
  const tier = PRICING_MATRIX[tierKey];
  return (
    <article className={`pricing-card${tier.featured ? " is-featured" : ""}`}>
      {tier.featured && <span className="pricing-card__ribbon">Most deployed</span>}
      <h3 className="pricing-card__name">{tier.label}</h3>
      <p className="pricing-card__tagline">{tier.tagline}</p>
      <div className="pricing-card__price-row">
        <span className="pricing-card__price">
          <PriceValue tierKey={tierKey} />
        </span>
        <span className="pricing-card__period">/mo</span>
      </div>
      <SavingsBadge tierKey={tierKey} />
      <ul className="pricing-card__features">
        {tier.features.map((feat) => (
          <li key={feat}>
            <IconCheck />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
      <button type="button" className={`pricing-card__cta${tier.featured ? " is-primary" : ""}`}>
        Start with {tier.label}
      </button>
    </article>
  );
}

export default function Pricing() {
  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Control Panel · Pricing</span>
          <h2 id="pricing-heading" className="section-head__title">
            One matrix. Three tiers. Your region, your cycle.
          </h2>
          <p className="section-head__sub">
            Every figure below is computed live from a single rate matrix — base tier rate ×
            regional tariff × billing multiplier. Nothing here is a hardcoded string.
          </p>
        </div>

        <div className="pricing-controls">
          <CycleSwitch />
          <CurrencySwitch />
        </div>

        <div className="pricing-grid">
          {TIER_KEYS.map((key) => (
            <PricingCard key={key} tierKey={key} />
          ))}
        </div>
      </div>
    </section>
  );
}
