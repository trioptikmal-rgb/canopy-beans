import React from 'react';
import { X, Info } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, title, content }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A443F]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FDFCF8] w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden border border-[#E6E2DC] p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4A443F]/60 hover:text-[#4A443F] p-1.5 rounded-full hover:bg-[#E6E2DC] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-[#D4A373] mb-2">
          <Info className="w-5 h-5" />
          <span className="text-xs font-label-caps uppercase tracking-widest font-bold">
            Information
          </span>
        </div>

        <h3 className="font-headline-md text-2xl text-[#4A443F] font-serif font-light">
          {title}
        </h3>

        <div className="mt-4 p-4 bg-[#F5F2ED] rounded-[20px] border border-[#E6E2DC] text-sm text-[#4A443F]/80 leading-relaxed">
          {content}
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="bg-[#8B9474] text-white px-6 py-2.5 rounded-full font-label-caps text-xs uppercase tracking-widest font-bold hover:bg-[#727B5C] transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
