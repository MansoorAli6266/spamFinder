import { AlertTriangle, BookMarked, Cpu, Info, Target, Users, Workflow } from 'lucide-react';
import { LimitationsList } from '../components/about/LimitationsList';
import { PipelineFlow } from '../components/about/PipelineFlow';
import { ReferencesList } from '../components/about/ReferencesList';
import { ScopeLists } from '../components/about/ScopeLists';
import { TeamCard } from '../components/about/TeamCard';
import { Card, CardHeader } from '../components/common/Card';
import { tableHeadClasses, thClasses } from '../components/common/SortableHeader';
import { PageHeader } from '../components/layout/PageHeader';
import { FULL_PIPELINE, TEAM } from '../utils/constants';

const COMPARISON = [
  {
    aspect: 'Models',
    classical: 'Naive Bayes, Logistic Regression, Linear SVM',
    deep: 'BERT and other transformers',
  },
  { aspect: 'Features', classical: 'TF-IDF word weights', deep: 'Learned contextual embeddings' },
  {
    aspect: 'Training data needed',
    classical: 'Thousands of messages',
    deep: 'Much more, or a large pre-trained model',
  },
  { aspect: 'Hardware', classical: 'Any laptop CPU, seconds to train', deep: 'GPU recommended' },
  {
    aspect: 'Explainability',
    classical: 'Easy — we can show which words mattered',
    deep: 'Harder to explain',
  },
  { aspect: 'Understands context', classical: 'No (bag of words)', deep: 'Yes' },
  { aspect: 'In this project', classical: 'Used', deep: 'Future work' },
];

const Section = ({ id, icon, title, children }) => (
  <Card aria-labelledby={id}>
    <CardHeader id={id} icon={icon} title={title} />
    {children}
  </Card>
);

export const AboutPage = () => (
  <>
    <PageHeader
      icon={Info}
      title="About the project"
      description="A university AI project that detects spam in English text messages using classical machine learning."
    />
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Section id="aim" icon={Target} title="Aim">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Build a simple, explainable tool that reads an English message and tells the user
            whether it is
            <strong> Spam</strong> or <strong>Not Spam</strong>, together with a confidence
            percentage — and compare three classical models to see which works best.
          </p>
        </Section>
        <Section id="problem" icon={AlertTriangle} title="Problem statement">
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Spam messages waste time and are often used for scams and phishing. Many people cannot
            easily tell a fake prize or &quot;urgent account&quot; message from a real one. A fast
            second opinion, based on patterns learned from thousands of labelled messages, can help
            users stay careful.
          </p>
        </Section>
      </div>

      <Section id="pipeline" icon={Workflow} title="Pipeline">
        <PipelineFlow steps={FULL_PIPELINE} label="Project pipeline" />
      </Section>

      <Section id="scope" icon={Info} title="Scope">
        <ScopeLists />
      </Section>

      <Section id="ml-vs-dl" icon={Cpu} title="Classical ML vs deep learning">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[32rem] text-sm">
            <caption className="sr-only">
              Comparison of classical machine learning and deep learning for this task
            </caption>
            <thead className={tableHeadClasses}>
              <tr>
                <th scope="col" className={thClasses}>
                  Aspect
                </th>
                <th scope="col" className={thClasses}>
                  Classical ML (this project)
                </th>
                <th scope="col" className={thClasses}>
                  Deep learning (future work)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {COMPARISON.map((row) => (
                <tr key={row.aspect}>
                  <th
                    scope="row"
                    className="px-3 py-2.5 text-left font-medium text-slate-900 dark:text-white"
                  >
                    {row.aspect}
                  </th>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                    {row.classical}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{row.deep}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <section aria-labelledby="team-heading">
        <h2
          id="team-heading"
          className="mb-4 flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          Team
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TEAM.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section id="limitations" icon={AlertTriangle} title="Limitations">
          <LimitationsList />
        </Section>
        <Section id="references" icon={BookMarked} title="References">
          <ReferencesList />
        </Section>
      </div>
    </div>
  </>
);
