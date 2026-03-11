import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "TRANG CHỦ" },
  { to: "/working-class", label: "HỆ TƯ TƯỞNG" },
  { to: "/historical-mission", label: "LỊCH SỬ" },
  { to: "/about", label: "THƯ VIỆN" },
];

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-yellow-400 font-bold text-sm tracking-widest uppercase">
            🏛️ Triết Học Mác-Lênin
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-xs font-bold tracking-wider transition-colors ${
                    isActive ? "text-red-400" : "text-gray-300 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          {/* Mobile menu */}
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
}

function MobileMenu() {
  return (
    <details className="md:hidden relative">
      <summary className="list-none cursor-pointer text-white p-2">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </summary>
      <div className="absolute right-0 mt-2 w-52 bg-gray-900 border border-gray-700 rounded shadow-lg py-2 z-50">
        {[
          { to: "/", label: "TRANG CHỦ" },
          { to: "/working-class", label: "HỆ TƯ TƯỞNG" },
          { to: "/historical-mission", label: "LỊCH SỬ" },
          { to: "/about", label: "THƯ VIỆN" },
        ].map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `block px-4 py-2 text-xs font-bold tracking-wider ${
                isActive ? "text-red-400 bg-gray-800" : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </details>
  );
}
