const features = [
  "Enterprise-grade security architecture",
  "Regulatory documentation compliance",
  "Transparent evaluation logic",
  "Scalable cloud infrastructure",
  "Integrated governance system",
];

const WhyRenergizr = () => {
  return (
    <section className="py-28 bg-white text-center">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900">
          Why Renergizr
        </h2>

        <p className="mt-4 text-gray-600">
          Built for the operational, compliance, and governance demands of enterprise energy markets.
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-8 text-left">
          {features.map((feature) => (
            <div
              key={feature}
              className="bg-gray-50 p-6 rounded-xl border border-gray-200"
            >
              {feature}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyRenergizr;