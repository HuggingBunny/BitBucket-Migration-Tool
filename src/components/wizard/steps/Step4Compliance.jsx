import { RadioGroup, SelectField, TextareaField } from '../../shared/FormFields';

const YESNO = ['Yes', 'No'];
const USER_MAPPING_STRATEGIES = [
  'CSV file (Bitbucket username → GitHub login)',
  'LDAP / Active Directory lookup',
  'Manual review per migration',
  'Best-effort email match',
  'Not required',
];

export default function Step4Compliance({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="section-title">Compliance & Security</h2>
        <p className="section-desc">Fortune 500 requirements — data integrity, audit trails, and user identity mapping.</p>
      </div>

      <RadioGroup
        label="Audit logging required (who migrated what, when)?"
        name="auditLogging"
        value={data.auditLogging}
        onChange={set('auditLogging')}
        options={YESNO}
      />

      <RadioGroup
        label="Encryption in transit AND at rest required for migration data?"
        name="encryption"
        value={data.encryption}
        onChange={set('encryption')}
        options={YESNO}
      />

      <RadioGroup
        label="Zero data loss requirement (no missing commits, PRs, or attachments)?"
        name="zeroDataLoss"
        value={data.zeroDataLoss}
        onChange={set('zeroDataLoss')}
        options={YESNO}
      />

      <RadioGroup
        label="Replicate branch protections / rulesets on GitHub post-migration?"
        name="rulesets"
        value={data.rulesets}
        onChange={set('rulesets')}
        options={['Yes – auto-map', 'Yes – manual review', 'No']}
      />

      <SelectField
        label="User mapping strategy"
        id="userMapping"
        value={data.userMapping}
        onChange={set('userMapping')}
        options={USER_MAPPING_STRATEGIES}
      />

      <RadioGroup
        label="DLP (data loss prevention) / secret-scanning needed before migration?"
        name="dlp"
        value={data.dlp}
        onChange={set('dlp')}
        options={['Yes – block on findings', 'Yes – warn only', 'No']}
      />

      <TextareaField
        label="Additional compliance requirements or internal policy notes"
        id="complianceNotes"
        value={data.complianceNotes}
        onChange={set('complianceNotes')}
        placeholder="e.g. Must comply with ISO 27001, all repos classified as Confidential or above..."
        rows={3}
      />
    </div>
  );
}
