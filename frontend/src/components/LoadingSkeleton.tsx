import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="skeleton-container" id="loading-skeletons">
      {[1, 2, 3].map((i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-checkbox shimmer" />
          <div className="skeleton-content">
            <div className="skeleton-header-row">
              <div className="skeleton-title shimmer" />
              <div className="skeleton-badge shimmer" />
            </div>
            <div className="skeleton-line shimmer" />
            <div className="skeleton-line short shimmer" />
            <div className="skeleton-meta shimmer" />
          </div>
          <div className="skeleton-actions">
            <div className="skeleton-btn shimmer" />
            <div className="skeleton-btn shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
