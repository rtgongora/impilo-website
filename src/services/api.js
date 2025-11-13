const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

// Helper function to get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to set auth token
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('authToken', token);
  } else {
    localStorage.removeItem('authToken');
  }
};

// Helper function to get headers with auth token
const getHeaders = (includeAuth = false) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// API service functions
export const api = {
  // Submit CoP application
  submitApplication: async (formData) => {
    const response = await fetch(`${API_BASE_URL}/api/submissions`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to submit application');
    }

    return response.json();
  },

  // Auth endpoints
  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }

    const data = await response.json();
    if (data.token) {
      setAuthToken(data.token);
    }
    return data;
  },

  register: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Registration failed');
    }

    return response.json();
  },

  verifyToken: async () => {
    const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Token verification failed');
    }

    return response.json();
  },

  // Submissions endpoints (protected)
  getSubmissions: async (page = 1, limit = 50, search = '') => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (search) {
      params.append('search', search);
    }

    const response = await fetch(`${API_BASE_URL}/api/submissions?${params}`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch submissions');
    }

    return response.json();
  },

  getSubmission: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/submissions/${id}`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch submission');
    }

    return response.json();
  },

  // Admin endpoints (protected)
  getWhitelist: async () => {
    const response = await fetch(`${API_BASE_URL}/api/admin/whitelist`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch whitelist');
    }

    return response.json();
  },

  addToWhitelist: async (email) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/whitelist`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to add email to whitelist');
    }

    return response.json();
  },

  removeFromWhitelist: async (email) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/whitelist/${encodeURIComponent(email)}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to remove email from whitelist');
    }

    return response.json();
  },

  // News endpoints (admin)
  getNews: async (page = 1, limit = 50, search = '', category = '', published = null) => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    if (published !== null) params.append('published', published.toString());

    const response = await fetch(`${API_BASE_URL}/api/news/admin/all?${params}`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch news');
    }

    return response.json();
  },

  getNewsItem: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/news/admin/${id}`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch news item');
    }

    return response.json();
  },

  createNews: async (newsData) => {
    const response = await fetch(`${API_BASE_URL}/api/news/admin`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(newsData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create news');
    }

    return response.json();
  },

  updateNews: async (id, newsData) => {
    const response = await fetch(`${API_BASE_URL}/api/news/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(newsData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update news');
    }

    return response.json();
  },

  deleteNews: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/news/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete news');
    }

    return response.json();
  },

  // Publications endpoints (admin)
  getPublications: async (page = 1, limit = 50, search = '', type = '', programme = '', year = null, visibility = null, published = null) => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    
    if (search) params.append('search', search);
    if (type) params.append('type', type);
    if (programme) params.append('programme', programme);
    if (year) params.append('year', year.toString());
    if (visibility) params.append('visibility', visibility);
    if (published !== null) params.append('published', published.toString());

    const response = await fetch(`${API_BASE_URL}/api/publications/admin/all?${params}`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch publications');
    }

    return response.json();
  },

  getPublication: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/publications/admin/${id}`, {
      method: 'GET',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch publication');
    }

    return response.json();
  },

  createPublication: async (publicationData) => {
    const response = await fetch(`${API_BASE_URL}/api/publications/admin`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(publicationData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create publication');
    }

    return response.json();
  },

  updatePublication: async (id, publicationData) => {
    const response = await fetch(`${API_BASE_URL}/api/publications/admin/${id}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(publicationData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update publication');
    }

    return response.json();
  },

  deletePublication: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/publications/admin/${id}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete publication');
    }

    return response.json();
  },

  // Upload endpoints
  uploadImage: async (formData) => {
    const token = getAuthToken();
    const headers = {};
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    // Don't set Content-Type for FormData, browser will set it with boundary

    const response = await fetch(`${API_BASE_URL}/api/upload/image`, {
      method: 'POST',
      headers: headers,
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload image');
    }

    return response.json();
  },
};

export default api;

