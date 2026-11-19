import { useMemo } from 'react';
import { COLORS } from '../utils/constants';
import { useTheme } from './useTheme';

/** Raw colours for Recharts, which can't read Tailwind dark: classes. */
export const useChartTheme = () => {
  const { isDark } = useTheme();
  return useMemo(
    () => ({
      text: isDark ? '#cbd5e1' : '#475569', // slate-300 / slate-600
      grid: isDark ? COLORS.gridDark : COLORS.grid,
      cursor: isDark ? 'rgba(148,163,184,0.12)' : 'rgba(148,163,184,0.18)',
      tooltip: {
        contentStyle: {
          background: isDark ? '#0f172a' : '#ffffff',
          border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
          borderRadius: 12,
          fontSize: 12,
          color: isDark ? '#f1f5f9' : '#0f172a',
        },
        itemStyle: { color: isDark ? '#f1f5f9' : '#0f172a' },
        labelStyle: { color: isDark ? '#cbd5e1' : '#475569', fontWeight: 600 },
      },
      spam: isDark ? '#ef4444' : COLORS.spam,
      ham: isDark ? '#10b981' : COLORS.ham,
    }),
    [isDark],
  );
};
