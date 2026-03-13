import { SelectField, RadioGroup, TextField } from '../../shared/FormFields';

const SOURCE_TYPES  = ['Bitbucket Cloud', 'Bitbucket Server', 'Bitbucket Data Center'];
const TARGET_TYPES  = ['GitHub.com', 'GitHub Enterprise Cloud', 'GitHub Enterprise Server'];
const IMPORTER_OPTS = ['Yes', 'No – build custom', 'Hybrid (GEI + custom scripts)'];

export default function Step1Platform({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Platform Details</h2>
        <p className="section-desc">Define your source and target platforms so the tool can tailor the migration path.</p>
      </div>

      <SelectField
        label="Source platform"
        id="sourceType"
        value={data.sourceType}
        onChange={set('sourceType')}
        options={SOURCE_TYPES}
        required
      />

      {data.sourceType && data.sourceType !== 'Bitbucket Cloud' && (
        <TextField
          label="Source version (e.g. 8.17.0)"
          id="sourceVersion"
          value={data.sourceVersion}
          onChange={set('sourceVersion')}
          placeholder="8.17.0"
        />
      )}

      <SelectField
        label="Target platform"
        id="targetType"
        value={data.targetType}
        onChange={set('targetType')}
        options={TARGET_TYPES}
        required
      />

      {data.targetType && data.targetType !== 'GitHub.com' && (
        <TextField
          label="Target version / license tier"
          id="targetVersion"
          value={data.targetVersion}
          onChange={set('targetVersion')}
          placeholder="3.12 / Enterprise – 1,200 seats"
        />
      )}

      <RadioGroup
        label="Are you using GitHub Enterprise Importer (GEI), or building custom?"
        name="useImporter"
        value={data.useImporter}
        onChange={set('useImporter')}
        options={IMPORTER_OPTS}
      />
    </div>
  );
}
