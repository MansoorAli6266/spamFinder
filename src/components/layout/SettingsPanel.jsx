import { useEffect, useId, useRef, useState } from 'react';
import { Settings } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { MODELS } from '../../utils/constants';
import { Button } from '../common/Button';
import { Select } from '../common/Select';
import { Switch } from '../common/Switch';

const MODEL_OPTIONS = MODELS.map((m) => ({
  value: m.id,
  label: m.isBest ? `${m.name} (best)` : m.name,
}));

/** The settings fields themselves — used in the navbar popover and the mobile drawer. */
export const SettingsFields = ({ idPrefix }) => {
  const { defaultModel, saveHistory, setDefaultModel, setSaveHistory } = useSettings();
  return (
    <div className="space-y-4">
      <Select
        id={`${idPrefix}-default-model`}
        label="Default model"
        value={defaultModel}
        onChange={setDefaultModel}
        options={MODEL_OPTIONS}
      />
      <Switch
        id={`${idPrefix}-save-history`}
        label="Save history"
        description="Keep results in this browser only (max 200)."
        checked={saveHistory}
        onChange={setSaveHistory}
      />
    </div>
  );
};

export const SettingsPopover = () => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!containerRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Settings"
        title="Settings"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <Settings className="h-5 w-5" aria-hidden="true" />
      </Button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Settings"
          className="absolute right-0 top-full z-40 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl animate-fade-in dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Settings
          </h2>
          <SettingsFields idPrefix="popover" />
        </div>
      )}
    </div>
  );
};
