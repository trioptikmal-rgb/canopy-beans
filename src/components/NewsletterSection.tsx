import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

interface NewsletterSectionProps {
  onSubscribeSuccess: (email: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onSubscribeSuccess }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    onSubscribeSuccess(email);
  };

  return (
    <section className="px-4 sm:px-8 py-12 md:py-16 flex flex-col items-center text-center border-t border-[#E6E2DC] max-w-4xl mx-auto">
      <div className="bg-[#D4A373]/15 p-3 rounded-full text-[#D4A373] mb-4">
        <Mail className="w-6 h-6" />
      </div>

      <h2 className="font-headline-md text-2xl sm:text-3xl text-[#4A443F] font-serif font-light mb-3">
        Join the Mailing List
      </h2>
      
      <p className="font-body-md text-sm sm:text-base text-[#4A443F]/80 mb-8 max-w-md leading-relaxed">
        Get updates on rare micro-lot coffee releases, brewing tips, and exclusive Singapore cafe events.
      </p>

      {subscribed ? (
        <div className="bg-[#EBF0E6] text-[#8B9474] border border-[#E6E2DC] rounded-full p-4 px-8 flex items-center gap-3 animate-fade-in shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-[#D4A373] shrink-0" />
          <span className="font-semibold text-sm">
            Thank you! You're subscribed to Canopy &amp; Bean releases.
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row w-full max-w-md gap-2.5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="flex-1 bg-white border border-[#E6E2DC] rounded-full px-5 py-3 font-body-md text-sm text-[#4A443F] placeholder-[#4A443F]/50 focus:outline-none focus:border-[#8B9474] focus:ring-1 focus:ring-[#8B9474] transition-colors"
          />
          <button
            type="submit"
            className="bg-[#8B9474] text-white font-label-caps text-xs px-8 py-3.5 rounded-full transition-all hover:bg-[#727B5C] active:scale-95 uppercase tracking-widest font-bold shadow-sm whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
};
