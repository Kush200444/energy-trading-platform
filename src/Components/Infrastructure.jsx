import transmissionImg from "../assets/about-transmission.png";

const Infrastructure = () => {
  return (
    <section id="platform" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        <img
          src={transmissionImg}
          alt="Energy infrastructure"
          className="rounded-2xl shadow-sm"
        />

        <div>
          <h2 className="text-4xl font-bold text-slate-900 leading-tight">
            Next-Generation Energy
            <br />
            Exchange Infrastructure
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Renergizr Industries operates a structured exchange layer
            for enterprise energy procurement and distribution.
            Our platform facilitates RFQ-based structured trading,
            vendor verification frameworks, and AI-assisted bid ranking.
          </p>

          <ul className="mt-6 space-y-3 text-gray-600">
            <li>• RFQ-based structured trading workflows</li>
            <li>• Vendor verification & compliance framework</li>
            <li>• AI-assisted bid ranking and gap analysis</li>
            <li>• Grid optimization & load balancing capabilities</li>
            <li>• Enterprise-grade governance controls</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Infrastructure;