export function generateReport(migration) {
  const { name, createdAt, data } = migration;
  const { platform, dataScope, auth, compliance, features, timeline } = data;

  const lines = [];
  const h1 = (t) => lines.push(`# ${t}`);
  const h2 = (t) => lines.push(`\n## ${t}`);
  const h3 = (t) => lines.push(`\n### ${t}`);
  const li = (t) => lines.push(`- ${t}`);
  const kv = (k, v) => lines.push(`**${k}:** ${v || '_Not specified_'}`);
  const br = () => lines.push('');

  h1(`Migration Plan: ${name}`);
  li(`Generated: ${new Date().toLocaleString()}`);
  li(`Config created: ${new Date(createdAt).toLocaleString()}`);

  // ── Platform ─────────────────────────────────────────────────────────────
  h2('1. Platform Details');
  kv('Source Platform', platform.sourceType);
  if (platform.sourceType !== 'Bitbucket Cloud') {
    kv('Source Version', platform.sourceVersion);
  }
  kv('Target Platform', platform.targetType);
  if (platform.targetType !== 'GitHub.com') {
    kv('Target Version / License Tier', platform.targetVersion);
  }
  kv('Using GitHub Enterprise Importer', platform.useImporter);
  br();

  // ── Data Scope ────────────────────────────────────────────────────────────
  h2('2. Data Scope');
  h3('Items to migrate');
  const items = dataScope.migrateItems || [];
  if (items.length) items.forEach(i => li(i));
  else li('_None selected_');

  h3('Special handling');
  const special = dataScope.specialHandling || [];
  if (special.length) special.forEach(s => li(s));
  else li('_None_');

  br();
  kv('Total repos / teams / workspaces', dataScope.repoCount);
  kv('Average repo size', dataScope.avgRepoSize);
  kv('Repos exceeding 40 GB', dataScope.largeRepos);

  // ── Auth ──────────────────────────────────────────────────────────────────
  h2('3. Authentication & Access');
  const authMethods = auth.methods || [];
  h3('Auth methods');
  if (authMethods.length) authMethods.forEach(a => li(a));
  else li('_None selected_');

  kv('SSO / SAML integration', auth.sso);
  kv('Bulk multi-workspace support needed', auth.bulk);

  // ── Compliance ────────────────────────────────────────────────────────────
  h2('4. Compliance & Security');
  kv('Audit logging required', compliance.auditLogging);
  kv('Data encryption (in-transit / at-rest)', compliance.encryption);
  kv('Zero data loss requirement', compliance.zeroDataLoss);
  kv('Compliance rulesets / branch protections', compliance.rulesets);
  kv('User mapping strategy', compliance.userMapping);
  kv('DLP scans needed', compliance.dlp);

  // ── Features ──────────────────────────────────────────────────────────────
  h2('5. Features & UX');
  kv('App type', features.appType);
  const featureFlags = features.featureFlags || [];
  h3('Capabilities required');
  if (featureFlags.length) featureFlags.forEach(f => li(f));
  else li('_None selected_');

  const notify = features.notifications || [];
  h3('Notifications');
  if (notify.length) notify.forEach(n => li(n));
  else li('_None_');

  // ── Timeline ──────────────────────────────────────────────────────────────
  h2('6. Timeline & Constraints');
  kv('Target go-live date', timeline.goLiveDate);
  kv('Repo volume per day', timeline.reposPerDay);
  kv('Downtime tolerance', timeline.downtimeTolerance);
  kv('Budget / staffing notes', timeline.budget);
  kv('Open-source vs proprietary', timeline.licensing);

  // ── Recommended Approach ─────────────────────────────────────────────────
  h2('7. Recommended Approach');
  lines.push(buildRecommendations({ platform, dataScope, auth, compliance, features, timeline }));

  return lines.join('\n');
}

function buildRecommendations({ platform, dataScope, auth, compliance, features }) {
  const recs = [];

  if (platform.useImporter === 'Yes') {
    recs.push('- Use **GitHub Enterprise Importer (GEI)** CLI as the migration engine.');
  } else if (platform.useImporter === 'No – build custom') {
    recs.push('- Build a **custom migration pipeline** using Bitbucket REST API → GitHub REST/GraphQL API.');
  }

  const items = dataScope.migrateItems || [];
  if (items.includes('Bitbucket Pipelines → GitHub Actions')) {
    recs.push('- Use **Valet** (GitHub Actions Importer) for pipeline conversion — expect manual review of custom pipe steps.');
  }
  if (items.includes('Git LFS objects') || (dataScope.specialHandling || []).includes('Git LFS')) {
    recs.push('- Pre-push LFS objects to GitHub before repo migration to avoid pointer breakage.');
  }
  if ((dataScope.specialHandling || []).includes('Monorepos')) {
    recs.push('- For monorepos: consider `git filter-repo` to split or migrate as-is with extended timeout settings.');
  }
  if (dataScope.largeRepos === 'Yes') {
    recs.push('- Repos >40 GB exceed GEI limits — use `git bundle` + direct push or contact GitHub support for assisted migration.');
  }
  if (compliance.auditLogging === 'Yes') {
    recs.push('- Enable GitHub Audit Log Streaming to a SIEM before migration begins.');
  }
  if (compliance.userMapping) {
    recs.push('- Build a Bitbucket-username → GitHub-login CSV map before running migrations to preserve PR/issue attribution.');
  }
  if ((features.featureFlags || []).includes('Dry-run / preview mode')) {
    recs.push('- Implement `--dry-run` flag that calls Bitbucket read APIs and validates GitHub capacity without writing data.');
  }
  if ((features.featureFlags || []).includes('Post-migration verification')) {
    recs.push('- Post-migration: compare commit counts, PR counts, and branch lists between source and target.');
  }

  if (recs.length === 0) {
    return '_Complete all wizard steps to generate tailored recommendations._';
  }
  return recs.join('\n');
}
