const Footer = () => {
  return (
    <footer className="bg-[#0B1B2B] text-gray-300 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        <div>
          <h3 className="text-white font-semibold text-lg">
            Renergizr Industries
          </h3>
          <p className="mt-4 text-sm">
            Structured B2B energy trading infrastructure for the modern enterprise.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>About Us</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Platform</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>RFQ Workflow</li>
            <li>Bid Evaluation</li>
            <li>Analytics</li>
            <li>Integrations</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Legal</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Compliance</li>
          </ul>
        </div>

      </div>

      <div className="mt-16 text-center text-sm text-gray-500">
        © 2026 Renergizr Industries. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;