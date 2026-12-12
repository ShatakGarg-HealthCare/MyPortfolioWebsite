import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F8F6] dark:bg-[#121417] px-6 py-16">
          <div className="max-w-lg w-full border border-[#202124]/15 dark:border-[#F1F2F0]/15 bg-white dark:bg-[#1A1D21] p-8 rounded-lg">
            <p className="text-xs font-mono tracking-wide text-[#5F6368] dark:text-[#9BA1A8] mb-2">
              Application Recovery
            </p>
            <h1 className="text-2xl font-bold text-[#202124] dark:text-[#F1F2F0] mb-3">
              Something interrupted this view
            </h1>
            <p className="text-sm text-[#5F6368] dark:text-[#9BA1A8] leading-relaxed mb-6 break-words">
              {this.state.message}
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="px-5 py-2.5 text-sm font-medium bg-[#243B53] text-[#F8F8F6] rounded-md hover:bg-[#1B2D40] transition-colors"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 text-sm font-medium border border-[#202124]/20 dark:border-[#F1F2F0]/20 text-[#202124] dark:text-[#F1F2F0] rounded-md hover:bg-[#202124]/5 dark:hover:bg-[#F1F2F0]/5 transition-colors"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
