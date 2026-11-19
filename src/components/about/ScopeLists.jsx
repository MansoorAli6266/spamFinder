import { CheckCircle2, XCircle } from 'lucide-react';
import { SCOPE } from '../../utils/constants';
import { Card } from '../common/Card';

const ScopeList = ({ title, items, positive }) => {
  const Icon = positive ? CheckCircle2 : XCircle;
  return (
    <Card>
      <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
          >
            <Icon
              className={
                positive
                  ? 'mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400'
                  : 'mt-0.5 h-4 w-4 shrink-0 text-slate-500'
              }
              aria-hidden="true"
            />
            <span>
              <span className="sr-only">{positive ? 'Does: ' : 'Does not: '}</span>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export const ScopeLists = () => (
  <div className="grid gap-4 md:grid-cols-2">
    <ScopeList title="What it does" items={SCOPE.will} positive />
    <ScopeList title="What it doesn't do" items={SCOPE.wont} positive={false} />
  </div>
);
