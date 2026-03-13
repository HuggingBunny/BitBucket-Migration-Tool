import { useState, useCallback } from 'react';
import { loadMigrations, newMigration, saveMigration } from '../../utils/storage';
import MigrationCard from './MigrationCard';

export default function Dashboard({ onOpenMigration, onOpenSettings, onOpenLogs }) {
  const [migrations, setMigrations] = useState(() => loadMigrations());
  const [nameInput, setNameInput] = useState('');
  const [showNew, setShowNew] = useState(false);

  const refresh = useCallback(() => setMigrations(loadMigrations()), []);

  const handleCreate = () => {
    if (!nameInput.trim()) return;
    const m = newMigration(nameInput.trim());
    saveMigration(m);
    setNameInput('');
    setShowNew(false);
    onOpenMigration(m);
  };

  const stats = {
    total: migrations.length,
    complete: migrations.filter(m => m.status === 'complete').length,
    draft: migrations.filter(m => m.status === 'draft').length,
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Top nav */}
      <header className="border-b border-gray-800 px-6 py-4 bg-gray-900/50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm">
              M
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-100 leading-tight">Bitbucket Migration Tool</h1>
              <p className="text-xs text-gray-500">Bitbucket → GitHub Migration Manager</p>
            </div>
          </div>
          <nav className="flex items-center gap-1">
            <button
              onClick={onOpenLogs}
              className="text-sm px-3 py-1.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors"
            >
              Logs
            </button>
            <button
              onClick={onOpenSettings}
              className="text-sm px-3 py-1.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors"
            >
              Settings
            </button>
          </nav>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 px-6 py-8">
        <div className="max-w-5xl mx-auto">

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Total migrations', value: stats.total },
              { label: 'Complete',         value: stats.complete, color: 'text-green-400' },
              { label: 'In draft',         value: stats.draft,    color: 'text-yellow-400' },
            ].map(s => (
              <div key={s.label} className="card !p-4 text-center">
                <p className={`text-3xl font-bold ${s.color || 'text-gray-100'}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Header row */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-100">Migration Projects</h2>
            <button onClick={() => setShowNew(true)} className="btn-primary text-sm">
              + New Migration Wizard
            </button>
          </div>

          {/* New migration dialog */}
          {showNew && (
            <div className="card mb-4 border-brand-700">
              <p className="text-sm font-medium text-gray-200 mb-3">Name this M&A migration</p>
              <div className="flex gap-2">
                <input
                  autoFocus
                  className="input-field"
                  placeholder="e.g. Acme Corp Acquisition – Q2 2026"
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleCreate()}
                />
                <button onClick={handleCreate} disabled={!nameInput.trim()} className="btn-primary flex-shrink-0">
                  Start →
                </button>
                <button onClick={() => setShowNew(false)} className="btn-secondary flex-shrink-0">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Migration list */}
          {migrations.length === 0 ? (
            <div className="text-center py-20 text-gray-600">
              <div className="text-5xl mb-4">🗂</div>
              <p className="text-base">No migrations yet.</p>
              <p className="text-sm mt-1">Click <strong className="text-gray-400">+ New Migration Wizard</strong> to start your first one.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {migrations.map(m => (
                <MigrationCard
                  key={m.id}
                  migration={m}
                  onOpen={onOpenMigration}
                  onDeleted={refresh}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
