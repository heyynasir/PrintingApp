import React from 'react';
import { Sparkles, RefreshCw, AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[Creative Printing Studio - ErrorBoundary caught error]:', error, errorInfo);
    this.setState({ errorStack: error?.stack, componentStack: errorInfo?.componentStack });
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080B11] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#0E1422] border border-amber-500/30 rounded-3xl p-8 text-center shadow-2xl space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-[#E5A93C]">
              <AlertTriangle className="w-7 h-7" />
            </div>
            
            <h2 className="text-xl font-bold font-luxury text-white">
              Studio Display Refreshed
            </h2>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Creative Printing Studio encountered a display rendering notice. Click below to reload the studio with clean cache.
            </p>

            <button
              onClick={this.handleReload}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 hover:brightness-110 cursor-pointer transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Creative Studio</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
