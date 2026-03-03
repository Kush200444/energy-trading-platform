const ContactSection = () => {
  return (
    <section id="contact" className="py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-900">
          Get in Touch
        </h2>

        <p className="mt-4 text-gray-600">
          Schedule a consultation with our enterprise solutions team.
        </p>

        <form className="mt-12 space-y-6 text-left">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-md px-4 py-3"
            />
            <input
              type="text"
              placeholder="Company"
              className="w-full border border-gray-300 rounded-md px-4 py-3"
            />
          </div>

          <input
            type="email"
            placeholder="Work Email"
            className="w-full border border-gray-300 rounded-md px-4 py-3"
          />

          <textarea
            rows="5"
            placeholder="How can we help?"
            className="w-full border border-gray-300 rounded-md px-4 py-3"
          />

          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded-md font-medium hover:bg-emerald-700 transition"
          >
            Schedule a Consultation
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;