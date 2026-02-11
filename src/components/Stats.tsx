const stats = [
  { value: "$2.4M+", label: "Saved from rug pulls" },
  { value: "10,000+", label: "Active traders" },
  { value: "50,000+", label: "Tokens analyzed" },
  { value: "94%", label: "Scam detection rate" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gray-900 px-6 py-12 sm:px-12 sm:py-16">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
