import type { ReactNode } from 'react';
import type { AssessmentGradingReport } from '@/lib/assessment/grading/types';
import type { AssessmentQuestion } from '@/lib/assessment/types';

type RecoveryInsight = {
  heading: string;
  explanation: string;
  actionLabel: string;
  themes: string[];
};

function priorityStatusWeight(status: string): number {
  if (status === 'incorrect' || status === 'unanswered') return 2;
  if (status === 'partial' || status === 'manual_required') return 1;
  return 0;
}

export function buildRecoveryInsight({
  report,
  questions,
  topicLabels = {},
  written = false,
}: {
  report: AssessmentGradingReport;
  questions: readonly AssessmentQuestion[];
  topicLabels?: Readonly<Record<string, string>>;
  written?: boolean;
}): RecoveryInsight {
  const themeEvidence = new Map<string, { label: string; weight: number; firstIndex: number }>();
  questions.forEach((question, index) => {
    const status = report.questionGrades[question.id]?.status;
    const weight = status ? priorityStatusWeight(status) : 0;
    if (!weight) return;
    const label = topicLabels[question.objectiveId] ?? topicLabels[question.sectionId];
    if (!label) return;
    const existing = themeEvidence.get(label);
    themeEvidence.set(label, {
      label,
      weight: (existing?.weight ?? 0) + weight,
      firstIndex: existing?.firstIndex ?? index,
    });
  });
  const themes = [...themeEvidence.values()]
    .sort((left, right) => right.weight - left.weight || left.firstIndex - right.firstIndex)
    .slice(0, 2)
    .map((theme) => theme.label);

  if (written) {
    return {
      heading: report.manualRequiredCount > 0
        ? 'Your written responses are ready for self-review'
        : 'There is no written response to review yet',
      explanation: report.manualRequiredCount > 0
        ? 'Compare each response with its rubric and sample answer. Written answers are not automatically scored.'
        : 'Open the question review to see what was left unanswered. Written answers are not automatically scored.',
      actionLabel: report.manualRequiredCount > 0 ? 'Review your responses' : 'Review unanswered questions',
      themes,
    };
  }

  if (report.manualRequiredCount > 0 && report.autoMaxScore === 0) {
    return {
      heading: 'Your open responses are ready for review',
      explanation: 'Compare each response with its rubric and sample answer. Open responses are not automatically scored.',
      actionLabel: 'Review your responses',
      themes,
    };
  }

  const answeredCount = questions.length - report.unansweredCount;
  if (answeredCount === 0) {
    return {
      heading: 'There is not enough answered evidence yet',
      explanation: 'Review the unanswered questions, then start a new practice when you are ready.',
      actionLabel: 'Review unanswered questions',
      themes,
    };
  }

  const percentage = report.status === 'complete' && report.maxScore
    ? ((report.score ?? 0) / report.maxScore) * 100
    : report.autoMaxScore
      ? (report.autoScore / report.autoMaxScore) * 100
    : 0;
  if (percentage >= 85) {
    const hasRecoveryQuestions = report.incorrectCount
      + report.partialCount
      + report.unansweredCount
      + report.manualRequiredCount > 0;
    return {
      heading: 'This set shows a strong grasp of the material',
      explanation: hasRecoveryQuestions
        ? 'Review the few questions that still need attention, then continue practising.'
        : 'Every automatically scored question in this set was answered correctly.',
      actionLabel: report.manualRequiredCount > 0
        ? 'Review the open response'
        : hasRecoveryQuestions ? 'Review what needs attention' : 'Choose another practice',
      themes,
    };
  }
  if (percentage >= 65) {
    return {
      heading: 'A focused review can close the remaining gaps',
      explanation: 'Start with the questions that were incorrect, partial, or unanswered.',
      actionLabel: 'Review what needs attention',
      themes,
    };
  }
  return {
    heading: 'Use this result to focus your next review',
    explanation: 'Work through the missed and unanswered questions before beginning another set.',
    actionLabel: 'Review missed questions',
    themes,
  };
}

export function ResultRecoverySummary({
  report,
  questions,
  topicLabels,
  written = false,
  action,
}: {
  report: AssessmentGradingReport;
  questions: readonly AssessmentQuestion[];
  topicLabels?: Readonly<Record<string, string>>;
  written?: boolean;
  action: (label: string) => ReactNode;
}) {
  const insight = buildRecoveryInsight({ report, questions, topicLabels, written });
  return (
    <section className="result-recovery-summary" aria-labelledby="result-recovery-title">
      <div className="result-recovery-copy">
        <h1 id="result-recovery-title">{insight.heading}</h1>
        <p>{insight.explanation}</p>
        {action(insight.actionLabel)}
      </div>
      {insight.themes.length ? (
        <div className="result-priority-themes" aria-labelledby="priority-themes-title">
          <h2 id="priority-themes-title">Review first</h2>
          <ol>{insight.themes.map((theme) => <li key={theme}>{theme}</li>)}</ol>
        </div>
      ) : null}
    </section>
  );
}
