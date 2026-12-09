import React from 'react';
import { Clock, RefreshCw } from 'lucide-react';
import { CORE_DASHBOARD_UPDATE_MESSAGE } from '../constants/coreDashboards';

interface CoreDashboardUpdateNoticeProps {
  tabLabel: string;
  onRetry: () => void;
  isRetrying?: boolean;
}

export const CoreDashboardUpdateNotice: React.FC<CoreDashboardUpdateNoticeProps> = ({
  tabLabel,
  onRetry,
  isRetrying = false,
}) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 shadow-xs p-8 text-center space-y-5">
        <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
          <Clock className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            Core Dashboards · {tabLabel}
          </div>
          <h2 className="text-lg font-bold text-slate-900 leading-snug">
            {CORE_DASHBOARD_UPDATE_MESSAGE}
          </h2>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onRetry}
            disabled={isRetrying}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#008C95] hover:bg-[#00747C] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRetrying ? 'animate-spin' : ''}`} />
            <span>{isRetrying ? 'Checking...' : 'Check Availability'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
