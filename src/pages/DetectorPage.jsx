import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Inbox, ScanSearch, ShieldQuestion } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorState } from '../components/common/ErrorState';
import { MessageForm } from '../components/detector/MessageForm';
import { ResultCard, ResultCardSkeleton } from '../components/detector/ResultCard';
import { PageHeader } from '../components/layout/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { useHistory } from '../hooks/useHistory';
import { usePrediction } from '../hooks/usePrediction';

export const DetectorPage = () => {
  const formRef = useRef(null);
  const resultRef = useRef(null);
  const { defaultModel } = useSettings();
  const { addEntry, isSaved } = useHistory();
  const { mutate, data, error, isPending, isError, reset, variables } = usePrediction();

  // On narrow screens the result renders below the form — bring it into view.
  useEffect(() => {
    if ((data || isError) && window.matchMedia?.('(max-width: 1023px)').matches) {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [data, isError]);

  const handleCheckAnother = () => {
    reset();
    formRef.current?.reset();
  };

  const handleSave = () => {
    addEntry({ ...data, message: variables.message });
    toast.success('Saved to history');
  };

  const renderResult = () => {
    if (isPending) return <ResultCardSkeleton />;
    if (isError) {
      return (
        <ErrorState
          title="Could not analyze the message"
          message={error?.message}
          onRetry={() => mutate(variables)}
        />
      );
    }
    if (data) {
      return (
        <ResultCard
          result={data}
          message={variables?.message}
          isSaved={isSaved(data.id)}
          onSave={handleSave}
          onCheckAnother={handleCheckAnother}
        />
      );
    }
    return (
      <EmptyState
        icon={ShieldQuestion}
        title="Your result will appear here"
        description="Paste a message or pick a sample, choose a model, then press Analyze."
        className="h-full min-h-[18rem]"
      />
    );
  };

  return (
    <>
      <PageHeader
        icon={ScanSearch}
        title="Check a message"
        description="Paste an English SMS or email text. The model labels it Spam or Not Spam and shows how confident it is."
        actions={
          <Button as={Link} to="/inbox" variant="secondary" leftIcon={Inbox}>
            Scan demo inbox
          </Button>
        }
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <Card className="lg:sticky lg:top-24">
          <MessageForm
            ref={formRef}
            onSubmit={(values) => mutate(values)}
            onClear={reset}
            isSubmitting={isPending}
            initialModel={defaultModel}
          />
        </Card>
        <section
          ref={resultRef}
          aria-live="polite"
          aria-busy={isPending}
          aria-label="Analysis result"
          className="scroll-mt-24"
        >
          {renderResult()}
        </section>
      </div>
    </>
  );
};
