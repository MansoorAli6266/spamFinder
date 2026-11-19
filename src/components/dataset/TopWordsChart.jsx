import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useChartTheme } from '../../hooks/useChartTheme';
import { Tabs } from '../common/Tabs';

const TABS = [
  { id: 'spam', label: 'Spam words' },
  { id: 'ham', label: 'Not-spam words' },
];

const WordsBar = ({ words, color, chart, kind }) => (
  <div
    className="w-full"
    style={{ height: Math.max(240, words.length * 30) }}
    role="img"
    aria-label={`Most frequent ${kind} words: ${words.map((w) => `${w.word} (${w.count})`).join(', ')}.`}
  >
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={words} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke={chart.grid} />
        <XAxis
          type="number"
          tick={{ fill: chart.text, fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="category"
          dataKey="word"
          width={64}
          tick={{ fill: chart.text, fontSize: 12, fontFamily: 'ui-monospace, monospace' }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          {...chart.tooltip}
          cursor={{ fill: chart.cursor }}
          formatter={(v) => [v, 'Count']}
        />
        <Bar dataKey="count" fill={color} radius={[0, 6, 6, 0]} barSize={18} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const TopWordsChart = ({ spamWords, hamWords }) => {
  const [tab, setTab] = useState('spam');
  const chart = useChartTheme();
  return (
    <Tabs tabs={TABS} value={tab} onChange={setTab} label="Word list">
      {(id) =>
        id === 'spam' ? (
          <WordsBar words={spamWords} color={chart.spam} chart={chart} kind="spam" />
        ) : (
          <WordsBar words={hamWords} color={chart.ham} chart={chart} kind="not-spam" />
        )
      }
    </Tabs>
  );
};
