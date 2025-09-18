const Footer = ({ compact = false }) => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 md:px-8 ${compact ? "py-6" : "py-10"} flex flex-col items-center ${
          compact ? "space-y-4" : "space-y-6"
        }`}
      >
        <div className="text-2xl font-bold">
          <span className="text-sky-600">Zen</span>
          <span className="text-black">Advisors</span>
        </div>

        <nav
          className={`flex flex-wrap justify-center ${compact ? "gap-3 sm:gap-4" : "gap-4 sm:gap-6"} text-sm font-medium text-gray-600`}
          role="navigation"
          aria-label="Footer"
        >
          <a href="#" className="hover:text-sky-600">About</a>
          <a href="#" className="hover:text-sky-600">Features</a>
          <a href="#" className="hover:text-sky-600">Blog</a>
          <a href="#" className="hover:text-sky-600">Resources</a>
          <a href="#" className="hover:text-sky-600">Partners</a>
          <a href="#" className="hover:text-sky-600">Help</a>
          <a href="#" className="hover:text-sky-600">Terms</a>
        </nav>

        <div className={`flex ${compact ? "gap-4" : "gap-6"} text-gray-600 text-lg sm:text-xl`}>
          <a href="#" aria-label="Facebook" className="focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"><i className="ri-facebook-fill hover:text-sky-600"></i></a>
          <a href="#" aria-label="Twitter" className="focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"><i className="ri-twitter-fill hover:text-sky-600"></i></a>
          <a href="#" aria-label="GitHub" className="focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"><i className="ri-github-fill hover:text-sky-600"></i></a>
          <a href="#" aria-label="LinkedIn" className="focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"><i className="ri-linkedin-fill hover:text-sky-600"></i></a>
          <a href="#" aria-label="Instagram" className="focus:outline-none focus:ring-2 focus:ring-sky-500 rounded"><i className="ri-instagram-fill hover:text-sky-600"></i></a>
        </div>

        <p className="text-xs text-gray-500 text-center">
          © 2025, ZenAdvisors Technologies. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
