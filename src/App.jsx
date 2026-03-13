import { useState } from 'react';
import Dashboard    from './components/dashboard/Dashboard';
import WizardShell  from './components/wizard/WizardShell';
import SettingsPage from './pages/SettingsPage';
import LogsPage     from './pages/LogsPage';

// Pages
const PAGE = {
  DASHBOARD: 'dashboard',
  WIZARD:    'wizard',
  SETTINGS:  'settings',
  LOGS:      'logs',
};

export default function App() {
  const [page, setPage] = useState(PAGE.DASHBOARD);
  const [activeMigration, setActiveMigration] = useState(null);

  const openMigration = (migration) => {
    setActiveMigration(migration);
    setPage(PAGE.WIZARD);
  };

  const backToDashboard = () => {
    setActiveMigration(null);
    setPage(PAGE.DASHBOARD);
  };

  switch (page) {
    case PAGE.WIZARD:
      return (
        <WizardShell
          migration={activeMigration}
          onComplete={backToDashboard}
          onCancel={backToDashboard}
        />
      );
    case PAGE.SETTINGS:
      return <SettingsPage onBack={backToDashboard} />;
    case PAGE.LOGS:
      return <LogsPage onBack={backToDashboard} />;
    default:
      return (
        <Dashboard
          onOpenMigration={openMigration}
          onOpenSettings={() => setPage(PAGE.SETTINGS)}
          onOpenLogs={() => setPage(PAGE.LOGS)}
        />
      );
  }
}
