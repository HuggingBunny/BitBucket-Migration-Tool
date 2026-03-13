import { CheckboxGroup, RadioGroup } from '../../shared/FormFields';

const AUTH_METHODS = [
  'Personal Access Tokens (PAT)',
  'App passwords',
  'OAuth 2.0',
  'SSH keys',
  'GitHub App (installation token)',
];

const YESNO = ['Yes', 'No'];

export default function Step3Auth({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Authentication & Access</h2>
        <p className="section-desc">How the tool authenticates to both platforms, and whether you need multi-workspace support.</p>
      </div>

      <CheckboxGroup
        label="Authentication methods in use"
        values={data.methods}
        onChange={set('methods')}
        options={AUTH_METHODS}
        description="Select all that apply — the tool will support each selected method."
      />

      <RadioGroup
        label="SSO / SAML integration required?"
        name="sso"
        value={data.sso}
        onChange={set('sso')}
        options={['Yes – Bitbucket SSO only', 'Yes – GitHub SSO only', 'Yes – both', 'No']}
      />

      <RadioGroup
        label="Bulk support for multiple Bitbucket workspaces → one GitHub org?"
        name="bulk"
        value={data.bulk}
        onChange={set('bulk')}
        options={['Yes', 'No – single workspace only', 'Maybe – TBD']}
      />
    </div>
  );
}
