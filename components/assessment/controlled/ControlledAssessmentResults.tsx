import { GradeSummary } from '@/components/assessment/review/GradeSummary';
import { QuestionReviewCard } from '@/components/assessment/review/QuestionReviewCard';
import { ResultRecoverySummary } from '@/components/assessment/review/ResultRecoverySummary';
import type { ReactNode } from 'react';
import type { GoToRoute } from '@/hooks/useClientRoute';
import type { ClientView } from '@/lib/navigation/clientRoute';
import { gradeAssessmentResult } from '@/lib/assessment/grading/gradeResult';
import type { GradingIssue } from '@/lib/assessment/grading/types';
import type { QuestionRegistry } from '@/lib/assessment/session/registry';
import type { SessionIssue, SessionResult } from '@/lib/assessment/session/types';
import type { AssessmentResultSnapshot } from '@/lib/storage/schemas';

type ControlledAssessmentResultExperience = {
  warning: ReactNode;
  landingView: ClientView;
  landingResourceId: string;
  experienceName: string;
  resultTitle: string;
  topicLabels?: Readonly<Record<string, string>>;
};

export type ControlledAssessmentResultsProps = {
  resultResult: SessionResult<AssessmentResultSnapshot>;
  registry: QuestionRegistry;
  go: GoToRoute;
  experience: ControlledAssessmentResultExperience;
};

function ResultIntegrityError({
  issues,
  go,
  experience,
}: {
  issues: Array<SessionIssue | GradingIssue>;
  go: GoToRoute;
  experience: ControlledAssessmentResultExperience;
}) {
  return (
    <div className="pilot-page">
      <section className="pilot-recovery">
        <h1>We cannot safely show feedback for this result</h1>
        <p>
          The saved result did not pass its integrity or compatibility checks,
          so no score or recommendation has been substituted.
        </p>
        <button className="primary" onClick={() => go(experience.landingView, experience.landingResourceId)} type="button">
          Return to {experience.experienceName}
        </button>
        <details>
          <summary>Technical details</summary>
          <ul>{issues.map((issue) => (
            <li key={`${issue.code}-${issue.path ?? issue.message}`}>
              <code>{issue.code}</code>: {issue.message}
            </li>
          ))}</ul>
        </details>
      </section>
      {experience.warning}
    </div>
  );
}

export function ControlledAssessmentResults({
  resultResult,
  registry,
  go,
  experience,
}: ControlledAssessmentResultsProps) {
  if (!resultResult.ok) {
    return <ResultIntegrityError go={go} issues={resultResult.issues} experience={experience} />;
  }
  const result = resultResult.value;
  const graded = gradeAssessmentResult({ result, registry });
  if (!graded.ok) {
    return <ResultIntegrityError go={go} issues={graded.issues} experience={experience} />;
  }

  const questions = result.orderedQuestionIds.flatMap((questionId) => {
    const question = registry.get(questionId);
    return question ? [question] : [];
  });
  const hasQuestionsToReview = graded.value.incorrectCount
    + graded.value.partialCount
    + graded.value.unansweredCount
    + graded.value.manualRequiredCount > 0;
  const topicLabels = {
    ...Object.fromEntries(questions.map((question) => [
      question.objectiveId,
      registry.getObjective(question.objectiveId)?.statement,
    ]).filter((entry): entry is [string, string] => Boolean(entry[1]))),
    ...experience.topicLabels,
  };
  return (
    <div className="pilot-results-page">
      <button className="back" onClick={() => go(experience.landingView, experience.landingResourceId)} type="button">
        Back to {experience.experienceName}
      </button>
      <ResultRecoverySummary
        action={(label) => hasQuestionsToReview ? (
          <a className="primary result-primary-action" href="#instructional-review">{label}</a>
        ) : (
          <button className="primary result-primary-action" onClick={() => go(experience.landingView, experience.landingResourceId)} type="button">
            {label}
          </button>
        )}
        questions={questions}
        report={graded.value}
        topicLabels={topicLabels}
      />
      {experience.warning}
      <GradeSummary report={graded.value} title={experience.resultTitle} />
      <section className="pilot-review-section" id="instructional-review" tabIndex={-1}>
        <h2>Review each question</h2>
        <p>Open a question to compare your response with the expected answer and related notes.</p>
        <div className="pilot-review-list">
          {questions.map((question, index) => {
            const grade = graded.value.questionGrades[question.id];
            return grade ? (
              <QuestionReviewCard
                grade={grade}
                index={index}
                key={question.id}
                question={question}
                response={result.responses[question.id]}
                topicLabel={topicLabels[question.objectiveId]
                  ?? topicLabels[question.sectionId]}
              />
            ) : null;
          })}
        </div>
      </section>
      <details className="result-details">
        <summary>Result compatibility and integrity</summary>
        <div className="result-details-body result-technical-details">
          <p>
            The saved question order, question versions, responses, grading policy,
            and score snapshot passed deterministic regrading checks.
          </p>
          <dl>
            <div><dt>Blueprint identity</dt><dd><code>{result.blueprintId ?? 'compatible legacy result'}</code></dd></div>
            <div><dt>Grading policy</dt><dd><code>{result.gradingPolicy ? `${result.gradingPolicy.id} v${result.gradingPolicy.version}` : 'stored legacy policy'}</code></dd></div>
          </dl>
        </div>
      </details>
    </div>
  );
}
