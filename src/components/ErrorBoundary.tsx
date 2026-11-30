import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi kesalahan pada aplikasi.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0d1117] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white dark:bg-[#161b22] border-2 border-gray-950 dark:border-[#3d444d] rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <span className="inline-block font-mono text-xs font-black uppercase bg-[#FF4D8D] text-white px-2.5 py-1 border border-gray-950">
              RUNTIME // ERROR
            </span>
            <h2 className="font-oswald text-3xl font-bold uppercase text-gray-950 dark:text-[#e6edf3]">
              Something went wrong
            </h2>
            <p className="font-mono text-xs text-gray-700 dark:text-[#c9d1d9] break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="ax-btn"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
