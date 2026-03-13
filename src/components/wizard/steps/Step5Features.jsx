import { RadioGroup, CheckboxGroup } from '../../shared/FormFields';

const APP_TYPES = [
  'CLI tool (scriptable, CI-friendly)',
  'Web dashboard (browser UI)',
  'Scriptable API (REST / SDK)',
  'n8n / workflow integrator',
  'CLI + Web dashboard',
];

const FEATURE_FLAGS = [
  'Dry-run / preview mode (no writes)',
  'Progress reporting (real-time status)',
  'Rollback options (revert partial migration)',
  'Post-migration verification (commit / PR count diff)',
  'Scheduling / batch processing',
  'Error retries with backoff',
  'Pause & resume support',
  'Per-repo migration logs',
];

const NOTIFICATION_OPTS = [
  'Slack',
  'Microsoft Teams',
  'Email',
  'Webhook / custom',
  'None',
];

export default function Step5Features({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Features & UX</h2>
        <p className="section-desc">How the tool looks, behaves, and reports during a migration run.</p>
      </div>

      <RadioGroup
        label="Primary app type"
        name="appType"
        value={data.appType}
        onChange={set('appType')}
        options={APP_TYPES}
      />

      <CheckboxGroup
        label="Capabilities required"
        values={data.featureFlags}
        onChange={set('featureFlags')}
        options={FEATURE_FLAGS}
      />

      <CheckboxGroup
        label="Notification channels"
        values={data.notifications}
        onChange={set('notifications')}
        options={NOTIFICATION_OPTS}
      />
    </div>
  );
}
