'use client';

import { useState } from 'react';
import { ResponseSummary } from '@/components/assessment/review/ResponseSummary';
import type { QuestionGradeOutcome } from '@/lib/assessment/grading/types';
import type { AssessmentQuestion } from '@/lib/assessment/types';
import type { PersistedResponse } from '@/lib/storage/schemas';

const STATUS_LABEL = {
  correct: 'Correct',
  partial: 'Partial',
  incorrect: 'Incorrect',
  unanswered: 'Unanswered',
  manual_required: 'Manual review',
} as const;

export function QuestionReviewCard({
  index,
  question,
  response,
  grade,
  hideScore = false,
  formatLabel,
  topicLabel,
}: {
  index: number;
  question: AssessmentQuestion;
  response?: PersistedResponse;
  grade: QuestionGradeOutcome;
  hideScore?: boolean;
  formatLabel?: string;
  topicLabel?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const reviewTopic = topicLabel ?? formatLabel ?? 'this question';
  return (
    <details
      className={`pilot-review-card ${grade.status}`}
      onToggle={(event) => setExpanded(event.currentTarget.open)}
    >
      <summary>
        <span>Question {index + 1}</span>
        <strong>{STATUS_LABEL[grade.status]}</strong>
        <small>{topicLabel ?? formatLabel ?? 'Practice question'}</small>
        <b>{hideScore ? 'Not scored' : grade.score === null ? 'Manual' : `${grade.score} / ${grade.maxScore}`}</b>
      </summary>
      {expanded ? (
        <div className="pilot-review-body">
          <h3>{question.stem}</h3>
          <ResponseSummary question={question} response={response} />
          <p className="pilot-explanation"><strong>Explanation</strong>{question.explanation}</p>
          <a
            aria-label={`Review notes for ${reviewTopic}, question ${index + 1}`}
            href={`/study/${question.moduleId}#${question.noteAnchor}`}
          >
            Review related notes
          </a>
        </div>
      ) : null}
    </details>
  );
}
