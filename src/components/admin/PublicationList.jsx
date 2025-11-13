import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, FileText, Calendar, Edit, Trash2, Eye, EyeOff, ChevronLeft, ChevronRight, Download, Globe, Lock } from 'lucide-react';
import api from '../../services/api';

const PublicationList = () => {
  const navigate = useNavigate();
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [programmeFilter, setProgrammeFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('');
  const [publishedFilter, setPublishedFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, totalPages: 1 });

  const publicationTypes = [
    'policy_doc',
    'strategy_brief',
    'technical_spec',
    'white_paper',
    'slide_deck',
    'peer_reviewed'
  ];

  const getTypeLabel = (type) => {
    const labels = {
      policy_doc: 'Policy Document',
      strategy_brief: 'Strategy Brief',
      technical_spec: 'Technical Specification',
      white_paper: 'White Paper',
      slide_deck: 'Slide Deck',
      peer_reviewed: 'Peer-Reviewed Article'
    };
    return labels[type] || type;
  };

  const fetchPublications = async (page = 1, search = '', type = '', programme = '', year = null, visibility = null, published = null) => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getPublications(page, 50, search, type, programme, year, visibility, published);
      setPublications(data.publications);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message || 'Failed to fetch publications');
      setPublications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const year = yearFilter ? parseInt(yearFilter) : null;
    const visibility = visibilityFilter || null;
    const published = publishedFilter === '' ? null : publishedFilter === 'true';
    fetchPublications(currentPage, searchTerm, typeFilter, programmeFilter, year, visibility, published);
  }, [currentPage, typeFilter, programmeFilter, yearFilter, visibilityFilter, publishedFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    const year = yearFilter ? parseInt(yearFilter) : null;
    const visibility = visibilityFilter || null;
    const published = publishedFilter === '' ? null : publishedFilter === 'true';
    fetchPublications(1, searchTerm, typeFilter, programmeFilter, year, visibility, published);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this publication?')) {
      return;
    }

    try {
      await api.deletePublication(id);
      const year = yearFilter ? parseInt(yearFilter) : null;
      const visibility = visibilityFilter || null;
      const published = publishedFilter === '' ? null : publishedFilter === 'true';
      fetchPublications(currentPage, searchTerm, typeFilter, programmeFilter, year, visibility, published);
    } catch (err) {
      setError(err.message || 'Failed to delete publication');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Generate years for filter (last 10 years)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  if (loading && publications.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-green-900 border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Loading publications...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Publications</h2>
          <p className="text-sm text-gray-600 mt-1">Manage publications and documents</p>
        </div>
        <button
          onClick={() => navigate('/admin/publications/new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-900 to-green-800 text-white rounded-lg hover:from-green-800 hover:to-green-900 transition-all duration-200 font-semibold shadow-md hover:shadow-lg"
        >
          <Plus className="h-5 w-5" />
          Create New Publication
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <form onSubmit={handleSearch} className="md:col-span-2 lg:col-span-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search publications..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
              />
            </div>
          </form>
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
          >
            <option value="">All Types</option>
            {publicationTypes.map((type) => (
              <option key={type} value={type}>
                {getTypeLabel(type)}
              </option>
            ))}
          </select>
          <select
            value={yearFilter}
            onChange={(e) => {
              setYearFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={programmeFilter}
            onChange={(e) => {
              setProgrammeFilter(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Programme..."
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
          <select
            value={visibilityFilter}
            onChange={(e) => {
              setVisibilityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
          >
            <option value="">All Visibility</option>
            <option value="public">Public</option>
            <option value="mohcc_only">MoHCC Only</option>
          </select>
          <select
            value={publishedFilter}
            onChange={(e) => {
              setPublishedFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
          >
            <option value="">All Status</option>
            <option value="true">Published</option>
            <option value="false">Draft</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
          <div className="flex">
            <div className="ml-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Publications Cards Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {publications.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No publications found</p>
            <p className="text-sm text-gray-400 mt-2">Create your first publication to get started</p>
            <button
              onClick={() => navigate('/admin/publications/new')}
              className="mt-4 px-4 py-2 bg-gradient-to-r from-green-900 to-green-800 text-white rounded-lg hover:from-green-800 hover:to-green-900 transition-all shadow-md hover:shadow-lg font-medium"
            >
              Create Publication
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {publications.map((publication) => (
              <div
                key={publication.id}
                className="p-6 hover:bg-gray-50 transition-colors cursor-pointer group"
                onClick={() => navigate(`/admin/publications/${publication.id}/edit`)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-green-900/10 to-green-800/10 flex items-center justify-center flex-shrink-0 border border-green-900/20">
                    <FileText className="h-8 w-8 text-green-900" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                          {publication.title}
                        </h3>
                        {publication.authors && (
                          <p className="text-sm text-gray-600 mt-1">By {publication.authors}</p>
                        )}
                        {publication.abstract && (
                          <p className="text-sm text-gray-600 mt-2 line-clamp-2">{publication.abstract}</p>
                        )}
                        <div className="flex items-center gap-3 mt-3 flex-wrap">
                          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                            {getTypeLabel(publication.type)}
                          </span>
                          {publication.published ? (
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              Published
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700 flex items-center gap-1">
                              <EyeOff className="h-3 w-3" />
                              Draft
                            </span>
                          )}
                          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 flex items-center gap-1">
                            {publication.visibility === 'public' ? (
                              <>
                                <Globe className="h-3 w-3" />
                                Public
                              </>
                            ) : (
                              <>
                                <Lock className="h-3 w-3" />
                                MoHCC Only
                              </>
                            )}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(publication.date || publication.createdAt)}
                          </span>
                          {publication.programme && (
                            <span className="text-xs text-gray-500">Programme: {publication.programme}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {publication.fileUrl && (
                          <a
                            href={publication.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Download"
                          >
                            <Download className="h-4 w-4" />
                          </a>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/admin/publications/${publication.id}/edit`);
                          }}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(publication.id);
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-700">
            Showing <span className="font-semibold">{(currentPage - 1) * 50 + 1}</span> to{' '}
            <span className="font-semibold">{Math.min(currentPage * 50, pagination.total)}</span> of{' '}
            <span className="font-semibold">{pagination.total}</span> results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
              disabled={currentPage === pagination.totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicationList;

