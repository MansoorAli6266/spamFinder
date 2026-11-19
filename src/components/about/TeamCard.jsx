import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const TeamCard = ({ member }) => {
  const { name, rollNo, program, role, responsibilities } = member;
  return (
    <Card as="article" className="flex h-full flex-col">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-base font-bold text-white dark:bg-indigo-500 dark:text-slate-950"
        >
          {initials(name)}
        </span>
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900 dark:text-white">{name}</h3>
          <Badge tone="primary" className="mt-1">
            {role}
          </Badge>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div>
          <dt className="text-slate-600 dark:text-slate-400">Roll number</dt>
          <dd className="font-medium text-slate-900 dark:text-slate-100">{rollNo}</dd>
        </div>
        <div>
          <dt className="text-slate-600 dark:text-slate-400">Program</dt>
          <dd className="font-medium text-slate-900 dark:text-slate-100">{program}</dd>
        </div>
      </dl>
      <h4 className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
        Responsibilities
      </h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 marker:text-indigo-500 dark:text-slate-300">
        {responsibilities.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </Card>
  );
};
