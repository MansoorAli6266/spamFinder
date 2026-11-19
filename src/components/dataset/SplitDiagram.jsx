import { formatNumber, formatPercent } from '../../utils/formatters';

export const SplitDiagram = ({ trainSize, testSize }) => {
  const total = trainSize + testSize;
  const trainShare = trainSize / total;
  const testShare = testSize / total;
  return (
    <figure>
      <div
        role="img"
        aria-label={`${formatPercent(trainShare, 0)} training (${formatNumber(trainSize)} messages) and ${formatPercent(testShare, 0)} testing (${formatNumber(testSize)} messages).`}
        className="flex h-16 w-full overflow-hidden rounded-xl text-sm font-semibold"
      >
        <div
          className="flex items-center justify-center bg-indigo-600 px-2 text-white dark:bg-indigo-500 dark:text-slate-950"
          style={{ width: `${trainShare * 100}%` }}
          aria-hidden="true"
        >
          <span className="whitespace-nowrap">Training · {formatPercent(trainShare, 0)}</span>
        </div>
        <div
          className="flex items-center justify-center bg-amber-400 px-2 text-amber-950"
          style={{ width: `${testShare * 100}%` }}
          aria-hidden="true"
        >
          <span className="whitespace-nowrap">
            <span className="hidden sm:inline">Test · </span>
            {formatPercent(testShare, 0)}
          </span>
        </div>
      </div>
      <figcaption className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-300">
        <p>
          <strong className="text-slate-900 dark:text-white">{formatNumber(trainSize)}</strong>{' '}
          messages to train the models.
        </p>
        <p className="sm:text-right">
          <strong className="text-slate-900 dark:text-white">{formatNumber(testSize)}</strong>{' '}
          unseen messages to test them.
        </p>
      </figcaption>
    </figure>
  );
};
