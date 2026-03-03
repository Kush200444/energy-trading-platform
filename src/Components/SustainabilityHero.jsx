import heroImage from "../assets/esg-sustainability.png";

const SustainabilityHero = () => {
  return (
    <section className="bg-[#0B1B2B] text-white pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Driving Sustainable Energy
            <br />
            <span className="text-emerald-400">Transformation</span>
          </h1>

          <div className="mt-10 space-y-8">

            <div>
              <h3 className="font-semibold text-lg">
                Carbon Footprint Tracking
              </h3>
              <p className="text-gray-300 mt-2">
                Monitor and report Scope 1, 2, and 3 emissions across your energy portfolio.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Renewable Energy Integration
              </h3>
              <p className="text-gray-300 mt-2">
                Prioritize renewable sources in procurement with automated green certificate matching.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Green Certification Verification
              </h3>
              <p className="text-gray-300 mt-2">
                Verify and manage RECs, I-RECs, and carbon offset certificates in a unified registry.
              </p>
            </div>

          </div>
        </div>

        <div>
          <img
            src={heroImage}
            alt="Sustainability dashboard"
            className="rounded-2xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
};

export default SustainabilityHero;