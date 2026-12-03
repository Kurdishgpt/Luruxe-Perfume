import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] bg-[#0B0B0D] text-[#F5F2EB] flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-[#141418] border border-white/10 p-8 text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A45C]">
              Luruxe Perfume
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#F5F2EB]">
              Something went wrong
            </h2>
            <p className="text-sm text-[#A59F94] leading-relaxed">
              Please try again. Your shopping bag and wishlist remain safely saved.
            </p>
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
