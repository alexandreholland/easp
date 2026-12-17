import React from 'react';

interface TabletFrameProps {
  children: React.ReactNode;
}

export const TabletFrame: React.FC<TabletFrameProps> = ({ children }) => {
  return (
    <div className="min-h-full bg-surface-container-high/70 md:py-6 md:px-4 flex justify-center items-start">
      <div className="w-full md:max-w-[858px] md:bg-[#1E293B] md:p-3 md:rounded-[28px] md:shadow-2xl md:border md:border-slate-700">
        {/* Discreet Tablet top bezel bar on desktop */}
        <div className="hidden md:flex items-center justify-center gap-2 pb-2 text-[11px] text-slate-400">
          <span className="w-2 h-2 rounded-full bg-slate-600" />
          <span className="font-label tracking-wide">TJMS Mobile • Modo Tablet Retrato (834px) • Offline Criptografado</span>
        </div>
        <div className="w-full max-w-[834px] mx-auto bg-surface md:rounded-[18px] overflow-hidden md:border md:border-slate-600/40 shadow-inner min-h-[calc(100vh-42px)] md:min-h-[880px] relative flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
};
