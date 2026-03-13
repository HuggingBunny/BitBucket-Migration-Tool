const STORAGE_KEY = 'bb_gh_migrations';

export function loadMigrations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMigration(migration) {
  const migrations = loadMigrations();
  const idx = migrations.findIndex(m => m.id === migration.id);
  if (idx >= 0) {
    migrations[idx] = migration;
  } else {
    migrations.unshift(migration);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(migrations));
  return migration;
}

export function deleteMigration(id) {
  const migrations = loadMigrations().filter(m => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(migrations));
}

export function getMigration(id) {
  return loadMigrations().find(m => m.id === id) || null;
}

export function newMigration(name) {
  return {
    id: crypto.randomUUID(),
    name: name || 'Untitled Migration',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'draft', // draft | complete
    currentStep: 0,
    data: {
      platform: {},
      dataScope: {},
      auth: {},
      compliance: {},
      features: {},
      timeline: {},
    },
  };
}
