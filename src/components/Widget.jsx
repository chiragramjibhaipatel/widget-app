import React, { useState, useEffect } from 'react';
import './Widget.css';

function Widget({ apiEndpoint = 'https://www.something.com/api/features' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(apiEndpoint);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (!data && !loading) {
      fetchData();
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleRefresh = () => {
    fetchData();
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        className="widget-float-button"
        onClick={handleOpen}
        aria-label="Open widget"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="widget-modal-overlay" onClick={handleClose}>
          <div className="widget-modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="widget-modal-header">
              <h2>Feature Requests</h2>
              <button
                className="widget-modal-close"
                onClick={handleClose}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="widget-modal-body">
              {loading && (
                <div className="widget-loading">
                  <div className="widget-spinner"></div>
                  <p>Loading data...</p>
                </div>
              )}

              {error && !loading && (
                <div className="widget-error">
                  <p>Error: {error}</p>
                  <button className="widget-retry-button" onClick={fetchData}>
                    Retry
                  </button>
                </div>
              )}

              {data && !loading && !error && (
                <div className="widget-data">
                  {Array.isArray(data) ? (
                    <ul className="widget-feature-list">
                      {data.map((item, index) => (
                        <li key={item.id || index} className="widget-feature-item">
                          <strong>{item.title || item.name || `Item ${index + 1}`}</strong>
                          {item.body && <p>{item.body}</p>}
                          {item.description && <p>{item.description}</p>}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="widget-json-data">
                      <pre>{JSON.stringify(data, null, 2)}</pre>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {data && !loading && (
              <div className="widget-modal-footer">
                <button className="widget-refresh-button" onClick={handleRefresh}>
                  Refresh Data
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Widget;
