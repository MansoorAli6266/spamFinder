import { Search } from 'lucide-react';
import { ALL } from '../../utils/collections';
import { cn } from '../../utils/cn';
import { MODELS } from '../../utils/constants';
import { inputClasses, Select } from '../common/Select';

const LABEL_OPTIONS = [
  { value: ALL, label: 'All' },
  { value: 'spam', label: 'Spam' },
  { value: 'ham', label: 'Not spam' },
];

const MODEL_OPTIONS = [
  { value: ALL, label: 'All models' },
  ...MODELS.map((m) => ({ value: m.id, label: m.name })),
];

export const HistoryFilters = ({
  search,
  onSearchChange,
  label,
  onLabelChange,
  model,
  onModelChange,
}) => (
  <div role="search" className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_10rem_12rem]">
    <div>
      <label
        htmlFor="history-search"
        className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400"
      >
        Search messages
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
        <input
          id="history-search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search text or model…"
          className={cn(inputClasses, 'h-10 pl-9 pr-3')}
        />
      </div>
    </div>
    <Select
      id="history-label"
      label="Label"
      value={label}
      onChange={onLabelChange}
      options={LABEL_OPTIONS}
    />
    <Select
      id="history-model"
      label="Model"
      value={model}
      onChange={onModelChange}
      options={MODEL_OPTIONS}
    />
  </div>
);
