// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { StorageStatusBanner } from '@/components/storage/StorageStatusBanner';
import type { StorageDiagnostic } from '@/lib/storage/store';

afterEach(cleanup);

function renderBanner(code: StorageDiagnostic['code']) {
  const onManage = vi.fn();
  const onRetry = vi.fn();
  render(
    <StorageStatusBanner
      diagnostic={{ code, message: 'Internal diagnostic.' }}
      onManage={onManage}
      onRetry={onRetry}
    />,
  );
  return { onManage, onRetry };
}

describe('StorageStatusBanner', () => {
  it('offers a retry when progress cannot be saved', () => {
    const { onRetry } = renderBanner('STORAGE_UNAVAILABLE');
    expect(screen.getByRole('alert')).toHaveTextContent('Progress is not being saved');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('preserves malformed saved data and routes learners to device-data controls', () => {
    const { onManage } = renderBanner('MALFORMED_V2');
    expect(screen.getByRole('alert')).toHaveTextContent('left unchanged');
    expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Open device-data controls' }));
    expect(onManage).toHaveBeenCalledOnce();
  });
});
