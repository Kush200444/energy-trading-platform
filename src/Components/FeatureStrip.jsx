const FeatureStrip = () => {
  const features = [
    "Regulatory Aligned",
    "Enterprise Secure",
    "ESG Compliant",
    "Carbon Credit Enabled",
    "Real-Time Grid Integration",
  ];

  return (
    <section className="bg-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-10 text-sm text-gray-600 font-medium">
        {features.map((feature) => (
          <span key={feature}>{feature}</span>
        ))}
      </div>
    </section>
  );
};

export default FeatureStrip;