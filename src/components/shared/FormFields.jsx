// Reusable form primitives

export function TextField({ label, id, value, onChange, placeholder, required }) {
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}{required && <span className="text-brand-500 ml-1">*</span>}
      </label>
      <input
        id={id}
        className="input-field"
        type="text"
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || ''}
      />
    </div>
  );
}

export function NumberField({ label, id, value, onChange, placeholder, min }) {
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="input-field"
        type="number"
        min={min}
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || ''}
      />
    </div>
  );
}

export function SelectField({ label, id, value, onChange, options, required }) {
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}{required && <span className="text-brand-500 ml-1">*</span>}
      </label>
      <select
        id={id}
        className="input-field"
        value={value || ''}
        onChange={e => onChange(e.target.value)}
      >
        <option value="">— select —</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

export function RadioGroup({ label, name, value, onChange, options }) {
  return (
    <div>
      <p className="label">{label}</p>
      <div className="flex flex-wrap gap-3">
        {options.map(opt => (
          <label key={opt} className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer text-sm transition-colors
            ${value === opt
              ? 'border-brand-500 bg-brand-600/20 text-brand-300'
              : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-500'}`}>
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="sr-only"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

export function CheckboxGroup({ label, values = [], onChange, options, description }) {
  const toggle = (opt) => {
    const next = values.includes(opt)
      ? values.filter(v => v !== opt)
      : [...values, opt];
    onChange(next);
  };

  return (
    <div>
      <p className="label">{label}</p>
      {description && <p className="text-xs text-gray-500 mb-2">{description}</p>}
      <div className="flex flex-col gap-2">
        {options.map(opt => (
          <label key={opt} className="flex items-center gap-3 cursor-pointer group">
            <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors
              ${values.includes(opt)
                ? 'bg-brand-600 border-brand-600'
                : 'border-gray-600 bg-gray-800 group-hover:border-gray-400'}`}>
              {values.includes(opt) && (
                <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <input type="checkbox" className="sr-only" checked={values.includes(opt)} onChange={() => toggle(opt)} />
            <span className="text-sm text-gray-300">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function TextareaField({ label, id, value, onChange, placeholder, rows = 3 }) {
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="input-field resize-none"
        rows={rows}
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || ''}
      />
    </div>
  );
}
