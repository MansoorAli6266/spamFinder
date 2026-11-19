import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_MODEL_ID, MODELS, STORAGE_KEYS } from '../utils/constants';

const DEFAULT_SETTINGS = Object.freeze({ defaultModel: DEFAULT_MODEL_ID, saveHistory: true });

export const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [stored, setStored] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  const defaultModel = MODELS.some((m) => m.id === stored?.defaultModel)
    ? stored.defaultModel
    : DEFAULT_SETTINGS.defaultModel;
  const saveHistory =
    typeof stored?.saveHistory === 'boolean' ? stored.saveHistory : DEFAULT_SETTINGS.saveHistory;

  const update = useCallback(
    (patch) => setStored((prev) => ({ ...DEFAULT_SETTINGS, ...prev, ...patch })),
    [setStored],
  );
  const setDefaultModel = useCallback((id) => update({ defaultModel: id }), [update]);
  const setSaveHistory = useCallback((on) => update({ saveHistory: Boolean(on) }), [update]);

  const value = useMemo(
    () => ({ defaultModel, saveHistory, setDefaultModel, setSaveHistory }),
    [defaultModel, saveHistory, setDefaultModel, setSaveHistory],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>.');
  return ctx;
};
