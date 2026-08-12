// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AssessmentPilotResults } from '@/components/assessment/pilot/AssessmentPilotResults';
import { finalizeGradedAssessmentAttempt } from '@/lib/assessment/grading/finalizeGradedAttempt';
import { sessionSuccess } from '@/lib/assessment/session/errors';
import { addCorrectResponses } from '@/tests/fixtures/grading';
import { makeAttempt, makeDraftRegistry } from '@/tests/fixtures/session-engine';

afterEach(cleanup);

describe('AssessmentPilotResults', () => {
  it('shows manual-required summary and progressively reveals named review links', () => {
    const registry = makeDraftRegistry();
    const attempt = addCorrectResponses(makeAttempt(), registry, true);
    const finalized = finalizeGradedAssessmentAttempt({
      attempt,
      registry,
      now: () => new Date('2026-07-26T10:30:00.000Z'),
      idFactory: () => 'result-pilot-ui',
    });
    if (!finalized.ok) throw new Error('graded fixture should finalize');
    render(
      <AssessmentPilotResults
        go={vi.fn()}
        registry={registry}
        resultResult={sessionSuccess(finalized.value.result)}
      />,
    );
    expect(screen.getByRole('heading', { name: 'This set shows a strong grasp of the material' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Review the open response' })).toHaveAttribute('href', '#instructional-review');
    expect(screen.getByText(/Automatic subtotal:/i)).toBeInTheDocument();
    expect(screen.getByText(/open responses are not automatically scored/i)).toBeInTheDocument();
    const questionSummaries = screen.getAllByText(/Question \d/);
    expect(questionSummaries).toHaveLength(9);
    expect(screen.queryByText('Review related notes')).not.toBeInTheDocument();
    const firstReview = questionSummaries[0].closest('details');
    if (!firstReview) throw new Error('Expected a question review disclosure.');
    firstReview.open = true;
    fireEvent(firstReview, new Event('toggle'));
    expect(screen.getByRole('link', { name: /Review notes for .+, question 1/i }))
      .toBeInTheDocument();
  });

  it('renders an integrity state for a corrupted grading snapshot', () => {
    const registry = makeDraftRegistry();
    const attempt = addCorrectResponses(makeAttempt(), registry);
    const finalized = finalizeGradedAssessmentAttempt({
      attempt,
      registry,
      idFactory: () => 'result-corrupt-ui',
    });
    if (!finalized.ok) throw new Error('graded fixture should finalize');
    const corrupted = {
      ...finalized.value.result,
      grading: finalized.value.result.grading
        ? { ...finalized.value.result.grading, correctCount: 0 }
        : undefined,
    };
    render(
      <AssessmentPilotResults
        go={vi.fn()}
        registry={registry}
        resultResult={sessionSuccess(corrupted)}
      />,
    );
    expect(screen.getByRole('heading', { name: 'We cannot safely show feedback for this result' })).toBeInTheDocument();
    expect(screen.getByText(/no score or recommendation has been substituted/i)).toBeInTheDocument();
    expect(screen.getByText('Technical details').closest('details')).not.toHaveAttribute('open');
  });
});
