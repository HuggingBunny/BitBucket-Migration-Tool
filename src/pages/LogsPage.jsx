import { useState, useMemo } from 'react';

// ── Mock log generator ────────────────────────────────────────────────────────
const LEVELS = ['INFO', 'DEBUG', 'WARN', 'ERROR'];
const MOCK_LOGS = [
  { ts: '2026-03-13T23:42:01Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'Migration wizard completed — 6/6 sections filled.' },
  { ts: '2026-03-13T23:42:05Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'Dry-run initiated. Source: Bitbucket Cloud, Target: GitHub Enterprise Cloud.' },
  { ts: '2026-03-13T23:42:07Z', level: 'DEBUG', migration: 'Acme Corp Q1', msg: 'Fetching workspace metadata from api.bitbucket.org/2.0/workspaces/acme-corp' },
  { ts: '2026-03-13T23:42:08Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'Discovered 147 repositories (3 workspaces).' },
  { ts: '2026-03-13T23:42:09Z', level: 'DEBUG', migration: 'Acme Corp Q1', msg: 'Repo sizes: min=2MB, max=18GB, avg=820MB.' },
  { ts: '2026-03-13T23:42:10Z', level: 'WARN',  migration: 'Acme Corp Q1', msg: 'Repo "monolith-api" size 18.4 GB — approaching GEI 40 GB limit. Monitor closely.' },
  { ts: '2026-03-13T23:42:12Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'User mapping: loaded 212 Bitbucket users → 198 matched GitHub logins (14 unresolved).' },
  { ts: '2026-03-13T23:42:13Z', level: 'WARN',  migration: 'Acme Corp Q1', msg: '14 unresolved user mappings — PRs/issues will be attributed to @migration-bot.' },
  { ts: '2026-03-13T23:42:15Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'Branch protection rules exported: 23 rules across 47 repos.' },
  { ts: '2026-03-13T23:42:17Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'DLP scan initiated on 147 repos.' },
  { ts: '2026-03-13T23:42:45Z', level: 'WARN',  migration: 'Acme Corp Q1', msg: 'DLP: 3 repos flagged for potential credential exposure. Review before migration.' },
  { ts: '2026-03-13T23:42:46Z', level: 'ERROR', migration: 'Acme Corp Q1', msg: 'Repo "legacy-payments" — DLP BLOCKED: detected AWS_SECRET_KEY pattern in 2 commits.' },
  { ts: '2026-03-13T23:42:47Z', level: 'INFO',  migration: 'Acme Corp Q1', msg: 'Dry-run complete. 147 repos validated. 2 blocking issues, 15 warnings. Ready to review.' },
  { ts: '2026-03-13T21:10:03Z', level: 'INFO',  migration: 'Omega Merger',  msg: 'New migration wizard started.' },
  { ts: '2026-03-13T21:10:04Z', level: 'DEBUG', migration: 'Omega Merger',  msg: 'Config auto-saved to localStorage (id: 8f3e...).' },
  { ts: '2026-03-12T14:22:01Z', level: 'INFO',  migration: 'Test Run',       msg: 'Settings test — Bitbucket connection: OK (200).' },
  { ts: '2026-03-12T14:22:05Z', level: 'INFO',  migration: 'Test Run',       msg: 'Settings test — GitHub connection: OK (200), org: my-corp.' },
  { ts: '2026-03-12T14:22:10Z', level: 'ERROR', migration: 'Test Run',       msg: 'GitHub API rate limit exceeded (5000/hr). Retry in 1823s.' },
];

const LEVEL_STYLE = {
  INFO:  'text-blue-400',
  DEBUG: 'text-gray-500',
  WARN:  'text-yellow-400',
  ERROR: 'text-red-400',
};
const LEVEL_BG = {
  INFO:  'bg-blue-900/20 border-blue-900',
  DEBUG: 'bg-gray-900 border-gray-800',
  WARN:  'bg-yellow-900/20 border-yellow-900',
  ERROR: 'bg-red-900/20 border-red-900',
};

export default function LogsPage({ onBack }) {
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [filterMigration, setFilterMigration] = useState('ALL');
  const [search, setSearch] = useState('');

  const migrations = useMemo(() => {
    const set = new Set(MOCK_LOGS.map(l => l.migration));
    return ['ALL', ...set];
  }, []);

  const filtered = useMemo(() => {
    return MOCK_LOGS.filter(l => {
      if (filterLevel !== 'ALL' && l.level !== filterLevel) return false;
      if (filterMigration !== 'ALL' && l.migration !== filterMigration) return false;
      if (search && !l.msg.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [filterLevel, filterMigration, search]);

  const counts = useMemo(() => {
    return LEVELS.reduce((acc, lv) => {
      acc[lv] = MOCK_LOGS.filter(l => l.level === lv).length;
      return acc;
    }, {});
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <header className="border-b border-gray-800 px-6 py-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
              ← Dashboard
            </button>
            <span className="text-gray-700">|</span>
            <h1 className="text-base font-semibold text-gray-100">Migration Logs</h1>
          </div>
          <div className="flex gap-3 text-xs">
            {LEVELS.map(lv => (
              <span key={lv} className={`${LEVEL_STYLE[lv]} font-mono`}>
                {lv}: {counts[lv]}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="border-b border-gray-800 px-6 py-3 bg-gray-900/30">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center">
          <input
            className="input-field !w-64 !py-1.5 text-sm"
            placeholder="Search log messages..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select className="input-field !w-auto !py-1.5 text-sm" value={filterLevel} onChange={e => setFilterLevel(e.target.value)}>
            <option value="ALL">All levels</option>
            {LEVELS.map(lv => <option key={lv} value={lv}>{lv}</option>)}
          </select>
          <select className="input-field !w-auto !py-1.5 text-sm" value={filterMigration} onChange={e => setFilterMigration(e.target.value)}>
            {migrations.map(m => <option key={m} value={m}>{m === 'ALL' ? 'All migrations' : m}</option>)}
          </select>
          <span className="text-xs text-gray-600 ml-auto">{filtered.length} entries</span>
        </div>
      </div>

      {/* Log table */}
      <div className="flex-1 px-6 py-4 overflow-auto">
        <div className="max-w-6xl mx-auto font-mono text-xs space-y-1">
          {filtered.length === 0 ? (
            <div className="text-center text-gray-600 py-12">No log entries match your filters.</div>
          ) : filtered.map((log, i) => (
            <div key={i} className={`flex gap-3 px-3 py-1.5 rounded border ${LEVEL_BG[log.level]}`}>
              <span className="text-gray-600 flex-shrink-0 whitespace-nowrap">
                {new Date(log.ts).toLocaleTimeString()}
              </span>
              <span className={`font-bold flex-shrink-0 w-12 ${LEVEL_STYLE[log.level]}`}>
                {log.level}
              </span>
              <span className="text-gray-500 flex-shrink-0 hidden md:inline max-w-[160px] truncate">
                [{log.migration}]
              </span>
              <span className={`flex-1 ${log.level === 'ERROR' ? 'text-red-300' : log.level === 'WARN' ? 'text-yellow-200' : 'text-gray-300'}`}>
                {log.msg}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
