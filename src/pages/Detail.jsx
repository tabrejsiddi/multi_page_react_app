import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, AlertTriangle, RefreshCw } from 'lucide-react';
import { fetchPosts } from '../store/postsSlice';

const Detail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  // Select posts state
  const { items: posts, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    // If user lands directly on details page, load the posts first
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [dispatch, status]);

  // Convert id from string to number since post.id is a number
  const postId = parseInt(id, 10);
  const post = posts.find((p) => p.id === postId);

  // Loading state
  if (status === 'loading') {
    return (
      <div className="detail-container">
        <header className="app-header">
          <h1 className="logo">Social Media App</h1>
        </header>
        <div className="detail-skeleton">
          <div className="skeleton skeleton-title"></div>
          <div className="skeleton skeleton-detail-img"></div>
          <div className="skeleton-content">
            <div className="skeleton skeleton-text short"></div>
            <div className="skeleton skeleton-text medium"></div>
            <div className="skeleton skeleton-text long"></div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (status === 'failed') {
    return (
      <div className="error-container">
        <header className="app-header">
          <h1 className="logo">Social Media App</h1>
        </header>
        <div className="error-card">
          <AlertTriangle className="error-icon" size={48} />
          <h2>Failed to Load Post Details</h2>
          <p>{error || 'An unexpected error occurred while fetching details.'}</p>
          <button className="retry-btn" onClick={() => dispatch(fetchPosts())}>
            <RefreshCw size={18} />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  // Handle post not found (when posts loaded but id doesn't match any post)
  if (status === 'succeeded' && !post) {
    return (
      <div className="error-container">
        <header className="app-header">
          <h1 className="logo">Social Media App</h1>
        </header>
        <div className="error-card">
          <AlertTriangle className="error-icon" size={48} />
          <h2>Post Not Found</h2>
          <p>The post with ID {id} does not exist in our system.</p>
          <Link to="/" className="retry-btn">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <header className="app-header">
        <div className="header-wrapper">
          <h1 className="logo">Social Media App</h1>
          <Link to="/" className="back-link-nav">
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {post && (
        <div className="detail-content">
          <h2 className="detail-heading">Details Page For Post With ID {post.id}</h2>
          
          <div className="detail-view">
            <img
              src={`https://picsum.photos/300?random=${post.id}`}
              alt={post.title}
              className="detail-image"
            />
            
            <div className="detail-info">
              <div className="detail-item">
                <span className="info-label">User Id :</span>
                <span className="info-value">{post.userId}</span>
              </div>
              <div className="detail-item">
                <span className="info-label">Title :</span>
                <span className="info-value">{post.title}</span>
              </div>
              <div className="detail-item">
                <span className="info-label">Body :</span>
                <span className="info-value">{post.body}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
