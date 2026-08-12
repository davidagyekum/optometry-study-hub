// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { buildRecoveryInsight, ResultRecoverySummary } from '@/components/assessment/review/ResultRecoverySummary';
import type { AssessmentGradingReport, QuestionGradeOutcome } from '@/lib/assessment/grading/types';
import { makePilotBank } from '@/tests/fixtures/session-engine';

afterEach(cleanup);

const questions = makePilotBank().questions.filter((question) => question.format !== 'open_response').slice(0, 3);

function report(statuses: QuestionGradeOutcome['status'][]): AssessmentGradingReport {
  const questionGrades = Object.fromEntries(questions.map((question, index) => {
    const status = statuses[index] ?? 'unanswered';
    const score = status === 'correct' ? 1 : status === 'partial' ? 0.5 : status === 'manual_required' ? null : 0;
    return [question.id, {
      questionId: question.id,
      questionVersion: question.version,
      format: question.format,
      status,
      score,
      maxScore: 1 as const,
    }];
  }));
  const values = Object.values(questionGrades);
  const autoGrades = values.filter((grade) => grade.score !== null);
  const score = autoGrades.reduce((total, grade) => total + (grade.score ?? 0), 0);
  return {
    policy: { id: 'diagnostic', version: 1 },
    status: values.some((grade) => grade.status === 'manual_required') ? 'manual_required' : 'complete',
    questionGrades,
    score,
    maxScore: autoGrades.length,
    autoScore: score,
    autoMaxScore: autoGrades.length,
    correctCount: values.filter((grade) => grade.status === 'correct').length,
    partialCount: values.filter((grade) => grade.status === 'partial').length,
    incorrectCount: values.filter((grade) => grade.status === 'incorrect').length,
    unansweredCount: values.filter((grade) => grade.status === 'unanswered').length,
    manualRequiredCount: values.filter((grade) => grade.status === 'manual_required').length,
  };
}

describe('result recovery guidance', () => {
  it('distinguishes strong, weak, and unanswered evidence without claiming mastery', () => {
    expect(buildRecoveryInsight({ report: report(['correct', 'correct', 'correct']), questions }).heading)
      .toBe('This set shows a strong grasp of the material');
    expect(buildRecoveryInsight({ report: report(['incorrect', 'incorrect', 'correct']), questions }).heading)
      .toBe('Use this result to focus your next review');
    expect(buildRecoveryInsight({ report: report(['unanswered', 'unanswered', 'unanswered']), questions }).heading)
      .toBe('There is not enough answered evidence yet');
  });

  it('shows no more than two authored topic labels supported by recovery-question evidence', () => {
    const topicLabels = Object.fromEntries(questions.map((question, index) => [
      question.objectiveId,
      `Authored objective ${index + 1}`,
    ]));
    const insight = buildRecoveryInsight({
      report: report(['incorrect', 'unanswered', 'partial']),
      questions,
      topicLabels,
    });
    expect(insight.themes).toHaveLength(2);
    expect(insight.themes).toEqual(expect.arrayContaining(['Authored objective 1', 'Authored objective 2']));
    expect(insight.themes.join(' ')).not.toContain(questions[0].objectiveId);
  });

  it('places diagnosis and recovery action before score and detailed review in reading order', () => {
    render(
      <main>
        <ResultRecoverySummary
          action={(label) => <a href="#review">{label}</a>}
          questions={questions}
          report={report(['incorrect', 'correct', 'correct'])}
        />
        <h2>Score details</h2>
        <section id="review"><h2>Review each question</h2></section>
      </main>,
    );
    const diagnosis = screen.getByRole('heading', { name: 'A focused review can close the remaining gaps' });
    const action = screen.getByRole('link', { name: 'Review what needs attention' });
    const score = screen.getByRole('heading', { name: 'Score details' });
    const review = screen.getByRole('heading', { name: 'Review each question' });
    expect(diagnosis.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(action.compareDocumentPosition(score) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(score.compareDocumentPosition(review) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
