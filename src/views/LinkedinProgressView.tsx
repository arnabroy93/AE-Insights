import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Share2, Maximize2, Minimize2, RefreshCw } from 'lucide-react';

const EMBED_URL = '/linkedin-progress-embed/?mode=viewer&report=rep_latest';

export const LinkedinProgressView: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-[#008C95] flex items-center justify-center shrink-0 border border-teal-100">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Linkedln Progress</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Live LinkedIn Engagement &amp; Advancement Portal (LEAP) viewer report and student progression tracking
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-center">
            <button
              onClick={() => setIframeKey((prev) => prev + 1)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors shadow-2xs cursor-pointer"
              title="Reload Linkedln Progress View"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reload</span>
            </button>
            <button
              onClick={() => setIsFullscreen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#008C95] text-white hover:bg-[#00747C] text-xs font-bold transition-colors shadow-2xs cursor-pointer"
              title="Expand to Fullscreen View"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Expand View</span>
            </button>
          </div>
        </div>

        <iframe
          key={iframeKey}
          src={EMBED_URL}
          width="100%"
          height="780px"
          title="Linkedln Progress Dashboard"
          className="w-full h-[780px] border border-slate-200/80 rounded-xl shadow-xs bg-white"
        />
      </div>

      {isFullscreen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[9999] bg-slate-950/90 backdrop-blur-xs flex flex-col p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between bg-slate-900 text-white px-5 py-3.5 rounded-t-2xl border border-slate-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center border border-teal-400/30">
                  <Share2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-base">Linkedln Progress — Fullscreen View</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIframeKey((prev) => prev + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors cursor-pointer border border-slate-700"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reload</span>
                </button>
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Exit Fullscreen</span>
                </button>
              </div>
            </div>
            <div className="flex-1 bg-white rounded-b-2xl overflow-hidden border-x border-b border-slate-200">
              <iframe
                key={`fullscreen-${iframeKey}`}
                src={EMBED_URL}
                width="100%"
                height="100%"
                title="Linkedln Progress Fullscreen Dashboard"
                className="w-full h-full border-0"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
