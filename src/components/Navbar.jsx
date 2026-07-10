import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn } from 'lucide-react';
import home from '../assets/images/MOHCC-Logo-sm.png';
import { links } from '../config/links';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calm, population-friendly public navigation. Operational work lives in
  // vNext, reached via the prominent "Log in for work" handoff.
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Impilo', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Resources', path: '/resources' },
    { name: 'Training & Support', path: '/training' },
    { name: 'Get Involved', path: '/get-involved' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled
        ? 'glass shadow-soft'
        : 'bg-white/60 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link
            to="/"
            className="flex items-center space-x-3 relative group"
          >
            <div className={`
              absolute inset-0 rounded-lg transition-all duration-300 group-hover:bg-green-50
              ${isScrolled ? 'bg-white shadow-md' : 'bg-white/80'}
            `} />
            <img
              src={home}
              alt="Impilo — Ministry of Health and Child Care"
              className="w-16 h-16 object-contain relative z-10 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-md text-sm font-bold transition-all duration-200 relative group
                  ${location.pathname === link.path
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600 rounded-full"></span>
                )}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            {/* Operational handoff into vNext — external anchor, not a Router Link. */}
            <a
              href={links.vnextWork}
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(6,95,70,.7)] ring-1 ring-inset ring-white/30 transition-all hover:from-emerald-600 hover:to-emerald-700 hover:-translate-y-0.5"
            >
              <LogIn className="h-4 w-4" />
              Log in for work
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen
              ? <X className="w-6 h-6 text-gray-600" />
              : <Menu className="w-6 h-6 text-gray-600" />
            }
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-base font-bold transition-all duration-200
                  ${location.pathname === link.path
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={links.vnextWork}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 px-5 py-3 text-base font-bold text-white shadow-[0_8px_20px_-8px_rgba(6,95,70,.7)] ring-1 ring-inset ring-white/30"
              onClick={() => setIsMenuOpen(false)}
            >
              <LogIn className="h-5 w-5" />
              Log in for work
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
