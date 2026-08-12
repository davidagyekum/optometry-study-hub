// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CuratedPracticeLanding } from '@/components/assessment/curated/CuratedPracticeLanding';
import type { CuratedPracticeDefinition } from '@/lib/assessment/curated/definition';
import { sessionIssue, sessionSuccess } from '@/lib/assessment/session/errors';
import {
  dummyCuratedDefinition,
} from '@/tests/fixtures/assessment/dummyCuratedExperience';
import { makeResult } from '@/tests/fixtures/session-engine';

function definitionWithWrittenPractice(): CuratedPracticeDefinition {
  return {
    ...dummyCuratedDefinition,
    summary: {
      ...dummyCuratedDefinition.summary,
      supportsWrittenPractice: true,
    },
    learner: {
      ...dummyCuratedDefinition.learner,
      writtenQuestionCount: 1,
    },
  };
}

function makeDummyAttempt() {
  if (!dummyCuratedDefinition.registryResult.ok) {
    throw new Error('Dummy registry unavailable.');
  }
  const created = dummyCuratedDefinition.createAttempt(
    dummyCuratedDefinition.defaultRequest(),
    {} as never,
    dummyCuratedDefinition.registryResult.value,
  );
  if (!created.ok) throw new Error('Dummy attempt unavailable.');
  return created.value;
}

function props(overrides: Partial<React.ComponentProps<typeof CuratedPracticeLanding>> = {}) {
  const attempt = makeDummyAttempt();
  return {
    definition: definitionWithWrittenPractice(),
    attemptSelection: { candidates: [], issues: [] },
    latestResult: makeResult(attempt),
    latestWrittenResult: { ...makeResult(attempt), id: 'written-result' },
    availability: { unseen: 1, missed: 0, weakTopics: 0, challenge: 0 },
    go: vi.fn(),
    onStart: vi.fn(() => sessionSuccess(attempt)),
    onDiscardCandidates: vi.fn(() => sessionSuccess(undefined)),
    onReplaceCandidates: vi.fn(() => sessionSuccess(attempt)),
    ...overrides,
  } satisfies React.ComponentProps<typeof CuratedPracticeLanding>;
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('CuratedPracticeLanding', () => {
  it('starts from the existing recommendation and progressively reveals other modes', () => {
    const landingProps = props();
    render(<CuratedPracticeLanding {...landingProps} />);

    expect(screen.getByRole('heading', {
      name: 'Start with the recommended practice',
    })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {
      name: 'Start recommended practice',
    }));
    expect(landingProps.onStart).toHaveBeenCalledWith(
      landingProps.definition.defaultRequest(),
    );

    const alternatives = screen.getByRole('heading', {
      name: 'Or choose a shorter session',
    }).parentElement;
    expect(alternatives).not.toBeNull();
    expect(within(alternatives as HTMLElement).getAllByRole('button')).toHaveLength(2);
    const moreWays = screen.getByText('More ways to practise').closest('details');
    expect(moreWays).not.toHaveAttribute('open');

    fireEvent.click(screen.getByText('More ways to practise'));
    expect(moreWays).toHaveAttribute('open');
    expect(screen.getByRole('heading', { name: 'Targeted practice' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Custom practice' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Written practice' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Questions you missed/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Questions you missed/i }))
      .toHaveTextContent('0 of 1 available');

    fireEvent.click(screen.getByRole('button', { name: /Questions you haven’t seen/i }));
    expect(landingProps.onStart).toHaveBeenLastCalledWith({
      profileId: 'targeted',
      strategy: 'unseen',
      requestedCount: 1,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Start custom practice' }));
    expect(landingProps.onStart).toHaveBeenLastCalledWith({
      profileId: 'custom',
      strategy: 'custom',
      requestedCount: 1,
      sectionIds: ['av-media-chambers'],
      formats: ['single_best_answer'],
      difficulties: ['foundation', 'intermediate', 'advanced'],
    });

    fireEvent.click(screen.getByRole('button', { name: 'Start written practice' }));
    expect(landingProps.onStart).toHaveBeenLastCalledWith({
      profileId: 'written',
      requestedCount: 1,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Review latest result' }));
    expect(landingProps.go).toHaveBeenCalledWith('assessment-result', 'result-fixed');
    fireEvent.click(screen.getByRole('button', { name: 'Review latest written result' }));
    expect(landingProps.go).toHaveBeenCalledWith('assessment-result', 'written-result');
  });

  it('prioritizes resuming a compatible active attempt', () => {
    const attempt = makeDummyAttempt();
    const landingProps = props({
      attemptSelection: {
        candidates: [attempt],
        compatibleAttempt: attempt,
        issues: [],
      },
    });
    render(<CuratedPracticeLanding {...landingProps} />);

    expect(screen.getByRole('heading', { name: 'Continue where you left off' }))
      .toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Start recommended practice' }))
      .not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Resume practice' }));
    expect(landingProps.go).toHaveBeenCalledWith('assessment', attempt.id);
  });

  it('keeps recovery blocking and replaces with the existing default request', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const attempt = makeDummyAttempt();
    const landingProps = props({
      attemptSelection: {
        candidates: [attempt],
        issues: [sessionIssue('PILOT_MODE_MISMATCH', 'Saved practice is incompatible.')],
      },
    });
    render(<CuratedPracticeLanding {...landingProps} />);

    expect(screen.getByRole('heading', { name: 'Your saved practice needs attention' }))
      .toBeInTheDocument();
    expect(screen.queryByText('More ways to practise')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Quick practice/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {
      name: 'Replace with recommended practice',
    }));
    expect(landingProps.onReplaceCandidates).toHaveBeenCalledWith(
      [attempt.id],
      landingProps.definition.defaultRequest(),
    );
  });
});
