import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Inbox, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useChartTheme } from '../../hooks/useChartTheme';
import { formatNumber, formatPercent } from '../../utils/formatters';
import { Card } from '../common/Card';

const Stat = ({ icon: Icon, label, value, className }) => (
  <div className="flex items-center gap-3">
    <Icon className={`h-5 w-5 ${className}`} aria-hidden="true" />
    <div>
      <dt className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</dt>
      <dd className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{value}</dd>
    </div>
  </div>
);

export const BatchSummary = ({ summary }) => {
  const chart = useChartTheme();
  const { total, spam, ham } = summary;
  const data = [
    { name: 'Spam', value: spam, color: chart.spam },
    { name: 'Not spam', value: ham, color: chart.ham },
  ];

  return (
    <Card aria-labelledby="batch-summary-heading">
      <h2
        id="batch-summary-heading"
        className="mb-4 text-base font-semibold text-slate-900 dark:text-white"
      >
        Summary
      </h2>
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div
          className="relative h-36 w-36 shrink-0"
          role="img"
          aria-label={`${formatNumber(spam)} spam and ${formatNumber(ham)} not spam out of ${formatNumber(total)} messages`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="62%"
                outerRadius="100%"
                paddingAngle={total > 1 ? 2 : 0}
                stroke="none"
                isAnimationActive
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip {...chart.tooltip} />
            </PieChart>
          </ResponsiveContainer>
          <div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              {formatPercent(total ? spam / total : 0, 0)}
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">spam</span>
          </div>
        </div>
        <dl className="grid w-full grid-cols-3 gap-4">
          <Stat icon={Inbox} label="Total" value={formatNumber(total)} className="text-slate-500" />
          <Stat
            icon={ShieldAlert}
            label="Spam"
            value={formatNumber(spam)}
            className="text-red-600 dark:text-red-400"
          />
          <Stat
            icon={ShieldCheck}
            label="Not spam"
            value={formatNumber(ham)}
            className="text-emerald-600 dark:text-emerald-400"
          />
        </dl>
      </div>
    </Card>
  );
};
