import Header from "./Components/Header";
import Hero from "./Components/Hero";
import FeatureStrip from "./Components/FeatureStrip";
import Infrastructure from "./Components/Infrastructure";
import Capabilities from "./Components/Capabilities";
import HowItWorks from "./Components/HowItWorks";
import SustainabilityHero from "./Components/SustainabilityHero";
import WhyRenergizr from "./Components/WhyRenergizr";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Hero />
        <FeatureStrip />
        <Infrastructure />
        <Capabilities />
        <HowItWorks />
        <SustainabilityHero />
        <WhyRenergizr />
        <ContactSection />
      </main>
        <Footer />

    </>
  );
}

export default App;