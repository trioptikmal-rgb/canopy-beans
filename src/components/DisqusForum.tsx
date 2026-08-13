import React, { useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

declare global {
  interface Window {
    disqus_config?: any;
    DISQUS?: any;
  }
}

export const DisqusForum: React.FC = () => {
  useEffect(() => {
    // 1. Configure Disqus page canonical URL and identifier
    window.disqus_config = function (this: any) {
      this.page.url = window.location.origin + window.location.pathname;
      this.page.identifier = 'canopy_and_bean_discussion';
    };

    // 2. Embed Disqus Thread script (https://trioptikmal.disqus.com/embed.js)
    const embedScriptId = 'disqus-embed-script';
    let embedScript = document.getElementById(embedScriptId) as HTMLScriptElement | null;

    if (!embedScript) {
      embedScript = document.createElement('script');
      embedScript.id = embedScriptId;
      embedScript.src = 'https://trioptikmal.disqus.com/embed.js';
      embedScript.setAttribute('data-timestamp', (+new Date()).toString());
      (document.head || document.body).appendChild(embedScript);
    } else if (window.DISQUS) {
      try {
        window.DISQUS.reset({
          reload: true,
          config: window.disqus_config,
        });
      } catch (err) {
        console.error('Error resetting Disqus:', err);
      }
    }

    // 3. Include Disqus comment counts script (//trioptikmal.disqus.com/count.js)
    const countScriptId = 'dsq-count-scr';
    let countScript = document.getElementById(countScriptId) as HTMLScriptElement | null;

    if (!countScript) {
      countScript = document.createElement('script');
      countScript.id = countScriptId;
      countScript.src = '//trioptikmal.disqus.com/count.js';
      countScript.async = true;
      (document.head || document.body).appendChild(countScript);
    }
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
        {/* Exact disqus_thread div requested */}
        <div id="disqus_thread"></div>
        <noscript>
          Please enable JavaScript to view the{' '}
          <a href="https://disqus.com/?ref_noscript" rel="nofollow">
            comments powered by Disqus.
          </a>
        </noscript>
      </div>
    </section>
  );
};
