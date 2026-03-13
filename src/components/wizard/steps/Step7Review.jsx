import { generateReport } from '../../../utils/reportGenerator';

function ReviewSection({ title, children }) {
  return (
    <div className="border border-gray-800 rounded-lg overflow-hidden">
      <div className="bg-gray-800/60 px-4 py-2.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        {title}
      </div>
      <div className="px-4 py-3 space-y-1.5">{children}</div>
    </div>
  );
}

function KV({ label, value }) {
  return (
    <div className="flex gap-2 text-sm">
      <span className="text-gray-500 min-w-[180px] flex-shrink-0">{label}</span>
      <span className="text-gray-200">{value || <span className="text-gray-600 italic">not specified</span>}</span>
    </div>
  );
}

function Tags({ label, values = [] }) {
  return (
    <div className="flex gap-2 text-sm flex-wrap items-start">
      <span className="text-gray-500 min-w-[180px] flex-shrink-0 mt-0.5">{label}</span>
      <div className="flex flex-wrap gap-1">
        {values.length === 0
          ? <span className="text-gray-600 italic text-sm">none</span>
          : values.map(v => (
              <span key={v} className="badge bg-gray-800 text-gray-300 border border-gray-700">{v}</span>
            ))}
      </div>
    </div>
  );
}

export default function Step7Review({ migration, onExport, onSave }) {
  const { data, name } = migration;
  const { platform, dataScope, auth, compliance, features, timeline } = data;

  const handleCopyMarkdown = () => {
    const md = generateReport(migration);
    navigator.clipboard.writeText(md).catch(() => {});
  };

  const handleDownload = () => {
    const md = generateReport(migration);
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/\s+/g, '_')}_migration_plan.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Determine recommended approach chips
  const recs = [];
  if (platform.useImporter === 'Yes') recs.push({ text: 'GitHub Enterprise Importer (GEI)', color: 'bg-brand-600/30 text-brand-300 border-brand-700' });
  if (platform.useImporter?.includes('custom')) recs.push({ text: 'Custom Pipeline', color: 'bg-amber-900/30 text-amber-300 border-amber-800' });
  if ((dataScope.migrateItems || []).includes('Bitbucket Pipelines → GitHub Actions')) {
    recs.push({ text: 'Valet / Actions Importer', color: 'bg-green-900/30 text-green-300 border-green-800' });
  }
  if ((dataScope.specialHandling || []).includes('Git LFS')) {
    recs.push({ text: 'LFS pre-push required', color: 'bg-red-900/30 text-red-300 border-red-800' });
  }
  if (dataScope.largeRepos === 'Yes') {
    recs.push({ text: '⚠ >40 GB repos: manual assist', color: 'bg-red-900/40 text-red-300 border-red-800' });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="section-title">Review & Generate Plan</h2>
          <p className="section-desc mb-0">Everything you've configured — confirm and export.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={handleCopyMarkdown} className="btn-secondary text-sm">
            Copy Markdown
          </button>
          <button onClick={handleDownload} className="btn-secondary text-sm">
            ↓ Download .md
          </button>
          {onSave && (
            <button onClick={onSave} className="btn-primary text-sm">
              Save & Complete
            </button>
          )}
        </div>
      </div>

      {recs.length > 0 && (
        <div className="card !p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Recommended tools / flags</p>
          <div className="flex flex-wrap gap-2">
            {recs.map(r => (
              <span key={r.text} className={`badge border ${r.color}`}>{r.text}</span>
            ))}
          </div>
        </div>
      )}

      <ReviewSection title="Platform Details">
        <KV label="Source" value={platform.sourceType} />
        {platform.sourceVersion && <KV label="Source version" value={platform.sourceVersion} />}
        <KV label="Target" value={platform.targetType} />
        {platform.targetVersion && <KV label="Target version / tier" value={platform.targetVersion} />}
        <KV label="GitHub Enterprise Importer" value={platform.useImporter} />
      </ReviewSection>

      <ReviewSection title="Data Scope">
        <Tags label="Items to migrate" values={dataScope.migrateItems} />
        <Tags label="Special handling" values={dataScope.specialHandling} />
        <KV label="Repo count" value={dataScope.repoCount} />
        <KV label="Avg repo size" value={dataScope.avgRepoSize} />
        <KV label="Repos > 40 GB" value={dataScope.largeRepos} />
      </ReviewSection>

      <ReviewSection title="Authentication & Access">
        <Tags label="Auth methods" values={auth.methods} />
        <KV label="SSO / SAML" value={auth.sso} />
        <KV label="Bulk multi-workspace" value={auth.bulk} />
      </ReviewSection>

      <ReviewSection title="Compliance & Security">
        <KV label="Audit logging" value={compliance.auditLogging} />
        <KV label="Encryption" value={compliance.encryption} />
        <KV label="Zero data loss" value={compliance.zeroDataLoss} />
        <KV label="Branch protection replication" value={compliance.rulesets} />
        <KV label="User mapping strategy" value={compliance.userMapping} />
        <KV label="DLP scan" value={compliance.dlp} />
        {compliance.complianceNotes && <KV label="Notes" value={compliance.complianceNotes} />}
      </ReviewSection>

      <ReviewSection title="Features & UX">
        <KV label="App type" value={features.appType} />
        <Tags label="Capabilities" values={features.featureFlags} />
        <Tags label="Notifications" values={features.notifications} />
      </ReviewSection>

      <ReviewSection title="Timeline & Constraints">
        <KV label="Go-live date" value={timeline.goLiveDate} />
        <KV label="Volume per day" value={timeline.reposPerDay} />
        <KV label="Downtime tolerance" value={timeline.downtimeTolerance} />
        <KV label="Budget / staffing" value={timeline.budget} />
        <KV label="Licensing" value={timeline.licensing} />
      </ReviewSection>
    </div>
  );
}
