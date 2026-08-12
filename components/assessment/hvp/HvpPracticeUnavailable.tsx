import type { GoToRoute } from '@/hooks/useClientRoute';

export function HvpPracticeUnavailable({ go }: { go: GoToRoute }) {
  return (
    <section className="pilot-unavailable">
      <h1>Practice unavailable</h1>
      <p>
        Course-aligned practice for OPT 374 is disabled for this build.
        Human Visual Perception notes and the existing 50-question quiz remain available.
      </p>
      <p>Saved practice data remains on this device and will be available if the feature is re-enabled.</p>
      <button
        className="primary"
        onClick={() => go('study', 'human-visual-perception')}
        type="button"
      >
        Return to Human Visual Perception notes
      </button>
    </section>
  );
}
