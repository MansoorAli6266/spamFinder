import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LIMITS } from '../../utils/constants';
import { VALIDATION_MESSAGES } from '../../utils/validators';
import { MessageForm } from './MessageForm';

const setup = () => {
  const onSubmit = vi.fn();
  const user = userEvent.setup();
  render(<MessageForm onSubmit={onSubmit} />);
  const textarea = screen.getByLabelText('Message');
  const analyze = screen.getByRole('button', { name: /analyze/i });
  return { onSubmit, user, textarea, analyze };
};

describe('MessageForm validation', () => {
  it('shows a required error when the message is left empty', async () => {
    const { user, textarea, analyze, onSubmit } = setup();
    await user.click(textarea);
    await user.tab();
    expect(await screen.findByText(VALIDATION_MESSAGES.required)).toBeInTheDocument();
    expect(analyze).toBeDisabled();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('treats whitespace-only input as empty', async () => {
    const { user, textarea } = setup();
    await user.type(textarea, '     ');
    await user.tab();
    expect(await screen.findByText(VALIDATION_MESSAGES.required)).toBeInTheDocument();
  });

  it('shows a min-length error for messages that are too short', async () => {
    const { user, textarea, analyze } = setup();
    await user.type(textarea, 'hi');
    await user.tab();
    expect(await screen.findByText(VALIDATION_MESSAGES.tooShort)).toBeInTheDocument();
    expect(analyze).toBeDisabled();
  });

  it('shows a max-length error for messages that are too long', async () => {
    const { textarea, analyze } = setup();
    fireEvent.change(textarea, { target: { value: 'a'.repeat(LIMITS.MESSAGE_MAX + 1) } });
    expect(await screen.findByText(VALIDATION_MESSAGES.tooLong)).toBeInTheDocument();
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(analyze).toBeDisabled();
  });

  it('submits a trimmed, valid message with the selected model', async () => {
    const { user, textarea, analyze, onSubmit } = setup();
    await user.type(textarea, '  Are we still meeting for lunch?  ');
    await waitFor(() => expect(analyze).toBeEnabled());
    await user.click(analyze);
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        message: 'Are we still meeting for lunch?',
        model: 'svm',
      }),
    );
  });

  it('shows a soft (non-blocking) warning for non-English text', async () => {
    const { textarea, analyze } = setup();
    fireEvent.change(textarea, { target: { value: 'آپ نے ایک انعام جیتا ہے' } });
    expect(await screen.findByText(/only english is supported/i)).toBeInTheDocument();
    await waitFor(() => expect(analyze).toBeEnabled());
  });
});
