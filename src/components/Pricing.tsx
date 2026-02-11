const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with basic token safety checks.",
    features: [
      "5 token scans per day",
      "Basic risk scoring",
      "Community alerts",
      "Solana support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Degen",
    price: "$29",
    period: "/mo",
    description: "For serious traders who need an edge.",
    features: [
      "Unlimited token scans",
      "Insider wallet detection",
      "Smart money tracking",
      "Real-time Telegram alerts",
      "Solana + Base support",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Whale",
    price: "$79",
    period: "/mo",
    description: "Full suite for professional traders and funds.",
    features: [
      "Everything in Degen",
      "API access",
      "Custom alert rules",
      "Portfolio monitoring",
      "Multi-wallet tracking",
      "Exit strategy automation",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-500 mb-3">
            Pricing
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Start free and upgrade as your trading grows. No hidden fees, cancel
            anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-center">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 ${
                tier.highlighted
                  ? "border-2 border-primary-500 bg-white shadow-xl shadow-primary-500/10 ring-1 ring-primary-500 lg:scale-105"
                  : "border border-gray-200 bg-white shadow-sm"
              }`}
            >
              {tier.highlighted && (
                <p className="mb-4 inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600">
                  Most Popular
                </p>
              )}
              <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-gray-900">
                  {tier.price}
                </span>
                <span className="text-gray-500">{tier.period}</span>
              </div>
              <p className="mt-4 text-gray-600">{tier.description}</p>

              <a
                href="#"
                className={`mt-8 block w-full rounded-lg py-3 text-center text-sm font-semibold transition-all ${
                  tier.highlighted
                    ? "bg-primary-500 text-white shadow-md shadow-primary-500/25 hover:bg-primary-600 hover:shadow-primary-500/40"
                    : "border border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                }`}
              >
                {tier.cta}
              </a>

              <ul className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
