import React, { useState } from 'react';
import { SlidersHorizontal, CheckCircle2, AlertTriangle, RotateCcw, Clock } from 'lucide-react';
import { api } from '../api';
import {
  CORE_DASHBOARD_TABS,
  CORE_DASHBOARD_UPDATE_MESSAGE,
} from '../constants/coreDashboards';
import { OperationalSettings } from '../types';

interface CoreDashboardTogglesPanelProps {
  maintenanceTabs: Record<string, boolean>;
  onUpdated: (updatedSettings: OperationalSettings) => void;
}

export const CoreDashboardTogglesPanel: React.FC<CoreDashboardTogglesPanelProps> = ({
  maintenanceTabs,
  onUpdated,
}) => {
  const [savingTabId, setSavingTabId] = useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const activeCount = CORE_DASHBOARD_TABS.filter((t) => Boolean(maintenanceTabs[t.id])).length;

  const persistMap = async (nextMap: Record<string, boolean>, targetKey: string, successText: string) => {
    setSavingTabId(targetKey);
    setStatusFeedback(null);
    try {
      const updated = await api.updateSettings({
        dashboardMaintenanceTabs: nextMap,
      });
      onUpdated(updated);
      setStatusFeedback({ type: 'success', message: successText });
    } catch (err: any) {
      setStatusFeedback({
        type: 'error',
        message: err?.message || 'Failed to update Core Dashboard toggle state',
      });
    } finally {
      setSavingTabId(null);
    }
  };

  const handleToggleSingle = async (tabId: string, tabLabel: string) => {
    const nextVal = !Boolean(maintenanceTabs[tabId]);
    const nextMap: Record<string, boolean> = {
      ...maintenanceTabs,
      [tabId]: nextVal,
    };
    await persistMap(
      nextMap,
      tabId,
      nextVal
        ? `"${tabLabel}" switched On — viewers now see the data update notice.`
        : `"${tabLabel}" switched Off — live dashboard restored.`
    );
  };

  const handleSetAll = async (enabled: boolean) => {
    const nextMap: Record<string, boolean> = {};
    for (const tab of CORE_DASHBOARD_TABS) {
      nextMap[tab.id] = enabled;
    }
    await persistMap(
      nextMap,
      '__all__',
      enabled
        ? 'All Core Dashboards switched On — viewers now see the data update notice.'
        : 'All Core Dashboards switched Off — live dashboards restored.'
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E6F4F5] text-[#008C95] flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              Core Dashboards Tab-Wise Update Notice Controls
            </h3>
            <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
              Toggle individual Core Dashboard tabs On or Off. When toggled <strong className="text-slate-900">On</strong>,
              viewers on that tab see: <span className="font-medium text-slate-800">&ldquo;{CORE_DASHBOARD_UPDATE_MESSAGE}&rdquo;</span>
            </p>
            <div className="text-xs text-slate-500 font-mono tabular-nums pt-0.5">
              {activeCount} of {CORE_DASHBOARD_TABS.length} tabs currently On
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSetAll(true)}
            disabled={savingTabId !== null || activeCount === CORE_DASHBOARD_TABS.length}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Turn All On
          </button>
          <button
            type="button"
            onClick={() => handleSetAll(false)}
            disabled={savingTabId !== null || activeCount === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Turn All Off</span>
          </button>
        </div>
      </div>

      {statusFeedback && (
        <div
          className={`mx-6 mt-4 p-3 rounded-xl border text-xs flex items-center justify-between gap-2 ${
            statusFeedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusFeedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusFeedback(null)}
            className="text-slate-400 hover:text-slate-700 px-1 cursor-pointer"
            aria-label="Dismiss status message"
          >
            ✕
          </button>
        </div>
      )}

      <div className="divide-y divide-slate-100">
        {CORE_DASHBOARD_TABS.map((tab, index) => {
          const isOn = Boolean(maintenanceTabs[tab.id]);
          const isSaving = savingTabId === tab.id || savingTabId === '__all__';

          return (
            <div
              key={tab.id}
              className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs font-mono tabular-nums text-slate-400 w-5">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">{tab.label}</span>
                </div>
                <p className="text-xs text-slate-500 pl-7">{tab.description}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span
                  className={`text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
                    isOn ? 'text-amber-700' : 'text-emerald-700'
                  }`}
                >
                  {isOn ? (
                    <>
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>On · Showing Update Notice</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Off · Live Dashboard</span>
                    </>
                  )}
                </span>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  aria-label={`Toggle ${tab.label} update notice`}
                  disabled={isSaving}
                  onClick={() => handleToggleSingle(tab.id, tab.label)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008C95] disabled:opacity-60 ${
                    isOn ? 'bg-amber-500' : 'bg-slate-300'
                  }`}
                >
                  <span className="sr-only">
                    {isOn ? `Turn off update notice for ${tab.label}` : `Turn on update notice for ${tab.label}`}
                  </span>
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200 ${
                      isOn ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
