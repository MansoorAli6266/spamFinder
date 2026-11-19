import { tableHeadClasses, thClasses } from '../common/SortableHeader';
import { HistoryRow } from './HistoryRow';

export const HistoryTable = ({ entries, onOpen, onDelete }) => (
  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
    <table className="w-full min-w-[30rem] text-sm">
      <caption className="sr-only">Saved predictions, newest first</caption>
      <thead className={tableHeadClasses}>
        <tr>
          <th scope="col" className={thClasses}>
            Message
          </th>
          <th scope="col" className={`${thClasses} w-32`}>
            Label
          </th>
          <th scope="col" className={`${thClasses} w-28 text-right`}>
            Confidence
          </th>
          <th scope="col" className={`${thClasses} hidden w-44 md:table-cell`}>
            Model
          </th>
          <th scope="col" className={`${thClasses} hidden w-48 lg:table-cell`}>
            Date
          </th>
          <th scope="col" className={`${thClasses} w-14`}>
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
        {entries.map((entry) => (
          <HistoryRow key={entry.id} entry={entry} onOpen={onOpen} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  </div>
);
