import { HERO_CONTENT } from "../utils/constants";
import heroImage from "../assets/hero-energy-grid.png";

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">

        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
            {HERO_CONTENT.titleLine1}
            <br />
            <span className="text-emerald-600">
              {HERO_CONTENT.titleLine2}
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex gap-4 flex-wrap">
            <button className="bg-emerald-600 text-white px-6 py-3 rounded-md font-medium hover:bg-emerald-700 transition">
              Request Enterprise Demo
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-md font-medium hover:bg-gray-50 transition">
              Explore Platform Capabilities
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src={heroImage}
            alt="Energy transmission grid"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;