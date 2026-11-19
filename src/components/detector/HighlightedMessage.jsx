import { useMemo } from 'react';

const WORD_SPLIT = /([\p{L}\p{N}']+)/u;
const normalize = (word) => word.toLowerCase().replace(/'/g, '');

/** Renders the original text with spam-leaning tokens wrapped in <mark>. */
export const HighlightedMessage = ({ message = '', tokens = [] }) => {
  const spamTokens = useMemo(
    () => new Set(tokens.filter((t) => t.weight > 0).map((t) => t.token.toLowerCase())),
    [tokens],
  );

  const parts = useMemo(() => message.split(WORD_SPLIT), [message]);

  return (
    <div>
      <p className="sr-only">Words that pushed the result towards spam are highlighted.</p>
      <p className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-800 dark:bg-slate-950 dark:text-slate-200">
        {parts.map((part, i) =>
          i % 2 === 1 && spamTokens.has(normalize(part)) ? (
            <mark
              key={i}
              className="rounded bg-red-100 px-0.5 font-semibold text-red-900 underline decoration-red-400 decoration-2 underline-offset-2 dark:bg-red-500/25 dark:text-red-100"
            >
              {part}
            </mark>
          ) : (
            part
          ),
        )}
      </p>
    </div>
  );
};
