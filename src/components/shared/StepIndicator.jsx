const STEPS = [
  'Platform',
  'Data Scope',
  'Auth & Access',
  'Compliance',
  'Features',
  'Timeline',
  'Review',
];

export default function StepIndicator({ current }) {
  return (
    <nav className="flex items-center justify-center gap-1 flex-wrap">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} className="flex items-center">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors
              ${active ? 'bg-brand-600 text-white'
                : done  ? 'bg-gray-700 text-gray-300'
                        : 'bg-gray-900 text-gray-600 border border-gray-800'}`}>
              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0
                ${active ? 'bg-white/20' : done ? 'bg-green-500/80' : 'bg-gray-700'}`}>
                {done ? '✓' : i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-3 h-px mx-0.5 ${done ? 'bg-gray-600' : 'bg-gray-800'}`} />
            )}
          </div>
        );
      })}
    </nav>
  );
}
