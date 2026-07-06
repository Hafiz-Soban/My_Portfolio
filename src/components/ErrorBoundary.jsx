import React, { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-theme-bg text-theme-text p-6 text-center">
          <h2 className="text-3xl font-bold text-brand-error mb-4">Oops! Something went wrong</h2>
          <p className="text-theme-muted mb-6 max-w-md">
            An unexpected application error has occurred. Please reload the page or click below to return home.
          </p>
          <button 
            onClick={() => {
              this.setState({ hasError: false });
              window.location.href = '/';
            }} 
            className="px-6 py-3 bg-brand-primary text-white rounded-full font-semibold shadow-lg hover:opacity-90 transition-opacity"
          >
            Return to Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
