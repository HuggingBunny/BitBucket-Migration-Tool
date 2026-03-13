import { useState, useCallback } from 'react';
import StepIndicator from '../shared/StepIndicator';
import Step1Platform   from './steps/Step1Platform';
import Step2DataScope  from './steps/Step2DataScope';
import Step3Auth       from './steps/Step3Auth';
import Step4Compliance from './steps/Step4Compliance';
import Step5Features   from './steps/Step5Features';
import Step6Timeline   from './steps/Step6Timeline';
import Step7Review     from './steps/Step7Review';
import { saveMigration } from '../../utils/storage';

const TOTAL_STEPS = 7;

export default function WizardShell({ migration: initialMigration, onComplete, onCancel }) {
  const [migration, setMigration] = useState(initialMigration);
  const [step, setStep] = useState(initialMigration.currentStep || 0);
  const [saved, setSaved] = useState(false);

  const updateSection = useCallback((section) => (sectionData) => {
    setMigration(prev => {
      const next = {
        ...prev,
        updatedAt: new Date().toISOString(),
        data: { ...prev.data, [section]: sectionData },
      };
      saveMigration(next);
      return next;
    });
  }, []);

  const goNext = () => {
    const next = { ...migration, currentStep: step + 1, updatedAt: new Date().toISOString() };
    saveMigration(next);
    setMigration(next);
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goPrev = () => {
    setStep(s => s - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveComplete = () => {
    const next = { ...migration, status: 'complete', updatedAt: new Date().toISOString() };
    saveMigration(next);
    setMigration(next);
    setSaved(true);
    setTimeout(() => onComplete(next), 800);
  };

  const stepComponents = [
    <Step1Platform   key={0} data={migration.data.platform}   onChange={updateSection('platform')} />,
    <Step2DataScope  key={1} data={migration.data.dataScope}  onChange={updateSection('dataScope')} />,
    <Step3Auth       key={2} data={migration.data.auth}       onChange={updateSection('auth')} />,
    <Step4Compliance key={3} data={migration.data.compliance} onChange={updateSection('compliance')} />,
    <Step5Features   key={4} data={migration.data.features}   onChange={updateSection('features')} />,
    <Step6Timeline   key={5} data={migration.data.timeline}   onChange={updateSection('timeline')} />,
    <Step7Review     key={6} migration={migration} onSave={handleSaveComplete} />,
  ];

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onCancel} className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
              ← Dashboard
            </button>
            <span className="text-gray-700">|</span>
            <span className="text-gray-100 font-medium truncate max-w-[200px]">{migration.name}</span>
            <span className={`badge text-xs ${migration.status === 'complete'
              ? 'bg-green-900/40 text-green-400 border border-green-800'
              : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>
              {migration.status}
            </span>
          </div>
          <div className="text-xs text-gray-600">
            Step {step + 1} of {TOTAL_STEPS}
          </div>
        </div>
      </div>

      {/* Step indicator */}
      <div className="border-b border-gray-800 px-6 py-3 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <StepIndicator current={step} />
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 px-6 py-8">
        <div className="max-w-3xl mx-auto">
          {saved ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-16 h-16 rounded-full bg-green-900/40 border border-green-700 flex items-center justify-center text-3xl">
                ✓
              </div>
              <p className="text-xl font-semibold text-gray-100">Migration config saved!</p>
              <p className="text-gray-400 text-sm">Redirecting to dashboard…</p>
            </div>
          ) : (
            stepComponents[step]
          )}
        </div>
      </div>

      {/* Footer nav */}
      {!saved && (
        <div className="border-t border-gray-800 px-6 py-4 bg-gray-900/50">
          <div className="max-w-3xl mx-auto flex justify-between items-center">
            <button
              onClick={goPrev}
              disabled={step === 0}
              className="btn-secondary"
            >
              ← Back
            </button>
            <div className="flex gap-2">
              <button onClick={onCancel} className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                Save & Exit
              </button>
              {step < TOTAL_STEPS - 1 && (
                <button onClick={goNext} className="btn-primary">
                  Next →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
