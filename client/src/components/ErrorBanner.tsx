import React, { useEffect } from 'react';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';

interface ErrorBannerProps {
  message: string | null;
  onDismiss: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, onDismiss }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="bg-red-500/90 backdrop-blur-md border border-red-600 text-white px-4 py-3 rounded-lg shadow-2xl flex items-start gap-3 animate-fade-in-down">
        <FaExclamationTriangle className="text-xl mt-0.5 flex-shrink-0" />
        <p className="flex-grow font-medium text-sm">{message}</p>
        <button 
          onClick={onDismiss}
          className="p-1 hover:bg-white/20 rounded-full transition-colors flex-shrink-0"
        >
          <FaTimes />
        </button>
      </div>
    </div>
  );
};
