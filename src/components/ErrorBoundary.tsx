import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

const CHUNK_RELOAD_KEY = 'box_city_chunk_reload_once';

function isChunkLoadError(error: Error): boolean {
  const msg = (error?.message || '').toLowerCase();
  return (
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('importing a module script failed') ||
    msg.includes('loading chunk')
  );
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
      message: error.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    if (isChunkLoadError(error)) {
      try {
        if (!sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
          sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
          window.location.reload();
          return;
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] w-full bg-[#0b0d14] text-slate-100 flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-[#121624] border border-red-500/50 rounded-xl p-6 text-center shadow-2xl">
            <h1 className="font-pixel text-base text-red-400 mb-3">
              SOMETHING WENT WRONG
            </h1>
            <p className="font-arcade text-sm text-slate-300 mb-5 break-words">
              {this.state.message}
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="w-full min-h-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-pixel text-xs cursor-pointer"
              >
                TRY AGAIN
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    sessionStorage.removeItem(CHUNK_RELOAD_KEY);
                  } catch {
                    // ignore
                  }
                  window.location.reload();
                }}
                className="w-full min-h-[44px] rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-pixel text-xs cursor-pointer"
              >
                RELOAD BOX CITY
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
