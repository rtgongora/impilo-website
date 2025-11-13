import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, ArrowRight, Plus, Eye, BookOpen } from 'lucide-react';
import api from '../../services/api';

const DashboardOverview = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    totalNews: 0,
    publishedNews: 0,
    totalPublications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch submissions
      const totalSubmissionsData = await api.getSubmissions(1, 1, '');
      
      // Fetch news
      const newsData = await api.getNews(1, 1, '', '', null);
      const publishedNewsData = await api.getNews(1, 1, '', '', true);

      // Fetch publications
      const publicationsData = await api.getPublications(1, 1, '', '', null, null, null);

      setStats({
        totalSubmissions: totalSubmissionsData.pagination.total,
        totalNews: newsData.pagination.total,
        publishedNews: publishedNewsData.pagination.total,
        totalPublications: publicationsData.pagination.total,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Submissions',
      value: stats.totalSubmissions,
      icon: <Users className="h-6 w-6" />,
      color: 'from-green-900 to-green-800',
      bgColor: 'bg-gradient-to-br from-green-900/10 to-green-800/10',
      textColor: 'text-green-900',
      iconBg: 'bg-gradient-to-br from-green-900 to-green-800',
      link: '/admin/submissions',
    },
    {
      title: 'Total News Items',
      value: stats.totalNews,
      icon: <FileText className="h-6 w-6" />,
      color: 'from-green-900 to-green-800',
      bgColor: 'bg-gradient-to-br from-green-900/10 to-green-800/10',
      textColor: 'text-green-900',
      iconBg: 'bg-gradient-to-br from-green-900 to-green-800',
      link: '/admin/news',
    },
    {
      title: 'Published News',
      value: stats.publishedNews,
      icon: <Eye className="h-6 w-6" />,
      color: 'from-green-900 to-green-800',
      bgColor: 'bg-gradient-to-br from-green-900/10 to-green-800/10',
      textColor: 'text-green-900',
      iconBg: 'bg-gradient-to-br from-green-900 to-green-800',
      link: '/admin/news',
    },
    {
      title: 'Total Publications',
      value: stats.totalPublications,
      icon: <BookOpen className="h-6 w-6" />,
      color: 'from-green-900 to-green-800',
      bgColor: 'bg-gradient-to-br from-green-900/10 to-green-800/10',
      textColor: 'text-green-900',
      iconBg: 'bg-gradient-to-br from-green-900 to-green-800',
      link: '/admin/publications',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-green-900 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-2xl p-6 md:p-8 text-white shadow-xl">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Welcome back! 👋</h1>
        <p className="text-green-100 text-sm md:text-base">
          Here's what's happening with your Impilo admin portal today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            onClick={() => navigate(stat.link)}
            className="group relative bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Animated background gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-900/5 to-green-800/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-900/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className={`relative p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    {stat.icon}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-gray-100 group-hover:bg-gradient-to-br group-hover:from-green-900 group-hover:to-green-800 transition-all duration-300">
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{stat.title}</h3>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold bg-gradient-to-br from-green-900 to-green-800 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                    {stat.value.toLocaleString()}
                  </p>
                  <span className="text-xs font-medium text-gray-400">items</span>
                </div>
              </div>
              
              {/* Bottom accent line */}
              <div className="mt-6 h-1 w-0 bg-gradient-to-r from-green-900 to-green-800 group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Quick Actions</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-green-900 to-green-800 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <button
            onClick={() => navigate('/admin/news/new')}
            className="group relative flex items-center gap-4 p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl hover:from-green-900 hover:to-green-800 border-2 border-gray-200 hover:border-green-900 transition-all duration-300 text-left overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1"
          >
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            </div>
            
            <div className="relative z-10 p-3 bg-gradient-to-br from-green-900 to-green-800 rounded-xl text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
              <Plus className="h-6 w-6" />
            </div>
            <div className="relative z-10 flex-1">
              <p className="font-bold text-gray-900 group-hover:text-white transition-colors duration-300 text-base">Create News Article</p>
              <p className="text-sm text-gray-600 group-hover:text-green-100 transition-colors duration-300 mt-1">Add a new news or update</p>
            </div>
            <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowRight className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </button>
          
          <button
            onClick={() => navigate('/admin/publications/new')}
            className="group relative flex items-center gap-4 p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl hover:from-green-900 hover:to-green-800 border-2 border-gray-200 hover:border-green-900 transition-all duration-300 text-left overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1"
          >
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            </div>
            
            <div className="relative z-10 p-3 bg-gradient-to-br from-green-900 to-green-800 rounded-xl text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="relative z-10 flex-1">
              <p className="font-bold text-gray-900 group-hover:text-white transition-colors duration-300 text-base">Create Publication</p>
              <p className="text-sm text-gray-600 group-hover:text-green-100 transition-colors duration-300 mt-1">Add a new document or paper</p>
            </div>
            <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowRight className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </button>
          
          <button
            onClick={() => navigate('/admin/submissions')}
            className="group relative flex items-center gap-4 p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl hover:from-green-900 hover:to-green-800 border-2 border-gray-200 hover:border-green-900 transition-all duration-300 text-left overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1"
          >
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            </div>
            
            <div className="relative z-10 p-3 bg-gradient-to-br from-green-900 to-green-800 rounded-xl text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
              <Users className="h-6 w-6" />
            </div>
            <div className="relative z-10 flex-1">
              <p className="font-bold text-gray-900 group-hover:text-white transition-colors duration-300 text-base">View Submissions</p>
              <p className="text-sm text-gray-600 group-hover:text-green-100 transition-colors duration-300 mt-1">Manage CoP applications</p>
            </div>
            <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowRight className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </button>
        </div>
      </div>

    </div>
  );
};

export default DashboardOverview;

