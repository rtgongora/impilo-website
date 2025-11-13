import { useState, useRef, useCallback } from 'react';
import { Upload, X, Image as ImageIcon, Loader2, Check } from 'lucide-react';
import api from '../../services/api';

const ImageDropZone = ({ onImageUploaded, currentImageUrl = '', folder = 'news' }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState(currentImageUrl);
  const [preview, setPreview] = useState(currentImageUrl);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFile = useCallback(async (file) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setError('');
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const result = await api.uploadImage(formData);
      
      setUploadedUrl(result.url);
      setPreview(result.url);
      
      if (onImageUploaded) {
        onImageUploaded(result.url);
      }
    } catch (err) {
      setError(err.message || 'Failed to upload image');
      setPreview('');
    } finally {
      setIsUploading(false);
    }
  }, [folder, onImageUploaded]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleFileInput = useCallback((e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const handleRemove = useCallback((e) => {
    e.stopPropagation();
    setUploadedUrl('');
    setPreview('');
    if (onImageUploaded) {
      onImageUploaded('');
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onImageUploaded]);

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Cover Image
      </label>

      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
          transition-all duration-200
          ${isDragging 
            ? 'border-green-500 bg-green-50' 
            : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
          }
          ${isUploading ? 'pointer-events-none opacity-75' : ''}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
          disabled={isUploading}
        />

        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Preview"
              className="max-h-64 mx-auto rounded-lg object-cover"
            />
            <button
              onClick={handleRemove}
              className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
            {uploadedUrl && (
              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-green-600">
                <Check className="h-4 w-4" />
                <span>Image uploaded successfully</span>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {isUploading ? (
              <>
                <Loader2 className="h-12 w-12 text-green-600 mx-auto animate-spin" />
                <p className="text-sm font-medium text-gray-700">Uploading image...</p>
              </>
            ) : (
              <>
                <div className="flex justify-center">
                  <div className="p-4 bg-green-100 rounded-full">
                    <ImageIcon className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Drag and drop an image here, or click to select
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <Upload className="h-4 w-4" />
                  <span>Click to browse</span>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Image URL Display (if uploaded) */}
      {uploadedUrl && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-xs text-gray-600 mb-1">Image URL:</p>
          <p className="text-xs text-green-700 break-all">{uploadedUrl}</p>
        </div>
      )}
    </div>
  );
};

export default ImageDropZone;

