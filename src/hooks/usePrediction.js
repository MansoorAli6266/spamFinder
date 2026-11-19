import { useMutation } from '@tanstack/react-query';
import { predictMessage } from '../api/spamApi';
import { useSettings } from '../context/SettingsContext';
import { useHistory } from './useHistory';

/** Single-message prediction. Saves to history on success when the setting is on. */
export const usePrediction = () => {
  const { saveHistory } = useSettings();
  const { addEntry } = useHistory();

  return useMutation({
    mutationKey: ['predict'],
    mutationFn: predictMessage,
    onSuccess: (result, { message }) => {
      if (saveHistory) addEntry({ ...result, message });
    },
  });
};
