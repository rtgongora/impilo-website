import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Save, Eye, EyeOff, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import ImageDropZone from './ImageDropZone';

const NewsEditor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Release');
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [published, setPublished] = useState(false);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Release', 'Feature', 'Update', 'Announcement', 'Milestone', 'Documentation'];

  useEffect(() => {
    if (isEditing) {
      fetchNewsItem();
    }
  }, [id]);

  const fetchNewsItem = async () => {
    try {
      setLoading(true);
      const item = await api.getNewsItem(parseInt(id));
      setTitle(item.title);
      setSummary(item.summary);
      setContent(item.content);
      setCategory(item.category);
      setImageUrl(item.imageUrl || '');
      setImageAlt(item.imageAlt || '');
      setPublished(item.published);
    } catch (err) {
      setError(err.message || 'Failed to load news item');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (publish = false) => {
    if (!title.trim() || !summary.trim() || !content.trim()) {
      setError('Title, summary, and content are required');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const newsData = {
        title: title.trim(),
        summary: summary.trim(),
        content: content,
        category,
        imageUrl: imageUrl.trim() || null,
        imageAlt: imageAlt.trim() || null,
        published: publish || published,
      };

      if (isEditing) {
        await api.updateNews(parseInt(id), newsData);
      } else {
        await api.createNews(newsData);
      }

      navigate('/admin/news');
    } catch (err) {
      setError(err.message || 'Failed to save news');
    } finally {
      setSaving(false);
    }
  };

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['blockquote', 'code-block'],
      ['link'],
      ['clean']
    ],
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-green-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white -m-4 sm:-m-6 lg:-m-8">
      {/* Medium-style Header */}
      <div className="border-b border-gray-200 sticky top-16 z-10 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/admin/news')}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleSave(false)}
                disabled={saving}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Draft'
                )}
              </button>
              <button
                onClick={() => handleSave(true)}
                disabled={saving}
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-900 to-green-800 rounded-lg hover:from-green-800 hover:to-green-900 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {published ? (
                  <>
                    <Eye className="h-4 w-4" />
                    Update
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    Publish
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            {error}
          </div>
        )}

        {/* Title Input - Medium Style */}
        <div className="mb-8">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full text-4xl font-bold text-gray-900 placeholder-gray-400 border-none outline-none focus:outline-none"
            style={{ fontFamily: 'Georgia, serif' }}
          />
        </div>

        {/* Summary Input */}
        <div className="mb-6">
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Summary (brief description)"
            className="w-full text-lg text-gray-600 placeholder-gray-400 border-none outline-none focus:outline-none"
          />
        </div>

        {/* Image Drop Zone */}
        <div className="mb-6">
          <ImageDropZone
            onImageUploaded={(url) => setImageUrl(url)}
            currentImageUrl={imageUrl}
            folder="news"
          />
          <div className="mt-3">
            <input
              type="text"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              placeholder="Image Alt Text (for accessibility)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
            />
          </div>
        </div>

        {/* Category and Status */}
        <div className="mb-6 flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700 flex items-center gap-1">
                {published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                Published
              </span>
            </label>
          </div>
        </div>

        {/* Rich Text Editor */}
        <div className="mb-8 admin-news-editor">
          <ReactQuill
            theme="snow"
            value={content}
            onChange={setContent}
            modules={quillModules}
            placeholder="Start writing..."
            className="bg-white"
            style={{
              minHeight: '400px',
            }}
          />
        </div>

        {/* Preview Section */}
        {imageUrl && (
          <div className="mb-8">
            <img
              src={imageUrl}
              alt={imageAlt || title}
              className="w-full h-64 object-cover rounded-lg"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsEditor;

