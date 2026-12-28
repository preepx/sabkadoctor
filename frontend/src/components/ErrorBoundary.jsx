import React from 'react';
import { AlertTriangle, RotateCw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('[UI ErrorBoundary]', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EAF3FC] flex items-center justify-center p-4 font-inter">
          <div className="max-w-md w-full bg-white rounded-[20px] shadow-xl border border-[#DCE6F2] p-6 sm:p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-[20px] font-bold text-[#0F172A] mt-4">
              Something went wrong
            </h1>
            <p className="text-[13px] text-[#64748B] mt-1.5 leading-relaxed">
              {this.state.errorMessage}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2.5 rounded-full bg-[linear-gradient(90deg,#0061CD_0%,#34A4F6_100%)] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-sm hover:brightness-105"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Reload page</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-[#0F172A] text-[13px] font-semibold hover:bg-slate-50"
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
