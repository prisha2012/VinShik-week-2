import { useState } from "react";

const Header = ({ compact = false }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About Us", href: "#" },
    { name: "Services", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact Us", href: "#" },
  ];

  return (
    <header className="w-full shadow-sm bg-gray-50">
      <div
        className={
          `mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-16 ${
            compact ? "py-2 sm:py-3" : "py-3 sm:py-4"
          }`
        }
      >
        <div className="text-2xl font-bold">
          <span className="text-sky-600">Zen</span>
          <span className="text-black">Advisors</span>
        </div>

        <nav
          className="hidden lg:flex space-x-6 text-sm font-medium text-gray-700"
          role="navigation"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-1 text-sm font-medium text-gray-800 cursor-pointer hover:text-sky-600 transition-colors">
          <span>Candidate Log in</span>
          <span>→</span>
        </div>

        <button
          className="lg:hidden text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-controls="primary-mobile-menu"
          aria-expanded={isOpen}
          title={isOpen ? "Close menu" : "Open menu"}
        >
          <i className={`ri-${isOpen ? "close" : "menu"}-line text-2xl`} />
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-gray-50 border-t border-gray-200" id="primary-mobile-menu">
          <nav className="flex flex-col items-center py-3 sm:py-4 space-y-3 sm:space-y-4" role="navigation" aria-label="Mobile Primary">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-1 text-gray-800 font-medium cursor-pointer hover:text-sky-600 transition-colors">
              <span>Candidate Log in</span>
              <span>→</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
