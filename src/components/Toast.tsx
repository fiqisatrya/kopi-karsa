import React from 'react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-24 inset-x-margin z-50 pointer-events-none flex justify-center animate-in slide-in-from-bottom duration-300">
      <div className="max-w-sm w-full bg-[#110604] text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center justify-between gap-3 border border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="material-symbols-outlined text-secondary-fixed text-[18px] shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <span className="text-xs font-semibold truncate leading-tight">{message}</span>
        </div>
        <span className="material-symbols-outlined text-secondary-fixed text-[18px] shrink-0">
          local_cafe
        </span>
      </div>
    </div>
  );
};
