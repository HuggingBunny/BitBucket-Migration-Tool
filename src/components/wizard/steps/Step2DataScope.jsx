import { CheckboxGroup, NumberField, RadioGroup, TextField } from '../../shared/FormFields';

const MIGRATE_ITEMS = [
  'Git history (commits, branches, tags)',
  'Pull requests & reviews',
  'PR / issue comments',
  'Wikis',
  'Issues & milestones',
  'Labels',
  'Permissions & branch protections',
  'Bitbucket Pipelines → GitHub Actions',
  'Git LFS objects',
  'Webhooks',
];

const SPECIAL_HANDLING = [
  'Large files > 400 MB (non-LFS)',
  'Git LFS',
  'Monorepos',
  'Submodules',
  'Partial / sparse checkouts',
];

const YESNO = ['Yes', 'No', 'Unknown'];

export default function Step2DataScope({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Data Scope</h2>
        <p className="section-desc">What gets migrated, and any edge cases the tool needs to handle.</p>
      </div>

      <CheckboxGroup
        label="Items to migrate"
        values={data.migrateItems}
        onChange={set('migrateItems')}
        options={MIGRATE_ITEMS}
        description="Select everything that needs to move — unselected items will be skipped."
      />

      <CheckboxGroup
        label="Special handling required"
        values={data.specialHandling}
        onChange={set('specialHandling')}
        options={SPECIAL_HANDLING}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField
          label="Total repos / teams / workspaces"
          id="repoCount"
          value={data.repoCount}
          onChange={set('repoCount')}
          placeholder="e.g. 320 repos, 12 teams, 3 workspaces"
        />
        <TextField
          label="Average repo size"
          id="avgRepoSize"
          value={data.avgRepoSize}
          onChange={set('avgRepoSize')}
          placeholder="e.g. ~800 MB"
        />
      </div>

      <RadioGroup
        label="Any repos exceeding 40 GB? (GitHub Enterprise Importer hard limit)"
        name="largeRepos"
        value={data.largeRepos}
        onChange={set('largeRepos')}
        options={YESNO}
      />
    </div>
  );
}
