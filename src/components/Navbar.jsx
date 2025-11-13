import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Layout, BookOpen, Users, FileText, GraduationCap, Code, Building2, Globe, MessageSquare, Home } from 'lucide-react';
import home from '../assets/images/MOHCC-Logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openDropdown]);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleDropdownEnter = (menu) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setOpenDropdown(menu);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150); // Small delay to allow moving to dropdown
  };

  const platformMenu = {
    name: 'Platform',
    icon: <Layout className="h-4 w-4" />,
    items: [
      { name: 'Features & Technology', path: '/features-technology', icon: <Code className="h-4 w-4" />, desc: 'Explore our capabilities' },
      { name: 'Solutions', path: '/solutions', icon: <Building2 className="h-4 w-4" />, desc: 'Healthcare solutions' },
      { name: 'Ecosystem', path: '/ecosystem', icon: <Globe className="h-4 w-4" />, desc: 'Integrated applications' },
      { name: 'Community of Practice', path: '/community', icon: <Users className="h-4 w-4" />, desc: 'Join our community' },
    ],
  };

  const resourcesMenu = {
    name: 'Resources',
    icon: <BookOpen className="h-4 w-4" />,
    items: [
      { name: 'News/Updates', path: '/news', icon: <FileText className="h-4 w-4" />, desc: 'Latest announcements' },
      { name: 'Publications', path: '/publications', icon: <BookOpen className="h-4 w-4" />, desc: 'Technical documents' },
      { name: 'Technical Standards', path: '/technical', icon: <Code className="h-4 w-4" />, desc: 'Standards & guidelines' },
      { name: 'E Learning', path: '/learning', icon: <GraduationCap className="h-4 w-4" />, desc: 'Training resources' },
      { name: 'Documentation', path: '/docs', icon: <FileText className="h-4 w-4" />, desc: 'User guides & APIs' },
    ],
  };

  const simpleLinks = [
    { name: 'About', path: '/about', icon: null },
    { name: 'Contact', path: '/contact', icon: <MessageSquare className="h-4 w-4" /> },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isDropdownActive = (menu) => {
    return menu.items.some(item => isActive(item.path));
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/98 backdrop-blur-md shadow-lg border-b border-gray-100' 
        : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 relative group"
          >
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-105">
              <img 
                src={home} 
                alt="Impilo Logo" 
                className="w-16 h-16 object-contain" 
              />
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2" ref={dropdownRef}>
            {/* Home Link */}
            <Link
              to="/"
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 relative group flex items-center gap-2
                ${location.pathname === '/' 
                  ? 'text-green-600 bg-green-50' 
                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50/50'
                }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>

            {/* Platform Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => handleDropdownEnter('platform')}
                onMouseLeave={handleDropdownLeave}
                onClick={() => setOpenDropdown(openDropdown === 'platform' ? null : 'platform')}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 relative flex items-center gap-2
                  ${isDropdownActive(platformMenu) || openDropdown === 'platform'
                    ? 'text-green-600 bg-green-50' 
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50/50'
                  }`}
              >
                {platformMenu.icon}
                <span>{platformMenu.name}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${openDropdown === 'platform' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'platform' && (
                <div
                  onMouseEnter={() => handleDropdownEnter('platform')}
                  onMouseLeave={handleDropdownLeave}
                  className="absolute top-full left-0 mt-1.5 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-[100] overflow-hidden"
                  style={{ pointerEvents: 'auto' }}
                >
                  <div className="px-2">
                    {platformMenu.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => {
                          setOpenDropdown(null);
                          if (timeoutRef.current) clearTimeout(timeoutRef.current);
                        }}
                        className={`flex items-start gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-150 group relative
                          ${isActive(item.path)
                            ? 'bg-green-50 text-green-700'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-600'
                          }`}
                        style={{ pointerEvents: 'auto' }}
                      >
                        <div className={`mt-0.5 transition-colors ${isActive(item.path) ? 'text-green-600' : 'text-gray-400 group-hover:text-green-600'}`}>
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-semibold ${isActive(item.path) ? 'text-green-700' : 'text-gray-900 group-hover:text-green-600'}`}>
                            {item.name}
                          </div>
                          {item.desc && (
                            <div className="text-xs text-gray-500 mt-0.5 group-hover:text-gray-600">
                              {item.desc}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => handleDropdownEnter('resources')}
                onMouseLeave={handleDropdownLeave}
                onClick={() => setOpenDropdown(openDropdown === 'resources' ? null : 'resources')}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 relative flex items-center gap-2
                  ${isDropdownActive(resourcesMenu) || openDropdown === 'resources'
                    ? 'text-green-600 bg-green-50' 
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50/50'
                  }`}
              >
                {resourcesMenu.icon}
                <span>{resourcesMenu.name}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${openDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'resources' && (
                <div
                  onMouseEnter={() => handleDropdownEnter('resources')}
                  onMouseLeave={handleDropdownLeave}
                  className="absolute top-full left-0 mt-1.5 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-[100] overflow-hidden"
                  style={{ pointerEvents: 'auto' }}
                >
                  <div className="px-2">
                    {resourcesMenu.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => {
                          setOpenDropdown(null);
                          if (timeoutRef.current) clearTimeout(timeoutRef.current);
                        }}
                        className={`flex items-start gap-3 px-3 py-3 rounded-lg text-sm transition-all duration-150 group relative
                          ${isActive(item.path)
                            ? 'bg-green-50 text-green-700'
                            : 'text-gray-700 hover:bg-green-50 hover:text-green-600'
                          }`}
                        style={{ pointerEvents: 'auto' }}
                      >
                        <div className={`mt-0.5 transition-colors ${isActive(item.path) ? 'text-green-600' : 'text-gray-400 group-hover:text-green-600'}`}>
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-semibold ${isActive(item.path) ? 'text-green-700' : 'text-gray-900 group-hover:text-green-600'}`}>
                            {item.name}
                          </div>
                          {item.desc && (
                            <div className="text-xs text-gray-500 mt-0.5 group-hover:text-gray-600">
                              {item.desc}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Simple Links */}
            {simpleLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 relative flex items-center gap-2
                  ${isActive(link.path)
                    ? 'text-green-600 bg-green-50' 
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50/50'
                  }`}
              >
                {link.icon && <span>{link.icon}</span>}
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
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
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4">
            {/* Home */}
            <Link
              to="/"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 mb-2
                ${location.pathname === '/'
                  ? 'text-green-600 bg-green-50'
                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>

            {/* Platform Mobile */}
            <div className="mb-2">
              <div className="px-4 py-3 text-base font-semibold text-gray-700 flex items-center gap-3">
                {platformMenu.icon}
                <span>{platformMenu.name}</span>
              </div>
              <div className="pl-12 space-y-1">
                {platformMenu.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200
                      ${isActive(item.path)
                        ? 'text-green-600 bg-green-50 font-semibold'
                        : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                      }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className={isActive(item.path) ? 'text-green-600' : 'text-gray-400'}>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources Mobile */}
            <div className="mb-2">
              <div className="px-4 py-3 text-base font-semibold text-gray-700 flex items-center gap-3">
                {resourcesMenu.icon}
                <span>{resourcesMenu.name}</span>
              </div>
              <div className="pl-12 space-y-1">
                {resourcesMenu.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200
                      ${isActive(item.path)
                        ? 'text-green-600 bg-green-50 font-semibold'
                        : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                      }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className={isActive(item.path) ? 'text-green-600' : 'text-gray-400'}>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Simple Links Mobile */}
            {simpleLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 mb-2
                  ${isActive(link.path)
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.icon && <span>{link.icon}</span>}
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
