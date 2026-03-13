import { deleteMigration } from '../../utils/storage';

const STATUS_STYLE = {
  draft:    'bg-yellow-900/30 text-yellow-400 border-yellow-800',
  complete: 'bg-green-900/30 text-green-400 border-green-800',
};

function Progress({ data }) {
  const sections = ['platform', 'dataScope', 'auth', 'compliance', 'features', 'timeline'];
  const filled = sections.filter(s => Object.keys(data[s] || {}).length > 0).length;
  const pct = Math.round((filled / sections.length) * 100);
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{filled} / {sections.length} sections complete</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-600 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function MigrationCard({ migration, onOpen, onDeleted }) {
  const { id, name, status, createdAt, updatedAt, data } = migration;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirm(`Delete "${name}"? This cannot be undone.`)) {
      deleteMigration(id);
      onDeleted();
    }
  };

  const platform = data?.platform || {};
  const subtitle = [platform.sourceType, platform.targetType].filter(Boolean).join(' → ');

  return (
    <div
      onClick={() => onOpen(migration)}
      className="card cursor-pointer hover:border-gray-600 transition-colors group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-100 truncate">{name}</h3>
            <span className={`badge border text-xs ${STATUS_STYLE[status] || STATUS_STYLE.draft}`}>
              {status}
            </span>
          </div>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 transition-all text-lg leading-none flex-shrink-0"
          title="Delete"
        >
          ×
        </button>
      </div>

      <Progress data={data} />

      <div className="flex gap-4 mt-3 text-xs text-gray-600">
        <span>Created {new Date(createdAt).toLocaleDateString()}</span>
        <span>Updated {new Date(updatedAt).toLocaleString()}</span>
      </div>
    </div>
  );
}
