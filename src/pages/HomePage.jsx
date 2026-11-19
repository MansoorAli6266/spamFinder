import { Link } from 'react-router-dom';
import { BarChart3, Database, Layers, ScanSearch, ShieldCheck, Target } from 'lucide-react';
import { PipelineFlow } from '../components/about/PipelineFlow';
import { ScopeLists } from '../components/about/ScopeLists';
import { Button } from '../components/common/Button';
import { StatCard } from '../components/dataset/StatCard';
import { HOME_PIPELINE, MODELS } from '../utils/constants';

const HIGHLIGHTS = [
  {
    label: 'Best accuracy',
    value: '98.7%',
    hint: 'Linear SVM on 1,034 test messages',
    icon: Target,
  },
  {
    label: 'Labelled messages',
    value: '5,169',
    hint: 'SMS Spam Collection (after cleaning)',
    icon: Database,
  },
  {
    label: 'Models compared',
    value: String(MODELS.length),
    hint: MODELS.map((m) => m.shortName).join(' · '),
    icon: Layers,
  },
];

export const HomePage = () => (
  <div className="space-y-14 sm:space-y-20">
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-slate-50 px-6 py-12 sm:px-12 sm:py-16 dark:border-slate-800 dark:from-indigo-500/10 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-500/30">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          University AI project
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Spam Email Detector
        </h1>
        <p className="mt-4 text-base text-slate-700 sm:text-lg dark:text-slate-300">
          Paste an English message and a machine-learning model tells you whether it is{' '}
          <strong className="font-semibold">Spam</strong> or{' '}
          <strong className="font-semibold">Not Spam</strong> — with a confidence percentage.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button as={Link} to="/detect" size="lg" leftIcon={ScanSearch}>
            Check a Message
          </Button>
          <Button as={Link} to="/models" size="lg" variant="secondary" leftIcon={BarChart3}>
            See Model Performance
          </Button>
        </div>
      </div>
      <ShieldCheck
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 hidden h-72 w-72 text-indigo-600/10 md:block dark:text-indigo-400/10"
        strokeWidth={1}
      />
    </section>

    <section aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Key numbers
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <StatCard key={h.label} {...h} />
        ))}
      </div>
    </section>

    <section aria-labelledby="how-heading">
      <h2
        id="how-heading"
        className="mb-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        How it works
      </h2>
      <p className="mb-6 text-slate-600 dark:text-slate-400">
        Five steps from your message to a verdict.
      </p>
      <PipelineFlow steps={HOME_PIPELINE} label="How it works" />
    </section>

    <section aria-labelledby="scope-heading">
      <h2
        id="scope-heading"
        className="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
      >
        What it does — and doesn&apos;t
      </h2>
      <ScopeLists />
    </section>
  </div>
);
