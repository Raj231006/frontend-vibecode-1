// ---------------------------------------------------------------------------
// Pricing matrix + a tiny vanilla (non-React) pub/sub store.
//
// WHY NOT useState/useContext for currency + billing cycle?
// The brief's guardrail demands that toggling currency/billing cycle never
// trigger a React re-render outside the price text nodes themselves —
// checked live in the DevTools profiler. useState/useContext, even when
// scoped to a "leaf" component, still goes through React's render +
// commit cycle for every subscriber.
//
// Instead, currency/cycle live in plain module state. Toggle controls
// mutate that state and imperatively patch the DOM (textContent + a couple
// of class toggles for the active pill) directly in the event handler —
// completely outside React's render loop. React renders the structure
// exactly once on mount; after that, toggling is pure DOM mutation.
// ---------------------------------------------------------------------------

export const CURRENCIES = ["INR", "USD", "EUR"];
export const CYCLES = ["monthly", "annual"];

const CURRENCY_META = {
  INR: { symbol: "₹", locale: "en-IN" },
  USD: { symbol: "$", locale: "en-US" },
  EUR: { symbol: "€", locale: "de-DE" },
};

// Multi-dimensional config matrix: tier -> { baseMonthlyUSD, tariff per currency }
// `tariff` encodes both FX conversion AND a regional pricing-tariff adjustment
// (e.g. INR carries a market-specific discount tariff vs. a flat FX rate).
export const PRICING_MATRIX = {
  pulse: {
    label: "Pulse",
    tagline: "For a single pipeline finding its feet.",
    baseMonthlyUSD: 29,
    tariff: { USD: 1, EUR: 0.95, INR: 71 },
    features: ["3 active workflows", "10k row processing / mo", "Community support"],
  },
  current: {
    label: "Current",
    tagline: "For teams running production data flows.",
    baseMonthlyUSD: 79,
    tariff: { USD: 1, EUR: 0.93, INR: 66 },
    features: ["Unlimited workflows", "2M row processing / mo", "Priority support", "Audit logging"],
    featured: true,
  },
  grid: {
    label: "Grid",
    tagline: "For orgs automating across regions.",
    baseMonthlyUSD: 219,
    tariff: { USD: 1, EUR: 0.91, INR: 61 },
    features: ["Unlimited everything", "Dedicated infra", "SSO + SCIM", "Solutions engineer"],
  },
};

const ANNUAL_DISCOUNT = 0.2; // flat 20% multiplier applied to the annualized total

export function computePrice(tierKey, currency, cycle) {
  const tier = PRICING_MATRIX[tierKey];
  const rate = tier.baseMonthlyUSD * tier.tariff[currency];
  if (cycle === "annual") {
    const annualTotal = rate * 12 * (1 - ANNUAL_DISCOUNT);
    return Math.round(annualTotal / 12); // displayed as an effective monthly rate
  }
  return Math.round(rate);
}

export function formatPrice(tierKey, currency, cycle) {
  const { symbol, locale } = CURRENCY_META[currency];
  const value = computePrice(tierKey, currency, cycle);
  return `${symbol}${value.toLocaleString(locale)}`;
}

export function annualSavingsLabel(tierKey, currency) {
  const { symbol, locale } = CURRENCY_META[currency];
  const monthly = computePrice(tierKey, currency, "monthly");
  const annualEq = computePrice(tierKey, currency, "annual");
  const yearly = (monthly - annualEq) * 12;
  if (yearly <= 0) return null;
  return `Save ${symbol}${yearly.toLocaleString(locale)}/yr`;
}

// ---- vanilla store ----
let state = { currency: "USD", cycle: "monthly" };
const listeners = new Set();

export function getPricingState() {
  return state;
}

export function setCurrency(currency) {
  if (state.currency === currency) return;
  state = { ...state, currency };
  listeners.forEach((fn) => fn(state));
}

export function setCycle(cycle) {
  if (state.cycle === cycle) return;
  state = { ...state, cycle };
  listeners.forEach((fn) => fn(state));
}

export function subscribePricing(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
