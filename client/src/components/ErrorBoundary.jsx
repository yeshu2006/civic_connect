import React from 'react';
import { FiAlertTriangle, FiRefreshCw, FiHome } from 'react-icons/fi';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('CivicConnect UI ErrorBoundary caught:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/dashboard';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '70vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
        >
          <div
            className="card"
            style={{
              maxWidth: 480,
              width: '100%',
              textAlign: 'center',
              padding: '36px 28px',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'var(--danger-bg)',
                border: '1px solid var(--danger-border)',
                color: 'var(--danger)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}
            >
              <FiAlertTriangle size={24} />
            </div>
            <h2 style={{ marginBottom: 8 }}>Something went wrong</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: 20 }}>
              An unexpected display error occurred. You can safely reload this page or return to the dashboard.
            </p>
            {this.state.error?.message && (
              <div
                style={{
                  fontSize: '12px',
                  fontFamily: 'monospace',
                  color: 'var(--danger-text)',
                  background: 'var(--danger-bg)',
                  border: '1px solid var(--danger-border)',
                  borderRadius: '6px',
                  padding: '8px 12px',
                  marginBottom: 20,
                  textAlign: 'left',
                  wordBreak: 'break-word'
                }}
              >
                {this.state.error.message}
              </div>
            )}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={this.handleReload} className="btn btn-primary btn-sm">
                <FiRefreshCw size={14} /> Reload Page
              </button>
              <button onClick={this.handleGoHome} className="btn btn-secondary btn-sm">
                <FiHome size={14} /> Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
