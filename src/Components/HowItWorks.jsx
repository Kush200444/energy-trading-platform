const HowItWorks = () => {
  const steps = [
    {
      title: "Post Energy Requirement",
      desc: "Define procurement parameters, volume, timeline, and compliance needs through the structured RFQ interface.",
    },
    {
      title: "Intelligent Evaluation & Ranking",
      desc: "AI-powered engine evaluates bids across price, reliability, ESG score, and delivery capabilities.",
    },
    {
      title: "Optimized Energy Allocation",
      desc: "Receive ranked recommendations and finalize allocation with full audit trail and governance documentation.",
    },
  ];

  return (
    <section id="governance" className="py-28 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900">
          How It Works
        </h2>

        <p className="mt-4 text-gray-600">
          A streamlined three-step process from requirement to allocation.
        </p>

        <div className="mt-20 grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={step.title}>
              <div className="text-5xl font-bold text-gray-200">
                0{index + 1}
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;