import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = window.location.pathname;
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="state-box" style={{ marginTop: '4rem' }}>
          <div className="state-icon-wrap error">
            <AlertTriangle size={32} />
          </div>
          <h2 className="state-title">Something went wrong</h2>
          <p className="state-desc">
            An unexpected error occurred while rendering this view. You can reload the application
            or return to the home screen.
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => window.location.reload()}>
              <RefreshCw size={16} />
              Reload Page
            </button>
            <button className="btn-secondary" onClick={this.handleReset}>
              <Home size={16} />
              Return Home
            </button>
          </div>

          {process.env.NODE_ENV !== 'production' && this.state.error && (
            <details
              style={{
                marginTop: '1.5rem',
                textAlign: 'left',
                padding: '1rem',
                background: 'var(--surface-subtle)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent-issue)',
                overflowX: 'auto',
              }}
            >
              <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>
                Technical Error Details
              </summary>
              <pre>{this.state.error.toString()}</pre>
            </details>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
