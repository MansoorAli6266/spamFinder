import { useId } from 'react';
import { useFormik } from 'formik';
import { AlertCircle, FlaskConical, LogIn, Mail } from 'lucide-react';
import { DEMO_INBOX } from '../../utils/constants';
import { cn } from '../../utils/cn';
import { demoSignInSchema } from '../../utils/validators';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { inputClasses } from '../common/Select';

/** Simulated sign-in. Only an email is asked for — never a password. */
export const DemoSignIn = ({ onSignIn, isSigningIn = false }) => {
  const ids = { email: useId(), error: useId(), note: useId() };
  const formik = useFormik({
    initialValues: { email: DEMO_INBOX.DEFAULT_EMAIL },
    validationSchema: demoSignInSchema,
    onSubmit: ({ email }) => onSignIn({ email }),
  });
  const showError = Boolean(formik.errors.email) && formik.touched.email;

  return (
    <Card className="mx-auto w-full max-w-md">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white dark:bg-indigo-500 dark:text-slate-950">
          <Mail className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
          Sign in to the demo inbox
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Load 100 sample emails and let the model check every one for spam.
        </p>
      </div>

      <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label
            htmlFor={ids.email}
            className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            Email address
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="off"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={isSigningIn}
            aria-invalid={showError || undefined}
            aria-describedby={[ids.note, showError && ids.error].filter(Boolean).join(' ')}
            className={cn(inputClasses, 'h-11 px-3.5', showError && 'border-red-500')}
          />
          {showError && (
            <p
              id={ids.error}
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {formik.errors.email}
            </p>
          )}
        </div>
        <Button type="submit" size="lg" className="w-full" leftIcon={LogIn} isLoading={isSigningIn}>
          {isSigningIn ? 'Signing in…' : 'Sign in to demo inbox'}
        </Button>
      </form>

      <p
        id={ids.note}
        className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
      >
        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Simulation: no password is needed and no real email account is accessed. Any email address
        opens the same built-in sample inbox.
      </p>
    </Card>
  );
};
