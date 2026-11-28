import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8 text-center bg-[#F8F3E9] text-[#404B2C]">
          <div className="max-w-md space-y-4">
            <h2 className="text-2xl font-serif">Something went wrong</h2>
            <p className="text-sm opacity-75">
              Please refresh the page to continue the WEGOD Silk Journey.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#404B2C] text-[#EDDEC2] text-xs uppercase tracking-widest"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}