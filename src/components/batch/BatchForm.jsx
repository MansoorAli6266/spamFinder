import { useId } from 'react';
import { useFormik } from 'formik';
import { AlertCircle, Eraser, FileText, ListChecks } from 'lucide-react';
import { BATCH_SAMPLE } from '../../api/mock/mockData';
import { DEFAULT_MODEL_ID, LIMITS } from '../../utils/constants';
import { cn } from '../../utils/cn';
import { batchSchema, parseBatchLines } from '../../utils/validators';
import { Button } from '../common/Button';
import { inputClasses } from '../common/Select';
import { ModelSelector } from '../detector/ModelSelector';

export const BatchForm = ({
  onSubmit,
  onClear,
  isSubmitting = false,
  initialModel = DEFAULT_MODEL_ID,
}) => {
  const ids = { field: useId(), count: useId(), error: useId() };

  const formik = useFormik({
    initialValues: { messages: '', model: initialModel },
    validationSchema: batchSchema,
    onSubmit: ({ messages, model }) => onSubmit({ messages: parseBatchLines(messages), model }),
  });

  const { values, errors, touched, dirty, isValid } = formik;
  const lineCount = parseBatchLines(values.messages).length;
  const tooMany = lineCount > LIMITS.BATCH_MAX_LINES;
  const showError = Boolean(errors.messages) && (touched.messages || tooMany);
  const canSubmit = dirty && isValid && !isSubmitting;

  const handleClear = () => {
    formik.resetForm({ values: { messages: '', model: values.model } });
    onClear?.();
  };

  return (
    <form
      onSubmit={formik.handleSubmit}
      noValidate
      className="space-y-5"
      aria-label="Check many messages"
    >
      <div>
        <div className="mb-1.5 flex items-end justify-between gap-2">
          <label
            htmlFor={ids.field}
            className="text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            Messages{' '}
            <span className="font-normal text-slate-600 dark:text-slate-400">(one per line)</span>
          </label>
          <p
            id={ids.count}
            className={cn(
              'text-xs tabular-nums',
              tooMany
                ? 'font-semibold text-red-700 dark:text-red-400'
                : 'text-slate-600 dark:text-slate-400',
            )}
          >
            {lineCount} / {LIMITS.BATCH_MAX_LINES} messages
          </p>
        </div>
        <textarea
          id={ids.field}
          name="messages"
          rows={10}
          value={values.messages}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder={'First message…\nSecond message…\nEmpty lines are ignored.'}
          aria-invalid={showError || undefined}
          aria-describedby={[ids.count, showError && ids.error].filter(Boolean).join(' ')}
          disabled={isSubmitting}
          className={cn(
            inputClasses,
            'block min-h-[12rem] resize-y px-3.5 py-3 font-mono text-[13px] leading-relaxed',
            showError && 'border-red-500 dark:border-red-500',
          )}
        />
        {showError && (
          <p
            id={ids.error}
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {errors.messages}
          </p>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 -ml-2"
          leftIcon={FileText}
          disabled={isSubmitting}
          onClick={() => formik.setFieldValue('messages', BATCH_SAMPLE)}
        >
          Load sample messages
        </Button>
      </div>

      <ModelSelector
        value={values.model}
        onChange={(id) => formik.setFieldValue('model', id)}
        disabled={isSubmitting}
      />

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          variant="secondary"
          onClick={handleClear}
          disabled={isSubmitting || !values.messages}
          leftIcon={Eraser}
        >
          Clear
        </Button>
        <Button type="submit" disabled={!canSubmit} isLoading={isSubmitting} leftIcon={ListChecks}>
          {isSubmitting
            ? 'Checking…'
            : lineCount > 0
              ? `Check ${lineCount} ${lineCount === 1 ? 'message' : 'messages'}`
              : 'Check messages'}
        </Button>
      </div>
    </form>
  );
};
