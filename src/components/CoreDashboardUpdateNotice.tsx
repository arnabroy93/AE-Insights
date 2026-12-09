import React from 'react';
import { Clock } from 'lucide-react';
import { CORE_DASHBOARD_UPDATE_MESSAGE } from '../constants/coreDashboards';

interface CoreDashboardUpdateNoticeProps {
  tabLabel: string;
}

export const CoreDashboardUpdateNotice: React.FC<CoreDashboardUpdateNoticeProps> = ({
  tabLabel,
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
      </div>
    </div>
  );
};
