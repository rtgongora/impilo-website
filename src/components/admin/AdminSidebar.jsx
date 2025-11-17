import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  X,
  Shield,
  BookOpen,
  ChevronRight
} from 'lucide-react';

const AdminSidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/admin',
      icon: LayoutDashboard,
      badge: null,
      description: 'Overview & analytics',
    },
    {
      name: 'Submissions',
      path: '/admin/submissions',
      icon: Users,
      badge: null,
      description: 'CoP applications',
    },
    {
      name: 'News & Updates',
      path: '/admin/news',
      icon: FileText,
      badge: null,
      description: 'Manage articles',
    },
    {
      name: 'Publications',
      path: '/admin/publications',
      icon: BookOpen,
      badge: null,
      description: 'Documents & papers',
    },
  ];

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin' || location.pathname === '/admin/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <aside
        className={`fixed top-14 sm:top-16 left-0 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-64 sm:w-72 bg-gradient-to-b from-white via-gray-50/50 to-white border-r border-gray-200/80 shadow-2xl z-40 transform transition-all duration-300 ease-out ${
          isOpen 
            ? 'translate-x-0 opacity-100' 
            : '-translate-x-full opacity-0 lg:opacity-100 lg:-translate-x-full'
        } backdrop-blur-sm`}
      >
        <div className="flex flex-col h-full">
          {/* Modern Sidebar Header */}
          <div className="relative p-4 sm:p-5 md:p-6 border-b border-gray-200/60 bg-gradient-to-r from-green-900/5 via-green-800/5 to-transparent">
            <div className="absolute inset-0 bg-gradient-to-r from-green-900/10 to-transparent opacity-50"></div>
            <div className="relative flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-900 to-green-800 rounded-xl blur-sm opacity-50"></div>
                  <div className="relative p-1 sm:p-1.5 bg-white rounded-xl shadow-lg border-2 border-green-900/20">
                    <img 
                      src="/logo.png" 
                      alt="Impilo Logo" 
                      className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 object-contain"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">Navigation</h3>
                  <p className="text-xs text-gray-500 hidden sm:block">Quick access</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="lg:hidden p-1.5 sm:p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100/80 transition-all duration-200 flex-shrink-0"
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>

          {/* Enhanced Navigation Menu */}
          <nav className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-4 space-y-1 sm:space-y-1.5 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {menuItems.map((item, index) => {
              const active = isActive(item.path);
              const IconComponent = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    // Close sidebar on mobile when item is clicked
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                  className={`group relative flex items-center gap-2 sm:gap-3 md:gap-4 px-3 sm:px-4 py-2.5 sm:py-3 md:py-3.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 ease-out
                    ${active
                      ? 'bg-gradient-to-r from-green-900 via-green-800 to-green-900 text-white shadow-xl shadow-green-900/30 scale-[1.02] ring-2 ring-yellow-300 ring-offset-2 ring-offset-white'
                      : 'text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:via-green-50/80 hover:to-transparent hover:text-green-900 hover:shadow-md hover:scale-[1.01]'
                    }`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  {/* Active indicator bar */}
                  {active && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 sm:h-10 bg-white/80 rounded-r-full shadow-lg"></div>
                  )}

                  {/* Icon container with enhanced styling */}
                  <div className={`relative flex-shrink-0 transition-all duration-300 ${
                    active 
                      ? 'scale-110' 
                      : 'group-hover:scale-110'
                  }`}>
                    <div className={`p-1.5 sm:p-2 md:p-2.5 rounded-lg sm:rounded-xl transition-all duration-300 ${
                      active
                        ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                        : 'bg-gray-100 group-hover:bg-green-100'
                    }`}>
                      <IconComponent className={`h-4 w-4 sm:h-5 sm:w-5 transition-colors duration-300 ${
                        active 
                          ? 'text-white' 
                          : 'text-gray-600 group-hover:text-green-700'
                      }`} />
                    </div>
                    {active && (
                      <div className="absolute inset-0 bg-white/20 rounded-xl blur-md -z-10"></div>
                    )}
                  </div>

                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    <div className={`font-semibold transition-colors duration-300 truncate ${
                      active ? 'text-white' : 'text-gray-900 group-hover:text-green-900'
                    }`}>
                      {item.name}
                    </div>
                    <div className={`text-xs mt-0.5 transition-colors duration-300 hidden sm:block ${
                      active ? 'text-green-100' : 'text-gray-500 group-hover:text-green-600'
                    }`}>
                      {item.description}
                    </div>
                  </div>

                  {/* Chevron indicator */}
                  <ChevronRight className={`h-3 w-3 sm:h-4 sm:w-4 transition-all duration-300 flex-shrink-0 ${
                    active
                      ? 'text-white/80 translate-x-0 opacity-100'
                      : 'text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 opacity-0 group-hover:opacity-100'
                  }`} />

                  {/* Hover glow effect */}
                  {!active && (
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-900/0 via-green-900/5 to-green-900/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                  )}

                  {/* Badge */}
                  {item.badge && (
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-300 ${
                      active 
                        ? 'bg-white/30 text-white backdrop-blur-sm' 
                        : 'bg-green-100 text-green-900 group-hover:bg-green-200'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Enhanced Sidebar Footer */}
          <div className="p-3 sm:p-4 border-t border-gray-200/60 bg-gradient-to-br from-gray-50/50 to-white">
            <div className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-900 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 text-white shadow-xl">
              {/* Decorative background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '20px 20px'
                }}></div>
              </div>
              
              <div className="relative">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-lg sm:rounded-xl border border-white/30 shadow-lg flex-shrink-0">
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate">Secure Portal</h4>
                    <p className="text-xs text-green-100 hidden sm:block">Protected & monitored</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-green-100/80">
                  <div className="h-1.5 w-1.5 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
                  <span className="truncate">All actions are logged</span>
                </div>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
