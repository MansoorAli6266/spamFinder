import { forwardRef, useId, useImperativeHandle, useRef } from 'react';
import { useFormik } from 'formik';
import { AlertCircle, Eraser, Languages, ScanSearch } from 'lucide-react';
import { DEFAULT_MODEL_ID, LIMITS } from '../../utils/constants';
import { cn } from '../../utils/cn';
import { isLikelyNonEnglish, messageSchema } from '../../utils/validators';
import { Button } from '../common/Button';
import { inputClasses } from '../common/Select';
import { CharCounter } from './CharCounter';
import { ModelSelector } from './ModelSelector';
import { SampleMessages } from './SampleMessages';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform ?? '');

/**
 * Formik + Yup form for a single message. Exposes `reset()` and `focus()` via ref.
 * onSubmit receives `{ message (trimmed), model }`.
 */
export const MessageForm = forwardRef(
  ({ onSubmit, onClear, isSubmitting = false, initialModel = DEFAULT_MODEL_ID }, ref) => {
    const textareaRef = useRef(null);
    const ids = {
      field: useId(),
      counter: useId(),
      error: useId(),
      warning: useId(),
      hint: useId(),
    };

    const formik = useFormik({
      initialValues: { message: '', model: initialModel },
      validationSchema: messageSchema,
      onSubmit: ({ message, model }) => onSubmit({ message: message.trim(), model }),
    });

    const { values, errors, touched, dirty, isValid } = formik;

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          formik.resetForm({ values: { message: '', model: formik.values.model } });
          textareaRef.current?.focus();
        },
        focus: () => textareaRef.current?.focus(),
      }),
      [formik],
    );

    const canSubmit = dirty && isValid && !isSubmitting;
    const showError =
      Boolean(errors.message) && (touched.message || values.message.length > LIMITS.MESSAGE_MAX);
    const showLanguageWarning = isLikelyNonEnglish(values.message);

    const describedBy = [
      ids.counter,
      ids.hint,
      showError && ids.error,
      showLanguageWarning && ids.warning,
    ]
      .filter(Boolean)
      .join(' ');

    const handleKeyDown = (event) => {
      if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (canSubmit) formik.handleSubmit();
        else formik.setFieldTouched('message', true);
      }
    };

    const handleClear = () => {
      formik.resetForm({ values: { message: '', model: values.model } });
      onClear?.();
      textareaRef.current?.focus();
    };

    const handleSample = (text) => {
      formik.setFieldValue('message', text);
      textareaRef.current?.focus();
    };

    return (
      <form
        onSubmit={formik.handleSubmit}
        noValidate
        className="space-y-5"
        aria-label="Check a message"
      >
        <div>
          <div className="mb-1.5 flex items-end justify-between gap-2">
            <label
              htmlFor={ids.field}
              className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Message
            </label>
            <CharCounter
              id={ids.counter}
              count={values.message.length}
              max={LIMITS.MESSAGE_MAX}
              min={LIMITS.MESSAGE_MIN}
            />
          </div>
          <textarea
            ref={textareaRef}
            id={ids.field}
            name="message"
            rows={8}
            value={values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            onKeyDown={handleKeyDown}
            placeholder="Paste an English SMS or email text here…"
            aria-invalid={showError || undefined}
            aria-describedby={describedBy}
            disabled={isSubmitting}
            className={cn(
              inputClasses,
              'block min-h-[10rem] resize-y px-3.5 py-3 leading-relaxed disabled:opacity-70',
              showError &&
                'border-red-500 focus:border-red-500 focus:ring-red-500/40 dark:border-red-500',
            )}
          />
          <p id={ids.hint} className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
            Text only — no attachments or sender details. Press{' '}
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1 font-sans text-[11px] dark:border-slate-600 dark:bg-slate-800">
              {isMac ? '⌘' : 'Ctrl'} + Enter
            </kbd>{' '}
            to analyze.
          </p>
          {showError && (
            <p
              id={ids.error}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {errors.message}
            </p>
          )}
          {showLanguageWarning && (
            <p
              id={ids.warning}
              role="status"
              className="mt-2 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
            >
              <Languages className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Only English is supported; results may be inaccurate.
            </p>
          )}
        </div>

        <SampleMessages onSelect={handleSample} disabled={isSubmitting} />

        <ModelSelector
          value={values.model}
          onChange={(id) => formik.setFieldValue('model', id)}
          disabled={isSubmitting}
        />

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={handleClear}
            disabled={isSubmitting || values.message.length === 0}
            leftIcon={Eraser}
          >
            Clear
          </Button>
          <Button
            type="submit"
            disabled={!canSubmit}
            isLoading={isSubmitting}
            leftIcon={ScanSearch}
            className="sm:min-w-[9rem]"
          >
            {isSubmitting ? 'Analyzing…' : 'Analyze'}
          </Button>
        </div>
      </form>
    );
  },
);

MessageForm.displayName = 'MessageForm';
