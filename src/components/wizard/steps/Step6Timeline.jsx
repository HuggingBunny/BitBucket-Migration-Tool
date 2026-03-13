import { TextField, RadioGroup, TextareaField } from '../../shared/FormFields';

const DOWNTIME_OPTIONS = [
  'None – must be live-cutover',
  'Minutes (brief freeze window)',
  'Hours (overnight / weekend)',
  'Days (full cutover window)',
  'Unknown',
];

const LICENSING_OPTIONS = [
  'Open-source (Apache 2.0 / MIT)',
  'Proprietary / internal only',
  'Open-core (public base, private plugins)',
  'Undecided',
];

export default function Step6Timeline({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Timeline & Constraints</h2>
        <p className="section-desc">Delivery window, throughput requirements, and budget/licensing direction.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Target go-live date"
          id="goLiveDate"
          value={data.goLiveDate}
          onChange={set('goLiveDate')}
          placeholder="e.g. 2026-06-01 or Q3 2026"
        />
        <TextField
          label="Repo migration volume per day"
          id="reposPerDay"
          value={data.reposPerDay}
          onChange={set('reposPerDay')}
          placeholder="e.g. 50 repos/day"
        />
      </div>

      <RadioGroup
        label="Downtime tolerance for source repos during migration"
        name="downtimeTolerance"
        value={data.downtimeTolerance}
        onChange={set('downtimeTolerance')}
        options={DOWNTIME_OPTIONS}
      />

      <TextareaField
        label="Budget / staffing notes"
        id="budget"
        value={data.budget}
        onChange={set('budget')}
        placeholder="e.g. 2 engineers, 3-month window, $50k tooling budget..."
        rows={2}
      />

      <RadioGroup
        label="Open-source vs proprietary"
        name="licensing"
        value={data.licensing}
        onChange={set('licensing')}
        options={LICENSING_OPTIONS}
      />
    </div>
  );
}
