import type { GoToRoute } from '@/hooks/useClientRoute';
import type { CuratedExperienceSummary } from '@/lib/assessment/curated/types';

export function CuratedPracticeUnavailable({
  go,
  summary,
}: {
  go: GoToRoute;
  summary?: CuratedExperienceSummary;
}) {
  return (
    <section className="pilot-unavailable">
      <h1>Practice unavailable</h1>
      {summary ? (
        <>
          <p>
            Course-aligned practice for {summary.courseCode} is disabled for
            this build. {summary.title.replace(' curated practice', '')} notes
            and the existing 50-question quiz remain available.
          </p>
          <p>
            Saved practice data remains on this device and will be
            available if the feature is re-enabled.
          </p>
          <button
            className="primary"
            onClick={() => go('study', summary.moduleId)}
            type="button"
          >
            Return to {summary.title.replace(' curated practice', '')} notes
          </button>
        </>
      ) : (
        <>
          <p>The requested practice experience is unavailable.</p>
          <p>Saved data was not changed.</p>
          <button className="primary" onClick={() => go('practice-hub')} type="button">
            Return to Practice Hub
          </button>
        </>
      )}
    </section>
  );
}
