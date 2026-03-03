const Capabilities = () => {
  const capabilities = [
    {
      title: "RFQ & Tender Workflow",
      desc: "End-to-end structured tendering with automated document management and multi-round negotiation support.",
    },
    {
      title: "AI Bid Ranking & Gap Analysis",
      desc: "Intelligent evaluation engine that ranks bids on price, reliability, and compliance parameters.",
    },
    {
      title: "Vendor Verification & Governance",
      desc: "Comprehensive vendor onboarding with KYC, compliance checks, and audit-ready documentation.",
    },
    {
      title: "Real-Time Grid Integration",
      desc: "Live grid data feeds enabling demand-responsive procurement and dynamic load allocation.",
    },
    {
      title: "Carbon & Green Certification",
      desc: "Track renewable energy certificates and carbon credits across your procurement portfolio.",
    },
    {
      title: "Enterprise Analytics Dashboard",
      desc: "Actionable insights on procurement patterns, cost optimization, and supplier performance.",
    },
  ];

  return (
    <section id="esg" className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-900">
          Core Platform Capabilities
        </h2>

        <p className="mt-4 text-gray-600">
          An integrated suite of tools purpose-built for enterprise energy procurement and trading.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;