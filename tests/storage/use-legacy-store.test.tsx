// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useLegacyStore } from '@/hooks/useLegacyStore';
import { STORAGE_KEY } from '@/lib/storage/keys';

describe('useLegacyStore recovery', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      callback(0);
      return 1;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('does not overwrite malformed saved data when the learner continues in memory', () => {
    window.localStorage.setItem(STORAGE_KEY, '{malformed');
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    const { result } = renderHook(() => useLegacyStore());

    expect(result.current.storageDiagnostic?.code).toBe('MALFORMED_V2');
    setItem.mockClear();
    act(() => result.current.setStore((current) => ({
      ...current,
      read: { ...current.read, sample: ['section-1'] },
    })));

    expect(setItem).not.toHaveBeenCalled();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('{malformed');
  });
});
