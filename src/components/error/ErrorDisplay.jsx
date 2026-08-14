import React from 'react';
import { UserX, AlertTriangle, WifiOff, Clock, RotateCcw, Home } from 'lucide-react';

export function ErrorDisplay({ error, onRetry, onGoHome, onSearchUser }) {
  if (!error) return null;

  const errorType = error.type || 'UNKNOWN';

  // 404 User Not Found
  if (errorType === 'USER_NOT_FOUND' || error.status === 404) {
    return (
      <div className="state-box">
        <div className="state-icon-wrap error">
          <UserX size={32} />
        </div>
        <h2 className="state-title">User Not Found</h2>
        <p className="state-desc">
          We couldn't find a GitHub profile matching that username. Please verify the spelling or
          try one of the suggested developers below.
        </p>

        <div className="quick-chips-wrap" style={{ marginBottom: '1.75rem' }}>
          {['torvalds', 'gaearon', 'shadcn', 'yyx990803'].map((u) => (
            <button
              key={u}
              type="button"
              className="quick-chip"
              onClick={() => onSearchUser(u)}
            >
              @{u}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button className="btn-secondary" onClick={onGoHome}>
            <Home size={16} />
            <span>Return Home</span>
          </button>
        </div>
      </div>
    );
  }

  // 403 Rate Limit Exceeded
  if (errorType === 'RATE_LIMIT' || error.status === 403) {
    const resetTime = error.rateLimitReset
      ? error.rateLimitReset.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : 'in a few minutes';

    return (
      <div className="state-box">
        <div className="state-icon-wrap error">
          <Clock size={32} />
        </div>
        <h2 className="state-title">GitHub API Rate Limit Reached</h2>
        <p className="state-desc">
          GitHub's public API limits unauthenticated requests to 60/hour. Your quota resets at{' '}
          <strong>{resetTime}</strong>.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={onRetry}>
            <RotateCcw size={16} />
            <span>Try Again</span>
          </button>
          <button className="btn-secondary" onClick={onGoHome}>
            <Home size={16} />
            <span>Return Home</span>
          </button>
        </div>
      </div>
    );
  }

  // Network Offline
  if (errorType === 'OFFLINE' || !navigator.onLine) {
    return (
      <div className="state-box">
        <div className="state-icon-wrap error">
          <WifiOff size={32} />
        </div>
        <h2 className="state-title">No Internet Connection</h2>
        <p className="state-desc">
          Please check your network connection and try again to load GitHub profile data.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={onRetry}>
            <RotateCcw size={16} />
            <span>Retry Connection</span>
          </button>
        </div>
      </div>
    );
  }

  // Generic Error
  return (
    <div className="state-box">
      <div className="state-icon-wrap error">
        <AlertTriangle size={32} />
      </div>
      <h2 className="state-title">Unable to Load Profile</h2>
      <p className="state-desc">
        {error.message || 'An unexpected error occurred while communicating with GitHub.'}
      </p>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={onRetry}>
          <RotateCcw size={16} />
          <span>Retry</span>
        </button>
        <button className="btn-secondary" onClick={onGoHome}>
          <Home size={16} />
          <span>Return Home</span>
        </button>
      </div>
    </div>
  );
}
