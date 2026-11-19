import { getModelName } from './constants';

export const ALL = 'all';

/** Filters history entries by free-text search, label and model. */
export const filterHistory = (entries, { search = '', label = ALL, model = ALL } = {}) => {
  const query = search.trim().toLowerCase();
  return entries.filter(
    (entry) =>
      (label === ALL || entry.label === label) &&
      (model === ALL || entry.model === model) &&
      (!query ||
        entry.message?.toLowerCase().includes(query) ||
        getModelName(entry.model).toLowerCase().includes(query)),
  );
};

export const paginate = (items, page, pageSize) => {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), page: current, pageCount };
};

/** Stable sort by key; strings compare case-insensitively. */
export const sortBy = (items, key, direction = 'asc') => {
  const factor = direction === 'asc' ? 1 : -1;
  return [...items].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'string' && typeof bv === 'string') {
      return av.localeCompare(bv, undefined, { sensitivity: 'base' }) * factor;
    }
    return ((av ?? 0) - (bv ?? 0)) * factor;
  });
};
