// Prevent CSV/formula injection when the file is opened in Excel / Sheets.
const FORMULA_PREFIX = /^[=+\-@\t\r]/;

const escapeCell = (value) => {
  if (value === null || value === undefined) return '';
  let text = String(value);
  if (FORMULA_PREFIX.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/**
 * @param {object[]} rows
 * @param {{ header: string, accessor: (row: object, index: number) => unknown }[]} columns
 */
export const toCsv = (rows, columns) => {
  const header = columns.map((c) => escapeCell(c.header)).join(',');
  const body = rows.map((row, i) => columns.map((c) => escapeCell(c.accessor(row, i))).join(','));
  return [header, ...body].join('\r\n');
};

export const downloadCsv = (filename, rows, columns) => {
  // BOM so Excel opens UTF-8 (e.g. £) correctly.
  const blob = new Blob(['﻿', toCsv(rows, columns)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
};

export const timestampedFilename = (prefix) =>
  `${prefix}-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.csv`;
