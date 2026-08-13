import React, { Component, ErrorInfo, useEffect, useState } from 'react';
import { MessageSquare, RefreshCw, MessageCircle } from 'lucide-react';

declare global {
  interface Window {
    disqus_config?: any;
    DISQUS?: any;
  }
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class DisqusErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('Caught error in Disqus forum:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center py-8 px-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC]">
          <MessageCircle className="w-8 h-8 text-[#D4A373] mx-auto mb-2" />
          <p className="text-sm text-[#4A443F] font-serif font-light">
            Discussion forum is currently unavailable.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="mt-3 px-4 py-2 bg-[#8B9474] text-white rounded-full text-xs font-bold hover:bg-[#727B5C] transition-colors"
          >
            Retry Loading
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const DisqusForumContent: React.FC = () => {
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    // 1. Configure Disqus page canonical URL and identifier
    window.disqus_config = function (this: any) {
      this.page.url = window.location.href;
      this.page.identifier = 'canopy_and_bean_discussion';
    };

    // Global window error listener to prevent cross-origin script errors from bubbling up
    const handleWindowError = (event: ErrorEvent) => {
      if (
        event.message === 'Script error.' ||
        (event.filename && event.filename.includes('disqus'))
      ) {
        // Prevent default browser unhandled error popup for cross-origin script errors
        console.warn('Handled cross-origin script event safely from Disqus');
      }
    };

    window.addEventListener('error', handleWindowError);

    // 2. Embed Disqus Thread script safely
    const embedScriptId = 'disqus-embed-script';
    let embedScript = document.getElementById(embedScriptId) as HTMLScriptElement | null;

    if (!embedScript) {
      embedScript = document.createElement('script');
      embedScript.id = embedScriptId;
      embedScript.src = 'https://trioptikmal.disqus.com/embed.js';
      embedScript.setAttribute('data-timestamp', (+new Date()).toString());
      embedScript.async = true;
      embedScript.onerror = () => {
        console.warn('Disqus embed script failed to load');
        setScriptFailed(true);
      };
      (document.head || document.body).appendChild(embedScript);
    } else if (window.DISQUS) {
      try {
        window.DISQUS.reset({
          reload: true,
          config: window.disqus_config,
        });
      } catch (err) {
        console.warn('Error resetting Disqus:', err);
      }
    }

    // 3. Include Disqus comment counts script safely
    const countScriptId = 'dsq-count-scr';
    let countScript = document.getElementById(countScriptId) as HTMLScriptElement | null;

    if (!countScript) {
      countScript = document.createElement('script');
      countScript.id = countScriptId;
      countScript.src = 'https://trioptikmal.disqus.com/count.js';
      countScript.async = true;
      countScript.onerror = () => {
        console.warn('Disqus count script failed to load');
      };
      (document.head || document.body).appendChild(countScript);
    }

    return () => {
      window.removeEventListener('error', handleWindowError);
    };
  }, []);

  return (
    <section id="community-forum" className="px-4 sm:px-8 py-12 md:py-16 border-t border-[#E6E2DC] max-w-4xl mx-auto w-full">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-[#D4A373]/15 text-[#D4A373] px-3.5 py-1.5 rounded-full text-xs font-label-caps uppercase tracking-widest font-bold mb-3">
          <MessageSquare className="w-4 h-4" />
          <span>Community Forum</span>
        </div>
        <h2 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light">
          Join the Coffee Discussion
        </h2>
        <p className="font-body-md text-sm sm:text-base text-[#4A443F]/80 mt-2 max-w-md mx-auto leading-relaxed">
          Share your brewing tips, ask questions about our single-origin roasts, or leave a review for the community.
        </p>
      </div>

      {/* Main Disqus Embed Wrapper */}
      <div className="bg-white p-6 sm:p-8 rounded-[24px] border border-[#E6E2DC] shadow-sm min-h-[280px]">
        {scriptFailed ? (
          <div className="text-center py-8 text-sm text-[#4A443F]/80">
            <p className="font-serif font-light text-base mb-2">Unable to connect to Disqus comments.</p>
            <p className="text-xs text-[#4A443F]/60 max-w-sm mx-auto mb-4">
              This can occur if ad blockers or privacy settings are active, or if the forum is loading in a sandboxed iframe.
            </p>
            <button
              onClick={() => {
                setScriptFailed(false);
                window.location.reload();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#8B9474] text-white rounded-full text-xs font-bold hover:bg-[#727B5C] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reload Discussion
            </button>
          </div>
        ) : (
          <>
            {/* Exact disqus_thread div requested */}
            <div id="disqus_thread"></div>
            <noscript>
              Please enable JavaScript to view the{' '}
              <a href="https://disqus.com/?ref_noscript" rel="nofollow">
                comments powered by Disqus.
              </a>
            </noscript>
          </>
        )}
      </div>
    </section>
  );
};

export const DisqusForum: React.FC = () => (
  <DisqusErrorBoundary>
    <DisqusForumContent />
  </DisqusErrorBoundary>
);

