import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '3rem', textAlign: 'center', marginTop: '10vh' }}>
          <h2 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>Something went wrong.</h2>
          <p style={{ color: 'var(--text-muted)' }}>The application encountered an unexpected error.</p>
          <button 
            onClick={() => window.location.href = '/'} 
            className="btn btn-primary" 
            style={{ marginTop: '2rem' }}
          >
            Return to Home
          </button>
          <details style={{ marginTop: '2rem', textAlign: 'left', background: '#f8d7da', padding: '1rem', borderRadius: '8px', color: '#721c24' }}>
            <summary>Error Details</summary>
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem', marginTop: '1rem' }}>
              {this.state.error && this.state.error.toString()}
              <br />
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </pre>
          </details>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
