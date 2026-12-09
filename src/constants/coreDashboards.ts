export interface CoreDashboardTabMeta {
  id: string;
  label: string;
  description: string;
}

export const CORE_DASHBOARD_TABS: CoreDashboardTabMeta[] = [
  {
    id: 'overview',
    label: 'Dashboard',
    description: 'Executive KPI summary, batch overview, and overall operational snapshot',
  },
  {
    id: 'trained',
    label: 'Assessment Status',
    description: 'Trained candidates, assessment timelines, and RM/Center/Program breakdowns',
  },
  {
    id: 'dropouts',
    label: 'Dropout Status',
    description: 'Initial vs regular session dropouts and retention breakdowns',
  },
  {
    id: 'exceptions',
    label: 'Exception Status',
    description: 'Attendance and ILT completion exception monitoring and special cases',
  },
  {
    id: 'closure',
    label: 'Batch Closure Progress',
    description: 'Completed batch closure timelines and SLA tracking',
  },
  {
    id: 'running_batch_progress',
    label: 'Running Batch Progress',
    description: 'Active batch attendance and course progression monitoring',
  },
  {
    id: 'closed_batch_progress',
    label: 'Closed Batch Progress',
    description: 'Completed batch final attendance, completion, and metrics',
  },
  {
    id: 'scheduling',
    label: 'Class Conduction Adherence',
    description: 'Scheduled vs conducted sessions and trainer slot replacement adherence',
  },
  {
    id: 'linkedin_progress',
    label: 'Linkedln Progress',
    description: 'Learner LinkedIn profile creation and verification tracking',
  },
];

export const CORE_DASHBOARD_TAB_IDS = new Set(CORE_DASHBOARD_TABS.map((t) => t.id));

export const CORE_DASHBOARD_UPDATE_MESSAGE =
  'Please wait. The data has been updated and will be available shortly.';
