import type { StorageDiagnostic } from '@/lib/storage/store';

const NON_RETRYABLE_CODES: StorageDiagnostic['code'][] = [
  'MALFORMED_V1',
  'MALFORMED_V2',
  'INVALID_V2_SAVE',
  'RESET_FAILED',
];

function storageCopy(diagnostic: StorageDiagnostic) {
  if (diagnostic.code === 'MALFORMED_V1' || diagnostic.code === 'MALFORMED_V2') {
    return {
      title: 'Saved study data could not be read',
      body: 'The existing saved data was left unchanged. This tab is using a fresh in-memory view until you restore or reset the saved data.',
    };
  }
  if (diagnostic.code === 'INVALID_V2_SAVE') {
    return {
      title: 'This progress could not be saved',
      body: 'Your current work is still available in this tab. Return home to review the device-data controls before leaving or reloading.',
    };
  }
  if (diagnostic.code === 'RESET_FAILED') {
    return {
      title: 'Saved study data was not fully reset',
      body: 'Some device data may still remain. Return home and try the reset again when browser storage is available.',
    };
  }
  return {
    title: 'Progress is not being saved',
    body: 'Your current work remains available in this tab, but it may be lost when you leave or reload. Check browser storage, then try again.',
  };
}

export function StorageStatusBanner({
  diagnostic,
  onManage,
  onRetry,
}: {
  diagnostic: StorageDiagnostic;
  onManage: () => void;
  onRetry: () => void;
}) {
  const copy = storageCopy(diagnostic);
  const retryable = !NON_RETRYABLE_CODES.includes(diagnostic.code);

  return (
    <section aria-labelledby="storage-status-title" className="storage-status" role="alert">
      <div>
        <strong id="storage-status-title">{copy.title}</strong>
        <p>{copy.body}</p>
      </div>
      <div className="storage-status-actions">
        {retryable ? (
          <button className="secondary" onClick={onRetry} type="button">Try again</button>
        ) : null}
        <button className="text-button" onClick={onManage} type="button">Open device-data controls</button>
      </div>
    </section>
  );
}
