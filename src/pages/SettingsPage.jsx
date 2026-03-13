import { useState } from 'react';

const SECTIONS = [
  {
    id: 'connections',
    label: 'Connections',
    icon: '🔌',
  },
  {
    id: 'defaults',
    label: 'Migration Defaults',
    icon: '⚙️',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: '🔔',
  },
  {
    id: 'security',
    label: 'Security',
    icon: '🔒',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    icon: '🛠',
  },
];

function Toggle({ label, description, checked, onChange }) {
  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <div
        onClick={() => onChange(!checked)}
        className={`mt-0.5 w-10 h-5 rounded-full flex-shrink-0 relative transition-colors cursor-pointer
          ${checked ? 'bg-brand-600' : 'bg-gray-700'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform
          ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-200">{label}</p>
        {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
      </div>
    </label>
  );
}

function TextField({ label, value, onChange, placeholder, type = 'text', sensitive }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <input
          className="input-field"
          type={sensitive && !show ? 'password' : type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
        {sensitive && (
          <button
            onClick={() => setShow(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 text-xs"
          >
            {show ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="label">{label}</label>
      <select className="input-field" value={value} onChange={e => onChange(e.target.value)}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function StatusPill({ ok }) {
  return (
    <span className={`badge text-xs border ${ok
      ? 'bg-green-900/30 text-green-400 border-green-800'
      : 'bg-gray-800 text-gray-500 border-gray-700'}`}>
      {ok ? '● Connected' : '○ Not tested'}
    </span>
  );
}

export default function SettingsPage({ onBack }) {
  const [active, setActive] = useState('connections');

  // Mock state
  const [settings, setSettings] = useState({
    bbUrl: '',
    bbToken: '',
    bbTested: false,
    ghToken: '',
    ghOrg: '',
    ghTested: false,
    concurrency: '5',
    retryCount: '3',
    retryDelay: '30',
    dryRunDefault: true,
    logLevel: 'info',
    logRetention: '90',
    slackWebhook: '',
    teamsWebhook: '',
    notifyOnComplete: true,
    notifyOnError: true,
    dlpEnabled: false,
    auditLog: true,
    encryptExport: true,
    theme: 'dark',
    dateFormat: 'ISO',
    apiTimeout: '120',
    debugMode: false,
  });

  const set = (key) => (val) => setSettings(s => ({ ...s, [key]: val }));

  const [saved, setSaved] = useState(false);
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleTestBB = () => {
    setTimeout(() => set('bbTested')(true), 800);
  };
  const handleTestGH = () => {
    setTimeout(() => set('ghTested')(true), 800);
  };

  const renderSection = () => {
    switch (active) {
      case 'connections':
        return (
          <div className="space-y-6">
            <div className="card space-y-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-100">Bitbucket Connection</h3>
                <StatusPill ok={settings.bbTested} />
              </div>
              <TextField label="Bitbucket base URL" value={settings.bbUrl} onChange={set('bbUrl')}
                placeholder="https://bitbucket.mycompany.com or leave blank for Cloud" />
              <TextField label="Access token / App password" value={settings.bbToken} onChange={set('bbToken')}
                placeholder="ATBB..." sensitive />
              <button onClick={handleTestBB} className="btn-secondary text-sm">Test Connection</button>
            </div>

            <div className="card space-y-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-100">GitHub Connection</h3>
                <StatusPill ok={settings.ghTested} />
              </div>
              <TextField label="GitHub Personal Access Token (classic or fine-grained)" value={settings.ghToken}
                onChange={set('ghToken')} placeholder="ghp_..." sensitive />
              <TextField label="Target GitHub organization" value={settings.ghOrg} onChange={set('ghOrg')}
                placeholder="my-corp" />
              <button onClick={handleTestGH} className="btn-secondary text-sm">Test Connection</button>
            </div>
          </div>
        );

      case 'defaults':
        return (
          <div className="card space-y-5">
            <h3 className="font-semibold text-gray-100">Migration Defaults</h3>
            <Toggle
              label="Enable dry-run by default"
              description="New migration runs will simulate without writing to GitHub."
              checked={settings.dryRunDefault}
              onChange={set('dryRunDefault')}
            />
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="label">Concurrency (repos in parallel)</label>
                <input className="input-field" type="number" min="1" max="20"
                  value={settings.concurrency} onChange={e => set('concurrency')(e.target.value)} />
              </div>
              <div>
                <label className="label">Retry count</label>
                <input className="input-field" type="number" min="0" max="10"
                  value={settings.retryCount} onChange={e => set('retryCount')(e.target.value)} />
              </div>
              <div>
                <label className="label">Retry delay (seconds)</label>
                <input className="input-field" type="number" min="5"
                  value={settings.retryDelay} onChange={e => set('retryDelay')(e.target.value)} />
              </div>
            </div>
            <SelectField
              label="Default log level"
              value={settings.logLevel}
              onChange={set('logLevel')}
              options={[
                { value: 'debug', label: 'Debug (verbose)' },
                { value: 'info',  label: 'Info (default)' },
                { value: 'warn',  label: 'Warning' },
                { value: 'error', label: 'Error only' },
              ]}
            />
            <div>
              <label className="label">Log retention (days)</label>
              <input className="input-field" type="number" min="1"
                value={settings.logRetention} onChange={e => set('logRetention')(e.target.value)} />
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="card space-y-5">
            <h3 className="font-semibold text-gray-100">Notification Channels</h3>
            <Toggle label="Notify on migration complete" checked={settings.notifyOnComplete} onChange={set('notifyOnComplete')} />
            <Toggle label="Notify on error / failure" checked={settings.notifyOnError} onChange={set('notifyOnError')} />
            <TextField label="Slack webhook URL" value={settings.slackWebhook} onChange={set('slackWebhook')}
              placeholder="https://hooks.slack.com/services/..." sensitive />
            <TextField label="Microsoft Teams webhook URL" value={settings.teamsWebhook} onChange={set('teamsWebhook')}
              placeholder="https://outlook.office.com/webhook/..." sensitive />
          </div>
        );

      case 'security':
        return (
          <div className="card space-y-5">
            <h3 className="font-semibold text-gray-100">Security Settings</h3>
            <Toggle
              label="Audit logging"
              description="Record all migration events to the audit log with timestamps and actor."
              checked={settings.auditLog}
              onChange={set('auditLog')}
            />
            <Toggle
              label="Encrypt exported reports"
              description="Exported migration plans are AES-256 encrypted at rest."
              checked={settings.encryptExport}
              onChange={set('encryptExport')}
            />
            <Toggle
              label="DLP / secret scanning before migration"
              description="Scan repos for credentials, PII, or policy violations before pushing to GitHub."
              checked={settings.dlpEnabled}
              onChange={set('dlpEnabled')}
            />
            <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-800 rounded-lg text-xs text-yellow-300">
              ⚠ Tokens are stored in browser localStorage in this mockup. In production, tokens are stored
              in an encrypted secrets store and never transmitted in plaintext.
            </div>
          </div>
        );

      case 'advanced':
        return (
          <div className="space-y-4">
            <div className="card space-y-5">
              <h3 className="font-semibold text-gray-100">Advanced Settings</h3>
              <SelectField
                label="Theme"
                value={settings.theme}
                onChange={set('theme')}
                options={[
                  { value: 'dark',   label: 'Dark (default)' },
                  { value: 'light',  label: 'Light' },
                  { value: 'system', label: 'Follow system' },
                ]}
              />
              <SelectField
                label="Date/time format"
                value={settings.dateFormat}
                onChange={set('dateFormat')}
                options={[
                  { value: 'ISO',    label: 'ISO 8601 (2026-03-13)' },
                  { value: 'US',     label: 'US (03/13/2026)' },
                  { value: 'EU',     label: 'EU (13/03/2026)' },
                ]}
              />
              <div>
                <label className="label">API request timeout (seconds)</label>
                <input className="input-field" type="number" min="10"
                  value={settings.apiTimeout} onChange={e => set('apiTimeout')(e.target.value)} />
              </div>
              <Toggle
                label="Debug mode"
                description="Exposes raw API payloads in logs. Do not use in production."
                checked={settings.debugMode}
                onChange={set('debugMode')}
              />
            </div>
            <div className="card border-red-900">
              <h3 className="font-semibold text-red-400 mb-3">Danger Zone</h3>
              <div className="space-y-2">
                <button className="btn-danger w-full text-left">Clear all migration history</button>
                <button className="btn-danger w-full text-left">Reset all settings to defaults</button>
              </div>
            </div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <header className="border-b border-gray-800 px-6 py-4 bg-gray-900/50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
              ← Dashboard
            </button>
            <span className="text-gray-700">|</span>
            <h1 className="text-base font-semibold text-gray-100">Settings</h1>
          </div>
        </div>
      </header>

      <div className="flex-1 flex max-w-5xl mx-auto w-full px-6 py-8 gap-6">
        {/* Sidebar */}
        <nav className="w-48 flex-shrink-0">
          <ul className="space-y-1">
            {SECTIONS.map(s => (
              <li key={s.id}>
                <button
                  onClick={() => setActive(s.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors
                    ${active === s.id
                      ? 'bg-brand-600/20 text-brand-300 border border-brand-800'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}
                >
                  <span>{s.icon}</span>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {renderSection()}
          <div className="mt-6 flex items-center gap-3">
            <button onClick={handleSave} className="btn-primary">
              {saved ? '✓ Saved' : 'Save Settings'}
            </button>
            <button onClick={onBack} className="btn-secondary">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
