import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useChartTheme } from '../../hooks/useChartTheme';
import { formatNumber, formatPercent } from '../../utils/formatters';

export const ClassDistributionChart = ({ spam, ham }) => {
  const chart = useChartTheme();
  const total = spam + ham;
  const data = [
    { name: 'Not spam (ham)', value: ham, color: chart.ham },
    { name: 'Spam', value: spam, color: chart.spam },
  ];

  return (
    <figure>
      <div
        className="h-64 w-full"
        role="img"
        aria-label={`Class distribution: ${formatNumber(ham)} not spam (${formatPercent(ham / total)}) and ${formatNumber(spam)} spam (${formatPercent(spam / total)}).`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="55%"
              outerRadius="85%"
              paddingAngle={2}
              stroke="none"
              label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
              labelLine={false}
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip {...chart.tooltip} formatter={(v) => formatNumber(v)} />
            <Legend wrapperStyle={{ fontSize: 12, color: chart.text }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">
        The dataset is imbalanced: about 1 in 8 messages is spam, which is why precision and recall
        matter more than accuracy alone.
      </figcaption>
    </figure>
  );
};
