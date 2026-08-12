import { useMemo, useState } from 'react';
import { PilotActionAlert } from '@/components/assessment/pilot/PilotActionAlert';
import type {
  CuratedAttemptSelection,
  CuratedAvailability,
  CuratedPracticeDefinition,
  CuratedPracticeRequest,
} from '@/lib/assessment/curated/definition';
import type { GoToRoute } from '@/hooks/useClientRoute';
import type { SessionResult } from '@/lib/assessment/session/types';
import type {
  AssessmentAttemptSnapshot,
  AssessmentResultSnapshot,
} from '@/lib/storage/schemas';

function toggle(values: string[], value: string): string[] {
  return values.includes(value)
    ? values.filter((candidate) => candidate !== value)
    : [...values, value];
}

const practiceNames: Record<CuratedPracticeRequest['profileId'], string> = {
  quick: 'Quick practice',
  standard: 'Standard practice',
  full: 'Full practice',
  targeted: 'Targeted practice',
  custom: 'Custom practice',
  written: 'Written practice',
};

export function CuratedPracticeLanding({
  definition,
  attemptSelection,
  latestResult,
  latestWrittenResult,
  availability,
  go,
  onStart,
  onDiscardCandidates,
  onReplaceCandidates,
}: {
  definition: CuratedPracticeDefinition;
  attemptSelection: CuratedAttemptSelection;
  latestResult?: AssessmentResultSnapshot;
  latestWrittenResult?: AssessmentResultSnapshot;
  availability: CuratedAvailability;
  go: GoToRoute;
  onStart: (request?: CuratedPracticeRequest) => SessionResult<AssessmentAttemptSnapshot>;
  onDiscardCandidates: (candidateIds: string[]) => SessionResult<unknown>;
  onReplaceCandidates: (
    candidateIds: string[],
    request?: CuratedPracticeRequest,
  ) => SessionResult<AssessmentAttemptSnapshot>;
}) {
  const { learner, summary } = definition;
  const Status = learner.statusComponent;
  const recommendedRequest = definition.defaultRequest();
  const recommendedCount = recommendedRequest.requestedCount ?? learner.fullQuestionCount;
  const selectionKey = JSON.stringify({
    candidateIds: attemptSelection.candidates.map((candidate) => candidate.id),
    issues: attemptSelection.issues,
  });
  const [actionState, setActionState] = useState({
    selectionKey,
    issues: attemptSelection.issues,
  });
  const [customCount, setCustomCount] = useState(learner.quickQuestionCount);
  const [customSections, setCustomSections] = useState<string[]>([...learner.sectionIds]);
  const [customFormats, setCustomFormats] = useState<string[]>([...learner.automaticFormats]);
  const [customDifficulties, setCustomDifficulties] = useState<string[]>([...learner.difficulties]);
  const actionIssues = actionState.selectionKey === selectionKey
    ? actionState.issues
    : attemptSelection.issues;
  const activeAttempt = attemptSelection.compatibleAttempt;
  const candidateIds = attemptSelection.candidates.map((candidate) => candidate.id);
  const needsRecovery = candidateIds.length > 0 && attemptSelection.issues.length > 0;
  const customValid = customCount >= learner.customMinimumCount && customCount <= learner.customMaximumCount
    && customSections.length > 0
    && customFormats.length > 0
    && customDifficulties.length > 0;
  const customSummary = useMemo(() => (
    `${customCount} questions · ${customSections.length} sections · ${customFormats.length} formats · ${customDifficulties.length} difficulties`
  ), [customCount, customSections, customFormats, customDifficulties]);

  const run = <T,>(action: () => SessionResult<T>) => {
    const result = action();
    setActionState({ selectionKey, issues: result.ok ? [] : result.issues });
  };
  const launch = (request: CuratedPracticeRequest) => {
    if (candidateIds.length) {
      if (window.confirm(`Replace the active ${summary.shortTitle} with this new session?`)) {
        run(() => onReplaceCandidates(candidateIds, request));
      }
      return;
    }
    run(() => onStart(request));
  };
  const label = (value: string) => learner.labels[value] ?? value;
  const practiceName = (profileId: string) => (
    learner.labels[profileId]
    ?? practiceNames[profileId as CuratedPracticeRequest['profileId']]
    ?? 'Practice'
  );

  return (
    <div className="pilot-page practice-landing-page">
      <button className="back" onClick={() => go('study', summary.moduleId)} type="button">
        ← {learner.notesLabel}
      </button>
      <Status compact />
      <section className="pilot-landing">
        <div className="practice-landing-intro">
          <h1>{learner.landingHeading}</h1>
          <p>{learner.landingDescription}</p>
        </div>

        {needsRecovery ? (
          <>
            <section className="practice-priority practice-recovery" aria-labelledby="practice-recovery-title">
              <div>
                <h2 id="practice-recovery-title">Your saved practice needs attention</h2>
                <p>Choose whether to replace it or remove it. It stays on this device until you decide.</p>
              </div>
              <div className="practice-priority-actions">
                <button
                  className="primary"
                  onClick={() => launch(recommendedRequest)}
                  type="button"
                >
                  Replace with recommended practice
                </button>
                <button
                  className="text-button danger"
                  onClick={() => {
                    if (window.confirm(`Discard the incompatible ${summary.shortTitle} attempt?`)) {
                      run(() => onDiscardCandidates(candidateIds));
                    }
                  }}
                  type="button"
                >
                  Remove saved practice
                </button>
              </div>
            </section>
            <PilotActionAlert issues={actionIssues} />
          </>
        ) : (
          <>
            <section className="practice-start" aria-labelledby="practice-start-title">
              {activeAttempt ? (
                <div className="practice-priority">
                  <div>
                    <h2 id="practice-start-title">Continue where you left off</h2>
                    <p>
                      {activeAttempt.practiceSelection
                        ? `${practiceName(activeAttempt.practiceSelection.profileId)} · ${activeAttempt.orderedQuestionIds.length} questions`
                        : `Full practice · ${activeAttempt.orderedQuestionIds.length} questions`}
                    </p>
                  </div>
                  <button className="primary" onClick={() => go('assessment', activeAttempt.id)} type="button">
                    Resume practice
                  </button>
                </div>
              ) : (
                <div className="practice-priority">
                  <div>
                    <h2 id="practice-start-title">Start with the recommended practice</h2>
                    <p>{practiceName(recommendedRequest.profileId)} · {recommendedCount} questions</p>
                  </div>
                  <button className="primary" onClick={() => launch(recommendedRequest)} type="button">
                    Start recommended practice
                  </button>
                </div>
              )}

              <div className="practice-alternatives" aria-labelledby="shorter-session-title">
                <h3 id="shorter-session-title">Or choose a shorter session</h3>
                <div className="practice-choice-grid">
                  <button className="secondary" onClick={() => launch({ profileId: 'quick', strategy: 'mixed', requestedCount: learner.quickQuestionCount })} type="button">
                    <strong>Quick practice</strong><span>{learner.quickQuestionCount} questions</span>
                  </button>
                  <button className="secondary" onClick={() => launch({ profileId: 'standard', strategy: 'mixed', requestedCount: learner.standardQuestionCount })} type="button">
                    <strong>Standard practice</strong><span>{learner.standardQuestionCount} questions</span>
                  </button>
                </div>
              </div>
            </section>

            <details className="practice-more">
              <summary>
                <span>More ways to practise</span>
                <small>Target a need, choose the questions, or write your answers</small>
              </summary>
              <div className="practice-more-content">
                <section className="practice-choice-section" aria-labelledby="targeted-practice">
                  <h2 id="targeted-practice">Targeted practice</h2>
                  <p>Choose what you want to work on. Each available session uses {learner.targetedQuestionCount} questions.</p>
                  <div className="practice-choice-grid">
                    {([
                      ['unseen', 'Questions you haven’t seen', availability.unseen],
                      ['retry-missed', 'Questions you missed', availability.missed],
                      ['weak-topics', 'Topics to strengthen', availability.weakTopics],
                      ['challenge', 'More challenging questions', availability.challenge],
                    ] as const).map(([strategy, text, available]) => (
                      <button
                        className="secondary"
                        disabled={available < learner.targetedQuestionCount}
                        key={strategy}
                        onClick={() => launch({
                          profileId: 'targeted',
                          strategy,
                          requestedCount: learner.targetedQuestionCount,
                        })}
                        type="button"
                      >
                        <strong>{text}</strong>
                        <span>
                          {available >= learner.targetedQuestionCount
                            ? `${available} available`
                            : `${available} of ${learner.targetedQuestionCount} available`}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="practice-choice-section" aria-labelledby="custom-practice">
                  <h2 id="custom-practice">Custom practice</h2>
                  <p>Choose the length and the material you want to include.</p>
                  <label className="practice-count">
                    Number of questions ({learner.customMinimumCount}–{learner.customMaximumCount})
                    <input
                      max={learner.customMaximumCount}
                      min={learner.customMinimumCount}
                      onChange={(event) => setCustomCount(Number(event.target.value))}
                      type="number"
                      value={customCount}
                    />
                  </label>
                  {([
                    ['Sections', learner.sectionIds, customSections, setCustomSections],
                    ['Question types', learner.automaticFormats, customFormats, setCustomFormats],
                    ['Difficulty', learner.difficulties, customDifficulties, setCustomDifficulties],
                  ] as const).map(([legend, choices, selected, setter]) => (
                    <fieldset className="practice-filter-group" key={legend}>
                      <legend>{legend}</legend>
                      <div>
                        {choices.map((choice) => (
                          <label key={choice}>
                            <input
                              checked={selected.includes(choice)}
                              onChange={() => setter(toggle([...selected], choice))}
                              type="checkbox"
                            />
                            <span>{label(choice)}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                  <p aria-live="polite">
                    {customValid
                      ? customSummary
                      : `Select at least one option in every group and a count from ${learner.customMinimumCount} to ${learner.customMaximumCount}.`}
                  </p>
                  <button
                    className="secondary"
                    disabled={!customValid}
                    onClick={() => launch({
                      profileId: 'custom',
                      strategy: 'custom',
                      requestedCount: customCount,
                      sectionIds: customSections,
                      formats: customFormats as CuratedPracticeRequest['formats'],
                      difficulties: customDifficulties as CuratedPracticeRequest['difficulties'],
                    })}
                    type="button"
                  >
                    Start custom practice
                  </button>
                </section>

                {summary.supportsWrittenPractice && learner.writtenQuestionCount ? (
                  <section className="practice-choice-section" aria-labelledby="written-practice">
                    <h2 id="written-practice">Written practice</h2>
                    <p>
                      Work through {learner.writtenQuestionCount} open-response prompts. Your answers are saved on this device and shown with rubrics, but are not marked automatically.
                    </p>
                    <button className="secondary" onClick={() => launch({ profileId: 'written', requestedCount: learner.writtenQuestionCount })} type="button">
                      Start written practice
                    </button>
                  </section>
                ) : null}
              </div>
            </details>

            {latestResult || latestWrittenResult ? (
              <section className="practice-history" aria-labelledby="practice-history-title">
                <div>
                  <h2 id="practice-history-title">Recent activity</h2>
                  <p>Review your latest saved work on this device.</p>
                </div>
                <div>
                  {latestResult ? (
                    <button className="text-button" onClick={() => go('assessment-result', latestResult.id)} type="button">
                      Review latest result
                    </button>
                  ) : null}
                  {latestWrittenResult ? (
                    <button className="text-button" onClick={() => go('assessment-result', latestWrittenResult.id)} type="button">
                      Review latest written result
                    </button>
                  ) : null}
                </div>
              </section>
            ) : null}

            <details className="practice-about">
              <summary>About this practice</summary>
              <div>
                <p>{learner.fullContractDescription}</p>
                <dl className="pilot-facts">
                  <div><dt>Question pool</dt><dd>{learner.questionPoolSize}</dd></div>
                  <div><dt>Scored formats</dt><dd>{learner.scoredFormatCount}</dd></div>
                  <div><dt>Mode</dt><dd>Study</dd></div>
                  <div><dt>History</dt><dd>Device only</dd></div>
                </dl>
              </div>
            </details>
            {actionIssues.length ? <PilotActionAlert issues={actionIssues} /> : null}
          </>
        )}
      </section>
    </div>
  );
}
