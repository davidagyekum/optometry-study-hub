// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { useEffect, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import StudyApp from '@/app/StudyApp';
import { useClientRoute } from '@/hooks/useClientRoute';
import { documentTitleForRoute } from '@/lib/navigation/documentIdentity';
import { dummyCuratedSummary } from '@/tests/fixtures/assessment/dummyCuratedExperience';

function FocusHarness() {
  const { route, go } = useClientRoute();
  const [answer, setAnswer] = useState('');
  return (
    <>
      <button onClick={() => go('practice-hub')} type="button">Navigate</button>
      <button onClick={() => go('assessment', 'aqueous-vitreous')} type="button">Open assessment</button>
      <main id="main-content" tabIndex={-1}>
        <h1
          data-route-focus={route.view === 'assessment' ? '' : undefined}
          tabIndex={route.view === 'assessment' ? -1 : undefined}
        >
          {route.view}
        </h1>
        <label>
          Draft answer
          <input value={answer} onChange={(event) => setAnswer(event.target.value)} />
        </label>
      </main>
    </>
  );
}


const hvpSummary = {
  ...dummyCuratedSummary,
  routeSegment: 'human-visual-perception-curated',
  documentTitles: {
    landing: 'HVP Curated Practice',
    session: 'HVP Practice Session',
    result: 'HVP Practice Result',
    unavailable: 'Curated Practice Unavailable',
  },
};

function IdentityHarness() {
  const { route, go } = useClientRoute();
  const summary = route.moduleId === dummyCuratedSummary.routeSegment
    ? dummyCuratedSummary
    : route.moduleId === hvpSummary.routeSegment
      ? hvpSummary
      : undefined;
  useEffect(() => {
    document.title = documentTitleForRoute(route, {
      controlledKind: summary ? 'curated' : 'unknown',
      curatedSummary: summary,
      available: Boolean(summary),
    });
  }, [route, summary]);
  return (
    <main id="main-content" tabIndex={-1}>
      <button onClick={() => go('practice', hvpSummary.routeSegment)} type="button">Open HVP</button>
      <button onClick={() => go('practice', dummyCuratedSummary.routeSegment)} type="button">Open dummy</button>
    </main>
  );
}

describe('release accessibility and navigation focus', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
    window.localStorage.clear();
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      callback(0);
      return 1;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined);
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: vi.fn(() => ({ matches: false })),
    });
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: vi.fn(),
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('provides a skip link and stable semantic landmarks', () => {
    render(<StudyApp />);
    expect(screen.getByRole('link', { name: 'Skip to main content' }))
      .toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' }))
      .toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(document.title).toBe('Optometry Study Hub');
  });

  it('focuses main content after client navigation and browser history changes', () => {
    render(<FocusHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Navigate' }));
    expect(screen.getByRole('main')).toHaveFocus();
    expect(window.location.pathname).toBe('/practice');

    window.history.pushState({}, '', '/progress');
    act(() => window.dispatchEvent(new PopStateEvent('popstate')));
    expect(screen.getByRole('main')).toHaveFocus();
    expect(screen.getByRole('heading', { name: 'progress' })).toBeInTheDocument();
  });

  it('does not steal focus during answer-field state updates', () => {
    render(<FocusHarness />);
    const input = screen.getByRole('textbox', { name: 'Draft answer' });
    input.focus();
    fireEvent.change(input, { target: { value: 'Retinal ganglion cell' } });
    expect(input).toHaveFocus();
    expect(input).toHaveValue('Retinal ganglion cell');
  });

  it('prioritizes an explicit route focus target over the main landmark', () => {
    render(<FocusHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open assessment' }));
    expect(screen.getByRole('heading', { name: 'assessment' })).toHaveFocus();
  });

  it('restores each curated document identity across browser history', () => {
    render(<IdentityHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open HVP' }));
    expect(document.title).toBe('HVP Curated Practice | Optometry Study Hub');
    fireEvent.click(screen.getByRole('button', { name: 'Open dummy' }));
    expect(document.title).toBe('Dummy Curated Practice | Optometry Study Hub');

    window.history.replaceState({}, '', '/practice/human-visual-perception-curated');
    act(() => window.dispatchEvent(new PopStateEvent('popstate')));
    expect(document.title).toBe('HVP Curated Practice | Optometry Study Hub');
  });
});
