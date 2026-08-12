import { GradeSummary } from '@/components/assessment/review/GradeSummary';
import { QuestionReviewCard } from '@/components/assessment/review/QuestionReviewCard';
import { ResultRecoverySummary } from '@/components/assessment/review/ResultRecoverySummary';
import type { CuratedPracticeDefinition } from '@/lib/assessment/curated/definition';
import { gradeAssessmentResult } from '@/lib/assessment/grading/gradeResult';
import type { GradingIssue } from '@/lib/assessment/grading/types';
import type { QuestionRegistry } from '@/lib/assessment/session/registry';
import type { SessionIssue, SessionResult } from '@/lib/assessment/session/types';
import type { GoToRoute } from '@/hooks/useClientRoute';
import type { AssessmentResultSnapshot } from '@/lib/storage/schemas';

const STRATEGY_LABELS: Readonly<Record<string, string>> = {
  mixed: 'Mixed questions',
  unseen: 'Questions not seen before',
  'retry-missed': 'Previously missed questions',
  'weak-topics': 'Topics needing more practice',
  challenge: 'More challenging questions',
  custom: 'Custom selection',
};

function IntegrityError({
  definition,
  issues,
  go,
}: {
  definition: CuratedPracticeDefinition;
  issues: Array<SessionIssue | GradingIssue>;
  go: GoToRoute;
}) {
  const Status = definition.learner.statusComponent;
  return (
    <div className="pilot-page">
      <section className="pilot-recovery">
        <h1>We cannot safely show feedback for this result</h1>
        <p>
          The saved result did not pass its integrity or compatibility checks,
          so no score or recommendation has been substituted.
        </p>
        <button className="primary" onClick={() => go('practice', definition.summary.routeSegment)} type="button">
          Return to practice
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
      <Status />
    </div>
  );
}

export function CuratedPracticeResults({
  definition,
  resultResult,
  registry,
  go,
}: {
  definition: CuratedPracticeDefinition;
  resultResult: SessionResult<AssessmentResultSnapshot>;
  registry: QuestionRegistry;
  go: GoToRoute;
}) {
  if (!resultResult.ok) {
    return <IntegrityError definition={definition} go={go} issues={resultResult.issues} />;
  }
  const result = resultResult.value;
  const graded = gradeAssessmentResult({ result, registry });
  if (!graded.ok) {
    return <IntegrityError definition={definition} go={go} issues={graded.issues} />;
  }
  const Status = definition.learner.statusComponent;
  const questions = result.orderedQuestionIds.flatMap((id) => {
    const question = registry.get(id);
    return question ? [question] : [];
  });
  const summarize = (key: (question: (typeof questions)[number]) => string) => (
    questions.reduce<Record<string, { score: number; maxScore: number }>>(
      (summaries, question) => {
        const grade = graded.value.questionGrades[question.id];
        if (!grade || grade.score === null || grade.maxScore === null) return summaries;
        const id = key(question);
        const current = summaries[id] ?? { score: 0, maxScore: 0 };
        return {
          ...summaries,
          [id]: {
            score: current.score + grade.score,
            maxScore: current.maxScore + grade.maxScore,
          },
        };
      },
      {},
    )
  );
  const sections = summarize((question) => question.sectionId);
  const formats = summarize((question) => question.format);
  const selection = result.practiceSelection;
  const written = result.blueprintId === definition.writtenBlueprintId;
  const topicLabels = Object.fromEntries(questions.map((question) => [
    question.objectiveId,
    registry.getObjective(question.objectiveId)?.statement,
  ]).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const hasQuestionsToReview = written
    || graded.value.incorrectCount + graded.value.partialCount + graded.value.unansweredCount > 0;
  const labelFor = (id: string | undefined, fallback: string) => (
    (id && definition.learner.labels[id]) || fallback
  );
  const labelList = (ids: readonly string[], fallback: string) => {
    const labels = ids.flatMap((id) => definition.learner.labels[id] ? [definition.learner.labels[id]] : []);
    return labels.length ? labels.join(', ') : fallback;
  };

  return (
    <div className="pilot-results-page">
      <button className="back" onClick={() => go('practice', definition.summary.routeSegment)} type="button">
        Back to practice
      </button>
      <ResultRecoverySummary
        action={(label) => hasQuestionsToReview ? (
          <a className="primary result-primary-action" href="#instructional-review">{label}</a>
        ) : (
          <button className="primary result-primary-action" onClick={() => go('practice', definition.summary.routeSegment)} type="button">
            {label}
          </button>
        )}
        questions={questions}
        report={graded.value}
        topicLabels={{ ...definition.learner.labels, ...topicLabels }}
        written={written}
      />
      <Status />
      <GradeSummary manualOnly={written} report={graded.value} title="This practice result" />

      <section className="pilot-review-section" id="instructional-review" tabIndex={-1}>
        <h2>{written ? 'Review your responses' : 'Review each question'}</h2>
        <p>
          {written
            ? 'Use the rubric and sample answer for each response. No automatic mark has been assigned.'
            : 'Open a question to compare your response with the expected answer and related notes.'}
        </p>
        <div className="pilot-review-list">
          {questions.map((question, index) => {
            const grade = graded.value.questionGrades[question.id];
            return grade ? (
              <QuestionReviewCard
                formatLabel={labelFor(question.format, 'Practice question')}
                grade={grade}
                hideScore={written}
                index={index}
                key={question.id}
                question={question}
                response={result.responses[question.id]}
                topicLabel={topicLabels[question.objectiveId]
                  ?? definition.learner.labels[question.sectionId]}
              />
            ) : null;
          })}
        </div>
      </section>

      <details className="result-details">
        <summary>Practice and result details</summary>
        <div className="result-details-body">
          <dl className="pilot-facts">
            <div><dt>Practice type</dt><dd>{labelFor(selection?.profileId, written ? 'Written practice' : 'Saved practice')}</dd></div>
            <div><dt>Question mix</dt><dd>{STRATEGY_LABELS[selection?.strategy ?? 'mixed'] ?? 'Saved question mix'}</dd></div>
            <div><dt>Questions</dt><dd>{result.orderedQuestionIds.length}</dd></div>
            <div><dt>Storage</dt><dd>On this device</dd></div>
          </dl>
          {selection?.profileId === 'custom' ? (
            <p>
              <strong>Saved filters:</strong>{' '}
              {labelList(selection.sectionIds, 'saved sections')};{' '}
              {labelList(selection.formats, 'saved question formats')};{' '}
              {labelList(selection.difficulties, 'saved difficulty levels')}.
            </p>
          ) : null}
          {!written ? (
            <div className="result-breakdown">
              <h3>Score breakdown</h3>
              <dl>
                {Object.entries(sections).map(([section, summary]) => (
                  <div key={section}>
                    <dt>{labelFor(section, 'Course topic')}</dt>
                    <dd>{summary.score} / {summary.maxScore}</dd>
                  </div>
                ))}
                {Object.entries(formats).map(([format, summary]) => (
                  <div key={format}>
                    <dt>{labelFor(format, 'Question format')}</dt>
                    <dd>{summary.score} / {summary.maxScore}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          <div className="result-technical-details">
            <h3>Compatibility and integrity</h3>
            <p>
              The saved question order, question versions, responses, grading policy,
              and score snapshot passed deterministic regrading checks.
            </p>
            <dl>
              <div><dt>Blueprint identity</dt><dd><code>{result.blueprintId ?? 'compatible legacy result'}</code></dd></div>
              <div><dt>Grading policy</dt><dd><code>{result.gradingPolicy ? `${result.gradingPolicy.id} v${result.gradingPolicy.version}` : 'stored legacy policy'}</code></dd></div>
            </dl>
          </div>
        </div>
      </details>
    </div>
  );
}
