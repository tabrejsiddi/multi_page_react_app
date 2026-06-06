import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { fetchPosts } from '../store/postsSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { items: posts, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    // Only fetch posts if we haven't fetched them yet or if status is idle
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [dispatch, status]);

  // Truncation helpers
  const truncateTitle = (title) => {
    if (!title) return '';
    const limit = 20;
    return title.length > limit ? title.substring(0, limit) + '...' : title;
  };

  const truncateBody = (body) => {
    if (!body) return '';
    const limit = 85;
    return body.length > limit ? body.substring(0, limit) + '...' : body;
  };

  // Render skeleton loaders for cards during loading state
  if (status === 'loading') {
    return (
      <div className="home-container">
        <header className="app-header">
          <h1 className="logo">Social Media App</h1>
        </header>
        <div className="posts-grid">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="post-card skeleton-card">
              <div className="skeleton skeleton-img"></div>
              <div className="skeleton-content">
                <div className="skeleton skeleton-text short"></div>
                <div className="skeleton skeleton-text medium"></div>
                <div className="skeleton skeleton-text long"></div>
                <div className="skeleton skeleton-text short"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render error screen if API request failed
  if (status === 'failed') {
    return (
      <div className="error-container">
        <header className="app-header">
          <h1 className="logo">Social Media App</h1>
        </header>
        <div className="error-card">
          <AlertTriangle className="error-icon" size={48} />
          <h2>Failed to Load Posts</h2>
          <p>{error || 'An unexpected error occurred while fetching posts from the server.'}</p>
          <button className="retry-btn" onClick={() => dispatch(fetchPosts())}>
            <RefreshCw size={18} />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <header className="app-header">
        <h1 className="logo">Social Media App</h1>
      </header>

      <div className="posts-grid">
        {posts.map((post) => {
          const isTruncated = post.body && post.body.length > 85;
          return (
            <Link key={post.id} to={`/item/${post.id}`} className="card-link">
              <div className="post-card">
                <img
                  src={`https://picsum.photos/200?random=${post.id}`}
                  alt={post.title}
                  className="post-image"
                  loading="lazy"
                />
                <div className="post-details">
                  <div className="detail-row">
                    <span className="detail-label">User ID:</span>
                    <span className="detail-value">{post.userId}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Title :</span>
                    <span className="detail-value">{truncateTitle(post.title)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Body :</span>
                    <span className="detail-value">{truncateBody(post.body)}</span>
                  </div>
                  {isTruncated && (
                    <span className="read-more">Read More...</span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
