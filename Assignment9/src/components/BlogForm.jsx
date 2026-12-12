import React, { useState, useEffect } from 'react';

const BlogForm = ({ onSave, editingBlog, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [wordError, setWordError] = useState('');

  useEffect(() => {
    if (editingBlog) {
      setTitle(editingBlog.title);
      setContent(editingBlog.content);
      setImageUrl(editingBlog.imageUrl || '');
      setVideoUrl(editingBlog.videoUrl || '');
    } else {
      resetForm();
    }
  }, [editingBlog]);

  const resetForm = () => {
    setTitle('');
    setContent('');
    setImageUrl('');
    setVideoUrl('');
    setWordError('');
  };

  const getWordCount = (text) => {
    return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  };

  const handleContentChange = (e) => {
    const text = e.target.value;
    const words = getWordCount(text);

    if (words > 1000) {
      setWordError(`Word limit exceeded! (${words}/1000 words)`);
    } else {
      setWordError('');
    }
    setContent(text);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (getWordCount(content) > 1000) return;

    onSave({ title, content, imageUrl, videoUrl });
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc' }}>
      <h2>{editingBlog ? 'Edit Blog' : 'Add New Blog'}</h2>

      <div>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />
      </div>

      <div>
        <textarea
          rows="5"
          placeholder="Write blog content (Max 1000 words)..."
          value={content}
          onChange={handleContentChange}
          required
          style={{ width: '100%', marginBottom: '5px', padding: '8px' }}
        />
        <div style={{ fontSize: '12px', color: wordError ? 'red' : '#555', marginBottom: '10px' }}>
          Words: {getWordCount(content)} / 1000 {wordError && `- ${wordError}`}
        </div>
      </div>

      <div>
        <input
          type="url"
          placeholder="Image URL (optional)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />
      </div>

      <div>
        <input
          type="url"
          placeholder="Video URL (MP4 or Embed link, optional)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
        />
      </div>

      <button type="submit" disabled={!!wordError}>
        {editingBlog ? 'Update Blog' : 'Add Blog'}
      </button>
      {editingBlog && (
        <button type="button" onClick={onCancelEdit} style={{ marginLeft: '10px' }}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default BlogForm;