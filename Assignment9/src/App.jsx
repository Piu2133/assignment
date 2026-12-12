import React, { useState, useEffect } from 'react';
import { getBlogs, createBlog, updateBlog, deleteBlog } from './services/api';
import BlogForm from './components/BlogForm';

function App() {
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBlog, setEditingBlog] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getBlogs();
      setBlogs(response.data);
    } catch (err) {
      setError('Failed to fetch blogs. Make sure JSON Server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleSaveBlog = async (blogData) => {
    setError(null);
    try {
      if (editingBlog) {
        const response = await updateBlog(editingBlog.id, blogData);
        setBlogs(blogs.map((b) => (b.id === editingBlog.id ? response.data : b)));
        setEditingBlog(null);
      } else {
        const response = await createBlog(blogData);
        setBlogs([...blogs, response.data]);
      }
    } catch (err) {
      setError('Error saving the blog post. Please try again.');
    }
  };

  const handleDeleteBlog = async (id) => {
    setError(null);
    try {
      await deleteBlog(id);
      setBlogs(blogs.filter((b) => b.id !== id));
      if (selectedBlog?.id === id) setSelectedBlog(null);
    } catch (err) {
      setError('Error deleting the blog post.');
    }
  };

  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Blog Application</h1>

      {error && (
        <div style={{ background: '#ffdddd', color: '#a00', padding: '10px', marginBottom: '15px' }}>
          {error}
        </div>
      )}

      <BlogForm
        onSave={handleSaveBlog}
        editingBlog={editingBlog}
        onCancelEdit={() => setEditingBlog(null)}
      />

      <input
        type="text"
        placeholder="Search blogs by keyword..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '20px' }}
      />

      {selectedBlog && (
        <div style={{ border: '2px solid #333', padding: '15px', marginBottom: '20px', background: '#f9f9f9' }}>
          <button onClick={() => setSelectedBlog(null)} style={{ float: 'right' }}>Close</button>
          <h2>{selectedBlog.title}</h2>
          {selectedBlog.imageUrl && (
            <img src={selectedBlog.imageUrl} alt={selectedBlog.title} style={{ maxWidth: '100%', marginBottom: '10px' }} />
          )}
          {selectedBlog.videoUrl && (
            <video src={selectedBlog.videoUrl} controls style={{ maxWidth: '100%', marginBottom: '10px' }} />
          )}
          <p style={{ whiteSpace: 'pre-wrap' }}>{selectedBlog.content}</p>
        </div>
      )}

      {loading ? (
        <p>Loading blogs...</p>
      ) : filteredBlogs.length === 0 ? (
        <p>No blogs available.</p>
      ) : (
        filteredBlogs.map((blog) => (
          <div key={blog.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px' }}>
            <h3>{blog.title}</h3>
            <p>{blog.content.substring(0, 120)}...</p>
            <button onClick={() => setSelectedBlog(blog)}>View Blog</button>
            <button onClick={() => setEditingBlog(blog)} style={{ marginLeft: '8px' }}>Edit</button>
            <button onClick={() => handleDeleteBlog(blog.id)} style={{ marginLeft: '8px', color: 'red' }}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;