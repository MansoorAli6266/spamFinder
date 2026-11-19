import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useChartTheme } from '../../hooks/useChartTheme';
import { METRIC_INFO, METRIC_KEYS, MODEL_COLORS } from '../../utils/constants';

const Y_MIN = 85;

/** Grouped bars: one group per metric, one bar per model. Y-axis starts at 85% to show differences. */
export const MetricsBarChart = ({ models }) => {
  const chart = useChartTheme();
  const data = useMemo(
    () =>
      METRIC_KEYS.map((k) => ({
        metric: METRIC_INFO[k].label,
        ...Object.fromEntries(models.map((m) => [m.id, Math.round(m[k] * 1000) / 10])),
      })),
    [models],
  );

  return (
    <figure>
      <div
        className="h-72 w-full sm:h-80"
        role="img"
        aria-label="Grouped bar chart comparing accuracy, precision, recall and F1 for each model. Exact values are in the table above."
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            barCategoryGap="22%"
          >
            <CartesianGrid vertical={false} stroke={chart.grid} />
            <XAxis
              dataKey="metric"
              tick={{ fill: chart.text, fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: chart.grid }}
            />
            <YAxis
              domain={[Y_MIN, 100]}
              allowDataOverflow
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: chart.text, fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              {...chart.tooltip}
              cursor={{ fill: chart.cursor }}
              formatter={(v) => `${v}%`}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: chart.text }} />
            {models.map((m) => (
              <Bar
                key={m.id}
                dataKey={m.id}
                name={m.name}
                fill={MODEL_COLORS[m.id]}
                radius={[6, 6, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">
        Y-axis starts at {Y_MIN}% so the small differences between models are visible.
      </figcaption>
    </figure>
  );
};
