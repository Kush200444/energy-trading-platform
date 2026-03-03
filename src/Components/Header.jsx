import { NAV_ITEMS } from "../utils/constants";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        <h1 className="text-xl font-semibold text-slate-900">
          Renergizr <span className="text-emerald-600">Industries</span>
        </h1>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-600 hover:text-slate-900 transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}

          <button className="border border-emerald-600 text-emerald-600 px-5 py-2 rounded-md hover:bg-emerald-50 transition">
            Login
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;