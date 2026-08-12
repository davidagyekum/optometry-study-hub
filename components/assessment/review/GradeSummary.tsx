import type { AssessmentGradingReport } from '@/lib/assessment/grading/types';

export function GradeSummary({
  report,
  title = 'This result',
  manualOnly = false,
}: {
  report: AssessmentGradingReport;
  title?: string;
  manualOnly?: boolean;
}) {
  const percentage = !manualOnly && report.status === 'complete' && report.maxScore
    ? Math.round(((report.score ?? 0) / report.maxScore) * 100)
    : undefined;
  return (
    <section className="pilot-grade-summary" aria-labelledby="score-details-title">
      <div>
        <h2 id="score-details-title">Score details</h2>
        {manualOnly ? (
          <p><strong>No automatic score</strong></p>
        ) : report.status === 'complete' ? (
          <p><strong>{report.score} / {report.maxScore}</strong> · {percentage}%</p>
        ) : (
          <p>{report.autoMaxScore > 0
            ? <>Automatic subtotal: <strong>{report.autoScore} / {report.autoMaxScore}</strong></>
            : <strong>No automatic score</strong>}</p>
        )}
        <small>
          {manualOnly || report.status === 'manual_required'
            ? 'Written and open responses are not automatically scored. '
            : ''}
          {title} does not affect your existing course score.
        </small>
      </div>
      <dl>
        <div><dt>Correct</dt><dd>{report.correctCount}</dd></div>
        <div><dt>Partial</dt><dd>{report.partialCount}</dd></div>
        <div><dt>Incorrect</dt><dd>{report.incorrectCount}</dd></div>
        <div><dt>Unanswered</dt><dd>{report.unansweredCount}</dd></div>
        <div><dt>Manual review</dt><dd>{report.manualRequiredCount}</dd></div>
      </dl>
    </section>
  );
}
