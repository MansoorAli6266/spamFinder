import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ResultCard } from './ResultCard';

const makeResult = (label) => ({
  id: `r-${label}`,
  label,
  confidence: label === 'spam' ? 0.964 : 0.912,
  probabilities: label === 'spam' ? { spam: 0.964, ham: 0.036 } : { spam: 0.088, ham: 0.912 },
  model: 'svm',
  topTokens:
    label === 'spam'
      ? [
          { token: 'prize', weight: 2 },
          { token: 'claim', weight: 1.9 },
        ]
      : [{ token: 'lunch', weight: -1.1 }],
  latencyMs: 612,
  createdAt: '2026-11-19T10:00:00.000Z',
});

describe('ResultCard', () => {
  it('renders the SPAM badge for a spam result', () => {
    render(
      <ResultCard
        result={makeResult('spam')}
        message="Claim your prize now"
        onCheckAnother={() => {}}
      />,
    );
    expect(screen.getByText('SPAM')).toBeInTheDocument();
    expect(screen.queryByText('NOT SPAM')).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /96\.4% confident this message is spam/i }),
    ).toBeInTheDocument();
    // Spam tokens are highlighted inside the original message
    expect(screen.getByText('prize', { selector: 'mark' })).toBeInTheDocument();
  });

  it('renders the NOT SPAM badge for a ham result', () => {
    render(
      <ResultCard result={makeResult('ham')} message="Lunch tomorrow?" onCheckAnother={() => {}} />,
    );
    expect(screen.getByText('NOT SPAM')).toBeInTheDocument();
    expect(screen.queryByText('SPAM')).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /91\.2% confident this message is not spam/i }),
    ).toBeInTheDocument();
  });

  it('shows meta info, the disclaimer and the saved indicator', () => {
    render(
      <ResultCard result={makeResult('spam')} message="x" isSaved onCheckAnother={() => {}} />,
    );
    expect(screen.getByText('Linear SVM')).toBeInTheDocument();
    expect(screen.getByText('612 ms')).toBeInTheDocument();
    expect(screen.getByText(/this tool is a helper, not perfect/i)).toBeInTheDocument();
    expect(screen.getByText(/saved to history/i)).toBeInTheDocument();
  });

  it('calls onCheckAnother and onSave', async () => {
    const user = userEvent.setup();
    const onCheckAnother = vi.fn();
    const onSave = vi.fn();
    render(
      <ResultCard
        result={makeResult('ham')}
        message="x"
        onSave={onSave}
        onCheckAnother={onCheckAnother}
      />,
    );
    await user.click(screen.getByRole('button', { name: /check another/i }));
    await user.click(screen.getByRole('button', { name: /^save$/i }));
    expect(onCheckAnother).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
