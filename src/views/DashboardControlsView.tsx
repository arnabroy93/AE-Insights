import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { CoreDashboardTogglesPanel } from '../components/CoreDashboardTogglesPanel';
import { OperationalSettings } from '../types';

interface DashboardControlsViewProps {
  onSettingsUpdated?: (settings: OperationalSettings) => void;
}

export const DashboardControlsView: React.FC<DashboardControlsViewProps> = ({
  onSettingsUpdated,
}) => {
  const [settings, setSettings] = useState<OperationalSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.getSettings();
        if (active) {
          setSettings(res);
        }
      } catch (err: any) {
        if (active) {
          setError(err?.message || 'Failed to load dashboard control settings');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto p-12 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200">
        <div className="animate-spin w-6 h-6 border-2 border-[#008C95] border-t-transparent rounded-full mx-auto mb-2" />
        Loading Core Dashboard Controls...
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="max-w-5xl mx-auto p-8 text-center text-xs text-rose-700 bg-rose-50 rounded-2xl border border-rose-200">
        {error || 'Unable to load dashboard controls.'}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-1">
        <h2 className="text-base font-bold text-slate-900">Core Dashboards Visibility Controls</h2>
        <p className="text-xs text-slate-500">
          Manage tab-wise maintenance / data-refresh notices for all Core Dashboards shown on the main portal.
        </p>
      </div>

      <CoreDashboardTogglesPanel
        maintenanceTabs={settings.dashboardMaintenanceTabs || {}}
        onUpdated={(updated) => {
          setSettings(updated);
          onSettingsUpdated?.(updated);
        }}
      />
    </div>
  );
};
