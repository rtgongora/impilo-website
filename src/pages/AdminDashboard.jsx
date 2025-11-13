import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/admin/LoginForm';
import AdminSidebar from '../components/admin/AdminSidebar';
import SubmissionsList from '../components/admin/SubmissionsList';
import NewsList from '../components/admin/NewsList';
import NewsEditor from '../components/admin/NewsEditor';
import PublicationList from '../components/admin/PublicationList';
import PublicationEditor from '../components/admin/PublicationEditor';
import DashboardOverview from '../components/admin/DashboardOverview';
import { LogOut, Shield, BookOpen, Menu, X } from 'lucide-react';
import SEO from '../components/SEO';

const AdminDashboard = () => {
  const { isAuthenticated, loading, logout, user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-900 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
        <SEO
          title="Admin Dashboard - Impilo"
          description="Admin dashboard for managing Community of Practice submissions"
          noindex={true}
        />
        <LoginForm />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <SEO
        title="Admin Dashboard - Impilo"
        description="Admin dashboard for managing Community of Practice submissions"
        noindex={true}
      />
      
      {/* Modern Header with Core Green */}
      <header className="bg-gradient-to-r from-green-900 to-green-800 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
        <div className="px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Left: Logo and Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0 flex-1">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-1.5 sm:p-2 rounded-lg text-white/90 hover:bg-white/10 transition-colors flex-shrink-0"
                aria-label="Toggle sidebar"
              >
                {sidebarOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
              </button>
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="p-1 sm:p-1.5 bg-white/20 backdrop-blur-sm rounded-lg border border-white/30 shadow-lg">
                    <img 
                      src="/logo.png" 
                      alt="Impilo Logo" 
                      className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 object-contain"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <h1 className="text-sm sm:text-base md:text-lg font-bold text-white truncate">Impilo Admin</h1>
                  <p className="text-xs text-green-100 hidden sm:block">Management Portal</p>
                </div>
              </div>
            </div>

            {/* Right: Actions and User Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-shrink-0">
              <a
                href={`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'}/api-docs`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors border border-white/20"
              >
                <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden lg:inline">API Docs</span>
              </a>

              <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 pl-2 sm:pl-3 border-l border-white/20">
                <div className="hidden md:block text-right">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate max-w-[120px] lg:max-w-none">{user?.email}</p>
                  <p className="text-xs text-green-100 hidden lg:block">Administrator</p>
                </div>
                <div className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center text-white font-semibold text-xs sm:text-sm flex-shrink-0">
                  {user?.email?.charAt(0).toUpperCase()}
                </div>
                <button
                  onClick={handleLogout}
                  className="p-1.5 sm:p-2 text-white/90 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Layout with Sidebar */}
      <div className="flex">
        <AdminSidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
        />
        
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Main Content Area */}
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64 xl:ml-72' : 'lg:ml-0'} min-h-screen pt-14 sm:pt-16`}>
          <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<DashboardOverview />} />
              <Route path="/submissions" element={<SubmissionsList />} />
              <Route path="/news" element={<NewsList />} />
              <Route path="/news/new" element={<NewsEditor />} />
              <Route path="/news/:id/edit" element={<NewsEditor />} />
              <Route path="/publications" element={<PublicationList />} />
              <Route path="/publications/new" element={<PublicationEditor />} />
              <Route path="/publications/:id/edit" element={<PublicationEditor />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
